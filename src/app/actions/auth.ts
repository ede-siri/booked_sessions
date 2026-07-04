"use server";

import { redirect } from "next/navigation";
import { getAppUrl } from "@/lib/app-url";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/client";

function requireSupabase() {
  if (!isSupabaseConfigured()) {
    return "Supabase is not configured. Add your keys to .env.local first.";
  }
  return null;
}

export async function signInWithEmail(
  _prevState: { error?: string } | null,
  formData: FormData,
) {
  const configError = requireSupabase();
  if (configError) return { error: configError };

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const redirectTo = (formData.get("redirect") as string) || "/";

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) return { error: error.message };

  redirect(redirectTo);
}

export async function signUpWithEmail(
  _prevState: { error?: string; success?: string } | null,
  formData: FormData,
) {
  const configError = requireSupabase();
  if (configError) return { error: configError };

  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const redirectTo = (formData.get("redirect") as string) || "/";

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: name },
      emailRedirectTo: `${getAppUrl()}/auth/callback?redirect=${encodeURIComponent(redirectTo)}`,
    },
  });

  if (error) return { error: error.message };

  return {
    success: "Check your email to confirm your account, then log in.",
  };
}

export async function signOut() {
  if (!isSupabaseConfigured()) {
    redirect("/");
  }

  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
