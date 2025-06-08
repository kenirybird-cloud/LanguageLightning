import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, 
  Clock, 
  Target, 
  TrendingUp, 
  FileText, 
  Calendar,
  Award,
  Lightbulb,
  ArrowRight,
  Download,
  Mail
} from "lucide-react";
import type { CareerSession, StageResponse, CareerTheme } from "@shared/schema";

interface ResultsDashboardProps {
  session: CareerSession;
  responses: StageResponse[];
  themes: CareerTheme[];
  completedStages: number[];
  onExportPDF: () => void;
  onEmailShare: () => void;
}

export function ResultsDashboard({ 
  session, 
  responses, 
  themes, 
  completedStages,
  onExportPDF,
  onEmailShare 
}: ResultsDashboardProps) {
  const stageNames = [
    "Values & Interests",
    "Skills Assessment", 
    "Career Themes",
    "Education Paths",
    "Industry Sectors",
    "Experience Planning",
    "Action Plan"
  ];

  const progressPercentage = (completedStages.length / 7) * 100;
  const selectedThemes = session.selectedThemes || [];
  const totalResponses = responses.length;
  
  // Calculate exploration insights
  const responsesByStage = responses.reduce((acc, response) => {
    acc[response.stage] = (acc[response.stage] || 0) + 1;
    return acc;
  }, {} as Record<number, number>);

  const mostActiveStage = Object.entries(responsesByStage)
    .sort(([,a], [,b]) => b - a)[0];

  const recentActivity = responses
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  const getCompletionStatus = () => {
    if (completedStages.length === 7) return "Complete";
    if (completedStages.length >= 4) return "Advanced";
    if (completedStages.length >= 2) return "In Progress";
    return "Getting Started";
  };

  const getNextSteps = () => {
    const nextStage = Math.max(...completedStages, 0) + 1;
    if (nextStage <= 7) {
      return `Continue to Stage ${nextStage}: ${stageNames[nextStage - 1]}`;
    }
    return "Review and export your complete career exploration";
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold forest-text-700 mb-2">Your Career Exploration Results</h1>
        <p className="forest-text-600">Track your progress and insights from your sustainable career journey</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="forest-border-200">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 forest-bg-100 rounded-lg flex items-center justify-center mr-4">
                <CheckCircle className="w-6 h-6 forest-text-600" />
              </div>
              <div>
                <p className="text-2xl font-bold forest-text-700">{completedStages.length}/7</p>
                <p className="text-sm forest-text-600">Stages Complete</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="forest-border-200">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 forest-bg-100 rounded-lg flex items-center justify-center mr-4">
                <FileText className="w-6 h-6 forest-text-600" />
              </div>
              <div>
                <p className="text-2xl font-bold forest-text-700">{totalResponses}</p>
                <p className="text-sm forest-text-600">Responses Saved</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="forest-border-200">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 forest-bg-100 rounded-lg flex items-center justify-center mr-4">
                <Target className="w-6 h-6 forest-text-600" />
              </div>
              <div>
                <p className="text-2xl font-bold forest-text-700">{selectedThemes.length}</p>
                <p className="text-sm forest-text-600">Themes Explored</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="forest-border-200">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 forest-bg-100 rounded-lg flex items-center justify-center mr-4">
                <TrendingUp className="w-6 h-6 forest-text-600" />
              </div>
              <div>
                <p className="text-lg font-bold forest-text-700">{getCompletionStatus()}</p>
                <p className="text-sm forest-text-600">Status</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress Overview */}
      <Card className="forest-border-200">
        <CardHeader>
          <CardTitle className="flex items-center forest-text-700">
            <Award className="w-5 h-5 mr-2" />
            Exploration Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium forest-text-700">Overall Completion</span>
                <span className="text-sm forest-text-600">{Math.round(progressPercentage)}%</span>
              </div>
              <Progress value={progressPercentage} className="h-3" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              {stageNames.map((stageName, index) => {
                const stageNumber = index + 1;
                const isCompleted = completedStages.includes(stageNumber);
                const responseCount = responsesByStage[stageNumber] || 0;

                return (
                  <div key={stageNumber} className="flex items-center p-3 border forest-border-200 rounded-lg">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                      isCompleted ? 'forest-bg-500 text-white' : 'bg-gray-100 text-gray-400'
                    }`}>
                      {isCompleted ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <span className="text-sm font-medium">{stageNumber}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium forest-text-700">{stageName}</h4>
                      <p className="text-sm forest-text-600">
                        {responseCount} response{responseCount !== 1 ? 's' : ''}
                      </p>
                    </div>
                    {isCompleted && (
                      <Badge variant="outline" className="text-green-600 border-green-200">
                        Complete
                      </Badge>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Insights & Next Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Key Insights */}
        <Card className="forest-border-200">
          <CardHeader>
            <CardTitle className="flex items-center forest-text-700">
              <Lightbulb className="w-5 h-5 mr-2" />
              Key Insights
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedThemes.length > 0 && (
              <div className="p-4 forest-bg-50 rounded-lg">
                <h4 className="font-medium forest-text-700 mb-2">Career Themes Explored</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedThemes.map((themeId) => {
                    const theme = themes.find(t => t.name.toLowerCase().replace(/\s+/g, '-') === themeId);
                    return theme ? (
                      <Badge key={themeId} variant="outline" className="forest-text-600">
                        {theme.name}
                      </Badge>
                    ) : null;
                  })}
                </div>
              </div>
            )}

            {mostActiveStage && (
              <div className="p-4 forest-bg-50 rounded-lg">
                <h4 className="font-medium forest-text-700 mb-2">Most Active Stage</h4>
                <p className="forest-text-600">
                  Stage {mostActiveStage[0]}: {stageNames[parseInt(mostActiveStage[0]) - 1]} 
                  <span className="ml-2 text-sm">({mostActiveStage[1]} responses)</span>
                </p>
              </div>
            )}

            <div className="p-4 forest-bg-50 rounded-lg">
              <h4 className="font-medium forest-text-700 mb-2">Exploration Started</h4>
              <p className="forest-text-600 flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                {formatDate(session.createdAt)}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="forest-border-200">
          <CardHeader>
            <CardTitle className="flex items-center forest-text-700">
              <ArrowRight className="w-5 h-5 mr-2" />
              Next Steps
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 border forest-border-200 rounded-lg">
              <h4 className="font-medium forest-text-700 mb-2">Continue Your Journey</h4>
              <p className="forest-text-600 mb-3">{getNextSteps()}</p>
              <Button 
                className="w-full forest-bg-500 hover:forest-bg-600 text-white"
                onClick={() => window.location.href = `/stage/${Math.max(...completedStages, 0) + 1}`}
                disabled={completedStages.length >= 7}
              >
                {completedStages.length >= 7 ? 'Journey Complete!' : 'Continue Exploring'}
              </Button>
            </div>

            {recentActivity.length > 0 && (
              <div className="p-4 border forest-border-200 rounded-lg">
                <h4 className="font-medium forest-text-700 mb-3">Recent Activity</h4>
                <div className="space-y-2">
                  {recentActivity.map((response) => (
                    <div key={response.id} className="flex items-center text-sm">
                      <Clock className="w-4 h-4 forest-text-500 mr-2" />
                      <span className="forest-text-600">
                        Stage {response.stage} response - {formatDate(response.createdAt)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Button 
                variant="outline"
                className="w-full forest-border-300 hover:forest-bg-50 forest-text-700"
                onClick={onExportPDF}
              >
                <Download className="w-4 h-4 mr-2" />
                Export PDF Summary
              </Button>
              <Button 
                variant="outline"
                className="w-full forest-border-300 hover:forest-bg-50 forest-text-700"
                onClick={onEmailShare}
              >
                <Mail className="w-4 h-4 mr-2" />
                Email Results
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}