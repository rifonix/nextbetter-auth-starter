'use server';

import { db } from "@/db";
import { analytics } from "@/db/schema";
import { headers } from "next/headers";

export async function trackEvent(data: {
  mcpId?: string;
  adId?: string;
  type: "view" | "listing_view" | "website_click" | "time_spent";
  value?: number;
}) {
  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for") || "unknown";
  const userAgent = headersList.get("user-agent") || "unknown";

  try {
    await db.insert(analytics).values({
      ...data,
      ipAddress: ip,
      userAgent: userAgent,
    });
    return { success: true };
  } catch (error) {
    console.error("Analytics tracking failed:", error);
    // Don't fail the request for analytics
    return { success: false };
  }
}
