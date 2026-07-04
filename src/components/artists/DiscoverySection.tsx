import type { DiscoverySection } from "@/types/database";
import { ArtistCard } from "@/components/artists/ArtistCard";

interface DiscoverySectionProps {
  section: DiscoverySection;
}

export function DiscoverySectionBlock({ section }: DiscoverySectionProps) {
  if (!section.artists?.length) return null;

  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
          {section.title}
        </h2>
        {section.description && (
          <p className="mt-1 max-w-2xl text-sm text-muted sm:text-base">
            {section.description}
          </p>
        )}
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {section.artists.map((artist) => (
          <ArtistCard key={artist.id} artist={artist} />
        ))}
      </div>
    </section>
  );
}
