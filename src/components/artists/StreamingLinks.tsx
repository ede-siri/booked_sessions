"use client";

import type { Artist } from "@/types/database";
import { trackEvent } from "@/lib/analytics";

interface StreamingLinksProps {
  artist: Artist;
}

const PLATFORMS = [
  { key: "spotify_url" as const, label: "Spotify", color: "#1DB954" },
  { key: "apple_music_url" as const, label: "Apple Music", color: "#FA243C" },
  { key: "youtube_url" as const, label: "YouTube", color: "#FF0000" },
  { key: "audiomack_url" as const, label: "Audiomack", color: "#FFA200" },
  { key: "soundcloud_url" as const, label: "SoundCloud", color: "#FF5500" },
];

const SOCIAL = [
  { key: "instagram_url" as const, label: "Instagram" },
  { key: "tiktok_url" as const, label: "TikTok" },
  { key: "twitter_url" as const, label: "X" },
];

export function StreamingLinks({ artist }: StreamingLinksProps) {
  const streaming = PLATFORMS.filter((p) => artist[p.key]);
  const social = SOCIAL.filter((p) => artist[p.key]);

  if (!streaming.length && !social.length) return null;

  function handleClick(platform: string) {
    trackEvent("streaming_link_clicked", {
      artist_slug: artist.slug,
      platform,
    });
  }

  return (
    <div className="space-y-4">
      {streaming.length > 0 && (
        <div>
          <p className="mb-2 text-sm font-semibold">Listen on</p>
          <div className="flex flex-wrap gap-2">
            {streaming.map((platform) => (
              <a
                key={platform.key}
                href={artist[platform.key]!}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleClick(platform.label)}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2 text-sm font-medium transition-colors hover:border-accent/40"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: platform.color }}
                />
                {platform.label}
              </a>
            ))}
          </div>
        </div>
      )}

      {social.length > 0 && (
        <div>
          <p className="mb-2 text-sm font-semibold">Follow</p>
          <div className="flex flex-wrap gap-2">
            {social.map((platform) => (
              <a
                key={platform.key}
                href={artist[platform.key]!}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleClick(platform.label)}
                className="rounded-xl border border-border bg-surface px-4 py-2 text-sm text-muted transition-colors hover:border-accent/40 hover:text-foreground"
              >
                {platform.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
