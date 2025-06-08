import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, ChevronRight, Calendar, MessageSquare, StickyNote } from "lucide-react";
import type { StageResponse, AnchorQuestion } from "@shared/schema";

interface ResponseViewerProps {
  responses: StageResponse[];
  questions: AnchorQuestion[];
  currentStage?: number;
  showAllStages?: boolean;
}

export function ResponseViewer({ 
  responses, 
  questions, 
  currentStage,
  showAllStages = false 
}: ResponseViewerProps) {
  const [openStages, setOpenStages] = useState<Set<number>>(new Set(currentStage ? [currentStage] : []));

  const toggleStage = (stage: number) => {
    setOpenStages(prev => {
      const newSet = new Set(prev);
      if (newSet.has(stage)) {
        newSet.delete(stage);
      } else {
        newSet.add(stage);
      }
      return newSet;
    });
  };

  // Group responses by stage
  const responsesByStage = responses.reduce((acc, response) => {
    if (!acc[response.stage]) {
      acc[response.stage] = [];
    }
    acc[response.stage].push(response);
    return acc;
  }, {} as Record<number, StageResponse[]>);

  // Filter stages to show
  const stagesToShow = showAllStages 
    ? Object.keys(responsesByStage).map(Number).sort()
    : currentStage ? [currentStage] : [];

  const getQuestionForResponse = (response: StageResponse) => {
    return questions.find(q => q.id === response.questionId);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getNotes = (response: StageResponse): string[] => {
    try {
      const data = response.responseData as any;
      return data?.notes || [];
    } catch {
      return [];
    }
  };

  if (stagesToShow.length === 0) {
    return (
      <Card className="forest-border-200">
        <CardContent className="p-6">
          <div className="text-center forest-text-600">
            <MessageSquare className="w-12 h-12 mx-auto mb-4 forest-text-400" />
            <p className="text-lg font-medium mb-2">No responses yet</p>
            <p>Your saved responses will appear here as you complete anchor questions.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {stagesToShow.map(stage => {
        const stageResponses = responsesByStage[stage] || [];
        const isOpen = openStages.has(stage);

        return (
          <Card key={stage} className="forest-border-200">
            <Collapsible open={isOpen} onOpenChange={() => toggleStage(stage)}>
              <CollapsibleTrigger asChild>
                <CardHeader className="cursor-pointer hover:forest-bg-50 transition-colors">
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {isOpen ? (
                        <ChevronDown className="w-5 h-5 forest-text-500" />
                      ) : (
                        <ChevronRight className="w-5 h-5 forest-text-500" />
                      )}
                      <span className="forest-text-700">Stage {stage} Responses</span>
                      <Badge variant="outline" className="forest-text-600">
                        {stageResponses.length} saved
                      </Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
              </CollapsibleTrigger>

              <CollapsibleContent>
                <CardContent className="pt-0">
                  <div className="space-y-6">
                    {stageResponses.map((response) => {
                      const question = getQuestionForResponse(response);
                      const notes = getNotes(response);

                      return (
                        <div key={response.id} className="border-l-4 forest-border-300 pl-4">
                          <div className="mb-3">
                            <h4 className="font-medium forest-text-700 mb-1">
                              {question?.question || "Question not found"}
                            </h4>
                            <div className="flex items-center gap-2 text-sm forest-text-500 mb-2">
                              <Calendar className="w-4 h-4" />
                              <span>Saved {formatDate(response.createdAt)}</span>
                            </div>
                          </div>

                          {response.response && (
                            <div className="mb-4">
                              <h5 className="text-sm font-medium forest-text-600 mb-2 flex items-center gap-1">
                                <MessageSquare className="w-4 h-4" />
                                Your Response
                              </h5>
                              <div className="bg-gray-50 p-3 rounded border">
                                <p className="text-sm forest-text-700 whitespace-pre-wrap">
                                  {response.response}
                                </p>
                              </div>
                            </div>
                          )}

                          {notes.length > 0 && (
                            <div>
                              <h5 className="text-sm font-medium forest-text-600 mb-2 flex items-center gap-1">
                                <StickyNote className="w-4 h-4" />
                                Notes & Action Items ({notes.length})
                              </h5>
                              <div className="space-y-2">
                                {notes.map((note, index) => (
                                  <div key={index} className="bg-yellow-50 border border-yellow-200 p-2 rounded text-sm">
                                    {note}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>
        );
      })}
    </div>
  );
}