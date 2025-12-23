'use client';

import { useEffect, useRef } from "react";
import { trackEvent } from "@/app/actions/analytics";

export function AnalyticsTracker({ mcpId }: { mcpId: string }) {
  const startTime = useRef(Date.now());

  useEffect(() => {
    // Track View on Mount
    trackEvent({
      mcpId,
      type: "listing_view",
    });

    // Track Time Spent on Unmount
    return () => {
      const duration = Math.floor((Date.now() - startTime.current) / 1000);
      if (duration > 0) {
        // We use navigator.sendBeacon if possible for reliability on unload,
        // but here we are calling a server action which might not complete if the tab closes.
        // For a perfectly robust solution, we'd use sendBeacon to a pure API endpoint.
        // However, Next.js Server Actions + useEffect cleanup is "okay" for SPA navigation.
        trackEvent({
          mcpId,
          type: "time_spent",
          value: duration,
        });
      }
    };
  }, [mcpId]);

  return null;
}
