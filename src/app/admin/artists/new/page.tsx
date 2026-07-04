import Link from "next/link";

export default function AdminNewArtistPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/admin/artists" className="text-sm text-muted hover:text-foreground">
        ← Back to artists
      </Link>
      <h1 className="mt-4 font-display text-3xl font-bold">Add Artist</h1>
      <p className="mt-2 text-sm text-muted">
        Artist creation form will be wired to Supabase in the next phase.
      </p>

      <form className="mt-8 space-y-4">
        {[
          { id: "name", label: "Artist name", type: "text" },
          { id: "genre", label: "Genre", type: "text" },
          { id: "city", label: "City", type: "text" },
          { id: "bio", label: "Bio", type: "textarea" },
          { id: "spotify", label: "Spotify URL", type: "url" },
        ].map((field) => (
          <div key={field.id}>
            <label htmlFor={field.id} className="block text-sm font-medium">
              {field.label}
            </label>
            {field.type === "textarea" ? (
              <textarea
                id={field.id}
                rows={4}
                className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm focus:border-accent/50 focus:outline-none"
              />
            ) : (
              <input
                id={field.id}
                type={field.type}
                className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm focus:border-accent/50 focus:outline-none"
              />
            )}
          </div>
        ))}
        <button
          type="button"
          disabled
          className="w-full rounded-xl bg-accent/50 px-6 py-3 text-sm font-semibold text-background cursor-not-allowed"
        >
          Save artist (requires Supabase)
        </button>
      </form>
    </div>
  );
}
