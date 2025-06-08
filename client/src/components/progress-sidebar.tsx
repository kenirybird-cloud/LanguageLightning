import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, FileDown, Mail, ExternalLink } from "lucide-react";
import type { CareerSession, StageResource } from "@shared/schema";

interface ProgressSidebarProps {
  session: CareerSession | null | undefined;
  completedStages: number[];
  currentStage: number;
  stageNames: string[];
  stageResources: StageResource[];
  onExportPDF: () => void;
  onEmailShare: () => void;
  isExporting: boolean;
}

export function ProgressSidebar({ 
  session, 
  completedStages, 
  currentStage, 
  stageNames,
  onExportPDF,
  onEmailShare,
  isExporting 
}: ProgressSidebarProps) {
  return (
    <div className="space-y-6">
      {/* Current Progress */}
      <Card className="forest-border-200">
        <CardContent className="p-6">
          <h4 className="font-semibold forest-text-700 mb-4">Your Progress</h4>
          <div className="space-y-3">
            {stageNames.map((stageName, index) => {
              const stageNumber = index + 1;
              const isCompleted = completedStages.includes(stageNumber);
              const isCurrent = stageNumber === currentStage;
              
              return (
                <div key={stageNumber} className="flex items-center">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 ${
                    isCompleted 
                      ? "forest-bg-500" 
                      : isCurrent 
                        ? "forest-bg-300" 
                        : "bg-gray-200"
                  }`}>
                    {isCompleted ? (
                      <Check className="w-3 h-3 text-white" />
                    ) : (
                      <span className={`text-xs font-medium ${
                        isCurrent ? "forest-text-700" : "text-gray-500"
                      }`}>
                        {stageNumber}
                      </span>
                    )}
                  </div>
                  <span className={`text-sm ${
                    isCompleted 
                      ? "forest-text-600" 
                      : isCurrent 
                        ? "font-medium forest-text-700" 
                        : "text-gray-500"
                  }`}>
                    {stageName} {isCompleted && "completed"}
                    {isCurrent && "exploring"}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Resources */}
      <Card className="forest-border-200">
        <CardContent className="p-6">
          <h4 className="font-semibold forest-text-700 mb-4">Helpful Resources</h4>
          <div className="space-y-3">
            <a 
              href="#" 
              className="block p-3 border forest-border-200 rounded-lg hover:forest-bg-50 transition-colors"
            >
              <div className="flex items-start">
                <img 
                  src="https://images.unsplash.com/photo-1581092795442-6d2eac52d528?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60" 
                  alt="Green technology lab" 
                  className="w-8 h-8 rounded object-cover mr-3 mt-1" 
                />
                <div className="flex-1">
                  <h5 className="text-sm font-medium forest-text-700">Clean Energy Job Database</h5>
                  <p className="text-xs forest-text-500">Browse current opportunities in renewable energy</p>
                </div>
                <ExternalLink className="w-4 h-4 forest-text-400 mt-1" />
              </div>
            </a>
            
            <a 
              href="#" 
              className="block p-3 border forest-border-200 rounded-lg hover:forest-bg-50 transition-colors"
            >
              <div className="flex items-start">
                <img 
                  src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60" 
                  alt="Career exploration meeting" 
                  className="w-8 h-8 rounded object-cover mr-3 mt-1" 
                />
                <div className="flex-1">
                  <h5 className="text-sm font-medium forest-text-700">Education Pathways Guide</h5>
                  <p className="text-xs forest-text-500">Find degree programs and certifications</p>
                </div>
                <ExternalLink className="w-4 h-4 forest-text-400 mt-1" />
              </div>
            </a>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="forest-border-200">
        <CardContent className="p-6">
          <h4 className="font-semibold forest-text-700 mb-4">Quick Actions</h4>
          <div className="space-y-3">
            <Button 
              className="w-full forest-bg-500 hover:forest-bg-600 text-white"
              onClick={() => window.location.href = `/stage/${currentStage + 1}`}
              disabled={currentStage >= 7}
            >
              Continue to Next Stage
            </Button>
            <Button 
              variant="outline"
              className="w-full forest-border-300 hover:forest-bg-50 forest-text-700"
              onClick={onExportPDF}
              disabled={isExporting}
            >
              <FileDown className="w-4 h-4 mr-2" />
              Export Current Progress
            </Button>
            <Button 
              variant="outline"
              className="w-full forest-border-300 hover:forest-bg-50 forest-text-700"
              onClick={onEmailShare}
            >
              <Mail className="w-4 h-4 mr-2" />
              Share via Email
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
