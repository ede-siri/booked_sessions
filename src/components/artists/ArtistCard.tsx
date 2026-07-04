import Link from "next/link";
import type { Artist } from "@/types/database";
import { POPULARITY_TIER_LABELS } from "@/lib/constants";
import { Badge } from "@/components/ui/Badge";

const GRADIENTS = [
  "artist-gradient-1",
  "artist-gradient-2",
  "artist-gradient-3",
  "artist-gradient-4",
  "artist-gradient-5",
];

function getGradient(name: string) {
  const index = name.charCodeAt(0) % GRADIENTS.length;
  return GRADIENTS[index];
}

interface ArtistCardProps {
  artist: Artist;
  className?: string;
}

export function ArtistCard({ artist, className }: ArtistCardProps) {
  const gradient = getGradient(artist.name);
  const initials = artist.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Link
      href={`/artists/${artist.slug}`}
      className={`group flex w-64 shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 sm:w-72 ${className ?? ""}`}
    >
      <div className={`relative aspect-square ${gradient}`}>
        {artist.profile_image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={artist.profile_image_url}
            alt={artist.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-display text-4xl font-bold text-foreground/30">
              {initials}
            </span>
          </div>
        )}
        {artist.is_featured && (
          <div className="absolute left-3 top-3">
            <Badge variant="accent">Featured</Badge>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div>
          <h3 className="font-display text-lg font-bold leading-tight group-hover:text-accent transition-colors">
            {artist.name}
          </h3>
          <p className="mt-0.5 text-sm text-muted">
            {artist.genre}
            {artist.subgenre ? ` · ${artist.subgenre}` : ""}
          </p>
        </div>

        {artist.city && (
          <p className="text-xs text-muted">{artist.city}, {artist.country}</p>
        )}

        {artist.popular_song && (
          <p className="text-xs text-muted">
            <span className="text-foreground/70">Popular:</span> {artist.popular_song}
          </p>
        )}

        {artist.popularity_tier && (
          <Badge variant="muted">
            {POPULARITY_TIER_LABELS[artist.popularity_tier]}
          </Badge>
        )}
      </div>
    </Link>
  );
}
