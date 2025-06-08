import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, FileDown, Mail, ExternalLink, Eye, TrendingUp } from "lucide-react";
import { ResponseViewer } from "@/components/response-viewer";
import type { CareerSession, StageResource, StageResponse, AnchorQuestion } from "@shared/schema";

interface ProgressSidebarProps {
  session: CareerSession | null | undefined;
  completedStages: number[];
  currentStage: number;
  stageNames: string[];
  stageResources: StageResource[];
  responses: StageResponse[];
  questions: AnchorQuestion[];
  onExportPDF: () => void;
  onEmailShare: () => void;
  isExporting: boolean;
}

export function ProgressSidebar({ 
  session, 
  completedStages, 
  currentStage, 
  stageNames,
  stageResources,
  responses,
  questions,
  onExportPDF,
  onEmailShare,
  isExporting 
}: ProgressSidebarProps) {
  const [activeTab, setActiveTab] = useState("progress");
  
  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="progress">Progress</TabsTrigger>
          <TabsTrigger value="responses" className="relative">
            <Eye className="w-4 h-4 mr-2" />
            Responses
            {responses.length > 0 && (
              <span className="ml-1 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {responses.length}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="progress">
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
                            ? 'forest-bg-500 text-white' 
                            : isCurrent 
                            ? 'forest-bg-200 forest-text-700' 
                            : 'bg-gray-100 text-gray-400'
                        }`}>
                          {isCompleted ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <span className="text-xs font-medium">{stageNumber}</span>
                          )}
                        </div>
                        <span className={`text-sm ${
                          isCurrent ? 'font-medium forest-text-700' : 'forest-text-600'
                        }`}>
                          {stageName}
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
                <h4 className="font-semibold forest-text-700 mb-4">Stage {currentStage} Resources</h4>
                <div className="space-y-3">
                  {stageResources.length > 0 ? (
                    stageResources.map((resource) => (
                      <a 
                        key={resource.id}
                        href={resource.url} 
                        className="block p-3 border forest-border-200 rounded-lg hover:forest-bg-50 transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <div className="flex items-start">
                          <img 
                            src={resource.imageUrl || "https://images.unsplash.com/photo-1581092795442-6d2eac52d528?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60"} 
                            alt={resource.title} 
                            className="w-8 h-8 rounded object-cover mr-3 mt-1" 
                          />
                          <div className="flex-1">
                            <h5 className="text-sm font-medium forest-text-700">{resource.title}</h5>
                            <p className="text-xs forest-text-500">{resource.description}</p>
                            {resource.category && (
                              <span className="inline-block mt-1 px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                                {resource.category}
                              </span>
                            )}
                          </div>
                          <ExternalLink className="w-4 h-4 forest-text-400 mt-1" />
                        </div>
                      </a>
                    ))
                  ) : (
                    <div className="text-center forest-text-500 py-4">
                      <p className="text-sm">No resources available for this stage yet.</p>
                      <p className="text-xs mt-1">Check back later for updates!</p>
                    </div>
                  )}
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
                    {currentStage >= 7 ? 'Journey Complete!' : 'Continue to Next Stage'}
                  </Button>
                  
                  {responses.length > 0 && (
                    <Button 
                      variant="outline"
                      className="w-full forest-border-300 hover:forest-bg-50 forest-text-700"
                      onClick={() => window.location.href = '/dashboard'}
                    >
                      <TrendingUp className="w-4 h-4 mr-2" />
                      View Results Dashboard
                    </Button>
                  )}
                  <Button 
                    variant="outline"
                    className="w-full forest-border-300 hover:forest-bg-50 forest-text-700"
                    onClick={onExportPDF}
                    disabled={isExporting}
                  >
                    <FileDown className="w-4 h-4 mr-2" />
                    {isExporting ? "Exporting..." : "Export PDF"}
                  </Button>
                  <Button 
                    variant="outline"
                    className="w-full forest-border-300 hover:forest-bg-50 forest-text-700"
                    onClick={onEmailShare}
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Email Progress
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="responses">
          <ResponseViewer
            responses={responses}
            questions={questions}
            currentStage={currentStage}
            showAllStages={true}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}