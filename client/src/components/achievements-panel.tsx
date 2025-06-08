import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Trophy, 
  Target, 
  Zap, 
  Star, 
  Award, 
  Compass, 
  BookOpen, 
  Users, 
  Lightbulb,
  CheckCircle,
  Clock,
  TrendingUp,
  Leaf,
  Globe,
  Heart
} from "lucide-react";
import type { CareerSession, StageResponse } from "@shared/schema";

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: any;
  category: "exploration" | "completion" | "engagement" | "impact";
  points: number;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number;
  maxProgress: number;
  rarity: "common" | "rare" | "epic" | "legendary";
}

interface AchievementsPanelProps {
  session: CareerSession | null;
  responses: StageResponse[];
  completedStages: number[];
  currentStage: number;
}

export function AchievementsPanel({ session, responses, completedStages, currentStage }: AchievementsPanelProps) {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [totalPoints, setTotalPoints] = useState(0);
  const [level, setLevel] = useState(1);

  // Define all available achievements
  const allAchievements: Omit<Achievement, 'unlocked' | 'unlockedAt' | 'progress'>[] = [
    // Exploration Achievements
    {
      id: "first_steps",
      title: "First Steps",
      description: "Begin your green career exploration journey",
      icon: Compass,
      category: "exploration",
      points: 10,
      maxProgress: 1,
      rarity: "common"
    },
    {
      id: "theme_explorer",
      title: "Theme Explorer",
      description: "Explore 3 different career themes",
      icon: Globe,
      category: "exploration",
      points: 25,
      maxProgress: 3,
      rarity: "common"
    },
    {
      id: "deep_diver",
      title: "Deep Diver",
      description: "Complete detailed responses in 5 stages",
      icon: Target,
      category: "exploration",
      points: 50,
      maxProgress: 5,
      rarity: "rare"
    },
    {
      id: "sustainability_champion",
      title: "Sustainability Champion",
      description: "Focus on environmental impact themes",
      icon: Leaf,
      category: "exploration",
      points: 40,
      maxProgress: 1,
      rarity: "rare"
    },

    // Completion Achievements
    {
      id: "stage_master",
      title: "Stage Master",
      description: "Complete your first stage",
      icon: CheckCircle,
      category: "completion",
      points: 20,
      maxProgress: 1,
      rarity: "common"
    },
    {
      id: "halfway_hero",
      title: "Halfway Hero",
      description: "Complete 4 out of 7 stages",
      icon: Star,
      category: "completion",
      points: 75,
      maxProgress: 4,
      rarity: "rare"
    },
    {
      id: "journey_complete",
      title: "Journey Complete",
      description: "Complete all 7 stages of career exploration",
      icon: Trophy,
      category: "completion",
      points: 150,
      maxProgress: 7,
      rarity: "epic"
    },
    {
      id: "perfectionist",
      title: "Perfectionist",
      description: "Provide detailed responses to every question",
      icon: Award,
      category: "completion",
      points: 100,
      maxProgress: 1,
      rarity: "epic"
    },

    // Engagement Achievements
    {
      id: "quick_starter",
      title: "Quick Starter",
      description: "Complete first stage within 24 hours",
      icon: Zap,
      category: "engagement",
      points: 30,
      maxProgress: 1,
      rarity: "common"
    },
    {
      id: "thoughtful_responder",
      title: "Thoughtful Responder",
      description: "Write responses over 100 words each",
      icon: BookOpen,
      category: "engagement",
      points: 35,
      maxProgress: 5,
      rarity: "common"
    },
    {
      id: "consistent_explorer",
      title: "Consistent Explorer",
      description: "Work on exploration for 5 consecutive days",
      icon: Clock,
      category: "engagement",
      points: 60,
      maxProgress: 5,
      rarity: "rare"
    },
    {
      id: "insight_generator",
      title: "Insight Generator",
      description: "Add personal notes to 10 responses",
      icon: Lightbulb,
      category: "engagement",
      points: 45,
      maxProgress: 10,
      rarity: "rare"
    },

    // Impact Achievements
    {
      id: "future_focused",
      title: "Future Focused",
      description: "Create an action plan for your green career",
      icon: TrendingUp,
      category: "impact",
      points: 80,
      maxProgress: 1,
      rarity: "epic"
    },
    {
      id: "change_maker",
      title: "Change Maker",
      description: "Identify ways to make environmental impact",
      icon: Heart,
      category: "impact",
      points: 90,
      maxProgress: 1,
      rarity: "epic"
    },
    {
      id: "career_visionary",
      title: "Career Visionary",
      description: "Export and share your career exploration results",
      icon: Users,
      category: "impact",
      points: 120,
      maxProgress: 1,
      rarity: "legendary"
    }
  ];

  // Calculate achievement progress and unlock status
  useEffect(() => {
    const updatedAchievements = allAchievements.map(achievement => {
      let progress = 0;
      let unlocked = false;
      let unlockedAt: string | undefined;

      switch (achievement.id) {
        case "first_steps":
          progress = session ? 1 : 0;
          break;
        case "theme_explorer":
          progress = session?.selectedThemes?.length || 0;
          break;
        case "deep_diver":
          progress = responses.filter(r => (r.response?.length || 0) > 50).length;
          break;
        case "sustainability_champion":
          progress = session?.selectedThemes?.some(theme => 
            theme.includes('water') || theme.includes('energy') || theme.includes('sustainable')
          ) ? 1 : 0;
          break;
        case "stage_master":
          progress = completedStages.length > 0 ? 1 : 0;
          break;
        case "halfway_hero":
          progress = completedStages.length;
          break;
        case "journey_complete":
          progress = completedStages.length;
          break;
        case "perfectionist":
          const totalQuestions = 15; // Estimate based on all stages
          progress = responses.length >= totalQuestions ? 1 : 0;
          break;
        case "quick_starter":
          if (session && responses.length > 0) {
            const sessionStart = new Date(session.createdAt);
            const firstResponse = new Date(responses[0].createdAt);
            const hoursDiff = (firstResponse.getTime() - sessionStart.getTime()) / (1000 * 60 * 60);
            progress = hoursDiff <= 24 ? 1 : 0;
          }
          break;
        case "thoughtful_responder":
          progress = responses.filter(r => (r.response?.length || 0) > 100).length;
          break;
        case "consistent_explorer":
          // Simplified - check if user has responses across multiple days
          const uniqueDays = new Set(responses.map(r => r.createdAt.split('T')[0]));
          progress = uniqueDays.size;
          break;
        case "insight_generator":
          // Count responses with additional notes/insights
          progress = responses.filter(r => r.responseData && 
            typeof r.responseData === 'object' && 
            'notes' in r.responseData
          ).length;
          break;
        case "future_focused":
          progress = completedStages.includes(7) ? 1 : 0;
          break;
        case "change_maker":
          progress = completedStages.includes(6) ? 1 : 0;
          break;
        case "career_visionary":
          progress = localStorage.getItem('exported-results') ? 1 : 0;
          break;
      }

      unlocked = progress >= achievement.maxProgress;
      if (unlocked && !unlockedAt) {
        unlockedAt = new Date().toISOString();
      }

      return {
        ...achievement,
        progress: Math.min(progress, achievement.maxProgress),
        unlocked,
        unlockedAt
      };
    });

    setAchievements(updatedAchievements);

    // Calculate total points and level
    const points = updatedAchievements
      .filter(a => a.unlocked)
      .reduce((sum, a) => sum + a.points, 0);
    
    setTotalPoints(points);
    setLevel(Math.floor(points / 100) + 1);
  }, [session, responses, completedStages]);

  const getRarityColor = (rarity: Achievement['rarity']) => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 text-gray-800 border-gray-300';
      case 'rare': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'epic': return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'legendary': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    }
  };

  const getCategoryIcon = (category: Achievement['category']) => {
    switch (category) {
      case 'exploration': return Compass;
      case 'completion': return CheckCircle;
      case 'engagement': return BookOpen;
      case 'impact': return TrendingUp;
    }
  };

  const unlockedAchievements = achievements.filter(a => a.unlocked);
  const inProgressAchievements = achievements.filter(a => !a.unlocked && a.progress > 0);
  const lockedAchievements = achievements.filter(a => !a.unlocked && a.progress === 0);

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <Card className="forest-border-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5 forest-text-500" />
            Your Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold forest-text-600">{unlockedAchievements.length}</div>
              <div className="text-sm text-gray-600">Unlocked</div>
            </div>
            <div>
              <div className="text-2xl font-bold forest-text-600">{totalPoints}</div>
              <div className="text-sm text-gray-600">Total Points</div>
            </div>
            <div>
              <div className="text-2xl font-bold forest-text-600">Level {level}</div>
              <div className="text-sm text-gray-600">Explorer Level</div>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span>Progress to Level {level + 1}</span>
              <span>{totalPoints % 100}/100</span>
            </div>
            <Progress value={(totalPoints % 100)} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Achievement Categories */}
      <Tabs defaultValue="unlocked" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="unlocked">
            Unlocked ({unlockedAchievements.length})
          </TabsTrigger>
          <TabsTrigger value="progress">
            In Progress ({inProgressAchievements.length})
          </TabsTrigger>
          <TabsTrigger value="locked">
            Locked ({lockedAchievements.length})
          </TabsTrigger>
          <TabsTrigger value="categories">
            Categories
          </TabsTrigger>
        </TabsList>

        <TabsContent value="unlocked">
          <ScrollArea className="h-96">
            <div className="space-y-3">
              {unlockedAchievements.map(achievement => {
                const Icon = achievement.icon;
                return (
                  <Card key={achievement.id} className="forest-border-200">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg forest-bg-100">
                          <Icon className="w-5 h-5 forest-text-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-medium">{achievement.title}</h3>
                            <Badge className={getRarityColor(achievement.rarity)}>
                              {achievement.rarity}
                            </Badge>
                            <Badge variant="outline">+{achievement.points} pts</Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                          {achievement.unlockedAt && (
                            <p className="text-xs text-gray-500">
                              Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="progress">
          <ScrollArea className="h-96">
            <div className="space-y-3">
              {inProgressAchievements.map(achievement => {
                const Icon = achievement.icon;
                return (
                  <Card key={achievement.id} className="forest-border-200">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-gray-100">
                          <Icon className="w-5 h-5 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-medium">{achievement.title}</h3>
                            <Badge className={getRarityColor(achievement.rarity)}>
                              {achievement.rarity}
                            </Badge>
                            <Badge variant="outline">+{achievement.points} pts</Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                          <div className="flex items-center gap-2 text-sm">
                            <Progress 
                              value={(achievement.progress / achievement.maxProgress) * 100} 
                              className="flex-1 h-2" 
                            />
                            <span className="text-gray-500">
                              {achievement.progress}/{achievement.maxProgress}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="locked">
          <ScrollArea className="h-96">
            <div className="space-y-3">
              {lockedAchievements.map(achievement => {
                const Icon = achievement.icon;
                return (
                  <Card key={achievement.id} className="border-gray-200 opacity-60">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-gray-100">
                          <Icon className="w-5 h-5 text-gray-400" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-medium text-gray-500">{achievement.title}</h3>
                            <Badge variant="outline" className="text-gray-400">
                              {achievement.rarity}
                            </Badge>
                            <Badge variant="outline" className="text-gray-400">
                              +{achievement.points} pts
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-400">{achievement.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="categories">
          <div className="grid grid-cols-2 gap-4">
            {['exploration', 'completion', 'engagement', 'impact'].map(category => {
              const CategoryIcon = getCategoryIcon(category as Achievement['category']);
              const categoryAchievements = achievements.filter(a => a.category === category);
              const unlockedCount = categoryAchievements.filter(a => a.unlocked).length;
              
              return (
                <Card key={category} className="forest-border-200">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 capitalize">
                      <CategoryIcon className="w-5 h-5 forest-text-500" />
                      {category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm text-gray-600 mb-2">
                      {unlockedCount}/{categoryAchievements.length} unlocked
                    </div>
                    <Progress 
                      value={(unlockedCount / categoryAchievements.length) * 100} 
                      className="h-2" 
                    />
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}