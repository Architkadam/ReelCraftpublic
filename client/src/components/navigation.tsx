import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Video, BarChart3, Briefcase, Home, Sparkles } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/dashboard", label: "Dashboard", icon: Video },
    { path: "/create", label: "Create", icon: Sparkles },
    { path: "/analytics", label: "Analytics", icon: BarChart3 },
    { path: "/business", label: "Business", icon: Briefcase },
  ];

  return (
    <nav className="fixed top-0 w-full bg-dark-900/95 backdrop-blur-lg border-b border-dark-700 z-50" data-testid="navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/">
            <div className="flex items-center space-x-2 cursor-pointer" data-testid="logo">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-teal-500 rounded-lg flex items-center justify-center">
                <Video className="h-4 w-4 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">
                Faceless AI
              </span>
            </div>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            {navItems.slice(1).map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} href={item.path}>
                  <div className={cn(
                    "nav-link flex items-center space-x-2 px-3 py-2 rounded-lg transition-all",
                    location === item.path && "text-orange-400 bg-orange-500/10"
                  )} data-testid={`nav-${item.label.toLowerCase()}`}>
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" className="text-gray-300 hover:text-white" data-testid="button-login">
              Log In
            </Button>
            <Button className="btn-primary" data-testid="button-get-started">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
