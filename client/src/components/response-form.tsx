import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Save, Plus, X } from "lucide-react";
import type { AnchorQuestion, StageResponse } from "@shared/schema";

interface ResponseFormProps {
  questions: AnchorQuestion[];
  selectedQuestions: number[];
  responses: StageResponse[];
  onSaveResponse: (questionId: number, response: string, notes: string[]) => void;
  currentStage: number;
}

export function ResponseForm({ 
  questions, 
  selectedQuestions, 
  responses, 
  onSaveResponse,
  currentStage 
}: ResponseFormProps) {
  const [activeResponses, setActiveResponses] = useState<Record<number, { response: string; notes: string[] }>>({});
  const [newNote, setNewNote] = useState<Record<number, string>>({});

  const selectedQuestionsData = questions.filter(q => selectedQuestions.includes(q.id));

  const getExistingResponse = (questionId: number) => {
    return responses.find(r => r.questionId === questionId);
  };

  const getCurrentResponse = (questionId: number) => {
    const existing = getExistingResponse(questionId);
    const active = activeResponses[questionId];
    
    return {
      response: active?.response || existing?.response || "",
      notes: active?.notes || (existing?.responseData as any)?.notes || []
    };
  };

  const updateResponse = (questionId: number, field: 'response' | 'notes', value: string | string[]) => {
    setActiveResponses(prev => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        response: prev[questionId]?.response || "",
        notes: prev[questionId]?.notes || [],
        [field]: value
      }
    }));
  };

  const addNote = (questionId: number) => {
    const noteText = newNote[questionId]?.trim();
    if (!noteText) return;

    const current = getCurrentResponse(questionId);
    updateResponse(questionId, 'notes', [...current.notes, noteText]);
    setNewNote(prev => ({ ...prev, [questionId]: "" }));
  };

  const removeNote = (questionId: number, noteIndex: number) => {
    const current = getCurrentResponse(questionId);
    const updatedNotes = current.notes.filter((_, index) => index !== noteIndex);
    updateResponse(questionId, 'notes', updatedNotes);
  };

  const saveResponse = (questionId: number) => {
    const current = getCurrentResponse(questionId);
    onSaveResponse(questionId, current.response, current.notes);
    
    // Clear active state for this question
    setActiveResponses(prev => {
      const updated = { ...prev };
      delete updated[questionId];
      return updated;
    });
  };

  if (selectedQuestionsData.length === 0) {
    return (
      <Card className="forest-border-200">
        <CardContent className="p-6">
          <div className="text-center forest-text-600">
            <p className="text-lg font-medium mb-2">Ready to explore?</p>
            <p>Select one or more questions above to begin your stage {currentStage} exploration.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="forest-border-200">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold forest-text-700 mb-4">
            Your Stage {currentStage} Responses
          </h3>
          <p className="forest-text-600 mb-6">
            Reflect on your selected questions and record your insights, discoveries, and action items.
          </p>

          <div className="space-y-8">
            {selectedQuestionsData.map((question) => {
              const current = getCurrentResponse(question.id);
              const hasChanges = activeResponses[question.id];
              const existing = getExistingResponse(question.id);

              return (
                <div key={question.id} className="border forest-border-200 rounded-lg p-6">
                  <div className="mb-4">
                    <h4 className="font-medium forest-text-700 mb-2">
                      {question.question}
                    </h4>
                    {question.description && (
                      <p className="text-sm forest-text-600 mb-3">
                        {question.description}
                      </p>
                    )}
                    {question.tags && question.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {question.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    {/* Main Response */}
                    <div>
                      <Label htmlFor={`response-${question.id}`} className="forest-text-700">
                        Your Response
                      </Label>
                      <Textarea
                        id={`response-${question.id}`}
                        value={current.response}
                        onChange={(e) => updateResponse(question.id, 'response', e.target.value)}
                        placeholder="Share your thoughts, insights, or findings..."
                        className="mt-2 min-h-[100px]"
                      />
                    </div>

                    {/* Notes Section */}
                    <div>
                      <Label className="forest-text-700 mb-2 block">
                        Notes & Action Items
                      </Label>
                      
                      {/* Existing Notes */}
                      {current.notes.length > 0 && (
                        <div className="space-y-2 mb-3">
                          {current.notes.map((note, index) => (
                            <div key={index} className="flex items-start gap-2 p-2 bg-gray-50 rounded">
                              <span className="flex-1 text-sm">{note}</span>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => removeNote(question.id, index)}
                                className="h-6 w-6 p-0 hover:bg-red-100"
                              >
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Add New Note */}
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newNote[question.id] || ""}
                          onChange={(e) => setNewNote(prev => ({ ...prev, [question.id]: e.target.value }))}
                          placeholder="Add a note or action item..."
                          className="flex-1 px-3 py-2 border forest-border-200 rounded text-sm"
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              addNote(question.id);
                            }
                          }}
                        />
                        <Button
                          size="sm"
                          onClick={() => addNote(question.id)}
                          disabled={!newNote[question.id]?.trim()}
                          className="forest-bg-500 hover:forest-bg-600"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Save Button */}
                    <div className="flex justify-between items-center pt-2">
                      <div className="text-sm forest-text-500">
                        {existing ? (
                          <span>✓ Response saved</span>
                        ) : (
                          <span>Draft response</span>
                        )}
                      </div>
                      <Button
                        onClick={() => saveResponse(question.id)}
                        disabled={!current.response.trim() && current.notes.length === 0}
                        className={`${hasChanges || !existing ? 'forest-bg-500 hover:forest-bg-600' : 'forest-bg-300'} text-white`}
                      >
                        <Save className="w-4 h-4 mr-2" />
                        {hasChanges ? 'Save Changes' : existing ? 'Saved' : 'Save Response'}
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}