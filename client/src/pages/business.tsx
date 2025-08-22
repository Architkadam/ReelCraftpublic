import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Rocket, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Shield, 
  Zap,
  Globe,
  BarChart3,
  Settings,
  Crown,
  Star,
  CheckCircle,
  ArrowRight,
  Target,
  Briefcase,
  Award,
  Clock,
  Headphones,
  Database
} from "lucide-react";
import { Link } from "wouter";

export default function Business() {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });

  const enterpriseFeatures = [
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "SOC2 compliant with advanced encryption and audit trails",
      included: true
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Multi-user accounts with role-based permissions",
      included: true
    },
    {
      icon: Database,
      title: "Custom AI Models",
      description: "Train AI on your brand voice and visual style",
      included: true
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Detailed ROI tracking and audience insights",
      included: true
    },
    {
      icon: Globe,
      title: "White-label Solution",
      description: "Rebrand the platform with your company identity",
      included: true
    },
    {
      icon: Headphones,
      title: "Dedicated Support",
      description: "24/7 priority support with dedicated account manager",
      included: true
    }
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "$49",
      period: "/month",
      description: "Perfect for small businesses getting started",
      features: [
        "50 AI videos per month",
        "Standard AI voices",
        "HD video quality",
        "Basic analytics",
        "Email support"
      ],
      popular: false,
      cta: "Start Free Trial"
    },
    {
      name: "Professional",
      price: "$149",
      period: "/month",
      description: "Ideal for growing businesses and agencies",
      features: [
        "200 AI videos per month",
        "Premium AI voices",
        "4K video quality",
        "Advanced analytics",
        "Custom branding",
        "Priority support"
      ],
      popular: true,
      cta: "Start Free Trial"
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "Tailored solutions for large organizations",
      features: [
        "Unlimited AI videos",
        "Custom AI voice cloning",
        "White-label platform",
        "Dedicated account manager",
        "Custom integrations",
        "SLA guarantee"
      ],
      popular: false,
      cta: "Contact Sales"
    }
  ];

  const affiliateProgram = {
    commission: 20,
    cookieDuration: "Lifetime",
    topEarning: "$10,247",
    totalAffiliates: 1250,
    avgMonthlyEarning: "$1,890"
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, send to backend API
    console.log("Contact form submitted:", contactForm);
  };

  return (
    <div className="pt-16 min-h-screen" data-testid="business-page">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-fade-in-up">
            <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 mb-6">
              <Crown className="h-4 w-4 mr-2" />
              Enterprise Ready
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              <span className="gradient-text">AI Avatars</span><br />
              for Business
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto">
              Scale your content marketing with enterprise-grade AI video generation. 
              Create hundreds of professional videos daily, automatically.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
              <Button className="btn-primary w-full sm:w-auto text-lg px-8 py-4" data-testid="button-schedule-demo">
                <Rocket className="h-5 w-5 mr-2" />
                Schedule Demo
              </Button>
              <Button variant="outline" className="w-full sm:w-auto text-lg px-8 py-4 border-dark-600 hover:border-blue-500" data-testid="button-view-pricing">
                <DollarSign className="h-5 w-5 mr-2" />
                View Pricing
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-dark-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-black text-blue-400 mb-2" data-testid="stat-enterprise-clients">
                500+
              </div>
              <div className="text-sm text-gray-400">Enterprise Clients</div>
            </div>
            <div>
              <div className="text-4xl font-black text-green-400 mb-2" data-testid="stat-videos-generated">
                2.5M+
              </div>
              <div className="text-sm text-gray-400">Videos Generated</div>
            </div>
            <div>
              <div className="text-4xl font-black text-purple-400 mb-2" data-testid="stat-time-saved">
                95%
              </div>
              <div className="text-sm text-gray-400">Time Saved</div>
            </div>
            <div>
              <div className="text-4xl font-black text-pink-400 mb-2" data-testid="stat-roi-increase">
                340%
              </div>
              <div className="text-sm text-gray-400">ROI Increase</div>
            </div>
          </div>
        </div>
      </section>

      <Tabs defaultValue="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <TabsList className="grid w-full grid-cols-4 bg-dark-800 border-dark-600">
          <TabsTrigger value="features" data-testid="tab-features">Features</TabsTrigger>
          <TabsTrigger value="pricing" data-testid="tab-pricing">Pricing</TabsTrigger>
          <TabsTrigger value="affiliate" data-testid="tab-affiliate">Affiliate</TabsTrigger>
          <TabsTrigger value="contact" data-testid="tab-contact">Contact</TabsTrigger>
        </TabsList>

        <TabsContent value="features" className="space-y-16 mt-16">
          {/* Enterprise Features */}
          <div>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                Enterprise-Grade <span className="gradient-text">Features</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Everything you need to scale video content creation across your organization
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {enterpriseFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className="feature-card" data-testid={`enterprise-feature-${index}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-bold">{feature.title}</h3>
                            <CheckCircle className="h-5 w-5 text-green-400" />
                          </div>
                          <p className="text-gray-300 text-sm">{feature.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Use Cases */}
          <div className="bg-dark-800 rounded-2xl p-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Perfect for Every Industry</h2>
              <p className="text-gray-300">See how businesses across industries leverage AI video generation</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-dark-700 rounded-xl">
                <Briefcase className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">E-commerce</h3>
                <p className="text-sm text-gray-400">Product demos, reviews, and promotional content</p>
              </div>
              
              <div className="text-center p-6 bg-dark-700 rounded-xl">
                <Users className="h-12 w-12 text-green-400 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">SaaS</h3>
                <p className="text-sm text-gray-400">Feature tutorials, onboarding, and customer success</p>
              </div>
              
              <div className="text-center p-6 bg-dark-700 rounded-xl">
                <Target className="h-12 w-12 text-purple-400 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Marketing Agencies</h3>
                <p className="text-sm text-gray-400">Client campaigns, social media content, and ads</p>
              </div>
              
              <div className="text-center p-6 bg-dark-700 rounded-xl">
                <Award className="h-12 w-12 text-pink-400 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Education</h3>
                <p className="text-sm text-gray-400">Course content, training materials, and tutorials</p>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="pricing" className="space-y-16 mt-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Choose Your <span className="gradient-text">Plan</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Flexible pricing that scales with your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card 
                key={index} 
                className={`relative ${plan.popular ? 'ring-2 ring-blue-500 scale-105' : ''} feature-card`}
                data-testid={`pricing-plan-${index}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-blue-500 text-white px-4 py-1">
                      <Star className="h-3 w-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardContent className="p-8">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <div className="mb-4">
                      <span className="text-4xl font-black">{plan.price}</span>
                      <span className="text-gray-400">{plan.period}</span>
                    </div>
                    <p className="text-gray-300 text-sm">{plan.description}</p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    className={`w-full ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}
                    data-testid={`button-${plan.name.toLowerCase()}-plan`}
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Enterprise Contact */}
          <div className="text-center bg-dark-800 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Need a Custom Solution?</h3>
            <p className="text-gray-300 mb-6">
              Contact our enterprise team for volume discounts and custom features
            </p>
            <Button className="btn-primary" data-testid="button-enterprise-contact">
              <Briefcase className="h-4 w-4 mr-2" />
              Contact Enterprise Sales
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="affiliate" className="space-y-16 mt-16">
          {/* Affiliate Hero */}
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-4">
              <span className="gradient-text">Affiliate Program</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Earn {affiliateProgram.commission}% lifetime commission on every customer you refer
            </p>
          </div>

          {/* Affiliate Stats */}
          <div className="grid md:grid-cols-4 gap-8 text-center mb-16">
            <Card className="stats-card">
              <CardContent className="p-6">
                <DollarSign className="h-8 w-8 text-green-400 mx-auto mb-3" />
                <div className="text-2xl font-bold text-green-400 mb-1" data-testid="affiliate-commission">
                  {affiliateProgram.commission}%
                </div>
                <div className="text-sm text-gray-400">Commission Rate</div>
              </CardContent>
            </Card>

            <Card className="stats-card">
              <CardContent className="p-6">
                <Clock className="h-8 w-8 text-blue-400 mx-auto mb-3" />
                <div className="text-2xl font-bold text-blue-400 mb-1" data-testid="affiliate-duration">
                  {affiliateProgram.cookieDuration}
                </div>
                <div className="text-sm text-gray-400">Cookie Duration</div>
              </CardContent>
            </Card>

            <Card className="stats-card">
              <CardContent className="p-6">
                <TrendingUp className="h-8 w-8 text-purple-400 mx-auto mb-3" />
                <div className="text-2xl font-bold text-purple-400 mb-1" data-testid="affiliate-top-earning">
                  ${affiliateProgram.topEarning}
                </div>
                <div className="text-sm text-gray-400">Top Monthly Earning</div>
              </CardContent>
            </Card>

            <Card className="stats-card">
              <CardContent className="p-6">
                <Users className="h-8 w-8 text-pink-400 mx-auto mb-3" />
                <div className="text-2xl font-bold text-pink-400 mb-1" data-testid="affiliate-count">
                  {affiliateProgram.totalAffiliates.toLocaleString()}+
                </div>
                <div className="text-sm text-gray-400">Active Affiliates</div>
              </CardContent>
            </Card>
          </div>

          {/* Affiliate Benefits */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle>Why Join Our Program?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-medium">Lifetime Recurring Commission</div>
                    <div className="text-sm text-gray-400">Earn 20% on every payment, forever</div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-medium">High Converting Product</div>
                    <div className="text-sm text-gray-400">15% conversion rate with proven demand</div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-medium">Marketing Materials</div>
                    <div className="text-sm text-gray-400">Landing pages, email templates, and assets</div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-medium">Real-time Analytics</div>
                    <div className="text-sm text-gray-400">Track clicks, conversions, and earnings</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect">
              <CardHeader>
                <CardTitle>Success Story</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gradient-to-r from-blue-500/10 to-purple-600/10 rounded-lg p-6 border border-blue-500/20">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <Crown className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold">Sarah M.</div>
                      <div className="text-sm text-gray-400">Top Affiliate Partner</div>
                    </div>
                  </div>
                  <blockquote className="text-gray-300 italic mb-4">
                    "I started promoting Faceless AI 6 months ago and now earn over $10K monthly in passive income. 
                    The product sells itself!"
                  </blockquote>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-green-400 font-medium">Monthly Earnings: $10,247</span>
                    <span className="text-blue-400">42 Active Referrals</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <div className="text-center bg-dark-800 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Earning?</h3>
            <p className="text-gray-300 mb-6">
              Join {affiliateProgram.totalAffiliates.toLocaleString()}+ affiliates earning an average of ${affiliateProgram.avgMonthlyEarning}/month
            </p>
            <Button className="btn-primary text-lg px-8 py-4" data-testid="button-join-affiliate">
              <ArrowRight className="h-5 w-5 mr-2" />
              Join Affiliate Program
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="contact" className="space-y-16 mt-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                Get in <span className="gradient-text">Touch</span>
              </h2>
              <p className="text-xl text-gray-300">
                Ready to transform your business with AI video generation? Let's talk.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle>Send us a Message</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleContactSubmit} className="space-y-6" data-testid="contact-form">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                        <Input
                          value={contactForm.name}
                          onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                          className="form-input"
                          required
                          data-testid="input-name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                        <Input
                          type="email"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                          className="form-input"
                          required
                          data-testid="input-email"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Company</label>
                      <Input
                        value={contactForm.company}
                        onChange={(e) => setContactForm({...contactForm, company: e.target.value})}
                        className="form-input"
                        data-testid="input-company"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                      <Textarea
                        value={contactForm.message}
                        onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                        className="form-input h-32 resize-none"
                        required
                        data-testid="input-message"
                      />
                    </div>
                    
                    <Button type="submit" className="w-full btn-primary" data-testid="button-send-message">
                      <ArrowRight className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <div className="space-y-8">
                <Card className="glass-effect">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                        <Rocket className="h-6 w-6 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Schedule a Demo</h3>
                        <p className="text-sm text-gray-400">See the platform in action</p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full border-blue-500/20 hover:border-blue-500" data-testid="button-schedule-demo-contact">
                      Book 30-min Demo
                    </Button>
                  </CardContent>
                </Card>

                <Card className="glass-effect">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                        <Headphones className="h-6 w-6 text-green-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold">24/7 Support</h3>
                        <p className="text-sm text-gray-400">Get help when you need it</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-300">
                      Our support team is available around the clock to help with any questions or issues.
                    </p>
                  </CardContent>
                </Card>

                <Card className="glass-effect">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                        <Shield className="h-6 w-6 text-purple-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Enterprise Security</h3>
                        <p className="text-sm text-gray-400">SOC2 compliant infrastructure</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-300">
                      Your data is protected with enterprise-grade security and compliance standards.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Final CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-dark-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Scale Your Video Content?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join hundreds of businesses already using AI to create viral content at scale
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-primary text-lg px-8 py-4" data-testid="button-start-trial-final">
              <Rocket className="h-5 w-5 mr-2" />
              Start Free Trial
            </Button>
            <Button variant="outline" className="text-lg px-8 py-4 border-dark-600 hover:border-blue-500" data-testid="button-contact-sales-final">
              <Briefcase className="h-5 w-5 mr-2" />
              Contact Sales
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
