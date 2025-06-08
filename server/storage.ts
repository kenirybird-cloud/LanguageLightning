import { users, careerSessions, careerThemes, anchorQuestions, stageResponses, type User, type InsertUser, type CareerSession, type InsertCareerSession, type CareerTheme, type InsertCareerTheme, type AnchorQuestion, type InsertAnchorQuestion, type StageResponse, type InsertStageResponse } from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getCareerSession(sessionId: string): Promise<CareerSession | undefined>;
  createCareerSession(session: InsertCareerSession): Promise<CareerSession>;
  updateCareerSession(sessionId: string, updates: Partial<InsertCareerSession>): Promise<CareerSession | undefined>;
  
  getAllCareerThemes(): Promise<CareerTheme[]>;
  getCareerTheme(id: number): Promise<CareerTheme | undefined>;
  createCareerTheme(theme: InsertCareerTheme): Promise<CareerTheme>;
  
  getAnchorQuestionsByStageAndTheme(stage: number, themeId?: number): Promise<AnchorQuestion[]>;
  createAnchorQuestion(question: InsertAnchorQuestion): Promise<AnchorQuestion>;
  
  getStageResponses(sessionId: string, stage?: number): Promise<StageResponse[]>;
  createStageResponse(response: InsertStageResponse): Promise<StageResponse>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private careerSessions: Map<string, CareerSession>;
  private careerThemes: Map<number, CareerTheme>;
  private anchorQuestions: Map<number, AnchorQuestion>;
  private stageResponses: Map<number, StageResponse>;
  private currentUserId: number;
  private currentThemeId: number;
  private currentQuestionId: number;
  private currentResponseId: number;

  constructor() {
    this.users = new Map();
    this.careerSessions = new Map();
    this.careerThemes = new Map();
    this.anchorQuestions = new Map();
    this.stageResponses = new Map();
    this.currentUserId = 1;
    this.currentThemeId = 1;
    this.currentQuestionId = 1;
    this.currentResponseId = 1;
    
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Initialize career themes
    const themes: InsertCareerTheme[] = [
      {
        name: "Water & Marine",
        description: "Protect aquatic ecosystems and ensure clean water access for communities worldwide.",
        category: "conservation",
        imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
        tags: ["Marine Biology", "Water Engineering", "Policy"],
        isActive: true,
      },
      {
        name: "Renewable Energy",
        description: "Drive the transition to clean energy through innovative technologies and sustainable solutions.",
        category: "energy",
        imageUrl: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
        tags: ["Solar Engineering", "Wind Technology", "Grid Systems"],
        isActive: true,
      },
      {
        name: "Green Building",
        description: "Design and construct environmentally responsible buildings that reduce energy consumption.",
        category: "construction",
        imageUrl: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
        tags: ["Architecture", "Construction", "HVAC"],
        isActive: true,
      },
      {
        name: "Environmental Education",
        description: "Educate communities about environmental issues and inspire sustainable behaviors.",
        category: "education",
        imageUrl: "https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300",
        tags: ["Teaching", "Curriculum", "Outreach"],
        isActive: true,
      },
    ];

    themes.forEach(theme => this.createCareerTheme(theme));

    // Initialize anchor questions
    const questions: InsertAnchorQuestion[] = [
      {
        themeId: 2, // Renewable Energy
        stage: 3,
        question: "What specific renewable energy technologies interest you most?",
        description: "Explore solar, wind, hydroelectric, geothermal, and emerging clean energy technologies.",
        tags: ["Solar Engineering", "Wind Systems", "Battery Storage"],
        isActive: true,
      },
      {
        themeId: 2,
        stage: 3,
        question: "How do you prefer to contribute to clean energy projects?",
        description: "Consider whether you prefer hands-on technical work, research and development, policy advocacy, or business development.",
        tags: ["Technical Design", "Project Management", "Policy Work"],
        isActive: true,
      },
      {
        themeId: 2,
        stage: 3,
        question: "What scale of renewable energy projects excites you?",
        description: "Think about residential installations, community projects, or large utility-scale developments.",
        tags: ["Residential Systems", "Community Scale", "Utility Projects"],
        isActive: true,
      },
    ];

    questions.forEach(question => this.createAnchorQuestion(question));
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getCareerSession(sessionId: string): Promise<CareerSession | undefined> {
    return this.careerSessions.get(sessionId);
  }

  async createCareerSession(session: InsertCareerSession): Promise<CareerSession> {
    const now = new Date().toISOString();
    const careerSession: CareerSession = {
      id: this.currentUserId++,
      ...session,
      createdAt: now,
      updatedAt: now,
    };
    this.careerSessions.set(session.sessionId, careerSession);
    return careerSession;
  }

  async updateCareerSession(sessionId: string, updates: Partial<InsertCareerSession>): Promise<CareerSession | undefined> {
    const session = this.careerSessions.get(sessionId);
    if (!session) return undefined;
    
    const updatedSession: CareerSession = {
      ...session,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.careerSessions.set(sessionId, updatedSession);
    return updatedSession;
  }

  async getAllCareerThemes(): Promise<CareerTheme[]> {
    return Array.from(this.careerThemes.values()).filter(theme => theme.isActive);
  }

  async getCareerTheme(id: number): Promise<CareerTheme | undefined> {
    return this.careerThemes.get(id);
  }

  async createCareerTheme(theme: InsertCareerTheme): Promise<CareerTheme> {
    const id = this.currentThemeId++;
    const careerTheme: CareerTheme = { id, ...theme };
    this.careerThemes.set(id, careerTheme);
    return careerTheme;
  }

  async getAnchorQuestionsByStageAndTheme(stage: number, themeId?: number): Promise<AnchorQuestion[]> {
    return Array.from(this.anchorQuestions.values()).filter(
      question => question.stage === stage && 
                 question.isActive && 
                 (!themeId || question.themeId === themeId)
    );
  }

  async createAnchorQuestion(question: InsertAnchorQuestion): Promise<AnchorQuestion> {
    const id = this.currentQuestionId++;
    const anchorQuestion: AnchorQuestion = { id, ...question };
    this.anchorQuestions.set(id, anchorQuestion);
    return anchorQuestion;
  }

  async getStageResponses(sessionId: string, stage?: number): Promise<StageResponse[]> {
    return Array.from(this.stageResponses.values()).filter(
      response => response.sessionId === sessionId && (!stage || response.stage === stage)
    );
  }

  async createStageResponse(response: InsertStageResponse): Promise<StageResponse> {
    const id = this.currentResponseId++;
    const stageResponse: StageResponse = {
      id,
      ...response,
      createdAt: new Date().toISOString(),
    };
    this.stageResponses.set(id, stageResponse);
    return stageResponse;
  }
}

export const storage = new MemStorage();
