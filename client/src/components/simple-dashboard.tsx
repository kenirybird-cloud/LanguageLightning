import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Settings, 
  FileText, 
  Upload, 
  Users, 
  BarChart3,
  Bell,
  Save,
  Plus
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function SimpleDashboard() {
  const { toast } = useToast();
  const [appName, setAppName] = useState("EcoCareer Explorer");
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Welcome to Green Career Exploration",
      message: "Start your journey toward a sustainable career path",
      type: "welcome"
    },
    {
      id: 2,
      title: "New Workshop Available",
      message: "Join our renewable energy careers workshop",
      type: "workshop"
    }
  ]);

  const saveSettings = () => {
    toast({
      title: "Settings Saved",
      description: "Your application settings have been updated."
    });
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold forest-text-700">Platform Management</h1>
        <Button onClick={saveSettings} className="forest-bg-500 hover:forest-bg-600 text-white">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">
            <BarChart3 className="w-4 h-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="content">
            <FileText className="w-4 h-4 mr-2" />
            Content
          </TabsTrigger>
          <TabsTrigger value="users">
            <Users className="w-4 h-4 mr-2" />
            Users
          </TabsTrigger>
          <TabsTrigger value="settings">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="forest-border-200">
              <CardHeader>
                <CardTitle>Active Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold forest-text-600">1,247</div>
                <p className="text-sm text-gray-600">Educators and students</p>
              </CardContent>
            </Card>

            <Card className="forest-border-200">
              <CardHeader>
                <CardTitle>Completed Journeys</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold forest-text-600">892</div>
                <p className="text-sm text-gray-600">7-stage explorations</p>
              </CardContent>
            </Card>

            <Card className="forest-border-200">
              <CardHeader>
                <CardTitle>Career Themes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold forest-text-600">15</div>
                <p className="text-sm text-gray-600">Environmental sectors</p>
              </CardContent>
            </Card>
          </div>

          <Card className="forest-border-200 mt-6">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-forest-50 rounded">
                  <span>New user registration</span>
                  <Badge variant="outline">2 minutes ago</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-forest-50 rounded">
                  <span>Career journey completed</span>
                  <Badge variant="outline">15 minutes ago</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-forest-50 rounded">
                  <span>Workshop scheduled</span>
                  <Badge variant="outline">1 hour ago</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content">
          <Card className="forest-border-200">
            <CardHeader>
              <CardTitle>Content Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium mb-2">Career Themes</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {[
                      "Renewable Energy", "Sustainable Agriculture", "Green Building",
                      "Environmental Science", "Clean Transportation", "Waste Management"
                    ].map((theme, index) => (
                      <Badge key={index} variant="outline" className="p-2">
                        {theme}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-2">Educational Resources</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 border forest-border-200 rounded">
                      <span>Solar Career Guide</span>
                      <Button size="sm" variant="outline">Edit</Button>
                    </div>
                    <div className="flex items-center justify-between p-3 border forest-border-200 rounded">
                      <span>Wind Energy Pathways</span>
                      <Button size="sm" variant="outline">Edit</Button>
                    </div>
                    <div className="flex items-center justify-between p-3 border forest-border-200 rounded">
                      <span>Green Building Certification</span>
                      <Button size="sm" variant="outline">Edit</Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card className="forest-border-200">
            <CardHeader>
              <CardTitle>User Engagement</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border forest-border-200 rounded">
                    <h3 className="font-medium mb-2">Notifications</h3>
                    <div className="space-y-2">
                      {notifications.map(notification => (
                        <div key={notification.id} className="p-2 bg-forest-50 rounded">
                          <div className="font-medium">{notification.title}</div>
                          <div className="text-sm text-gray-600">{notification.message}</div>
                        </div>
                      ))}
                    </div>
                    <Button size="sm" className="mt-3 forest-bg-500 hover:forest-bg-600 text-white">
                      <Plus className="w-3 h-3 mr-1" />
                      Add Notification
                    </Button>
                  </div>

                  <div className="p-4 border forest-border-200 rounded">
                    <h3 className="font-medium mb-2">Communication</h3>
                    <div className="space-y-2">
                      <Input placeholder="Message title" />
                      <Textarea placeholder="Message content" rows={3} />
                      <Button size="sm" className="forest-bg-500 hover:forest-bg-600 text-white">
                        Send to Users
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card className="forest-border-200">
            <CardHeader>
              <CardTitle>Application Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Application Name</label>
                  <Input 
                    value={appName} 
                    onChange={(e) => setAppName(e.target.value)}
                    placeholder="Enter application name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Welcome Message</label>
                  <Textarea 
                    placeholder="Enter welcome message for new users"
                    rows={3}
                  />
                </div>

                <div>
                  <h3 className="font-medium mb-2">Pricing Plans</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-3 border forest-border-200 rounded">
                      <div className="font-medium">Individual</div>
                      <div className="text-2xl font-bold forest-text-600">$9.99</div>
                      <div className="text-sm text-gray-600">Per month</div>
                    </div>
                    <div className="p-3 border forest-border-200 rounded">
                      <div className="font-medium">Educator</div>
                      <div className="text-2xl font-bold forest-text-600">$29.99</div>
                      <div className="text-sm text-gray-600">Per month</div>
                    </div>
                    <div className="p-3 border forest-border-200 rounded">
                      <div className="font-medium">Premium</div>
                      <div className="text-2xl font-bold forest-text-600">$99.99</div>
                      <div className="text-sm text-gray-600">Per month</div>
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