import Link from "next/link";
import { APP_NAME } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border-subtle bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-bold">{APP_NAME}</p>
            <p className="mt-2 max-w-xs text-sm text-muted">
              Find your next favourite Nigerian artist before they blow.
              A discovery layer for emerging Afrobeats talent.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold">Explore</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li><Link href="/search" className="hover:text-foreground transition-colors">Discover Artists</Link></li>
              <li><Link href="/saved" className="hover:text-foreground transition-colors">Saved Artists</Link></li>
              <li><Link href="/about" className="hover:text-foreground transition-colors">About</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold">For Artists</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li><span className="text-muted/60">Artist submissions — coming soon</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border-subtle pt-6 text-center text-xs text-muted">
          © {new Date().getFullYear()} {APP_NAME}. Built for discovery, not streaming.
        </div>
      </div>
    </footer>
  );
}
