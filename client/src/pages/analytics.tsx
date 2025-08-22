import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  BarChart3, 
  Eye, 
  Heart, 
  Share2, 
  TrendingUp, 
  TrendingDown,
  Users,
  Clock,
  Calendar,
  Play,
  Video,
  Target,
  Zap,
  Award,
  ArrowUp,
  ArrowDown
} from "lucide-react";
import { useState } from "react";

export default function Analytics() {
  const [timeRange, setTimeRange] = useState("7d");
  const [platform, setPlatform] = useState("all");

  // In production, get userId from auth context
  const userId = "demo-user";

  const { data: userVideos, isLoading: videosLoading } = useQuery({
    queryKey: ["/api/users", userId, "videos"],
  });

  const { data: overallStats } = useQuery({
    queryKey: ["/api/stats"],
  });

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

  // Calculate user-specific analytics
  const completedVideos = userVideos?.filter((v: any) => v.status === "completed") || [];
  const totalUserViews = completedVideos.reduce((sum: number, video: any) => sum + (video.views || 0), 0);
  const avgViewsPerVideo = completedVideos.length > 0 ? Math.floor(totalUserViews / completedVideos.length) : 0;
  
  // Mock engagement data for demonstration
  const totalLikes = Math.floor(totalUserViews * 0.05); // 5% like rate
  const totalShares = Math.floor(totalUserViews * 0.02); // 2% share rate
  const engagementRate = totalUserViews > 0 ? ((totalLikes + totalShares) / totalUserViews * 100).toFixed(1) : "0";

  // Performance metrics
  const topVideo = completedVideos.sort((a: any, b: any) => (b.views || 0) - (a.views || 0))[0];
  const recentGrowth = 15.2; // Mock growth percentage
  const platformBreakdown = {
    tiktok: Math.floor(totalUserViews * 0.4),
    instagram: Math.floor(totalUserViews * 0.35),
    youtube: Math.floor(totalUserViews * 0.25),
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 min-h-screen" data-testid="analytics-page">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">
              <span className="gradient-text">Analytics</span>
            </h1>
            <p className="text-gray-300">Track your video performance and audience insights</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32 bg-dark-700 border-dark-600" data-testid="select-time-range">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24h">Last 24h</SelectItem>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={platform} onValueChange={setPlatform}>
              <SelectTrigger className="w-40 bg-dark-700 border-dark-600" data-testid="select-platform">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Platforms</SelectItem>
                <SelectItem value="tiktok">TikTok</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="youtube">YouTube</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="stats-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Eye className="h-5 w-5 text-green-400" />
                    <span className="text-sm font-medium">Total Views</span>
                  </div>
                  <div className="text-2xl font-bold text-green-400" data-testid="metric-total-views">
                    {formatNumber(totalUserViews)}
                  </div>
                  <div className="flex items-center space-x-1 mt-1">
                    <ArrowUp className="h-3 w-3 text-green-400" />
                    <span className="text-xs text-green-400">+{recentGrowth}%</span>
                  </div>
                </div>
                <TrendingUp className="h-8 w-8 text-green-400/30" />
              </div>
            </CardContent>
          </Card>

          <Card className="stats-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Heart className="h-5 w-5 text-red-400" />
                    <span className="text-sm font-medium">Engagement</span>
                  </div>
                  <div className="text-2xl font-bold text-red-400" data-testid="metric-engagement">
                    {engagementRate}%
                  </div>
                  <div className="flex items-center space-x-1 mt-1">
                    <ArrowUp className="h-3 w-3 text-red-400" />
                    <span className="text-xs text-red-400">+2.3%</span>
                  </div>
                </div>
                <Heart className="h-8 w-8 text-red-400/30" />
              </div>
            </CardContent>
          </Card>

          <Card className="stats-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Video className="h-5 w-5 text-blue-400" />
                    <span className="text-sm font-medium">Videos</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-400" data-testid="metric-video-count">
                    {completedVideos.length}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    Published
                  </div>
                </div>
                <Video className="h-8 w-8 text-blue-400/30" />
              </div>
            </CardContent>
          </Card>

          <Card className="stats-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Target className="h-5 w-5 text-purple-400" />
                    <span className="text-sm font-medium">Avg Views</span>
                  </div>
                  <div className="text-2xl font-bold text-purple-400" data-testid="metric-avg-views">
                    {formatNumber(avgViewsPerVideo)}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    Per video
                  </div>
                </div>
                <Target className="h-8 w-8 text-purple-400/30" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-dark-800 border-dark-600">
            <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
            <TabsTrigger value="videos" data-testid="tab-videos">Videos</TabsTrigger>
            <TabsTrigger value="platforms" data-testid="tab-platforms">Platforms</TabsTrigger>
            <TabsTrigger value="insights" data-testid="tab-insights">Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Performance Chart */}
              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5 text-blue-400" />
                    <span>Performance Overview</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Views Growth</span>
                      <span className="text-sm font-medium text-green-400">+{recentGrowth}%</span>
                    </div>
                    <Progress value={75} className="h-2" />
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Engagement Rate</span>
                      <span className="text-sm font-medium text-blue-400">{engagementRate}%</span>
                    </div>
                    <Progress value={parseInt(engagementRate)} className="h-2" />
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Video Completion</span>
                      <span className="text-sm font-medium text-purple-400">82%</span>
                    </div>
                    <Progress value={82} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              {/* Top Performing Video */}
              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="h-5 w-5 text-yellow-400" />
                    <span>Top Performer</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {topVideo ? (
                    <div className="space-y-4">
                      <div className="flex items-start space-x-4">
                        <div className="w-16 h-12 bg-gradient-to-br from-yellow-500/20 to-orange-600/20 rounded flex items-center justify-center flex-shrink-0">
                          <Play className="h-4 w-4 text-white/60" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-white truncate" data-testid="top-video-title">
                            {topVideo.title}
                          </h3>
                          <p className="text-sm text-gray-400">
                            {formatNumber(topVideo.views || 0)} views • {topVideo.platform}
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <div className="text-lg font-bold text-green-400">
                            {formatNumber(Math.floor((topVideo.views || 0) * 0.05))}
                          </div>
                          <div className="text-xs text-gray-400">Likes</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-blue-400">
                            {formatNumber(Math.floor((topVideo.views || 0) * 0.02))}
                          </div>
                          <div className="text-xs text-gray-400">Shares</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-purple-400">
                            {((Math.floor((topVideo.views || 0) * 0.05) + Math.floor((topVideo.views || 0) * 0.02)) / (topVideo.views || 1) * 100).toFixed(1)}%
                          </div>
                          <div className="text-xs text-gray-400">Engagement</div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Video className="h-12 w-12 text-gray-500 mx-auto mb-3" />
                      <p className="text-gray-400">No completed videos yet</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="videos" className="space-y-6">
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle>Video Performance</CardTitle>
              </CardHeader>
              <CardContent>
                {completedVideos.length > 0 ? (
                  <div className="space-y-4">
                    {completedVideos.slice(0, 10).map((video: any, index: number) => (
                      <div 
                        key={video.id} 
                        className="flex items-center space-x-4 p-4 bg-dark-700 rounded-lg"
                        data-testid={`analytics-video-${index}`}
                      >
                        <div className="flex-shrink-0">
                          <div className="w-16 h-12 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded flex items-center justify-center">
                            <Play className="h-4 w-4 text-white/60" />
                          </div>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-white truncate">
                            {video.title}
                          </h3>
                          <div className="flex items-center space-x-4 mt-1">
                            <span className="text-xs text-gray-400">
                              {video.duration}s
                            </span>
                            <Badge variant="outline" className="text-xs">
                              {video.platform}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-400">
                            {formatNumber(video.views || 0)}
                          </div>
                          <div className="text-xs text-gray-400">views</div>
                        </div>
                        
                        <div className="text-right">
                          <div className="text-sm font-medium text-blue-400">
                            {((Math.floor((video.views || 0) * 0.05) + Math.floor((video.views || 0) * 0.02)) / (video.views || 1) * 100).toFixed(1)}%
                          </div>
                          <div className="text-xs text-gray-400">engagement</div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Video className="h-16 w-16 text-gray-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No videos to analyze</h3>
                    <p className="text-gray-400">Create and publish videos to see analytics</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="platforms" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>TikTok</span>
                    <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="text-2xl font-bold text-pink-400" data-testid="tiktok-views">
                        {formatNumber(platformBreakdown.tiktok)}
                      </div>
                      <div className="text-sm text-gray-400">Total Views</div>
                    </div>
                    <Progress 
                      value={(platformBreakdown.tiktok / totalUserViews) * 100} 
                      className="h-2" 
                    />
                    <div className="text-xs text-gray-400">
                      {((platformBreakdown.tiktok / totalUserViews) * 100).toFixed(1)}% of total views
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Instagram</span>
                    <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="text-2xl font-bold text-purple-400" data-testid="instagram-views">
                        {formatNumber(platformBreakdown.instagram)}
                      </div>
                      <div className="text-sm text-gray-400">Total Views</div>
                    </div>
                    <Progress 
                      value={(platformBreakdown.instagram / totalUserViews) * 100} 
                      className="h-2" 
                    />
                    <div className="text-xs text-gray-400">
                      {((platformBreakdown.instagram / totalUserViews) * 100).toFixed(1)}% of total views
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>YouTube</span>
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="text-2xl font-bold text-red-400" data-testid="youtube-views">
                        {formatNumber(platformBreakdown.youtube)}
                      </div>
                      <div className="text-sm text-gray-400">Total Views</div>
                    </div>
                    <Progress 
                      value={(platformBreakdown.youtube / totalUserViews) * 100} 
                      className="h-2" 
                    />
                    <div className="text-xs text-gray-400">
                      {((platformBreakdown.youtube / totalUserViews) * 100).toFixed(1)}% of total views
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Zap className="h-5 w-5 text-yellow-400" />
                    <span>AI Recommendations</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                      <h3 className="font-medium text-blue-400 mb-2">Optimal Posting Time</h3>
                      <p className="text-sm text-gray-300">
                        Your audience is most active between 6-8 PM EST. Schedule posts during this window for maximum engagement.
                      </p>
                    </div>
                    
                    <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <h3 className="font-medium text-green-400 mb-2">Content Strategy</h3>
                      <p className="text-sm text-gray-300">
                        Videos about space and technology perform 40% better than average. Consider creating more content in these niches.
                      </p>
                    </div>
                    
                    <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                      <h3 className="font-medium text-purple-400 mb-2">Voice Performance</h3>
                      <p className="text-sm text-gray-300">
                        The "Sarah - Seductive" voice generates 25% higher engagement rates compared to other voices.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-green-400" />
                    <span>Growth Opportunities</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
                      <div>
                        <div className="font-medium">Cross-platform posting</div>
                        <div className="text-xs text-gray-400">Expand reach by 60%</div>
                      </div>
                      <Badge className="bg-green-500/10 text-green-400">High Impact</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
                      <div>
                        <div className="font-medium">Longer video formats</div>
                        <div className="text-xs text-gray-400">Increase watch time</div>
                      </div>
                      <Badge className="bg-blue-500/10 text-blue-400">Medium Impact</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
                      <div>
                        <div className="font-medium">Series content</div>
                        <div className="text-xs text-gray-400">Build audience retention</div>
                      </div>
                      <Badge className="bg-yellow-500/10 text-yellow-400">Growing Trend</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-dark-700 rounded-lg">
                      <div>
                        <div className="font-medium">Interactive elements</div>
                        <div className="text-xs text-gray-400">Boost engagement</div>
                      </div>
                      <Badge className="bg-purple-500/10 text-purple-400">Experimental</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
