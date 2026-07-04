"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { signInWithEmail } from "@/app/actions/auth";
import { signInWithGoogle } from "@/lib/auth-client";
import { Button } from "@/components/ui/Button";
import { isSupabaseConfigured } from "@/lib/supabase/client";

export function LoginForm() {
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") ?? "/";
  const [state, formAction, pending] = useActionState(signInWithEmail, null);

  return (
    <form action={formAction} className="mt-8 space-y-4">
      <input type="hidden" name="redirect" value={redirect} />

      {state?.error && (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {state.error}
        </p>
      )}

      {!isSupabaseConfigured() && (
        <p className="rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-accent">
          Supabase is not connected yet. You can still browse and save artists
          locally for testing. Connect Supabase to enable accounts.
        </p>
      )}

      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm focus:border-accent/50 focus:outline-none"
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          placeholder="••••••••"
          className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm focus:border-accent/50 focus:outline-none"
        />
      </div>
      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        disabled={pending || !isSupabaseConfigured()}
      >
        {pending ? "Logging in..." : "Log in"}
      </Button>

      <div className="relative py-2 text-center text-xs text-muted">
        <span className="bg-background px-2">or</span>
      </div>

      <Button
        type="button"
        variant="secondary"
        size="lg"
        className="w-full"
        disabled={!isSupabaseConfigured()}
        onClick={() => signInWithGoogle(redirect)}
      >
        Continue with Google
      </Button>
    </form>
  );
}
