import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const careerSessions = pgTable("career_sessions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id"),
  sessionId: text("session_id").notNull(),
  currentStage: integer("current_stage").default(1),
  stageData: jsonb("stage_data").default({}),
  selectedThemes: text("selected_themes").array().default([]),
  completedStages: integer("completed_stages").array().default([]),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const careerThemes = pgTable("career_themes", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  imageUrl: text("image_url"),
  tags: text("tags").array().default([]),
  isActive: boolean("is_active").default(true),
});

export const anchorQuestions = pgTable("anchor_questions", {
  id: serial("id").primaryKey(),
  themeId: integer("theme_id"),
  stage: integer("stage").notNull(),
  question: text("question").notNull(),
  description: text("description"),
  tags: text("tags").array().default([]),
  isActive: boolean("is_active").default(true),
});

export const stageResponses = pgTable("stage_responses", {
  id: serial("id").primaryKey(),
  sessionId: text("session_id").notNull(),
  stage: integer("stage").notNull(),
  questionId: integer("question_id"),
  response: text("response"),
  responseData: jsonb("response_data").default({}),
  createdAt: text("created_at").notNull(),
});

export const stageResources = pgTable("stage_resources", {
  id: serial("id").primaryKey(),
  stage: integer("stage").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  url: text("url").notNull(),
  imageUrl: text("image_url"),
  category: text("category").notNull(),
  tags: text("tags").array().default([]),
  isActive: boolean("is_active").default(true),
});

export const insertCareerSessionSchema = createInsertSchema(careerSessions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCareerThemeSchema = createInsertSchema(careerThemes).omit({
  id: true,
});

export const insertAnchorQuestionSchema = createInsertSchema(anchorQuestions).omit({
  id: true,
});

export const insertStageResponseSchema = createInsertSchema(stageResponses).omit({
  id: true,
  createdAt: true,
});

export const insertStageResourceSchema = createInsertSchema(stageResources).omit({
  id: true,
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type CareerSession = typeof careerSessions.$inferSelect;
export type InsertCareerSession = z.infer<typeof insertCareerSessionSchema>;
export type CareerTheme = typeof careerThemes.$inferSelect;
export type InsertCareerTheme = z.infer<typeof insertCareerThemeSchema>;
export type AnchorQuestion = typeof anchorQuestions.$inferSelect;
export type InsertAnchorQuestion = z.infer<typeof insertAnchorQuestionSchema>;
export type StageResponse = typeof stageResponses.$inferSelect;
export type InsertStageResponse = z.infer<typeof insertStageResponseSchema>;
export type StageResource = typeof stageResources.$inferSelect;
export type InsertStageResource = z.infer<typeof insertStageResourceSchema>;
