import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import StatsCounter from "@/components/stats-counter";
import ResultsShowcase from "@/components/results-showcase";
import { 
  Sparkles, 
  Video, 
  Mic, 
  Bot, 
  Camera, 
  Share2, 
  BarChart3,
  Settings,
  Coffee,
  TrendingUp,
  Rocket,
  Play,
  CheckCircle,
  ArrowRight
} from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: Video,
      title: "Google Veo 3 Integration",
      description: "8-second cinematic quality videos with native audio generation and physics simulation",
      gradient: "from-orange-500 to-orange-600"
    },
    {
      icon: Mic,
      title: "Seductive AI Voices",
      description: "Multiple professional female voices with customizable accents, pitch, and emotion",
      gradient: "from-teal-500 to-teal-600"
    },
    {
      icon: Bot,
      title: "AI Script Generation",
      description: "Automatically generates engaging scripts for any topic with viral optimization",
      gradient: "from-amber-500 to-amber-600"
    },
    {
      icon: Camera,
      title: "Camera Controls",
      description: "Direct control over camera angles, movement, and perspectives for cinematic shots",
      gradient: "from-red-500 to-red-600"
    },
    {
      icon: Share2,
      title: "Auto-Posting",
      description: "Automatic posting to TikTok, Instagram Reels, and YouTube Shorts with optimal timing",
      gradient: "from-orange-400 to-red-500"
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Track performance metrics, view counts, and optimization suggestions",
      gradient: "from-teal-600 to-teal-700"
    }
  ];

  const workflowSteps = [
    {
      icon: Settings,
      title: "Set It",
      description: "Configure your content preferences, voice selection, and posting schedule once",
      color: "text-orange-400"
    },
    {
      icon: Coffee,
      title: "Forget It", 
      description: "Our AI handles everything automatically - writing, generating, and posting your videos",
      color: "text-teal-400"
    },
    {
      icon: TrendingUp,
      title: "Watch It Grow",
      description: "Monitor your growing follower count and viral videos from our analytics dashboard",
      color: "text-amber-400"
    }
  ];

  return (
    <div className="pt-16 min-h-screen" data-testid="home-page">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              <span className="gradient-text">Faceless!</span>
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white">
              Create Faceless Accounts in <br />
              <span className="text-orange-400">One Click</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Use AI to automatically create and post custom videos daily with Google Veo 3 technology
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
              <Link href="/create">
                <Button className="btn-primary w-full sm:w-auto text-lg px-8 py-4" data-testid="button-start-creating">
                  <Sparkles className="h-5 w-5 mr-2" />
                  Start Creating
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="outline" className="w-full sm:w-auto text-lg px-8 py-4 border-dark-600 hover:border-orange-500" data-testid="button-view-dashboard">
                  <Play className="h-5 w-5 mr-2" />
                  View Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Results Showcase */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-dark-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-white">We Get</span>{' '}
              <span className="bg-gradient-to-r from-teal-400 to-orange-500 bg-clip-text text-transparent">Views</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Check out these results from some of our autopilot faceless creators
            </p>
          </div>
          
          <StatsCounter />
          <ResultsShowcase />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Run Your Channels on{' '}
              <span className="gradient-text">Autopilot</span> with AI
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Your own personal content creation team—creating, posting, and growing your channels effortlessly 24/7.
            </p>
          </div>
          
          {/* Workflow Steps */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {workflowSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="text-center">
                  <div className={`w-16 h-16 bg-gradient-to-r ${features[index]?.gradient || 'from-blue-500 to-purple-600'} rounded-full flex items-center justify-center mx-auto mb-6`}>
                    <Icon className="text-2xl text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-gray-300">{step.description}</p>
                </div>
              );
            })}
          </div>
          
          {/* Advanced Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="feature-card" data-testid={`feature-${index}`}>
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 bg-gradient-to-r ${feature.gradient} rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-gray-300 text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Business Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-dark-800">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">AI Avatars</span> for Business
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Our AI Agents will write, edit, and post videos everyday for your business
          </p>
          
          <Link href="/business">
            <Button className="bg-gradient-to-r from-teal-500 to-orange-600 hover:from-teal-600 hover:to-orange-700 px-8 py-4 rounded-lg font-bold text-lg mb-16" data-testid="button-grow-business">
              <Rocket className="h-5 w-5 mr-2" />
              GROW YOUR BUSINESS
            </Button>
          </Link>
          
          {/* Affiliate Section */}
          <Card className="glass-effect max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Earn 20% Lifetime Commission</h3>
              <p className="text-gray-300 mb-6">
                Earn 20% lifetime commission of every sale made by users you refer to our platform—every month, for as long as they stay subscribed.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-400 mb-2">20%</div>
                  <div className="text-sm text-gray-400">Commission Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-400 mb-2">Lifetime</div>
                  <div className="text-sm text-gray-400">Recurring Revenue</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-400 mb-2">$10K+</div>
                  <div className="text-sm text-gray-400">Top Affiliate Earned</div>
                </div>
              </div>
              
              <p className="text-sm text-gray-400 mb-6">
                Join our affiliate program and earn commissions for every new user who signs up. One of our affiliates has already earned over $10K, and you can too!
              </p>
              
              <Button className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 px-6 py-3 rounded-lg font-semibold" data-testid="button-start-earning">
                <ArrowRight className="h-4 w-4 mr-2" />
                Start Earning Today
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Go Viral?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of creators making viral content with AI
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/create">
              <Button className="btn-primary text-lg px-8 py-4" data-testid="button-get-started-footer">
                <Sparkles className="h-5 w-5 mr-2" />
                Get Started Free
              </Button>
            </Link>
            <Link href="/analytics">
              <Button variant="outline" className="text-lg px-8 py-4 border-dark-600 hover:border-orange-500" data-testid="button-see-analytics">
                <BarChart3 className="h-5 w-5 mr-2" />
                See Analytics
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
