import { 
  type User, 
  type InsertUser, 
  type Video, 
  type InsertVideo, 
  type Analytics, 
  type InsertAnalytics,
  type AutomationSettings,
  type InsertAutomationSettings 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Video methods
  getVideo(id: string): Promise<Video | undefined>;
  getVideosByUser(userId: string): Promise<Video[]>;
  createVideo(video: InsertVideo & { userId: string }): Promise<Video>;
  updateVideo(id: string, updates: Partial<Video>): Promise<Video | undefined>;
  getTrendingVideos(): Promise<Video[]>;
  
  // Analytics methods
  getVideoAnalytics(videoId: string): Promise<Analytics[]>;
  createAnalytics(analytics: InsertAnalytics): Promise<Analytics>;
  getOverallStats(): Promise<{
    totalViews: number;
    videosCreated: number;
    activeCreators: number;
    avgViews: number;
  }>;
  
  // Automation methods
  getAutomationSettings(userId: string): Promise<AutomationSettings | undefined>;
  upsertAutomationSettings(userId: string, settings: InsertAutomationSettings): Promise<AutomationSettings>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private videos: Map<string, Video>;
  private analytics: Map<string, Analytics>;
  private automationSettings: Map<string, AutomationSettings>;

  constructor() {
    this.users = new Map();
    this.videos = new Map();
    this.analytics = new Map();
    this.automationSettings = new Map();
    
    // Initialize with some demo data for showcase
    this.initializeDemoData();
  }

  private initializeDemoData() {
    // Create demo videos for showcase
    const demoVideos: Video[] = [
      {
        id: "demo-1",
        userId: "demo-user",
        title: "AI Space Facts",
        prompt: "Create a fascinating video about space facts",
        script: "Did you know that space is completely silent?",
        voice: "Sarah - Seductive Female (US)",
        duration: 15,
        aspectRatio: "9:16",
        status: "completed",
        videoUrl: "/demo/space-facts.mp4",
        thumbnailUrl: "/demo/space-thumb.jpg",
        settings: { style: "documentary", music: true },
        views: 1000000,
        platform: "tiktok",
        postedAt: new Date(),
        createdAt: new Date(),
      },
      {
        id: "demo-2",
        userId: "demo-user",
        title: "Ocean Mysteries",
        prompt: "Deep sea creatures and mysteries",
        script: "The deep ocean holds secrets we've never seen",
        voice: "Emma - Professional Narrator (UK)",
        duration: 30,
        aspectRatio: "9:16",
        status: "completed",
        videoUrl: "/demo/ocean.mp4",
        thumbnailUrl: "/demo/ocean-thumb.jpg",
        settings: { style: "nature", music: true },
        views: 1100000,
        platform: "instagram",
        postedAt: new Date(),
        createdAt: new Date(),
      },
      {
        id: "demo-3",
        userId: "demo-user",
        title: "Tech Innovation",
        prompt: "Latest AI breakthroughs",
        script: "AI is changing the world faster than ever",
        voice: "Sofia - Sultry Voice (FR)",
        duration: 20,
        aspectRatio: "9:16",
        status: "completed",
        videoUrl: "/demo/tech.mp4",
        thumbnailUrl: "/demo/tech-thumb.jpg",
        settings: { style: "tech", music: true },
        views: 608400,
        platform: "youtube",
        postedAt: new Date(),
        createdAt: new Date(),
      }
    ];

    demoVideos.forEach(video => this.videos.set(video.id, video));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      subscription: "free",
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async getVideo(id: string): Promise<Video | undefined> {
    return this.videos.get(id);
  }

  async getVideosByUser(userId: string): Promise<Video[]> {
    return Array.from(this.videos.values()).filter(video => video.userId === userId);
  }

  async createVideo(video: InsertVideo & { userId: string }): Promise<Video> {
    const id = randomUUID();
    const newVideo: Video = {
      ...video,
      id,
      script: null,
      status: "pending",
      videoUrl: null,
      thumbnailUrl: null,
      views: 0,
      platform: null,
      postedAt: null,
      createdAt: new Date(),
    };
    this.videos.set(id, newVideo);
    return newVideo;
  }

  async updateVideo(id: string, updates: Partial<Video>): Promise<Video | undefined> {
    const video = this.videos.get(id);
    if (!video) return undefined;
    
    const updatedVideo = { ...video, ...updates };
    this.videos.set(id, updatedVideo);
    return updatedVideo;
  }

  async getTrendingVideos(): Promise<Video[]> {
    return Array.from(this.videos.values())
      .filter(video => video.status === "completed")
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, 24);
  }

  async getVideoAnalytics(videoId: string): Promise<Analytics[]> {
    return Array.from(this.analytics.values()).filter(a => a.videoId === videoId);
  }

  async createAnalytics(analytics: InsertAnalytics): Promise<Analytics> {
    const id = randomUUID();
    const newAnalytics: Analytics = {
      ...analytics,
      id,
      views: analytics.views || 0,
      likes: analytics.likes || 0,
      shares: analytics.shares || 0,
      comments: analytics.comments || 0,
      engagement: 0,
      recordedAt: new Date(),
    };
    this.analytics.set(id, newAnalytics);
    return newAnalytics;
  }

  async getOverallStats(): Promise<{
    totalViews: number;
    videosCreated: number;
    activeCreators: number;
    avgViews: number;
  }> {
    const videos = Array.from(this.videos.values());
    const totalViews = videos.reduce((sum, video) => sum + (video.views || 0), 0);
    const videosCreated = videos.length;
    const activeCreators = new Set(videos.map(v => v.userId)).size;
    const avgViews = videosCreated > 0 ? Math.floor(totalViews / videosCreated) : 0;

    return {
      totalViews,
      videosCreated,
      activeCreators,
      avgViews,
    };
  }

  async getAutomationSettings(userId: string): Promise<AutomationSettings | undefined> {
    return Array.from(this.automationSettings.values()).find(s => s.userId === userId);
  }

  async upsertAutomationSettings(userId: string, settings: InsertAutomationSettings): Promise<AutomationSettings> {
    const existing = await this.getAutomationSettings(userId);
    
    if (existing) {
      const updated = { ...existing, ...settings };
      this.automationSettings.set(existing.id, updated);
      return updated;
    }
    
    const id = randomUUID();
    const newSettings: AutomationSettings = {
      ...settings,
      id,
      userId,
      isActive: false,
      platforms: settings.platforms || null,
      postingSchedule: settings.postingSchedule || null,
      contentTopics: settings.contentTopics || null,
      voicePreference: settings.voicePreference || null,
      videoStyle: settings.videoStyle || null,
      createdAt: new Date(),
    };
    this.automationSettings.set(id, newSettings);
    return newSettings;
  }
}

export const storage = new MemStorage();
