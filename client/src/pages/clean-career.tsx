import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Leaf, 
  Users, 
  BookOpen, 
  Award,
  ArrowRight,
  CheckCircle
} from "lucide-react";

export default function CleanCareer() {
  const [currentStage, setCurrentStage] = useState(1);
  const [completedStages, setCompletedStages] = useState<number[]>([]);

  const stages = [
    { id: 1, name: "Values", description: "Identify your environmental values" },
    { id: 2, name: "Skills", description: "Assess your current abilities" },
    { id: 3, name: "Themes", description: "Explore career themes" },
    { id: 4, name: "Education", description: "Plan your learning path" },
    { id: 5, name: "Industries", description: "Discover job sectors" },
    { id: 6, name: "Experience", description: "Build practical skills" },
    { id: 7, name: "Action", description: "Create your career plan" }
  ];

  const themes = [
    "Renewable Energy",
    "Sustainable Agriculture", 
    "Clean Transportation",
    "Environmental Science",
    "Green Building",
    "Waste Management"
  ];

  const completeStage = (stageId: number) => {
    if (!completedStages.includes(stageId)) {
      setCompletedStages([...completedStages, stageId]);
    }
    if (stageId < 7) {
      setCurrentStage(stageId + 1);
    }
  };

  const progressPercentage = (completedStages.length / 7) * 100;

  return (
    <div className="min-h-screen bg-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-green-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <h1 className="ml-3 text-xl font-semibold text-green-800">
                EcoCareer Explorer
              </h1>
            </div>
            <Badge variant="outline" className="text-green-700 border-green-300">
              Educational Platform
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Progress Overview */}
        <Card className="border-green-200 mb-8">
          <CardHeader>
            <CardTitle className="text-green-800">Your Green Career Journey</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center mb-4">
              <Progress value={progressPercentage} className="flex-1 mr-4" />
              <span className="text-sm font-medium text-green-700">
                {completedStages.length} of 7 complete
              </span>
            </div>
            <p className="text-gray-600">
              Explore sustainable career paths through our guided 7-stage journey.
            </p>
          </CardContent>
        </Card>

        {/* Stage Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {stages.map((stage) => (
            <Card 
              key={stage.id} 
              className={`border-2 cursor-pointer transition-all ${
                completedStages.includes(stage.id)
                  ? 'border-green-400 bg-green-50'
                  : currentStage === stage.id
                  ? 'border-green-600 bg-green-100'
                  : 'border-gray-200 hover:border-green-300'
              }`}
              onClick={() => setCurrentStage(stage.id)}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-green-800">
                    Stage {stage.id}: {stage.name}
                  </CardTitle>
                  {completedStages.includes(stage.id) && (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm mb-3">{stage.description}</p>
                {currentStage === stage.id && !completedStages.includes(stage.id) && (
                  <Button 
                    onClick={(e) => {
                      e.stopPropagation();
                      completeStage(stage.id);
                    }}
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    size="sm"
                  >
                    Complete Stage
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Current Stage Content */}
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="text-green-800">
              Stage {currentStage}: {stages[currentStage - 1]?.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {currentStage === 3 && (
              <div>
                <h3 className="font-medium mb-4 text-green-700">
                  Explore Environmental Career Themes
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {themes.map((theme, index) => (
                    <div 
                      key={index}
                      className="p-3 border border-green-200 rounded-lg hover:border-green-400 cursor-pointer transition-colors"
                    >
                      <div className="font-medium text-green-800 text-sm">{theme}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {currentStage !== 3 && (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  {currentStage <= 2 && <Users className="w-8 h-8 text-green-600" />}
                  {currentStage >= 4 && currentStage <= 6 && <BookOpen className="w-8 h-8 text-green-600" />}
                  {currentStage === 7 && <Award className="w-8 h-8 text-green-600" />}
                </div>
                <h3 className="text-lg font-medium text-green-800 mb-2">
                  {stages[currentStage - 1]?.description}
                </h3>
                <p className="text-gray-600 mb-4">
                  Interactive content for this stage is being prepared.
                </p>
                {!completedStages.includes(currentStage) && (
                  <Button 
                    onClick={() => completeStage(currentStage)}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    Mark as Complete
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            EcoCareer Explorer - Sustainable Career Development Platform
          </p>
        </div>
      </div>
    </div>
  );
}