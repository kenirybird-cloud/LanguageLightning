import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import type { AnchorQuestion } from "@shared/schema";

interface AnchorQuestionsProps {
  questions: AnchorQuestion[];
  selectedQuestions: number[];
  onQuestionSelection: (questionId: number) => void;
}

export function AnchorQuestions({ questions, selectedQuestions, onQuestionSelection }: AnchorQuestionsProps) {
  if (questions.length === 0) {
    return (
      <Card className="forest-border-200">
        <CardContent className="p-6">
          <div className="text-center forest-text-600">
            <p>Select a theme above to see related exploration questions.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="forest-border-200">
      <CardContent className="p-6">
        <h4 className="font-semibold forest-text-700 mb-4">
          Explore Career Questions
        </h4>
        <div className="space-y-4">
          {questions.map((question) => {
            const isSelected = selectedQuestions.includes(question.id);
            
            return (
              <div
                key={question.id}
                className={`border rounded-lg p-4 transition-colors cursor-pointer ${
                  isSelected 
                    ? "forest-border-400 forest-bg-50" 
                    : "forest-border-200 hover:forest-bg-50"
                }`}
                onClick={() => onQuestionSelection(question.id)}
              >
                <div className="flex items-start">
                  <Checkbox 
                    checked={isSelected}
                    onChange={() => onQuestionSelection(question.id)}
                    className="mt-1 mr-3 forest-text-500"
                  />
                  <div className="flex-1">
                    <h5 className="font-medium forest-text-700 mb-2">
                      {question.question}
                    </h5>
                    {question.description && (
                      <p className="text-sm forest-text-600 mb-2">
                        {question.description}
                      </p>
                    )}
                    {question.tags && question.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {question.tags.map((tag) => (
                          <Badge 
                            key={tag} 
                            variant="outline" 
                            className="text-xs forest-bg-100 forest-text-600"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
