import Link from "next/link";
import { DiscoverySectionBlock } from "@/components/artists/DiscoverySection";
import { ArtistCard } from "@/components/artists/ArtistCard";
import { Button } from "@/components/ui/Button";
import { getDiscoverySections, getFeaturedArtists } from "@/lib/artists";

export default async function HomePage() {
  const [sections, featured] = await Promise.all([
    getDiscoverySections(),
    getFeaturedArtists(3),
  ]);

  return (
    <div className="gradient-hero">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-20 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Nigerian music discovery
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Find your next favourite artist{" "}
            <span className="text-accent">before they blow</span>
          </h1>
          <p className="mt-6 text-lg text-muted sm:text-xl">
            Hidden gems picked for you. Rising Nigerian sounds, underrated
            Afro-fusion finds, and new-wave Afrobeats artists to watch.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/search" variant="primary" size="lg">
              Start discovering
            </Button>
            <Button href="/about" variant="secondary" size="lg">
              How it works
            </Button>
          </div>
        </div>
      </section>

      {/* Featured spotlight */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Artists you should know
              </h2>
              <p className="mt-1 text-sm text-muted">
                Curated picks from the underground
              </p>
            </div>
            <Link
              href="/search"
              className="hidden text-sm text-accent hover:text-accent-hover sm:block"
            >
              View all →
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {featured.map((artist) => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        </section>
      )}

      {/* Discovery sections */}
      <section className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        {sections.map((section) => (
          <DiscoverySectionBlock key={section.id} section={section} />
        ))}
      </section>

      {/* CTA */}
      <section className="border-t border-border-subtle bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold">
            Ready to dig deeper?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted">
            Search by genre, city, mood, or popularity tier. Find artists
            the algorithms won&apos;t show you.
          </p>
          <div className="mt-6">
            <Button href="/search" variant="primary" size="lg">
              Explore all artists
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
