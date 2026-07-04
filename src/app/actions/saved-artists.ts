"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { getUser } from "@/lib/auth";

export async function toggleSaveArtist(artistId: string, artistSlug: string) {
  if (!isSupabaseConfigured()) {
    return { error: "not_configured" as const };
  }

  const user = await getUser();
  if (!user) {
    return { error: "unauthenticated" as const };
  }

  const supabase = await createClient();
  const { data: existing } = await supabase
    .from("saved_artists")
    .select("artist_id")
    .eq("user_id", user.id)
    .eq("artist_id", artistId)
    .maybeSingle();

  if (existing) {
    const { error } = await supabase
      .from("saved_artists")
      .delete()
      .eq("user_id", user.id)
      .eq("artist_id", artistId);

    if (error) return { error: error.message };

    revalidatePath(`/artists/${artistSlug}`);
    revalidatePath("/saved");
    return { saved: false };
  }

  const { error } = await supabase.from("saved_artists").insert({
    user_id: user.id,
    artist_id: artistId,
  });

  if (error) return { error: error.message };

  revalidatePath(`/artists/${artistSlug}`);
  revalidatePath("/saved");
  return { saved: true };
}
