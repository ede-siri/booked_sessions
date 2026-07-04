"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export function ArtistProfileTracker({ slug }: { slug: string }) {
  useEffect(() => {
    trackEvent("artist_profile_viewed", { artist_slug: slug });
  }, [slug]);

  return null;
}
