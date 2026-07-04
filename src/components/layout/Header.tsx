import Link from "next/link";
import { APP_NAME } from "@/lib/constants";
import { getUser } from "@/lib/auth";
import { HeaderAuth } from "@/components/layout/HeaderAuth";

const navLinks = [
  { href: "/search", label: "Discover" },
  { href: "/saved", label: "Saved" },
  { href: "/about", label: "About" },
];

export async function Header() {
  const user = await getUser();

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-sm font-bold text-background">
            B
          </span>
          <span className="font-display text-lg font-bold tracking-tight transition-colors group-hover:text-accent">
            {APP_NAME}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <HeaderAuth user={user} />
      </div>
    </header>
  );
}
