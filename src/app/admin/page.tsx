import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-muted">
            Manage artists, discovery sections, and submissions.
          </p>
        </div>
        <Button href="/admin/artists/new" variant="primary" size="md">
          Add artist
        </Button>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total artists", value: "8", note: "Mock data" },
          { label: "Featured artists", value: "4", note: "Mock data" },
          { label: "Discovery sections", value: "7", note: "Mock data" },
          { label: "Pending submissions", value: "0", note: "Phase 1.1" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <p className="text-sm text-muted">{stat.label}</p>
            <p className="mt-2 font-display text-3xl font-bold">{stat.value}</p>
            <p className="mt-1 text-xs text-muted">{stat.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-display text-lg font-bold">Quick actions</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/admin/artists" className="text-accent hover:text-accent-hover">
                Manage artists →
              </Link>
            </li>
            <li>
              <span className="text-muted/60">Review submissions — coming soon</span>
            </li>
            <li>
              <span className="text-muted/60">Manage discovery sections — coming soon</span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-display text-lg font-bold">Setup required</h2>
          <p className="mt-2 text-sm text-muted">
            Connect Supabase and set your account as admin to unlock full
            dashboard functionality. See README for setup steps.
          </p>
        </div>
      </div>
    </div>
  );
}
