import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCareerSessionSchema, insertStageResponseSchema, insertAnchorQuestionSchema, insertStageResourceSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Career session routes
  app.get("/api/session/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const session = await storage.getCareerSession(sessionId);
      
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }
      
      res.json(session);
    } catch (error) {
      res.status(500).json({ message: "Failed to get session" });
    }
  });

  app.post("/api/session", async (req, res) => {
    try {
      const sessionData = insertCareerSessionSchema.parse(req.body);
      const session = await storage.createCareerSession(sessionData);
      res.json(session);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid session data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create session" });
    }
  });

  app.put("/api/session/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const updates = req.body;
      
      const updatedSession = await storage.updateCareerSession(sessionId, updates);
      
      if (!updatedSession) {
        return res.status(404).json({ message: "Session not found" });
      }
      
      res.json(updatedSession);
    } catch (error) {
      res.status(500).json({ message: "Failed to update session" });
    }
  });

  // Career themes routes
  app.get("/api/themes", async (req, res) => {
    try {
      const themes = await storage.getAllCareerThemes();
      res.json(themes);
    } catch (error) {
      res.status(500).json({ message: "Failed to get themes" });
    }
  });

  app.get("/api/themes/:id", async (req, res) => {
    try {
      const themeId = parseInt(req.params.id);
      const theme = await storage.getCareerTheme(themeId);
      
      if (!theme) {
        return res.status(404).json({ message: "Theme not found" });
      }
      
      res.json(theme);
    } catch (error) {
      res.status(500).json({ message: "Failed to get theme" });
    }
  });

  // Anchor questions routes
  app.get("/api/questions", async (req, res) => {
    try {
      const stage = parseInt(req.query.stage as string) || 1;
      const themeId = req.query.themeId ? parseInt(req.query.themeId as string) : undefined;
      
      const questions = await storage.getAnchorQuestionsByStageAndTheme(stage, themeId);
      res.json(questions);
    } catch (error) {
      res.status(500).json({ message: "Failed to get questions" });
    }
  });

  // Stage responses routes
  app.get("/api/responses/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const stage = req.query.stage ? parseInt(req.query.stage as string) : undefined;
      
      const responses = await storage.getStageResponses(sessionId, stage);
      res.json(responses);
    } catch (error) {
      res.status(500).json({ message: "Failed to get responses" });
    }
  });

  app.post("/api/responses", async (req, res) => {
    try {
      const responseData = insertStageResponseSchema.parse(req.body);
      const response = await storage.createStageResponse(responseData);
      res.json(response);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid response data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create response" });
    }
  });

  // Stage resources routes
  app.get("/api/resources/:stage", async (req, res) => {
    try {
      const stage = parseInt(req.params.stage);
      const resources = await storage.getStageResources(stage);
      res.json(resources);
    } catch (error) {
      res.status(500).json({ message: "Failed to get stage resources" });
    }
  });

  // Admin API Routes
  
  // Get all resources (for admin)
  app.get('/api/resources/all', async (req, res) => {
    try {
      const resources = await storage.getAllStageResources();
      res.json(resources);
    } catch (error) {
      console.error('Error fetching all resources:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Create new resource
  app.post('/api/resources', async (req, res) => {
    try {
      const result = insertStageResourceSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: 'Invalid resource data', errors: result.error.errors });
      }
      
      const resource = await storage.createStageResource(result.data);
      res.json(resource);
    } catch (error) {
      console.error('Error creating resource:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Update resource
  app.put('/api/resources/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const resource = await storage.updateStageResource(id, req.body);
      if (!resource) {
        return res.status(404).json({ message: 'Resource not found' });
      }
      res.json(resource);
    } catch (error) {
      console.error('Error updating resource:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Delete resource
  app.delete('/api/resources/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.deleteStageResource(id);
      if (!success) {
        return res.status(404).json({ message: 'Resource not found' });
      }
      res.json({ message: 'Resource deleted successfully' });
    } catch (error) {
      console.error('Error deleting resource:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Create new question
  app.post('/api/questions', async (req, res) => {
    try {
      const result = insertAnchorQuestionSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: 'Invalid question data', errors: result.error.errors });
      }
      
      const question = await storage.createAnchorQuestion(result.data);
      res.json(question);
    } catch (error) {
      console.error('Error creating question:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Update question
  app.put('/api/questions/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const question = await storage.updateAnchorQuestion(id, req.body);
      if (!question) {
        return res.status(404).json({ message: 'Question not found' });
      }
      res.json(question);
    } catch (error) {
      console.error('Error updating question:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Delete question
  app.delete('/api/questions/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.deleteAnchorQuestion(id);
      if (!success) {
        return res.status(404).json({ message: 'Question not found' });
      }
      res.json({ message: 'Question deleted successfully' });
    } catch (error) {
      console.error('Error deleting question:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  });

  // Export functionality
  app.post("/api/export/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const session = await storage.getCareerSession(sessionId);
      
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }
      
      const responses = await storage.getStageResponses(sessionId);
      const themes = await storage.getAllCareerThemes();
      
      const exportData = {
        session,
        responses,
        themes: themes.filter(theme => session.selectedThemes?.includes(theme.name.toLowerCase().replace(/\s+/g, '-'))),
        exportedAt: new Date().toISOString(),
      };
      
      res.json(exportData);
    } catch (error) {
      res.status(500).json({ message: "Failed to export session data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
