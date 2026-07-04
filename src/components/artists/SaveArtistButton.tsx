"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Artist } from "@/types/database";
import { toggleSaveArtist } from "@/app/actions/saved-artists";
import { trackEvent } from "@/lib/analytics";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import {
  isLocallySaved,
  toggleLocalSave,
} from "@/lib/local-saves";
import { Button } from "@/components/ui/Button";

interface SaveArtistButtonProps {
  artist: Artist;
  initialIsSaved?: boolean;
  isLoggedIn?: boolean;
}

export function SaveArtistButton({
  artist,
  initialIsSaved = false,
  isLoggedIn = false,
}: SaveArtistButtonProps) {
  const router = useRouter();
  const [isSaved, setIsSaved] = useState(initialIsSaved);
  const [pending, startTransition] = useTransition();
  const supabaseReady = isSupabaseConfigured();

  useEffect(() => {
    if (!supabaseReady) {
      setIsSaved(isLocallySaved(artist.slug));
    }
  }, [artist.slug, supabaseReady]);

  function handleSave() {
    if (supabaseReady && !isLoggedIn) {
      router.push(`/login?redirect=/artists/${artist.slug}`);
      return;
    }

    startTransition(async () => {
      if (!supabaseReady) {
        const saved = toggleLocalSave(artist.slug);
        setIsSaved(saved);
        if (saved) {
          trackEvent("artist_saved", { artist_slug: artist.slug, mode: "local" });
        }
        router.refresh();
        return;
      }

      const result = await toggleSaveArtist(artist.id, artist.slug);

      if (result.error === "unauthenticated") {
        router.push(`/login?redirect=/artists/${artist.slug}`);
        return;
      }

      if (result.error) return;

      setIsSaved(result.saved ?? false);
      if (result.saved) {
        trackEvent("artist_saved", { artist_slug: artist.slug });
      }
      router.refresh();
    });
  }

  return (
    <Button
      variant={isSaved ? "secondary" : "primary"}
      size="md"
      onClick={handleSave}
      disabled={pending}
    >
      {pending ? "Saving..." : isSaved ? "Saved" : "Save Artist"}
    </Button>
  );
}

export function ShareArtistButton({ artist }: { artist: Artist }) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = `${window.location.origin}/artists/${artist.slug}`;
    if (navigator.share) {
      await navigator.share({ title: artist.name, url });
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <Button variant="secondary" size="md" onClick={handleShare}>
      {copied ? "Link copied!" : "Share"}
    </Button>
  );
}
