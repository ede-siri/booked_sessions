import type { PopularityTier } from "@/types/database";

export const APP_NAME = "BookedSession";

export const POPULARITY_TIER_LABELS: Record<PopularityTier, string> = {
  under_10k: "Under 10K listeners",
  under_50k: "Under 50K listeners",
  under_100k: "Under 100K listeners",
  under_500k: "Under 500K listeners",
};

export const GENRES = [
  "Afrobeats",
  "Afro-fusion",
  "R&B",
  "Hip-hop",
  "Street Pop",
  "Alté",
] as const;

export const MOODS = [
  "chill",
  "party",
  "romantic",
  "aggressive",
  "uplifting",
  "dark",
  "experimental",
  "smooth",
  "energetic",
  "introspective",
] as const;

export const CITIES = [
  "Lagos",
  "Abuja",
  "Port Harcourt",
  "Ibadan",
  "Enugu",
] as const;
