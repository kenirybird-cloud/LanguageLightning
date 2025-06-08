import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { CareerSession, CareerTheme, AnchorQuestion, StageResponse, StageResource, InsertCareerSession, InsertStageResponse } from "@shared/schema";

export function useCareerData(sessionId: string, currentStage: number) {
  const queryClient = useQueryClient();

  // Get or create session
  const { data: session, isLoading: sessionLoading } = useQuery<CareerSession | null>({
    queryKey: ["/api/session", sessionId],
    queryFn: async () => {
      try {
        const response = await fetch(`/api/session/${sessionId}`);
        if (response.status === 404) {
          // Create new session if not found
          const newSession = await apiRequest("POST", "/api/session", {
            sessionId,
            currentStage,
            stageData: {},
            selectedThemes: [],
            completedStages: [],
          });
          return await newSession.json();
        }
        if (!response.ok) {
          throw new Error("Failed to fetch session");
        }
        return await response.json();
      } catch (error) {
        // Create new session on error
        const newSession = await apiRequest("POST", "/api/session", {
          sessionId,
          currentStage,
          stageData: {},
          selectedThemes: [],
          completedStages: [],
        });
        return await newSession.json();
      }
    },
  });

  // Get themes
  const { data: themes, isLoading: themesLoading } = useQuery<CareerTheme[]>({
    queryKey: ["/api/themes"],
  });

  // Get questions for current stage
  const { data: questions, isLoading: questionsLoading } = useQuery<AnchorQuestion[]>({
    queryKey: ["/api/questions", { stage: currentStage }],
    queryFn: async () => {
      const response = await fetch(`/api/questions?stage=${currentStage}`);
      if (!response.ok) {
        throw new Error("Failed to fetch questions");
      }
      return await response.json();
    },
  });

  // Get responses for session
  const { data: responses, isLoading: responsesLoading } = useQuery<StageResponse[]>({
    queryKey: ["/api/responses", sessionId],
    queryFn: async () => {
      const response = await fetch(`/api/responses/${sessionId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch responses");
      }
      return await response.json();
    },
    enabled: !!sessionId,
  });

  // Get resources for current stage
  const { data: stageResources, isLoading: resourcesLoading } = useQuery<StageResource[]>({
    queryKey: ["/api/resources", currentStage],
    queryFn: async () => {
      const response = await fetch(`/api/resources/${currentStage}`);
      if (!response.ok) {
        throw new Error("Failed to fetch stage resources");
      }
      return await response.json();
    },
  });

  // Update session mutation
  const updateSession = useMutation({
    mutationFn: async (updates: Partial<InsertCareerSession>) => {
      const response = await apiRequest("PUT", `/api/session/${sessionId}`, updates);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/session", sessionId] });
    },
  });

  // Create response mutation
  const createResponse = useMutation({
    mutationFn: async (responseData: InsertStageResponse) => {
      const response = await apiRequest("POST", "/api/responses", responseData);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/responses", sessionId] });
    },
  });

  return {
    session,
    themes,
    questions,
    responses,
    stageResources,
    updateSession,
    createResponse,
    isLoading: sessionLoading || themesLoading || questionsLoading || responsesLoading || resourcesLoading,
  };
}
