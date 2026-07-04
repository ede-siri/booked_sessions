"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { signUpWithEmail } from "@/app/actions/auth";
import { signInWithGoogle } from "@/lib/auth-client";
import { Button } from "@/components/ui/Button";
import { isSupabaseConfigured } from "@/lib/supabase/client";

export function SignupForm() {
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") ?? "/";
  const [state, formAction, pending] = useActionState(signUpWithEmail, null);

  return (
    <form action={formAction} className="mt-8 space-y-4">
      <input type="hidden" name="redirect" value={redirect} />

      {state?.error && (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {state.error}
        </p>
      )}

      {state?.success && (
        <p className="rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-300">
          {state.success}
        </p>
      )}

      {!isSupabaseConfigured() && (
        <p className="rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-accent">
          Supabase is not connected yet. Add your keys to .env.local to enable
          sign up.
        </p>
      )}

      <div>
        <label htmlFor="name" className="block text-sm font-medium">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Your name"
          className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm focus:border-accent/50 focus:outline-none"
        />
      </div>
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
          minLength={6}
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
        {pending ? "Creating account..." : "Create account"}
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
