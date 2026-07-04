import type { Artist } from "@/types/database";
import { ArtistCard } from "@/components/artists/ArtistCard";

interface SimilarArtistsProps {
  artists: Artist[];
}

export function SimilarArtists({ artists }: SimilarArtistsProps) {
  if (!artists.length) return null;

  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight">
          Fans also discovered
        </h2>
        <p className="mt-1 text-sm text-muted">
          Similar underground artists you might love
        </p>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {artists.map((artist) => (
          <ArtistCard key={artist.id} artist={artist} />
        ))}
      </div>
    </section>
  );
}
