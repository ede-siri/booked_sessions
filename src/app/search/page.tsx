import { Suspense } from "react";
import { ArtistCard } from "@/components/artists/ArtistCard";
import { SearchBar } from "@/components/search/SearchBar";
import { SearchFilters } from "@/components/search/SearchFilters";
import { searchArtists } from "@/lib/artists";
import type { ArtistSearchFilters, PopularityTier } from "@/types/database";

interface SearchPageProps {
  searchParams: Promise<Record<string, string | undefined>>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;

  const filters: ArtistSearchFilters = {
    query: params.q,
    genre: params.genre,
    subgenre: params.subgenre,
    city: params.city,
    mood: params.mood,
    popularity_tier: params.popularity_tier as PopularityTier | undefined,
  };

  const artists = await searchArtists(filters);
  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Discover artists
        </h1>
        <p className="mt-2 text-muted">
          Search by name, genre, city, mood, or popularity tier.
        </p>
      </div>

      <div className="mt-8 space-y-4">
        <Suspense fallback={<div className="h-12 animate-pulse rounded-xl bg-surface" />}>
          <SearchBar />
        </Suspense>
        <Suspense fallback={null}>
          <SearchFilters />
        </Suspense>
      </div>

      <div className="mt-10">
        {artists.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface p-12 text-center">
            <p className="font-display text-xl font-bold">No artists found</p>
            <p className="mt-2 text-sm text-muted">
              Try adjusting your search or filters.
            </p>
          </div>
        ) : (
          <>
            <p className="mb-6 text-sm text-muted">
              {hasFilters
                ? `${artists.length} artist${artists.length === 1 ? "" : "s"} found`
                : `Showing ${artists.length} emerging artists`}
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {artists.map((artist) => (
                <ArtistCard key={artist.id} artist={artist} className="w-full shrink" />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
