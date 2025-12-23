import { pgTable, text, timestamp, boolean, integer, json, pgEnum } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified")
    .$defaultFn(() => false)
    .notNull(),
  image: text("image"),
  createdAt: timestamp("created_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
  updatedAt: timestamp("updated_at")
    .$defaultFn(() => /* @__PURE__ */ new Date())
    .notNull(),
  role: text("role"),
  banned: boolean("banned"),
  banReason: text("ban_reason"),
  banExpires: timestamp("ban_expires"),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  impersonatedBy: text("impersonated_by"),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").$defaultFn(
    () => /* @__PURE__ */ new Date(),
  ),
  updatedAt: timestamp("updated_at").$defaultFn(
    () => /* @__PURE__ */ new Date(),
  ),
});

// MCP Directory Tables

export const categories = pgTable("categories", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  createdAt: timestamp("created_at").$defaultFn(() => new Date()),
});

export const categoriesRelations = relations(categories, ({ many }) => ({
  listings: many(mcpListings),
}));

export const mcpListings = pgTable("mcp_listings", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").references(() => user.id, { onDelete: "cascade" }).notNull(),
  categoryId: text("category_id").references(() => categories.id),
  name: text("name").notNull(),
  slug: text("slug").unique(),
  description: text("description").notNull(),
  shortDescription: text("short_description"),
  tags: text("tags").array(),
  logoUrl: text("logo_url"),
  websiteUrl: text("website_url"),
  repoUrl: text("repo_url"),

  // Official/Verification
  official: boolean("official").default(false),
  verificationBadge: boolean("verification_badge").default(false),

  // Featured
  featured: boolean("featured").default(false),
  featuredUntil: timestamp("featured_until"),

  // Content Fields
  useCase: text("use_case"),
  examplesTutorials: text("examples_tutorials"), // Can be markdown or JSON
  availableTools: json("available_tools"), // Array of tool objects { name, details }
  prerequisites: text("prerequisites"),
  installationGuide: text("installation_guide"),
  integrationGuide: text("integration_guide"),
  clientName: text("client_name"),
  importantNotes: text("important_notes"),

  status: text("status").$type<"draft" | "pending" | "published" | "rejected">().default("draft"),

  createdAt: timestamp("created_at").$defaultFn(() => new Date()),
  updatedAt: timestamp("updated_at").$defaultFn(() => new Date()),
});

export const mcpListingsRelations = relations(mcpListings, ({ one }) => ({
  category: one(categories, {
    fields: [mcpListings.categoryId],
    references: [categories.id],
  }),
  user: one(user, {
    fields: [mcpListings.userId],
    references: [user.id],
  }),
}));

export const ads = pgTable("ads", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").references(() => user.id, { onDelete: "cascade" }).notNull(),
  title: text("title"),
  content: text("content"), // Image URL or text
  link: text("link"),
  type: text("type").$type<"banner" | "sidebar" | "featured_listing">().notNull(),
  placement: text("placement"),
  duration: integer("duration"), // in days
  startsAt: timestamp("starts_at"),
  endsAt: timestamp("ends_at"),
  status: text("status").$type<"pending" | "active" | "expired" | "rejected">().default("pending"),
  createdAt: timestamp("created_at").$defaultFn(() => new Date()),
});

export const analytics = pgTable("analytics", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  mcpId: text("mcp_id").references(() => mcpListings.id, { onDelete: "set null" }),
  adId: text("ad_id").references(() => ads.id, { onDelete: "set null" }),
  type: text("type").$type<"view" | "listing_view" | "website_click" | "time_spent">().notNull(),
  value: integer("value"), // For time_spent (seconds)
  ipAddress: text("ip_address"), // Anonymized if possible
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at").$defaultFn(() => new Date()),
});

export const payments = pgTable("payments", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id").references(() => user.id).notNull(),
  amount: integer("amount").notNull(), // in cents
  currency: text("currency").default("usd"),
  status: text("status").notNull(),
  type: text("type").$type<"feature_listing" | "verify_listing" | "run_ad">().notNull(),
  referenceId: text("reference_id"), // mcp_id or ad_id
  polarId: text("polar_id"),
  createdAt: timestamp("created_at").$defaultFn(() => new Date()),
});
