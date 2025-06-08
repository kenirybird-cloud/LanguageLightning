import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  Users, 
  Target, 
  BarChart3, 
  Mail, 
  Share2, 
  Globe, 
  BookOpen,
  GraduationCap,
  Building2,
  Copy,
  ExternalLink,
  Download,
  CheckCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface MarketingCampaign {
  id: string;
  name: string;
  target: "educators" | "students" | "institutions" | "parents";
  status: "draft" | "active" | "paused" | "completed";
  budget: number;
  reach: number;
  conversions: number;
  roi: number;
}

interface TestingScenario {
  id: string;
  name: string;
  description: string;
  target_audience: string;
  success_metrics: string[];
  status: "planned" | "running" | "completed";
  results?: {
    completion_rate: number;
    user_satisfaction: number;
    feature_usage: number;
  };
}

export function MarketingDashboard() {
  const { toast } = useToast();
  const [campaigns, setCampaigns] = useState<MarketingCampaign[]>([]);
  const [testScenarios, setTestScenarios] = useState<TestingScenario[]>([]);
  const [socialPosts, setSocialPosts] = useState<string[]>([]);

  useEffect(() => {
    // Initialize marketing campaigns
    const initialCampaigns: MarketingCampaign[] = [
      {
        id: "educators_outreach",
        name: "Educator Professional Development",
        target: "educators",
        status: "active",
        budget: 5000,
        reach: 12500,
        conversions: 78,
        roi: 156
      },
      {
        id: "student_engagement",
        name: "Student Career Discovery",
        target: "students",
        status: "active",
        budget: 3000,
        reach: 8900,
        conversions: 145,
        roi: 183
      },
      {
        id: "institutional_sales",
        name: "School District Partnerships",
        target: "institutions",
        status: "draft",
        budget: 10000,
        reach: 0,
        conversions: 0,
        roi: 0
      }
    ];

    const initialTests: TestingScenario[] = [
      {
        id: "educator_workflow",
        name: "Classroom Integration Test",
        description: "Test how educators integrate the platform into existing curriculum",
        target_audience: "High school career counselors and environmental science teachers",
        success_metrics: ["Time to first student assignment", "Student engagement rate", "Educator satisfaction"],
        status: "completed",
        results: {
          completion_rate: 87,
          user_satisfaction: 92,
          feature_usage: 78
        }
      },
      {
        id: "student_journey",
        name: "Student Self-Discovery Path",
        description: "Evaluate student experience completing career exploration independently",
        target_audience: "Ages 16-18, diverse backgrounds, various tech comfort levels",
        success_metrics: ["Completion rate", "Time spent per stage", "Achievement unlock rate"],
        status: "running",
        results: {
          completion_rate: 71,
          user_satisfaction: 85,
          feature_usage: 82
        }
      },
      {
        id: "accessibility_test",
        name: "Accessibility & Inclusivity",
        description: "Ensure platform works for students with disabilities and different learning styles",
        target_audience: "Students with visual, hearing, or learning differences",
        success_metrics: ["Screen reader compatibility", "Navigation ease", "Content comprehension"],
        status: "planned"
      }
    ];

    setCampaigns(initialCampaigns);
    setTestScenarios(initialTests);

    // Generate social media content
    const posts = [
      "🌱 Did you know that green jobs are expected to grow by 24% by 2030? Help your students discover sustainable career paths with our interactive exploration platform. #GreenCareers #Education",
      "🎯 New research shows students are 3x more likely to pursue environmental careers when they have early exposure to green career options. Start the conversation today!",
      "📚 Educators: Get ready-made curriculum resources that align with environmental science and career readiness standards. Free trial available for teachers!",
      "💚 From renewable energy to sustainable agriculture - explore 15+ green career themes with hands-on activities and real-world connections.",
      "🏆 Students earn achievement badges as they discover their path to making a positive environmental impact through their future careers."
    ];

    setSocialPosts(posts);
  }, []);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copied to clipboard",
        description: "Social media post ready to share!"
      });
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Please manually copy the text.",
        variant: "destructive"
      });
    }
  };

  const exportMarketingKit = () => {
    const marketingKit = {
      brand_guidelines: {
        primary_colors: ["#065f46", "#059669", "#10b981"],
        fonts: ["Inter", "system-ui"],
        voice_tone: "Professional, encouraging, environmentally conscious"
      },
      target_audiences: {
        educators: {
          pain_points: ["Limited career readiness resources", "Need for environmental education", "Time constraints"],
          messaging: "Ready-made curriculum that engages students in green career exploration",
          channels: ["Professional development workshops", "Education conferences", "Teacher networks"]
        },
        students: {
          pain_points: ["Career uncertainty", "Climate anxiety", "Limited exposure to green careers"],
          messaging: "Discover how your passions can create positive environmental impact",
          channels: ["Social media", "School guidance offices", "Environmental clubs"]
        },
        institutions: {
          pain_points: ["Budget constraints", "Need for measurable outcomes", "Compliance requirements"],
          messaging: "Comprehensive solution with built-in assessment and reporting",
          channels: ["Sales outreach", "Education trade publications", "Conference presentations"]
        }
      },
      content_calendar: campaigns,
      social_posts: socialPosts,
      testing_framework: testScenarios
    };

    const blob = new Blob([JSON.stringify(marketingKit, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'marketing-kit.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": case "running": case "completed":
        return "bg-green-100 text-green-800 border-green-300";
      case "draft": case "planned":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "paused":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  return (
    <div className="space-y-6">
      {/* Marketing Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="forest-border-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 forest-text-500" />
              <span className="font-medium">Total Reach</span>
            </div>
            <div className="text-2xl font-bold forest-text-600">
              {campaigns.reduce((sum, c) => sum + c.reach, 0).toLocaleString()}
            </div>
          </CardContent>
        </Card>

        <Card className="forest-border-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 forest-text-500" />
              <span className="font-medium">Conversions</span>
            </div>
            <div className="text-2xl font-bold forest-text-600">
              {campaigns.reduce((sum, c) => sum + c.conversions, 0)}
            </div>
          </CardContent>
        </Card>

        <Card className="forest-border-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="w-5 h-5 forest-text-500" />
              <span className="font-medium">Avg ROI</span>
            </div>
            <div className="text-2xl font-bold forest-text-600">
              {Math.round(campaigns.reduce((sum, c) => sum + c.roi, 0) / campaigns.length)}%
            </div>
          </CardContent>
        </Card>

        <Card className="forest-border-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5 forest-text-500" />
              <span className="font-medium">Active Campaigns</span>
            </div>
            <div className="text-2xl font-bold forest-text-600">
              {campaigns.filter(c => c.status === "active").length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="campaigns" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="testing">User Testing</TabsTrigger>
          <TabsTrigger value="content">Content Strategy</TabsTrigger>
          <TabsTrigger value="analytics">Launch Metrics</TabsTrigger>
        </TabsList>

        <TabsContent value="campaigns">
          <Card className="forest-border-200">
            <CardHeader>
              <CardTitle>Marketing Campaigns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {campaigns.map(campaign => (
                  <div key={campaign.id} className="border forest-border-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium">{campaign.name}</h3>
                          <Badge className={getStatusColor(campaign.status)}>
                            {campaign.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>Target: {campaign.target}</span>
                          <span>Budget: ${campaign.budget.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-lg font-semibold forest-text-600">
                          {campaign.reach.toLocaleString()}
                        </div>
                        <div className="text-xs text-gray-500">Reach</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold forest-text-600">
                          {campaign.conversions}
                        </div>
                        <div className="text-xs text-gray-500">Conversions</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold forest-text-600">
                          {campaign.roi}%
                        </div>
                        <div className="text-xs text-gray-500">ROI</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="testing">
          <Card className="forest-border-200">
            <CardHeader>
              <CardTitle>User Testing Scenarios</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {testScenarios.map(test => (
                  <div key={test.id} className="border forest-border-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-medium">{test.name}</h3>
                          <Badge className={getStatusColor(test.status)}>
                            {test.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{test.description}</p>
                        <p className="text-xs text-gray-500 mb-2">
                          Target: {test.target_audience}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {test.success_metrics.map((metric, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {metric}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    {test.results && (
                      <div className="grid grid-cols-3 gap-4 mt-3 pt-3 border-t forest-border-200">
                        <div>
                          <div className="text-sm font-medium mb-1">Completion Rate</div>
                          <Progress value={test.results.completion_rate} className="h-2 mb-1" />
                          <div className="text-xs text-gray-500">{test.results.completion_rate}%</div>
                        </div>
                        <div>
                          <div className="text-sm font-medium mb-1">User Satisfaction</div>
                          <Progress value={test.results.user_satisfaction} className="h-2 mb-1" />
                          <div className="text-xs text-gray-500">{test.results.user_satisfaction}%</div>
                        </div>
                        <div>
                          <div className="text-sm font-medium mb-1">Feature Usage</div>
                          <Progress value={test.results.feature_usage} className="h-2 mb-1" />
                          <div className="text-xs text-gray-500">{test.results.feature_usage}%</div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content">
          <div className="space-y-4">
            <Card className="forest-border-200">
              <CardHeader>
                <CardTitle>Social Media Content</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {socialPosts.map((post, index) => (
                    <div key={index} className="border forest-border-200 rounded-lg p-3">
                      <div className="flex items-start justify-between">
                        <p className="text-sm flex-1 mr-3">{post}</p>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(post)}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="forest-border-200">
              <CardHeader>
                <CardTitle>Content Distribution Channels</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border forest-border-200 rounded-lg p-4">
                    <h3 className="font-medium mb-2 flex items-center gap-2">
                      <GraduationCap className="w-4 h-4" />
                      Education Channels
                    </h3>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• NCEA (National Career Education Association)</li>
                      <li>• ISTE (International Society for Technology in Education)</li>
                      <li>• State education department newsletters</li>
                      <li>• Teacher professional development workshops</li>
                    </ul>
                  </div>

                  <div className="border forest-border-200 rounded-lg p-4">
                    <h3 className="font-medium mb-2 flex items-center gap-2">
                      <Share2 className="w-4 h-4" />
                      Digital Marketing
                    </h3>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• LinkedIn (professional educators)</li>
                      <li>• Instagram (student engagement)</li>
                      <li>• YouTube (demo videos)</li>
                      <li>• Educational blogs and podcasts</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics">
          <Card className="forest-border-200">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Launch Readiness Metrics</CardTitle>
                <Button 
                  onClick={exportMarketingKit}
                  variant="outline"
                  className="forest-border-300"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Marketing Kit
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border forest-border-200 rounded-lg p-4">
                    <h3 className="font-medium mb-3">Pre-Launch Checklist</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm">Security audit completed</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm">User testing scenarios validated</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm">Content strategy defined</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm">Payment system tested</span>
                      </div>
                    </div>
                  </div>

                  <div className="border forest-border-200 rounded-lg p-4">
                    <h3 className="font-medium mb-3">Success Metrics</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>User acquisition target:</span>
                        <span className="font-medium">500 educators/month</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Conversion rate goal:</span>
                        <span className="font-medium">15%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Monthly recurring revenue:</span>
                        <span className="font-medium">$15,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Customer retention:</span>
                        <span className="font-medium">85%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}