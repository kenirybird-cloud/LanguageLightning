import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MessageSquare, Users, Share2, ExternalLink, Copy, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { CareerSession, StageResponse } from "@shared/schema";

interface DiscordIntegrationProps {
  session: CareerSession | null;
  responses: StageResponse[];
  completedStages: number[];
}

export function DiscordIntegration({ session, responses, completedStages }: DiscordIntegrationProps) {
  const { toast } = useToast();
  const [shareMessage, setShareMessage] = useState("");
  const [discordUsername, setDiscordUsername] = useState("");
  const [copied, setCopied] = useState(false);

  // Generate shareable insights
  const generateInsights = () => {
    if (!session || responses.length === 0) return "";

    const themes = session.selectedThemes?.join(", ") || "various themes";
    const stageProgress = `${completedStages.length}/7 stages`;
    
    return `🌱 Just made progress on my green career exploration! 

📊 Progress: ${stageProgress} completed
🎯 Exploring: ${themes}
💡 Key insight: ${responses[responses.length - 1]?.response?.substring(0, 150) || "Discovering new pathways"}...

Join me in exploring sustainable career opportunities! #GreenCareers #SustainableFuture #CareerExploration`;
  };

  const handleCopyToClipboard = async () => {
    const message = shareMessage || generateInsights();
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      toast({
        title: "Copied to clipboard!",
        description: "Your message is ready to share on Discord."
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast({
        title: "Copy failed",
        description: "Please manually copy the text below.",
        variant: "destructive"
      });
    }
  };

  const handleDiscordShare = () => {
    const message = shareMessage || generateInsights();
    const encodedMessage = encodeURIComponent(message);
    
    // Open Discord in a new tab (users will need to paste the message)
    window.open('https://discord.com/channels/@me', '_blank');
    handleCopyToClipboard();
  };

  const discordServers = [
    {
      name: "Green Career Explorers",
      description: "Community for sustainable career discovery",
      members: "2.3k",
      category: "General Community"
    },
    {
      name: "EcoEducators Hub",
      description: "Teachers sharing green career resources",
      members: "890",
      category: "Educators"
    },
    {
      name: "Student Sustainability",
      description: "Students exploring environmental careers",
      members: "1.5k",
      category: "Students"
    },
    {
      name: "Professional Network",
      description: "Working professionals in green industries",
      members: "3.2k",
      category: "Professionals"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Community Sharing */}
      <Card className="forest-border-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 forest-text-500" />
            Share Your Journey
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Discord Username (optional)
            </label>
            <Input
              value={discordUsername}
              onChange={(e) => setDiscordUsername(e.target.value)}
              placeholder="YourUsername#1234"
              className="mb-3"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Customize your share message
            </label>
            <Textarea
              value={shareMessage}
              onChange={(e) => setShareMessage(e.target.value)}
              placeholder={generateInsights()}
              rows={6}
              className="mb-3"
            />
            <div className="text-xs text-gray-500">
              {(shareMessage || generateInsights()).length}/2000 characters
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={handleDiscordShare}
              className="forest-bg-500 hover:forest-bg-600 text-white flex-1"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share to Discord
            </Button>
            <Button
              onClick={handleCopyToClipboard}
              variant="outline"
              className="forest-border-300"
            >
              {copied ? (
                <CheckCircle className="w-4 h-4" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Discord Servers */}
      <Card className="forest-border-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 forest-text-500" />
            Join Our Communities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {discordServers.map((server, index) => (
              <div key={index} className="border forest-border-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium forest-text-700">{server.name}</h3>
                      <Badge variant="outline" className="text-xs">
                        {server.members} members
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{server.description}</p>
                    <Badge variant="secondary" className="text-xs">
                      {server.category}
                    </Badge>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="forest-border-300 hover:forest-bg-50 ml-4"
                    onClick={() => {
                      window.open('https://discord.gg/invite-link', '_blank');
                      toast({
                        title: "Discord invite opened",
                        description: `Opening invite to ${server.name}`
                      });
                    }}
                  >
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Join
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <Separator className="my-4" />

          <div className="text-center space-y-2">
            <p className="text-sm text-gray-600">
              Connect with like-minded individuals exploring green careers
            </p>
            <div className="flex justify-center gap-4 text-xs text-gray-500">
              <span>🌱 Share discoveries</span>
              <span>💬 Get advice</span>
              <span>🤝 Find mentors</span>
              <span>📚 Access resources</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Community Guidelines */}
      <Card className="forest-border-200 bg-forest-25">
        <CardContent className="p-4">
          <h3 className="font-medium forest-text-700 mb-2">Community Guidelines</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Be respectful and supportive of others' career journeys</li>
            <li>• Share insights and resources that benefit the community</li>
            <li>• Keep discussions focused on green careers and sustainability</li>
            <li>• Respect privacy - don't share personal information without consent</li>
            <li>• Help create an inclusive environment for all learners</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}