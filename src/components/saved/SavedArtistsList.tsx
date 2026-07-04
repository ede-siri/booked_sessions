"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Artist } from "@/types/database";
import { ArtistCard } from "@/components/artists/ArtistCard";
import { Button } from "@/components/ui/Button";
import { getMockSavedArtistsBySlugs, getLocalSavedSlugs } from "@/lib/local-saves";
import { isSupabaseConfigured } from "@/lib/supabase/client";

interface SavedArtistsListProps {
  artists: Artist[];
  isLoggedIn: boolean;
}

export function SavedArtistsList({ artists, isLoggedIn }: SavedArtistsListProps) {
  const [localArtists, setLocalArtists] = useState<Artist[]>([]);
  const supabaseReady = isSupabaseConfigured();

  useEffect(() => {
    if (!supabaseReady) {
      setLocalArtists(getMockSavedArtistsBySlugs(getLocalSavedSlugs()));
    }
  }, [supabaseReady]);

  const displayArtists = supabaseReady && isLoggedIn ? artists : localArtists;

  if (supabaseReady && !isLoggedIn) {
    return (
      <div className="mx-auto max-w-md text-center">
        <p className="mt-3 text-muted">
          Sign in to save artists you discover and build your personal library
          of hidden gems.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/login?redirect=/saved" variant="primary" size="lg">
            Log in
          </Button>
          <Button href="/signup?redirect=/saved" variant="secondary" size="lg">
            Sign up
          </Button>
        </div>
        <p className="mt-6 text-sm text-muted">
          <Link href="/search" className="text-accent hover:text-accent-hover">
            Discover artists →
          </Link>
        </p>
      </div>
    );
  }

  if (!displayArtists.length) {
    return (
      <div className="mx-auto max-w-md text-center">
        <p className="mt-3 text-muted">
          You haven&apos;t saved any artists yet. Explore the discovery feed and
          tap Save Artist on profiles you love.
        </p>
        <div className="mt-8">
          <Button href="/search" variant="primary" size="lg">
            Discover artists
          </Button>
        </div>
        {!supabaseReady && (
          <p className="mt-4 text-xs text-muted">
            Saving locally for now — connect Supabase to sync across devices.
          </p>
        )}
      </div>
    );
  }

  return (
    <>
      {!supabaseReady && (
        <p className="mb-6 text-sm text-muted">
          Showing locally saved artists. Connect Supabase to sync across devices.
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {displayArtists.map((artist) => (
          <ArtistCard key={artist.id} artist={artist} className="w-full shrink" />
        ))}
      </div>
    </>
  );
}
