import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const media = pgTable("media", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  type: text("type").notNull(), // 'image', 'video', 'document'
  fileUrl: text("file_url").notNull(),
  thumbnailUrl: text("thumbnail_url"),
  views: integer("views").notNull().default(0),
});

export const insertMediaSchema = createInsertSchema(media).omit({
  id: true,
  views: true,
});

export type InsertMedia = z.infer<typeof insertMediaSchema>;
export type Media = typeof media.$inferSelect;

export const siteStats = pgTable("site_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  totalVisits: integer("total_visits").notNull().default(0),
});

export type SiteStats = typeof siteStats.$inferSelect;
