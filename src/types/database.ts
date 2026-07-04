export type PopularityTier =
  | "under_10k"
  | "under_50k"
  | "under_100k"
  | "under_500k";

export type ApprovalStatus = "pending" | "approved" | "rejected";

export interface Artist {
  id: string;
  name: string;
  slug: string;
  bio: string | null;
  country: string;
  city: string | null;
  genre: string;
  subgenre: string | null;
  mood_tags: string[];
  popularity_tier: PopularityTier | null;
  profile_image_url: string | null;
  cover_image_url: string | null;
  popular_song: string | null;
  latest_release: string | null;
  spotify_url: string | null;
  apple_music_url: string | null;
  youtube_url: string | null;
  audiomack_url: string | null;
  soundcloud_url: string | null;
  instagram_url: string | null;
  tiktok_url: string | null;
  twitter_url: string | null;
  preview_url: string | null;
  reference_artist: string | null;
  is_featured: boolean;
  approval_status: ApprovalStatus;
  created_at: string;
  updated_at: string;
}

export interface DiscoverySection {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  sort_order: number;
  is_active: boolean;
  artists?: Artist[];
}

export interface Profile {
  id: string;
  full_name: string | null;
  is_admin: boolean;
  created_at: string;
  updated_at: string;
}

export interface SavedArtist {
  user_id: string;
  artist_id: string;
  created_at: string;
  artist?: Artist;
}

export interface ArtistSearchFilters {
  query?: string;
  genre?: string;
  subgenre?: string;
  city?: string;
  mood?: string;
  popularity_tier?: PopularityTier;
  featured?: boolean;
}
