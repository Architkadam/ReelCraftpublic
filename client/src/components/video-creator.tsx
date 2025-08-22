import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { insertVideoSchema } from "@shared/schema";
import { z } from "zod";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  Wand2, 
  Video, 
  Music, 
  Camera, 
  Palette, 
  Play, 
  Loader2,
  Volume2,
  Settings,
  Sparkles
} from "lucide-react";
import VideoPreview from "./video-preview";

const createVideoSchema = insertVideoSchema.extend({
  userId: z.string().optional(),
});

type CreateVideoForm = z.infer<typeof createVideoSchema>;

export default function VideoCreator() {
  const { toast } = useToast();
  const [generatedVideo, setGeneratedVideo] = useState<any>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const form = useForm<CreateVideoForm>({
    resolver: zodResolver(createVideoSchema),
    defaultValues: {
      title: "",
      prompt: "",
      voice: "sarah-seductive-us",
      duration: 30,
      aspectRatio: "9:16",
      settings: {
        style: "cinematic",
        music: true,
        cameraControls: {},
        physicsSimulation: true,
      },
    },
  });

  const { data: voices } = useQuery({
    queryKey: ["/api/voices"],
  });

  const createVideoMutation = useMutation({
    mutationFn: async (data: CreateVideoForm) => {
      const response = await apiRequest("POST", "/api/videos", data);
      return response.json();
    },
    onSuccess: (video) => {
      setGeneratedVideo(video);
      toast({
        title: "Video Generation Started",
        description: "Your video is being processed. This may take a few minutes.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to start video generation. Please try again.",
        variant: "destructive",
      });
    },
  });

  const generateScriptMutation = useMutation({
    mutationFn: async ({ prompt, duration }: { prompt: string; duration: number }) => {
      const response = await apiRequest("POST", "/api/ai/script", { prompt, duration });
      return response.json();
    },
    onSuccess: (data) => {
      form.setValue("title", `AI Generated: ${form.getValues("prompt").slice(0, 30)}...`);
      toast({
        title: "Script Generated",
        description: "AI has generated an engaging script for your video.",
      });
    },
  });

  const onSubmit = (data: CreateVideoForm) => {
    createVideoMutation.mutate(data);
  };

  const handleGenerateScript = () => {
    const prompt = form.getValues("prompt");
    const duration = form.getValues("duration");
    
    if (!prompt.trim()) {
      toast({
        title: "Error",
        description: "Please enter a video prompt first.",
        variant: "destructive",
      });
      return;
    }

    generateScriptMutation.mutate({ prompt, duration });
  };

  const voiceOptions = voices || [
    { id: "sarah-seductive-us", name: "Sarah - Seductive Female (US)", accent: "US" },
    { id: "emma-professional-uk", name: "Emma - Professional Narrator (UK)", accent: "UK" },
    { id: "sofia-sultry-fr", name: "Sofia - Sultry Voice (FR)", accent: "FR" },
  ];

  return (
    <div className="max-w-6xl mx-auto" data-testid="video-creator">
      <Card className="glass-effect">
        <CardContent className="p-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2 mb-6">
                <Sparkles className="h-6 w-6 text-blue-400" />
                <h2 className="text-2xl font-bold">Create Your Video</h2>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="prompt"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-semibold text-gray-300">Video Prompt</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            placeholder="Enter your video concept or let AI generate one for you..."
                            className="form-input h-32 resize-none"
                            data-testid="input-prompt"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex space-x-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleGenerateScript}
                      disabled={generateScriptMutation.isPending}
                      className="btn-secondary flex-1"
                      data-testid="button-generate-script"
                    >
                      {generateScriptMutation.isPending ? (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <Wand2 className="h-4 w-4 mr-2" />
                      )}
                      Generate Script
                    </Button>
                  </div>

                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-semibold text-gray-300">Video Title</FormLabel>
                        <FormControl>
                          <input
                            {...field}
                            placeholder="Enter video title..."
                            className="form-input"
                            data-testid="input-title"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="voice"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-semibold text-gray-300">AI Voice</FormLabel>
                        <Select value={field.value} onValueChange={field.onChange}>
                          <FormControl>
                            <SelectTrigger className="form-input" data-testid="select-voice">
                              <SelectValue placeholder="Select voice" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {voiceOptions.map((voice: any) => (
                              <SelectItem key={voice.id} value={voice.id}>
                                <div className="flex items-center space-x-2">
                                  <Volume2 className="h-4 w-4" />
                                  <span>{voice.name}</span>
                                  <Badge variant="outline" className="text-xs">
                                    {voice.accent}
                                  </Badge>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="duration"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-medium text-gray-400">Duration</FormLabel>
                          <Select value={field.value.toString()} onValueChange={(val) => field.onChange(parseInt(val))}>
                            <FormControl>
                              <SelectTrigger className="form-input text-sm" data-testid="select-duration">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="8">8 seconds</SelectItem>
                              <SelectItem value="15">15 seconds</SelectItem>
                              <SelectItem value="30">30 seconds</SelectItem>
                              <SelectItem value="60">60 seconds</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="aspectRatio"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-medium text-gray-400">Aspect Ratio</FormLabel>
                          <Select value={field.value} onValueChange={field.onChange}>
                            <FormControl>
                              <SelectTrigger className="form-input text-sm" data-testid="select-aspect-ratio">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="9:16">9:16 (TikTok/Reels)</SelectItem>
                              <SelectItem value="16:9">16:9 (YouTube)</SelectItem>
                              <SelectItem value="1:1">1:1 (Square)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={createVideoMutation.isPending}
                    className="w-full btn-primary text-lg py-4"
                    data-testid="button-create-video"
                  >
                    {createVideoMutation.isPending ? (
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    ) : (
                      <Wand2 className="h-5 w-5 mr-2" />
                    )}
                    CREATE VIDEO
                  </Button>
                </form>
              </Form>

              {/* Advanced Controls Toggle */}
              <div>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="w-full text-gray-400 hover:text-white"
                  data-testid="button-toggle-advanced"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  {showAdvanced ? 'Hide' : 'Show'} Advanced Controls
                </Button>

                {showAdvanced && (
                  <div className="mt-4 p-4 bg-dark-700 rounded-lg space-y-4">
                    <h3 className="text-sm font-semibold text-gray-300">Advanced Generation Controls</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" className="btn-secondary text-xs" data-testid="button-camera-control">
                        <Camera className="h-3 w-3 mr-1" />
                        Camera Control
                      </Button>
                      <Button variant="outline" size="sm" className="btn-secondary text-xs" data-testid="button-style-reference">
                        <Palette className="h-3 w-3 mr-1" />
                        Style Reference
                      </Button>
                      <Button variant="outline" size="sm" className="btn-secondary text-xs" data-testid="button-background-music">
                        <Music className="h-3 w-3 mr-1" />
                        Background Music
                      </Button>
                      <Button variant="outline" size="sm" className="btn-secondary text-xs" data-testid="button-physics-sim">
                        <Sparkles className="h-3 w-3 mr-1" />
                        Physics Sim
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Preview Section */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 mb-4">
                <Video className="h-5 w-5 text-purple-400" />
                <h3 className="text-lg font-semibold">Preview</h3>
              </div>

              <VideoPreview video={generatedVideo} />

              <div className="text-center text-sm text-gray-400 flex items-center justify-center space-x-2">
                <Play className="h-4 w-4" />
                <span>Powered by Google Veo 3</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
