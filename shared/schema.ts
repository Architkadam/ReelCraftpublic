import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  subscription: text("subscription").default("free"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const videos = pgTable("videos", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  title: text("title").notNull(),
  prompt: text("prompt").notNull(),
  script: text("script"),
  voice: text("voice").notNull(),
  duration: integer("duration").notNull(), // seconds
  aspectRatio: text("aspect_ratio").notNull(),
  status: text("status").default("pending"), // pending, processing, completed, failed
  videoUrl: text("video_url"),
  thumbnailUrl: text("thumbnail_url"),
  settings: jsonb("settings"),
  views: integer("views").default(0),
  platform: text("platform"), // tiktok, instagram, youtube
  postedAt: timestamp("posted_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const analytics = pgTable("analytics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  videoId: varchar("video_id").references(() => videos.id).notNull(),
  platform: text("platform").notNull(),
  views: integer("views").default(0),
  likes: integer("likes").default(0),
  shares: integer("shares").default(0),
  comments: integer("comments").default(0),
  engagement: integer("engagement").default(0),
  recordedAt: timestamp("recorded_at").defaultNow(),
});

export const automationSettings = pgTable("automation_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  isActive: boolean("is_active").default(false),
  platforms: text("platforms").array(),
  postingSchedule: jsonb("posting_schedule"),
  contentTopics: text("content_topics").array(),
  voicePreference: text("voice_preference"),
  videoStyle: text("video_style"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  email: true,
  password: true,
});

export const insertVideoSchema = createInsertSchema(videos).pick({
  title: true,
  prompt: true,
  voice: true,
  duration: true,
  aspectRatio: true,
  settings: true,
});

export const insertAnalyticsSchema = createInsertSchema(analytics).pick({
  videoId: true,
  platform: true,
  views: true,
  likes: true,
  shares: true,
  comments: true,
});

export const insertAutomationSettingsSchema = createInsertSchema(automationSettings).pick({
  platforms: true,
  postingSchedule: true,
  contentTopics: true,
  voicePreference: true,
  videoStyle: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertVideo = z.infer<typeof insertVideoSchema>;
export type Video = typeof videos.$inferSelect;
export type InsertAnalytics = z.infer<typeof insertAnalyticsSchema>;
export type Analytics = typeof analytics.$inferSelect;
export type InsertAutomationSettings = z.infer<typeof insertAutomationSettingsSchema>;
export type AutomationSettings = typeof automationSettings.$inferSelect;
