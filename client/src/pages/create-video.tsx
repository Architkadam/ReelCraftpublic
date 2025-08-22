import VideoCreator from "@/components/video-creator";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Lightbulb, Zap, Target } from "lucide-react";

export default function CreateVideo() {
  const tips = [
    {
      icon: Lightbulb,
      title: "Use Specific Prompts",
      description: "The more detailed your prompt, the better the AI can understand your vision."
    },
    {
      icon: Zap,
      title: "Start with a Hook",
      description: "Begin your content with something that grabs attention in the first 3 seconds."
    },
    {
      icon: Target,
      title: "Know Your Platform",
      description: "Different aspect ratios work better for different social media platforms."
    }
  ];

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 min-h-screen" data-testid="create-video-page">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Create Your Video</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Transform your ideas into viral videos with our advanced AI technology
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Video Creator - Main Content */}
          <div className="lg:col-span-3">
            <VideoCreator />
          </div>

          {/* Tips Sidebar */}
          <div className="space-y-6">
            <Card className="glass-effect">
              <CardContent className="p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Sparkles className="h-5 w-5 text-yellow-400" />
                  <h3 className="font-semibold">Pro Tips</h3>
                </div>
                <div className="space-y-4">
                  {tips.map((tip, index) => {
                    const Icon = tip.icon;
                    return (
                      <div key={index} className="flex space-x-3" data-testid={`tip-${index}`}>
                        <div className="flex-shrink-0">
                          <Icon className="h-4 w-4 text-blue-400 mt-1" />
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-white mb-1">{tip.title}</h4>
                          <p className="text-xs text-gray-400">{tip.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Voice Samples */}
            <Card className="glass-effect">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Popular Voices</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-dark-700 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Sarah - Seductive</span>
                      <span className="text-xs text-green-400">Most Popular</span>
                    </div>
                    <p className="text-xs text-gray-400">Perfect for engaging viral content</p>
                  </div>
                  <div className="p-3 bg-dark-700 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Emma - Professional</span>
                      <span className="text-xs text-blue-400">Educational</span>
                    </div>
                    <p className="text-xs text-gray-400">Great for tutorials and explanations</p>
                  </div>
                  <div className="p-3 bg-dark-700 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Sofia - Sultry</span>
                      <span className="text-xs text-purple-400">Premium</span>
                    </div>
                    <p className="text-xs text-gray-400">Exotic French-accented narration</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
