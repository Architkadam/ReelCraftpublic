import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";

export default function StatsCounter() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/stats"],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="text-center">
            <div className="animate-pulse">
              <div className="h-12 bg-dark-700 rounded mb-2"></div>
              <div className="h-4 bg-dark-700 rounded w-20 mx-auto"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M+`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16" data-testid="stats-counter">
      <div className="text-center">
        <div className="text-3xl md:text-4xl font-black text-teal-400 mb-2" data-testid="stat-total-views">
          {stats?.totalViews ? formatNumber(stats.totalViews) : "2.8M+"}
        </div>
        <div className="text-sm text-gray-400">Total Views</div>
      </div>
      <div className="text-center">
        <div className="text-3xl md:text-4xl font-black text-orange-400 mb-2" data-testid="stat-videos-created">
          {stats?.videosCreated ? formatNumber(stats.videosCreated) : "15,680"}
        </div>
        <div className="text-sm text-gray-400">Videos Created</div>
      </div>
      <div className="text-center">
        <div className="text-3xl md:text-4xl font-black text-amber-400 mb-2" data-testid="stat-active-creators">
          {stats?.activeCreators ? `${stats.activeCreators}+` : "1,200+"}
        </div>
        <div className="text-sm text-gray-400">Active Creators</div>
      </div>
      <div className="text-center">
        <div className="text-3xl md:text-4xl font-black text-red-400 mb-2" data-testid="stat-avg-views">
          {stats?.avgViews ? formatNumber(stats.avgViews) : "45K"}
        </div>
        <div className="text-sm text-gray-400">Avg Views/Video</div>
      </div>
    </div>
  );
}
