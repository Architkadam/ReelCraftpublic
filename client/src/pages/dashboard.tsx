import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import { 
  Video, 
  Plus, 
  Play, 
  Eye, 
  Clock, 
  CheckCircle, 
  XCircle,
  TrendingUp,
  Calendar,
  Settings,
  BarChart3
} from "lucide-react";

export default function Dashboard() {
  // In production, get userId from auth context
  const userId = "demo-user";
  
  const { data: userVideos, isLoading: videosLoading } = useQuery({
    queryKey: ["/api/users", userId, "videos"],
  });

  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-400" />;
      case "processing":
        return <Clock className="h-4 w-4 text-blue-400" />;
      case "failed":
        return <XCircle className="h-4 w-4 text-red-400" />;
      default:
        return <Clock className="h-4 w-4 text-yellow-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 text-green-400 border-green-500/20";
      case "processing":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "failed":
        return "bg-red-500/10 text-red-400 border-red-500/20";
      default:
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
    }
  };

  if (videosLoading) {
    return (
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-dark-700 rounded w-64"></div>
            <div className="grid md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-dark-700 rounded-lg"></div>
              ))}
            </div>
            <div className="h-96 bg-dark-700 rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  const totalViews = userVideos?.reduce((sum: number, video: any) => sum + (video.views || 0), 0) || 0;
  const completedVideos = userVideos?.filter((v: any) => v.status === "completed").length || 0;
  const processingVideos = userVideos?.filter((v: any) => v.status === "processing").length || 0;

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 min-h-screen" data-testid="dashboard-page">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">
              <span className="gradient-text">Dashboard</span>
            </h1>
            <p className="text-gray-300">Manage your videos and track performance</p>
          </div>
          <Link href="/create">
            <Button className="btn-primary" data-testid="button-create-new">
              <Plus className="h-4 w-4 mr-2" />
              Create New Video
            </Button>
          </Link>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="stats-card">
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Video className="h-5 w-5 text-blue-400" />
                <h3 className="font-semibold">Total Videos</h3>
              </div>
              <div className="mt-2">
                <div className="text-2xl font-bold" data-testid="stat-total-videos">
                  {userVideos?.length || 0}
                </div>
                <p className="text-xs text-gray-400">Videos created</p>
              </div>
            </CardContent>
          </Card>

          <Card className="stats-card">
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Eye className="h-5 w-5 text-green-400" />
                <h3 className="font-semibold">Total Views</h3>
              </div>
              <div className="mt-2">
                <div className="text-2xl font-bold text-green-400" data-testid="stat-user-total-views">
                  {totalViews.toLocaleString()}
                </div>
                <p className="text-xs text-gray-400">Across all videos</p>
              </div>
            </CardContent>
          </Card>

          <Card className="stats-card">
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-purple-400" />
                <h3 className="font-semibold">Completed</h3>
              </div>
              <div className="mt-2">
                <div className="text-2xl font-bold text-purple-400" data-testid="stat-completed-videos">
                  {completedVideos}
                </div>
                <p className="text-xs text-gray-400">Ready to share</p>
              </div>
            </CardContent>
          </Card>

          <Card className="stats-card">
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-yellow-400" />
                <h3 className="font-semibold">Processing</h3>
              </div>
              <div className="mt-2">
                <div className="text-2xl font-bold text-yellow-400" data-testid="stat-processing-videos">
                  {processingVideos}
                </div>
                <p className="text-xs text-gray-400">In progress</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Link href="/create">
            <Card className="feature-card cursor-pointer">
              <CardContent className="p-6 text-center">
                <Plus className="h-8 w-8 text-blue-400 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Create Video</h3>
                <p className="text-sm text-gray-400">Start a new AI video project</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/analytics">
            <Card className="feature-card cursor-pointer">
              <CardContent className="p-6 text-center">
                <BarChart3 className="h-8 w-8 text-green-400 mx-auto mb-3" />
                <h3 className="font-semibold mb-2">View Analytics</h3>
                <p className="text-sm text-gray-400">Track video performance</p>
              </CardContent>
            </Card>
          </Link>

          <Card className="feature-card cursor-pointer" data-testid="card-automation">
            <CardContent className="p-6 text-center">
              <Settings className="h-8 w-8 text-purple-400 mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Automation</h3>
              <p className="text-sm text-gray-400">Set up auto-posting</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Videos */}
        <Card className="glass-effect">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Video className="h-5 w-5" />
              <span>Recent Videos</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {userVideos && userVideos.length > 0 ? (
              <div className="space-y-4">
                {userVideos.slice(0, 10).map((video: any, index: number) => (
                  <div 
                    key={video.id} 
                    className="flex items-center space-x-4 p-4 bg-dark-700 rounded-lg hover:bg-dark-600 transition-colors"
                    data-testid={`video-item-${index}`}
                  >
                    <div className="flex-shrink-0">
                      <div className="w-16 h-12 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded flex items-center justify-center">
                        <Play className="h-4 w-4 text-white/60" />
                      </div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-white truncate" data-testid={`video-title-${index}`}>
                        {video.title}
                      </h3>
                      <p className="text-sm text-gray-400 truncate">
                        {video.prompt?.slice(0, 60)}...
                      </p>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className="text-xs text-gray-500">
                          {video.duration}s • {video.aspectRatio}
                        </span>
                        {video.views > 0 && (
                          <div className="flex items-center space-x-1">
                            <Eye className="h-3 w-3 text-gray-500" />
                            <span className="text-xs text-gray-500">
                              {video.views.toLocaleString()}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Badge className={getStatusColor(video.status)}>
                        <div className="flex items-center space-x-1">
                          {getStatusIcon(video.status)}
                          <span className="capitalize">{video.status}</span>
                        </div>
                      </Badge>
                      
                      {video.status === "processing" && (
                        <div className="w-20">
                          <Progress value={65} className="h-1" />
                        </div>
                      )}
                      
                      <Button variant="ghost" size="sm" data-testid={`button-view-video-${index}`}>
                        <Play className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Video className="h-16 w-16 text-gray-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No videos yet</h3>
                <p className="text-gray-400 mb-6">Create your first AI-generated video to get started</p>
                <Link href="/create">
                  <Button className="btn-primary" data-testid="button-create-first-video">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Your First Video
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
