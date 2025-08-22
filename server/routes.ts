import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertVideoSchema, insertUserSchema } from "@shared/schema";
import { z } from "zod";
import { generateScript, enhancePrompt } from "./services/openai";
import { generateVideo } from "./services/video-generator";
import { synthesizeVoice } from "./services/voice-synthesis";

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Get overall stats for homepage
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getOverallStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // Get trending videos for showcase
  app.get("/api/videos/trending", async (req, res) => {
    try {
      const videos = await storage.getTrendingVideos();
      res.json(videos);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch trending videos" });
    }
  });

  // Create a new video
  app.post("/api/videos", async (req, res) => {
    try {
      const validatedData = insertVideoSchema.parse(req.body);
      const userId = req.body.userId || "demo-user"; // In real app, get from session

      // Enhance the prompt with AI
      const enhancedPrompt = await enhancePrompt(validatedData.prompt);
      
      // Generate script
      const script = await generateScript(enhancedPrompt, validatedData.duration);

      // Create video record
      const video = await storage.createVideo({
        ...validatedData,
        userId,
        prompt: enhancedPrompt,
      });

      // Start video generation process (async)
      generateVideoAsync(video.id, script, validatedData.voice, validatedData.settings);

      res.json(video);
    } catch (error) {
      console.error("Video creation error:", error);
      res.status(400).json({ 
        message: error instanceof z.ZodError ? "Invalid input data" : "Failed to create video" 
      });
    }
  });

  // Get video by ID
  app.get("/api/videos/:id", async (req, res) => {
    try {
      const video = await storage.getVideo(req.params.id);
      if (!video) {
        return res.status(404).json({ message: "Video not found" });
      }
      res.json(video);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch video" });
    }
  });

  // Update video status
  app.patch("/api/videos/:id", async (req, res) => {
    try {
      const updates = req.body;
      const video = await storage.updateVideo(req.params.id, updates);
      if (!video) {
        return res.status(404).json({ message: "Video not found" });
      }
      res.json(video);
    } catch (error) {
      res.status(500).json({ message: "Failed to update video" });
    }
  });

  // Get user videos
  app.get("/api/users/:userId/videos", async (req, res) => {
    try {
      const videos = await storage.getVideosByUser(req.params.userId);
      res.json(videos);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user videos" });
    }
  });

  // Generate AI script
  app.post("/api/ai/script", async (req, res) => {
    try {
      const { prompt, duration } = req.body;
      const script = await generateScript(prompt, duration || 30);
      res.json({ script });
    } catch (error) {
      console.error("Script generation error:", error);
      res.status(500).json({ message: "Failed to generate script" });
    }
  });

  // Get available voices
  app.get("/api/voices", (req, res) => {
    const voices = [
      {
        id: "sarah-seductive-us",
        name: "Sarah - Seductive Female (US)",
        accent: "US",
        gender: "female",
        description: "Sultry and captivating voice perfect for engaging content",
        preview: "/voices/sarah-preview.mp3"
      },
      {
        id: "emma-professional-uk",
        name: "Emma - Professional Narrator (UK)",
        accent: "UK",
        gender: "female",
        description: "Clear and authoritative voice for professional content",
        preview: "/voices/emma-preview.mp3"
      },
      {
        id: "sofia-sultry-fr",
        name: "Sofia - Sultry Voice (FR)",
        accent: "FR",
        gender: "female",
        description: "Exotic and alluring French-accented voice",
        preview: "/voices/sofia-preview.mp3"
      },
      {
        id: "custom-clone",
        name: "Custom Voice Clone",
        accent: "Custom",
        gender: "custom",
        description: "Upload your own voice sample for cloning",
        preview: null
      }
    ];
    res.json(voices);
  });

  // Get video analytics
  app.get("/api/videos/:id/analytics", async (req, res) => {
    try {
      const analytics = await storage.getVideoAnalytics(req.params.id);
      res.json(analytics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });

  // Automation settings endpoints
  app.get("/api/users/:userId/automation", async (req, res) => {
    try {
      const settings = await storage.getAutomationSettings(req.params.userId);
      res.json(settings || null);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch automation settings" });
    }
  });

  app.post("/api/users/:userId/automation", async (req, res) => {
    try {
      const settings = await storage.upsertAutomationSettings(req.params.userId, req.body);
      res.json(settings);
    } catch (error) {
      res.status(500).json({ message: "Failed to save automation settings" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Async video generation function
async function generateVideoAsync(videoId: string, script: string, voice: string, settings: any) {
  try {
    // Update status to processing
    await storage.updateVideo(videoId, { status: "processing" });

    // Generate voice audio
    const audioUrl = await synthesizeVoice(script, voice);

    // Generate video with audio
    const videoUrl = await generateVideo(script, audioUrl, settings);

    // Update video with generated URLs
    await storage.updateVideo(videoId, {
      status: "completed",
      videoUrl,
      thumbnailUrl: videoUrl.replace('.mp4', '_thumb.jpg'),
    });

    console.log(`Video ${videoId} generation completed`);
  } catch (error) {
    console.error(`Video ${videoId} generation failed:`, error);
    await storage.updateVideo(videoId, { status: "failed" });
  }
}
