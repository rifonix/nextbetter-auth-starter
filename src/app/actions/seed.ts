'use server';

import { db } from "@/db";
import { categories } from "@/db/schema";

export async function seedCategories() {
  const initialCategories = [
    { name: "Productivity", slug: "productivity", description: "Tools to boost your efficiency." },
    { name: "Development", slug: "development", description: "Coding and engineering helpers." },
    { name: "Data Analysis", slug: "data-analysis", description: "Crunch numbers and visualize data." },
    { name: "Communication", slug: "communication", description: "Email, chat, and social tools." },
    { name: "Finance", slug: "finance", description: "Budgeting and financial tracking." },
  ];

  try {
      // Very basic check to avoid duplicates if run multiple times without constraints
      const existing = await db.select().from(categories);
      if (existing.length === 0) {
        await db.insert(categories).values(initialCategories);
        console.log("Seeded categories successfully.");
        return { success: true };
      }
      return { success: false, message: "Categories already exist" };
  } catch (error) {
      console.error("Seeding failed", error);
      return { error: "Seeding failed" };
  }
}
