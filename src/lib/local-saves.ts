import type { Artist } from "@/types/database";
import { MOCK_ARTISTS } from "@/lib/mock-data";

const STORAGE_KEY = "bookedsession_saved_slugs";

export function getLocalSavedSlugs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function isLocallySaved(slug: string): boolean {
  return getLocalSavedSlugs().includes(slug);
}

export function toggleLocalSave(slug: string): boolean {
  const slugs = getLocalSavedSlugs();
  const isSaved = slugs.includes(slug);

  if (isSaved) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(slugs.filter((s) => s !== slug)),
    );
    return false;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify([slug, ...slugs]));
  return true;
}

export function getMockSavedArtistsBySlugs(slugs: string[]): Artist[] {
  return slugs
    .map((slug) => MOCK_ARTISTS.find((a) => a.slug === slug))
    .filter(Boolean) as Artist[];
}
