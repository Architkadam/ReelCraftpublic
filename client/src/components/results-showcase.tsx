import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Eye, Heart, Share } from "lucide-react";

export default function ResultsShowcase() {
  const { data: trendingVideos, isLoading } = useQuery({
    queryKey: ["/api/videos/trending"],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-dark-700 rounded-lg h-32 mb-2"></div>
            <div className="h-4 bg-dark-700 rounded mb-1"></div>
            <div className="h-3 bg-dark-700 rounded w-16"></div>
          </div>
        ))}
      </div>
    );
  }

  const formatViews = (views: number) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(0)}K`;
    return views.toString();
  };

  const getPlatformColor = (platform: string) => {
    switch (platform?.toLowerCase()) {
      case 'tiktok': return 'bg-pink-500';
      case 'instagram': return 'bg-gradient-to-r from-purple-500 to-pink-500';
      case 'youtube': return 'bg-red-500';
      default: return 'bg-blue-500';
    }
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4" data-testid="results-showcase">
      {trendingVideos?.slice(0, 24).map((video: any, index: number) => (
        <Card 
          key={video.id} 
          className="video-result-card group"
          data-testid={`video-result-${index}`}
        >
          <div className="relative">
            <div className="w-full h-32 bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center">
              <Play className="h-8 w-8 text-white/60 group-hover:text-white transition-colors" />
            </div>
            <div className="absolute top-2 right-2">
              <Badge variant="secondary" className="text-xs">
                {video.duration}s
              </Badge>
            </div>
          </div>
          <div className="p-3">
            <div className="flex items-center justify-between mb-1">
              <div className="text-green-400 font-bold text-sm" data-testid={`views-${index}`}>
                {formatViews(video.views || 0)} views
              </div>
              <Eye className="h-3 w-3 text-gray-400" />
            </div>
            <div className="flex items-center justify-between">
              <div className="text-xs text-gray-400 capitalize" data-testid={`platform-${index}`}>
                {video.platform || 'TikTok'}
              </div>
              <div className={`w-2 h-2 rounded-full ${getPlatformColor(video.platform || 'tiktok')}`}></div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
