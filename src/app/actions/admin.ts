'use server';

import { db } from "@/db";
import { mcpListings } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function getAdminListings() {
    const session = await auth.api.getSession({
        headers: await headers()
    });

  if (session?.user?.role !== "admin") return [];

  return await db.select().from(mcpListings).orderBy(desc(mcpListings.createdAt));
}

export async function updateListingStatus(id: string, status: "published" | "rejected" | "pending") {
    const session = await auth.api.getSession({
        headers: await headers()
    });

  if (session?.user?.role !== "admin") return { error: "Unauthorized" };

  await db.update(mcpListings).set({ status }).where(eq(mcpListings.id, id));
  revalidatePath("/admin/listings");
  return { success: true };
}

export async function toggleVerification(id: string, isVerified: boolean) {
    const session = await auth.api.getSession({
        headers: await headers()
    });

  if (session?.user?.role !== "admin") return { error: "Unauthorized" };

  await db.update(mcpListings).set({ verificationBadge: isVerified }).where(eq(mcpListings.id, id));
  revalidatePath("/admin/listings");
  return { success: true };
}

export async function toggleOfficial(id: string, isOfficial: boolean) {
    const session = await auth.api.getSession({
        headers: await headers()
    });

  if (session?.user?.role !== "admin") return { error: "Unauthorized" };

  await db.update(mcpListings).set({ official: isOfficial }).where(eq(mcpListings.id, id));
  revalidatePath("/admin/listings");
  return { success: true };
}
