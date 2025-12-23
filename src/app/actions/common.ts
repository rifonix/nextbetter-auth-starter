'use server';

import { db } from "@/db";
import { ads, categories } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

// --- Categories ---

export async function getCategories() {
  return await db.select().from(categories);
}

export async function createCategory(data: { name: string; slug: string; description?: string }) {
    const session = await auth.api.getSession({
        headers: await headers()
    });

  if (session?.user?.role !== "admin") {
    return { error: "Unauthorized" };
  }

  try {
    await db.insert(categories).values(data);
    revalidatePath("/admin/categories");
    return { success: true };
  } catch (error) {
    return { error: "Failed to create category" };
  }
}

// --- Ads ---

export async function createAd(data: any) {
    const session = await auth.api.getSession({
        headers: await headers()
    });

  if (!session?.user) {
    return { error: "Unauthorized" };
  }

  try {
    await db.insert(ads).values({
      ...data,
      userId: session.user.id,
      status: "pending",
    });
    revalidatePath("/dashboard/ads");
    return { success: true };
  } catch (error) {
    return { error: "Failed to create ad" };
  }
}

export async function getUserAds() {
    const session = await auth.api.getSession({
        headers: await headers()
    });

  if (!session?.user) return [];

  return await db.select().from(ads).where(eq(ads.userId, session.user.id));
}
