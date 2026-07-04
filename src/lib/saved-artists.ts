import type { Artist } from "@/types/database";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { createClient } from "@/lib/supabase/server";
import { getUser } from "@/lib/auth";

export async function isArtistSaved(artistId: string): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;

  const user = await getUser();
  if (!user) return false;

  const supabase = await createClient();
  const { data } = await supabase
    .from("saved_artists")
    .select("artist_id")
    .eq("user_id", user.id)
    .eq("artist_id", artistId)
    .maybeSingle();

  return Boolean(data);
}

export async function getSavedArtists(): Promise<Artist[]> {
  if (!isSupabaseConfigured()) return [];

  const user = await getUser();
  if (!user) return [];

  const supabase = await createClient();
  const { data: saves } = await supabase
    .from("saved_artists")
    .select("artist_id, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (!saves?.length) return [];

  const artistIds = saves.map((s) => s.artist_id);
  const { data: artists } = await supabase
    .from("artists")
    .select("*")
    .in("id", artistIds)
    .eq("approval_status", "approved");

  if (!artists?.length) return [];

  return artistIds
    .map((id) => artists.find((a) => a.id === id))
    .filter(Boolean) as Artist[];
}
