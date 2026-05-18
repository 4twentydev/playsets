import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const quoteLeads = pgTable("quote_leads", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  city: text("city").notNull(),
  service: text("service").notNull(),
  yardType: text("yard_type").notNull(),
  message: text("message").notNull(),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type QuoteLead = typeof quoteLeads.$inferSelect;
export type NewQuoteLead = typeof quoteLeads.$inferInsert;
