import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Play, 
  Download, 
  Share2, 
  Loader2, 
  CheckCircle, 
  XCircle,
  Clock,
  Eye,
  Video
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface VideoPreviewProps {
  video?: any;
}

export default function VideoPreview({ video }: VideoPreviewProps) {
  const [progress, setProgress] = useState(0);

  // Poll for video status updates if video is processing
  const { data: updatedVideo } = useQuery({
    queryKey: ["/api/videos", video?.id],
    enabled: !!video?.id && video?.status === "processing",
    refetchInterval: 2000,
  });

  const currentVideo = updatedVideo || video;

  useEffect(() => {
    if (currentVideo?.status === "processing") {
      const interval = setInterval(() => {
        setProgress((prev) => {
          const newProgress = prev + Math.random() * 10;
          return Math.min(newProgress, 90); // Don't go to 100% until actually complete
        });
      }, 1000);

      return () => clearInterval(interval);
    } else if (currentVideo?.status === "completed") {
      setProgress(100);
    }
  }, [currentVideo?.status]);

  if (!currentVideo) {
    return (
      <Card className="video-preview" data-testid="video-preview-empty">
        <div className="h-64 flex flex-col items-center justify-center space-y-4">
          <Video className="h-16 w-16 text-gray-500" />
          <div className="text-center">
            <p className="text-sm text-gray-400 mb-2">Preview will appear here</p>
            <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
              <Play className="h-3 w-3" />
              <span>Powered by Google Veo 3</span>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  const getStatusIcon = () => {
    switch (currentVideo.status) {
      case "processing":
        return <Loader2 className="h-4 w-4 animate-spin text-blue-400" />;
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-400" />;
      case "failed":
        return <XCircle className="h-4 w-4 text-red-400" />;
      default:
        return <Clock className="h-4 w-4 text-yellow-400" />;
    }
  };

  const getStatusText = () => {
    switch (currentVideo.status) {
      case "processing":
        return "Generating...";
      case "completed":
        return "Ready";
      case "failed":
        return "Failed";
      default:
        return "Pending";
    }
  };

  const getStatusColor = () => {
    switch (currentVideo.status) {
      case "processing":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "completed":
        return "bg-green-500/10 text-green-400 border-green-500/20";
      case "failed":
        return "bg-red-500/10 text-red-400 border-red-500/20";
      default:
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
    }
  };

  return (
    <Card className="video-preview" data-testid="video-preview-active">
      <div className="p-4 space-y-4">
        {/* Status Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {getStatusIcon()}
            <Badge className={getStatusColor()}>
              {getStatusText()}
            </Badge>
          </div>
          {currentVideo.views && (
            <div className="flex items-center space-x-1 text-sm text-gray-400">
              <Eye className="h-3 w-3" />
              <span>{currentVideo.views.toLocaleString()}</span>
            </div>
          )}
        </div>

        {/* Video Title */}
        <div>
          <h3 className="font-semibold text-white truncate" data-testid="video-title">
            {currentVideo.title}
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            {currentVideo.duration}s • {currentVideo.aspectRatio} • {currentVideo.voice}
          </p>
        </div>

        {/* Progress Bar (for processing videos) */}
        {currentVideo.status === "processing" && (
          <div className="space-y-2">
            <Progress value={progress} className="h-2" />
            <p className="text-xs text-gray-400 text-center">
              Generating your video... This may take a few minutes
            </p>
          </div>
        )}

        {/* Video Preview Area */}
        <div className="aspect-video bg-dark-700 rounded-lg overflow-hidden border border-dark-600 flex items-center justify-center">
          {currentVideo.status === "completed" ? (
            <div className="relative w-full h-full">
              {/* In production, this would show the actual video */}
              <div className="w-full h-full bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center">
                <Button 
                  variant="ghost" 
                  size="lg"
                  className="text-white hover:bg-white/10"
                  data-testid="button-play-preview"
                >
                  <Play className="h-8 w-8" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-2">
              {currentVideo.status === "processing" ? (
                <>
                  <Loader2 className="h-8 w-8 animate-spin text-blue-400 mx-auto" />
                  <p className="text-sm text-gray-400">Processing video...</p>
                </>
              ) : currentVideo.status === "failed" ? (
                <>
                  <XCircle className="h-8 w-8 text-red-400 mx-auto" />
                  <p className="text-sm text-gray-400">Generation failed</p>
                </>
              ) : (
                <>
                  <Clock className="h-8 w-8 text-yellow-400 mx-auto" />
                  <p className="text-sm text-gray-400">Waiting to start...</p>
                </>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        {currentVideo.status === "completed" && (
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1"
              data-testid="button-download-video"
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="flex-1"
              data-testid="button-share-video"
            >
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        )}

        {/* Video Details */}
        <div className="text-xs text-gray-400 space-y-1">
          <div className="flex justify-between">
            <span>Created:</span>
            <span>{new Date(currentVideo.createdAt).toLocaleDateString()}</span>
          </div>
          {currentVideo.prompt && (
            <div>
              <span className="block mb-1">Prompt:</span>
              <p className="text-gray-300 text-xs bg-dark-700 p-2 rounded">
                {currentVideo.prompt}
              </p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
