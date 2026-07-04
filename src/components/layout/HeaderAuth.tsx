"use client";

import type { User } from "@supabase/supabase-js";
import { signOut } from "@/app/actions/auth";
import { Button } from "@/components/ui/Button";

interface HeaderAuthProps {
  user: User | null;
}

export function HeaderAuth({ user }: HeaderAuthProps) {
  if (user) {
    const displayName =
      user.user_metadata?.full_name ||
      user.user_metadata?.name ||
      user.email?.split("@")[0];

    return (
      <div className="flex items-center gap-2">
        <span className="hidden text-sm text-muted sm:inline">
          {displayName}
        </span>
        <form action={signOut}>
          <Button type="submit" variant="ghost" size="sm">
            Log out
          </Button>
        </form>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Button href="/login" variant="ghost" size="sm" className="hidden sm:inline-flex">
        Log in
      </Button>
      <Button href="/signup" variant="primary" size="sm">
        Sign up
      </Button>
    </div>
  );
}
