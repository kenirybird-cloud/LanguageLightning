import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  Bell, 
  Mail, 
  Megaphone, 
  Calendar, 
  Gift, 
  Users, 
  Target,
  Send,
  Eye,
  Clock,
  TrendingUp,
  Award,
  ExternalLink,
  Copy,
  CheckCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Notification {
  id: string;
  type: "summit" | "offer" | "workshop" | "accreditation" | "update" | "achievement";
  title: string;
  message: string;
  targetAudience: "all" | "individual" | "educator" | "premium" | "new_users" | "active_users";
  priority: "low" | "medium" | "high" | "urgent";
  scheduledAt?: string;
  expiresAt?: string;
  ctaText?: string;
  ctaUrl?: string;
  status: "draft" | "scheduled" | "active" | "completed" | "cancelled";
  engagement: {
    sent: number;
    opened: number;
    clicked: number;
    converted: number;
  };
}

interface Campaign {
  id: string;
  name: string;
  type: "email" | "in_app" | "push" | "sms";
  template: string;
  audience: string[];
  schedule: "immediate" | "scheduled" | "trigger_based";
  scheduledTime?: string;
  trigger?: "signup" | "completion" | "inactivity" | "upgrade" | "anniversary";
  status: "draft" | "active" | "paused" | "completed";
}

export function UserEngagement() {
  const { toast } = useToast();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newNotification, setNewNotification] = useState<Partial<Notification>>({
    type: "offer",
    targetAudience: "all",
    priority: "medium",
    status: "draft"
  });

  useEffect(() => {
    // Initialize with sample notifications and campaigns
    const sampleNotifications: Notification[] = [
      {
        id: "summit_2025",
        type: "summit",
        title: "GUP-25 Summit Early Bird Registration",
        message: "Join 500+ sustainability professionals for 3 days of green career insights. Use code EARLY25 for 30% off!",
        targetAudience: "educator",
        priority: "high",
        scheduledAt: new Date(Date.now() + 86400000).toISOString(),
        expiresAt: new Date(Date.now() + 2592000000).toISOString(),
        ctaText: "Register Now",
        ctaUrl: "https://gup25summit.com/register",
        status: "scheduled",
        engagement: { sent: 0, opened: 0, clicked: 0, converted: 0 }
      },
      {
        id: "workshop_renewable",
        type: "workshop",
        title: "Free Workshop: Renewable Energy Careers",
        message: "Discover high-demand careers in solar, wind, and battery technology. Join our expert-led session next Tuesday.",
        targetAudience: "all",
        priority: "medium",
        ctaText: "Join Workshop",
        ctaUrl: "/workshops/renewable-energy",
        status: "active",
        engagement: { sent: 1250, opened: 892, clicked: 234, converted: 67 }
      },
      {
        id: "accreditation_launch",
        type: "accreditation",
        title: "New Certification Program Available",
        message: "Become a Certified Green Career Advisor with our new 6-week program. Limited spots available.",
        targetAudience: "educator",
        priority: "high",
        ctaText: "Learn More",
        ctaUrl: "/certification",
        status: "active",
        engagement: { sent: 450, opened: 387, clicked: 123, converted: 34 }
      }
    ];

    const sampleCampaigns: Campaign[] = [
      {
        id: "onboarding_sequence",
        name: "New User Onboarding",
        type: "email",
        template: "welcome_series",
        audience: ["new_users"],
        schedule: "trigger_based",
        trigger: "signup",
        status: "active"
      },
      {
        id: "re_engagement",
        name: "Re-engagement Campaign",
        type: "in_app",
        template: "comeback_offer",
        audience: ["inactive_users"],
        schedule: "trigger_based",
        trigger: "inactivity",
        status: "active"
      },
      {
        id: "premium_upgrade",
        name: "Premium Upgrade Promotion",
        type: "email",
        template: "upgrade_offer",
        audience: ["educator"],
        schedule: "scheduled",
        scheduledTime: new Date(Date.now() + 604800000).toISOString(),
        status: "draft"
      }
    ];

    setNotifications(sampleNotifications);
    setCampaigns(sampleCampaigns);
  }, []);

  const createNotification = () => {
    if (!newNotification.title || !newNotification.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in title and message.",
        variant: "destructive"
      });
      return;
    }

    const notification: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      type: newNotification.type as Notification['type'],
      title: newNotification.title,
      message: newNotification.message,
      targetAudience: newNotification.targetAudience as Notification['targetAudience'],
      priority: newNotification.priority as Notification['priority'],
      scheduledAt: newNotification.scheduledAt,
      expiresAt: newNotification.expiresAt,
      ctaText: newNotification.ctaText,
      ctaUrl: newNotification.ctaUrl,
      status: "draft",
      engagement: { sent: 0, opened: 0, clicked: 0, converted: 0 }
    };

    setNotifications(prev => [notification, ...prev]);
    setNewNotification({
      type: "offer",
      targetAudience: "all",
      priority: "medium",
      status: "draft"
    });
    setShowCreateDialog(false);

    toast({
      title: "Notification Created",
      description: "Your notification has been saved as a draft."
    });
  };

  const activateNotification = (id: string) => {
    setNotifications(prev => prev.map(notif => 
      notif.id === id ? { ...notif, status: "active" as const } : notif
    ));
    toast({
      title: "Notification Activated",
      description: "Users will start receiving this notification."
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800 border-green-300";
      case "scheduled": return "bg-blue-100 text-blue-800 border-blue-300";
      case "draft": return "bg-gray-100 text-gray-800 border-gray-300";
      case "completed": return "bg-purple-100 text-purple-800 border-purple-300";
      case "cancelled": return "bg-red-100 text-red-800 border-red-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": return "bg-red-100 text-red-800 border-red-300";
      case "high": return "bg-orange-100 text-orange-800 border-orange-300";
      case "medium": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "low": return "bg-green-100 text-green-800 border-green-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "summit": return <Calendar className="w-4 h-4" />;
      case "offer": return <Gift className="w-4 h-4" />;
      case "workshop": return <Users className="w-4 h-4" />;
      case "accreditation": return <Award className="w-4 h-4" />;
      case "update": return <Bell className="w-4 h-4" />;
      case "achievement": return <TrendingUp className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const copyNotificationUrl = (notification: Notification) => {
    if (notification.ctaUrl) {
      navigator.clipboard.writeText(notification.ctaUrl);
      toast({
        title: "URL Copied",
        description: "Link copied to clipboard."
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Engagement Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="forest-border-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Send className="w-5 h-5 forest-text-500" />
              <span className="font-medium">Messages Sent</span>
            </div>
            <div className="text-2xl font-bold forest-text-600">
              {notifications.reduce((sum, n) => sum + n.engagement.sent, 0).toLocaleString()}
            </div>
          </CardContent>
        </Card>

        <Card className="forest-border-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Eye className="w-5 h-5 forest-text-500" />
              <span className="font-medium">Open Rate</span>
            </div>
            <div className="text-2xl font-bold forest-text-600">
              {Math.round(
                (notifications.reduce((sum, n) => sum + n.engagement.opened, 0) /
                Math.max(notifications.reduce((sum, n) => sum + n.engagement.sent, 0), 1)) * 100
              )}%
            </div>
          </CardContent>
        </Card>

        <Card className="forest-border-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 forest-text-500" />
              <span className="font-medium">Click Rate</span>
            </div>
            <div className="text-2xl font-bold forest-text-600">
              {Math.round(
                (notifications.reduce((sum, n) => sum + n.engagement.clicked, 0) /
                Math.max(notifications.reduce((sum, n) => sum + n.engagement.opened, 0), 1)) * 100
              )}%
            </div>
          </CardContent>
        </Card>

        <Card className="forest-border-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 forest-text-500" />
              <span className="font-medium">Conversions</span>
            </div>
            <div className="text-2xl font-bold forest-text-600">
              {notifications.reduce((sum, n) => sum + n.engagement.converted, 0)}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="notifications" className="w-full">
        <div className="flex items-center justify-between mb-4">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
          </TabsList>
          <Button 
            onClick={() => setShowCreateDialog(true)}
            className="forest-bg-500 hover:forest-bg-600 text-white"
          >
            <Bell className="w-4 h-4 mr-2" />
            Create Notification
          </Button>
        </div>

        <TabsContent value="notifications">
          <div className="space-y-4">
            {notifications.map(notification => (
              <Card key={notification.id} className="forest-border-200">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getTypeIcon(notification.type)}
                        <CardTitle className="text-lg">{notification.title}</CardTitle>
                        <Badge className={getStatusColor(notification.status)}>
                          {notification.status}
                        </Badge>
                        <Badge className={getPriorityColor(notification.priority)}>
                          {notification.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>Target: {notification.targetAudience}</span>
                        {notification.scheduledAt && (
                          <span>Scheduled: {new Date(notification.scheduledAt).toLocaleString()}</span>
                        )}
                        {notification.expiresAt && (
                          <span>Expires: {new Date(notification.expiresAt).toLocaleString()}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {notification.status === "draft" && (
                        <Button
                          size="sm"
                          onClick={() => activateNotification(notification.id)}
                          className="forest-bg-500 hover:forest-bg-600 text-white"
                        >
                          Activate
                        </Button>
                      )}
                      {notification.ctaUrl && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyNotificationUrl(notification)}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-lg font-semibold forest-text-600">
                        {notification.engagement.sent}
                      </div>
                      <div className="text-xs text-gray-500">Sent</div>
                    </div>
                    <div>
                      <div className="text-lg font-semibold forest-text-600">
                        {notification.engagement.opened}
                      </div>
                      <div className="text-xs text-gray-500">Opened</div>
                    </div>
                    <div>
                      <div className="text-lg font-semibold forest-text-600">
                        {notification.engagement.clicked}
                      </div>
                      <div className="text-xs text-gray-500">Clicked</div>
                    </div>
                    <div>
                      <div className="text-lg font-semibold forest-text-600">
                        {notification.engagement.converted}
                      </div>
                      <div className="text-xs text-gray-500">Converted</div>
                    </div>
                  </div>
                  {notification.ctaText && notification.ctaUrl && (
                    <div className="mt-3 p-3 bg-gray-50 rounded border forest-border-200">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Call to Action:</span>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline" className="text-xs">
                            {notification.ctaText}
                          </Button>
                          <ExternalLink className="w-3 h-3 text-gray-400" />
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="campaigns">
          <Card className="forest-border-200">
            <CardHeader>
              <CardTitle>Automated Campaigns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {campaigns.map(campaign => (
                  <div key={campaign.id} className="border forest-border-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium">{campaign.name}</h3>
                      <Badge className={getStatusColor(campaign.status)}>
                        {campaign.status}
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div>Type: {campaign.type}</div>
                      <div>Template: {campaign.template}</div>
                      <div>Schedule: {campaign.schedule}</div>
                      {campaign.trigger && <div>Trigger: {campaign.trigger}</div>}
                      {campaign.scheduledTime && (
                        <div>Scheduled: {new Date(campaign.scheduledTime).toLocaleString()}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates">
          <Card className="forest-border-200">
            <CardHeader>
              <CardTitle>Message Templates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border forest-border-200 rounded-lg p-4">
                  <h3 className="font-medium mb-2">Summit Promotion</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    "Join us for [EVENT_NAME] - Transform your career with cutting-edge green job insights. 
                    Early bird pricing ends [DATE]. Register now with code [PROMO_CODE]."
                  </p>
                  <div className="flex gap-2">
                    <Badge variant="outline">Summit</Badge>
                    <Badge variant="outline">Promotional</Badge>
                  </div>
                </div>

                <div className="border forest-border-200 rounded-lg p-4">
                  <h3 className="font-medium mb-2">Workshop Invitation</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    "Discover [CAREER_FIELD] opportunities in our free workshop. Join [EXPERT_NAME] 
                    for hands-on insights and networking. Limited seats available."
                  </p>
                  <div className="flex gap-2">
                    <Badge variant="outline">Workshop</Badge>
                    <Badge variant="outline">Educational</Badge>
                  </div>
                </div>

                <div className="border forest-border-200 rounded-lg p-4">
                  <h3 className="font-medium mb-2">Certification Launch</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    "Advance your expertise with our new [CERTIFICATION_NAME] program. 
                    Industry-recognized credentials in [DURATION]. Early access for subscribers."
                  </p>
                  <div className="flex gap-2">
                    <Badge variant="outline">Accreditation</Badge>
                    <Badge variant="outline">Professional</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Create Notification Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New Notification</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Type</label>
              <Select 
                value={newNotification.type} 
                onValueChange={(value) => setNewNotification(prev => ({ ...prev, type: value as Notification['type'] }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="summit">Summit Event</SelectItem>
                  <SelectItem value="offer">Special Offer</SelectItem>
                  <SelectItem value="workshop">Workshop</SelectItem>
                  <SelectItem value="accreditation">Accreditation</SelectItem>
                  <SelectItem value="update">Platform Update</SelectItem>
                  <SelectItem value="achievement">Achievement</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Target Audience</label>
              <Select 
                value={newNotification.targetAudience} 
                onValueChange={(value) => setNewNotification(prev => ({ ...prev, targetAudience: value as Notification['targetAudience'] }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Users</SelectItem>
                  <SelectItem value="individual">Individual</SelectItem>
                  <SelectItem value="educator">Educator</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                  <SelectItem value="new_users">New Users</SelectItem>
                  <SelectItem value="active_users">Active Users</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2">
              <label className="text-sm font-medium">Title</label>
              <Input 
                value={newNotification.title || ""} 
                onChange={(e) => setNewNotification(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Enter notification title"
              />
            </div>
            <div className="col-span-2">
              <label className="text-sm font-medium">Message</label>
              <Textarea 
                value={newNotification.message || ""} 
                onChange={(e) => setNewNotification(prev => ({ ...prev, message: e.target.value }))}
                placeholder="Enter notification message"
                rows={3}
              />
            </div>
            <div>
              <label className="text-sm font-medium">CTA Text (Optional)</label>
              <Input 
                value={newNotification.ctaText || ""} 
                onChange={(e) => setNewNotification(prev => ({ ...prev, ctaText: e.target.value }))}
                placeholder="e.g., Register Now"
              />
            </div>
            <div>
              <label className="text-sm font-medium">CTA URL (Optional)</label>
              <Input 
                value={newNotification.ctaUrl || ""} 
                onChange={(e) => setNewNotification(prev => ({ ...prev, ctaUrl: e.target.value }))}
                placeholder="https://..."
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
              Cancel
            </Button>
            <Button onClick={createNotification} className="forest-bg-500 hover:forest-bg-600 text-white">
              Create Notification
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}