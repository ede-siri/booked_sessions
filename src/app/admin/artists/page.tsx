import Link from "next/link";
import { MOCK_ARTISTS } from "@/lib/mock-data";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function AdminArtistsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <div>
          <Link href="/admin" className="text-sm text-muted hover:text-foreground">
            ← Dashboard
          </Link>
          <h1 className="mt-2 font-display text-3xl font-bold">Manage Artists</h1>
        </div>
        <Button href="/admin/artists/new" variant="primary" size="md">
          Add artist
        </Button>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-border">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="hidden px-4 py-3 font-medium sm:table-cell">Genre</th>
              <th className="hidden px-4 py-3 font-medium md:table-cell">City</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {MOCK_ARTISTS.map((artist) => (
              <tr key={artist.id} className="border-b border-border-subtle">
                <td className="px-4 py-3 font-medium">{artist.name}</td>
                <td className="hidden px-4 py-3 text-muted sm:table-cell">{artist.genre}</td>
                <td className="hidden px-4 py-3 text-muted md:table-cell">{artist.city}</td>
                <td className="px-4 py-3">
                  {artist.is_featured ? (
                    <Badge variant="accent">Featured</Badge>
                  ) : (
                    <Badge variant="muted">Active</Badge>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/artists/${artist.slug}`}
                    className="text-accent hover:text-accent-hover"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-muted">
        Showing mock data. Full CRUD will activate once Supabase is connected.
      </p>
    </div>
  );
}
