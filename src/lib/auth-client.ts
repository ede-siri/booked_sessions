"use client";

import { createClient } from "@/lib/supabase/client";

export async function signInWithGoogle(redirect = "/") {
  const supabase = createClient();
  const origin = window.location.origin;

  await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${origin}/auth/callback?redirect=${encodeURIComponent(redirect)}`,
    },
  });
}
