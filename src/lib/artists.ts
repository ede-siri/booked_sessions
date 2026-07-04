import type { Artist, ArtistSearchFilters, DiscoverySection } from "@/types/database";
import { MOCK_ARTISTS, MOCK_DISCOVERY_SECTIONS } from "@/lib/mock-data";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { createClient } from "@/lib/supabase/server";

function filterMockArtists(filters: ArtistSearchFilters): Artist[] {
  let results = [...MOCK_ARTISTS];

  if (filters.query) {
    const q = filters.query.toLowerCase();
    results = results.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.genre.toLowerCase().includes(q) ||
        a.subgenre?.toLowerCase().includes(q) ||
        a.city?.toLowerCase().includes(q) ||
        a.mood_tags.some((m) => m.includes(q)) ||
        a.reference_artist?.toLowerCase().includes(q),
    );
  }

  if (filters.genre) {
    results = results.filter(
      (a) => a.genre.toLowerCase() === filters.genre!.toLowerCase(),
    );
  }

  if (filters.subgenre) {
    results = results.filter(
      (a) => a.subgenre?.toLowerCase() === filters.subgenre!.toLowerCase(),
    );
  }

  if (filters.city) {
    results = results.filter(
      (a) => a.city?.toLowerCase() === filters.city!.toLowerCase(),
    );
  }

  if (filters.mood) {
    results = results.filter((a) =>
      a.mood_tags.some((m) => m.toLowerCase() === filters.mood!.toLowerCase()),
    );
  }

  if (filters.popularity_tier) {
    results = results.filter((a) => a.popularity_tier === filters.popularity_tier);
  }

  if (filters.featured) {
    results = results.filter((a) => a.is_featured);
  }

  return results;
}

export async function getDiscoverySections(): Promise<DiscoverySection[]> {
  if (!isSupabaseConfigured()) {
    return MOCK_DISCOVERY_SECTIONS.filter((s) => s.artists && s.artists.length > 0);
  }

  const supabase = await createClient();

  const { data: sections } = await supabase
    .from("discovery_sections")
    .select("*")
    .eq("is_active", true)
    .order("sort_order");

  if (!sections?.length) {
    return MOCK_DISCOVERY_SECTIONS.filter((s) => s.artists && s.artists.length > 0);
  }

  const sectionsWithArtists: DiscoverySection[] = [];

  for (const section of sections) {
    const { data: links } = await supabase
      .from("discovery_section_artists")
      .select("artist_id, sort_order")
      .eq("section_id", section.id)
      .order("sort_order");

    if (!links?.length) continue;

    const artistIds = links.map((l) => l.artist_id);
    const { data: artists } = await supabase
      .from("artists")
      .select("*")
      .in("id", artistIds)
      .eq("approval_status", "approved");

    if (!artists?.length) continue;

    const orderedArtists = artistIds
      .map((id) => artists.find((a) => a.id === id))
      .filter(Boolean) as Artist[];

    sectionsWithArtists.push({ ...section, artists: orderedArtists });
  }

  return sectionsWithArtists.length
    ? sectionsWithArtists
    : MOCK_DISCOVERY_SECTIONS.filter((s) => s.artists && s.artists.length > 0);
}

export async function getArtistBySlug(slug: string): Promise<Artist | null> {
  if (!isSupabaseConfigured()) {
    return MOCK_ARTISTS.find((a) => a.slug === slug) ?? null;
  }

  const supabase = await createClient();
  const { data } = await supabase
    .from("artists")
    .select("*")
    .eq("slug", slug)
    .eq("approval_status", "approved")
    .single();

  return data ?? MOCK_ARTISTS.find((a) => a.slug === slug) ?? null;
}

export async function searchArtists(filters: ArtistSearchFilters): Promise<Artist[]> {
  if (!isSupabaseConfigured()) {
    return filterMockArtists(filters);
  }

  const supabase = await createClient();
  let query = supabase.from("artists").select("*").eq("approval_status", "approved");

  if (filters.genre) query = query.ilike("genre", filters.genre);
  if (filters.subgenre) query = query.ilike("subgenre", filters.subgenre);
  if (filters.city) query = query.ilike("city", filters.city);
  if (filters.popularity_tier) query = query.eq("popularity_tier", filters.popularity_tier);
  if (filters.featured) query = query.eq("is_featured", true);
  if (filters.mood) query = query.contains("mood_tags", [filters.mood]);

  if (filters.query) {
    query = query.or(
      `name.ilike.%${filters.query}%,genre.ilike.%${filters.query}%,subgenre.ilike.%${filters.query}%,city.ilike.%${filters.query}%,reference_artist.ilike.%${filters.query}%`,
    );
  }

  const { data } = await query.order("name");
  return data?.length ? data : filterMockArtists(filters);
}

export async function getSimilarArtists(artist: Artist, limit = 4): Promise<Artist[]> {
  const filters: ArtistSearchFilters = {
    genre: artist.genre,
  };

  const candidates = await searchArtists(filters);
  return candidates
    .filter((a) => a.id !== artist.id)
    .slice(0, limit);
}

export async function getFeaturedArtists(limit = 3): Promise<Artist[]> {
  const results = await searchArtists({ featured: true });
  return results.slice(0, limit);
}
