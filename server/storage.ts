import { users, careerSessions, careerThemes, anchorQuestions, stageResponses, stageResources, type User, type InsertUser, type CareerSession, type InsertCareerSession, type CareerTheme, type InsertCareerTheme, type AnchorQuestion, type InsertAnchorQuestion, type StageResponse, type InsertStageResponse, type StageResource, type InsertStageResource } from "@shared/schema";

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
  
  getStageResources(stage: number): Promise<StageResource[]>;
  getAllStageResources(): Promise<StageResource[]>;
  createStageResource(resource: InsertStageResource): Promise<StageResource>;
  updateStageResource(id: number, updates: Partial<InsertStageResource>): Promise<StageResource | undefined>;
  deleteStageResource(id: number): Promise<boolean>;
  
  updateAnchorQuestion(id: number, updates: Partial<InsertAnchorQuestion>): Promise<AnchorQuestion | undefined>;
  deleteAnchorQuestion(id: number): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private careerSessions: Map<string, CareerSession>;
  private careerThemes: Map<number, CareerTheme>;
  private anchorQuestions: Map<number, AnchorQuestion>;
  private stageResponses: Map<number, StageResponse>;
  private stageResources: Map<number, StageResource>;
  private currentUserId: number;
  private currentThemeId: number;
  private currentQuestionId: number;
  private currentResponseId: number;
  private currentResourceId: number;

  constructor() {
    this.users = new Map();
    this.careerSessions = new Map();
    this.careerThemes = new Map();
    this.anchorQuestions = new Map();
    this.stageResponses = new Map();
    this.stageResources = new Map();
    this.currentUserId = 1;
    this.currentThemeId = 1;
    this.currentQuestionId = 1;
    this.currentResponseId = 1;
    this.currentResourceId = 1;
    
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

    // Initialize stage resources with default content for each stage
    const resources: InsertStageResource[] = [
      // Stage 1: Values & Interests
      {
        stage: 1,
        title: "Values Assessment Tool",
        description: "Interactive assessment to identify your core environmental values and interests",
        url: "#values-assessment",
        imageUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
        category: "assessment",
        tags: ["values", "self-reflection", "sustainability"],
        isActive: true,
      },
      {
        stage: 1,
        title: "Environmental Career Personality Quiz",
        description: "Discover which environmental career paths match your personality type",
        url: "#personality-quiz",
        imageUrl: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
        category: "quiz",
        tags: ["personality", "career-match", "assessment"],
        isActive: true,
      },
      // Stage 2: Skills Assessment
      {
        stage: 2,
        title: "Green Skills Inventory",
        description: "Comprehensive assessment of your environmental and technical skills",
        url: "#skills-inventory",
        imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
        category: "assessment",
        tags: ["skills", "technical", "green-tech"],
        isActive: true,
      },
      {
        stage: 2,
        title: "Skills Gap Analysis Tool",
        description: "Identify skills you need to develop for your target environmental career",
        url: "#gap-analysis",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
        category: "planning",
        tags: ["gap-analysis", "development", "career-planning"],
        isActive: true,
      },
      // Stage 3: Career Themes
      {
        stage: 3,
        title: "Clean Energy Job Database",
        description: "Browse current opportunities in renewable energy and clean technology",
        url: "#energy-jobs",
        imageUrl: "https://images.unsplash.com/photo-1581092795442-6d2eac52d528?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
        category: "jobs",
        tags: ["renewable-energy", "job-search", "clean-tech"],
        isActive: true,
      },
      {
        stage: 3,
        title: "Sustainability Sectors Guide",
        description: "Comprehensive overview of different environmental career sectors",
        url: "#sectors-guide",
        imageUrl: "https://images.unsplash.com/photo-1569163139394-de4e4f43e4e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
        category: "guide",
        tags: ["sectors", "overview", "career-paths"],
        isActive: true,
      },
      // Stage 4: Education Paths
      {
        stage: 4,
        title: "Green Degree Programs Directory",
        description: "Find environmental and sustainability degree programs worldwide",
        url: "#degree-programs",
        imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
        category: "education",
        tags: ["degrees", "universities", "programs"],
        isActive: true,
      },
      {
        stage: 4,
        title: "Professional Certifications Guide",
        description: "Environmental certifications and professional development opportunities",
        url: "#certifications",
        imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
        category: "certification",
        tags: ["certifications", "professional-development", "credentials"],
        isActive: true,
      },
      // Stage 5: Industry Sectors
      {
        stage: 5,
        title: "Industry Sector Analysis",
        description: "Deep dive into specific environmental industry sectors and trends",
        url: "#industry-analysis",
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
        category: "analysis",
        tags: ["industry", "trends", "market-analysis"],
        isActive: true,
      },
      {
        stage: 5,
        title: "Company Research Tool",
        description: "Research environmental companies and organizations in your area of interest",
        url: "#company-research",
        imageUrl: "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
        category: "research",
        tags: ["companies", "employers", "organizations"],
        isActive: true,
      },
      // Stage 6: Experience Planning
      {
        stage: 6,
        title: "Internship Finder",
        description: "Find environmental internships and volunteer opportunities",
        url: "#internships",
        imageUrl: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
        category: "experience",
        tags: ["internships", "volunteer", "experience"],
        isActive: true,
      },
      {
        stage: 6,
        title: "Project Portfolio Builder",
        description: "Build a portfolio of environmental projects to showcase your skills",
        url: "#portfolio-builder",
        imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
        category: "portfolio",
        tags: ["portfolio", "projects", "showcase"],
        isActive: true,
      },
      // Stage 7: Action Plan
      {
        stage: 7,
        title: "Career Action Plan Template",
        description: "Step-by-step template to create your environmental career action plan",
        url: "#action-plan",
        imageUrl: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
        category: "planning",
        tags: ["action-plan", "goals", "career-strategy"],
        isActive: true,
      },
      {
        stage: 7,
        title: "Professional Network Builder",
        description: "Connect with environmental professionals and build your network",
        url: "#networking",
        imageUrl: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60",
        category: "networking",
        tags: ["networking", "professionals", "connections"],
        isActive: true,
      },
    ];

    resources.forEach(resource => {
      const id = this.currentResourceId++;
      const stageResource: StageResource = { id, ...resource };
      this.stageResources.set(id, stageResource);
    });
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

  async getStageResources(stage: number): Promise<StageResource[]> {
    return Array.from(this.stageResources.values()).filter(
      resource => resource.stage === stage && resource.isActive
    );
  }

  async createStageResource(resource: InsertStageResource): Promise<StageResource> {
    const id = this.currentResourceId++;
    const stageResource: StageResource = { 
      id, 
      ...resource,
      imageUrl: resource.imageUrl || null,
      tags: resource.tags || null,
      isActive: resource.isActive !== undefined ? resource.isActive : true
    };
    this.stageResources.set(id, stageResource);
    return stageResource;
  }

  async getAllStageResources(): Promise<StageResource[]> {
    return Array.from(this.stageResources.values());
  }

  async updateStageResource(id: number, updates: Partial<InsertStageResource>): Promise<StageResource | undefined> {
    const existing = this.stageResources.get(id);
    if (!existing) return undefined;

    const updated: StageResource = {
      ...existing,
      ...updates,
      imageUrl: updates.imageUrl !== undefined ? updates.imageUrl : existing.imageUrl,
      tags: updates.tags !== undefined ? updates.tags : existing.tags,
      isActive: updates.isActive !== undefined ? updates.isActive : existing.isActive
    };
    this.stageResources.set(id, updated);
    return updated;
  }

  async deleteStageResource(id: number): Promise<boolean> {
    return this.stageResources.delete(id);
  }

  async updateAnchorQuestion(id: number, updates: Partial<InsertAnchorQuestion>): Promise<AnchorQuestion | undefined> {
    const existing = this.anchorQuestions.get(id);
    if (!existing) return undefined;

    const updated: AnchorQuestion = {
      ...existing,
      ...updates,
      description: updates.description !== undefined ? updates.description : existing.description,
      tags: updates.tags !== undefined ? updates.tags : existing.tags,
      isActive: updates.isActive !== undefined ? updates.isActive : existing.isActive,
      themeId: updates.themeId !== undefined ? updates.themeId : existing.themeId
    };
    this.anchorQuestions.set(id, updated);
    return updated;
  }

  async deleteAnchorQuestion(id: number): Promise<boolean> {
    return this.anchorQuestions.delete(id);
  }
}

export const storage = new MemStorage();
