import { Link, useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";

interface StageNavigationProps {
  currentStage: number;
  completedStages: number[];
  stageNames: string[];
}

export function StageNavigation({ currentStage, completedStages, stageNames }: StageNavigationProps) {
  const [, setLocation] = useLocation();

  const getStageStatus = (stageNumber: number) => {
    if (completedStages.includes(stageNumber)) return "completed";
    if (stageNumber === currentStage) return "current";
    if (stageNumber < currentStage) return "active";
    return "future";
  };

  const getStageClasses = (stageNumber: number) => {
    const status = getStageStatus(stageNumber);
    
    switch (status) {
      case "completed":
        return "forest-bg-400 text-white cursor-pointer hover:forest-bg-500";
      case "current":
        return "forest-bg-300 forest-text-700 cursor-pointer";
      case "active":
        return "forest-bg-500 text-white cursor-pointer";
      default:
        return "hover:bg-gray-100 forest-text-500 cursor-pointer";
    }
  };

  const getNumberClasses = (stageNumber: number) => {
    const status = getStageStatus(stageNumber);
    
    switch (status) {
      case "completed":
        return "bg-white forest-text-400";
      case "current":
        return "forest-bg-500 text-white";
      case "active":
        return "bg-white forest-text-500";
      default:
        return "border-2 forest-border-300 forest-text-400";
    }
  };

  return (
    <Card className="forest-border-200">
      <CardContent className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
          {stageNames.map((stageName, index) => {
            const stageNumber = index + 1;
            const status = getStageStatus(stageNumber);
            
            return (
              <div
                key={stageNumber}
                className={`flex flex-col items-center p-4 rounded-lg transition-all ${getStageClasses(stageNumber)}`}
                onClick={() => setLocation(`/stage/${stageNumber}`)}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold mb-2 ${getNumberClasses(stageNumber)}`}>
                  {status === "completed" ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    stageNumber
                  )}
                </div>
                <span className="text-sm font-medium text-center">{stageName}</span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
