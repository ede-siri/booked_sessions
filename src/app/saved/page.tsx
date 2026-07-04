import { getUser } from "@/lib/auth";
import { getSavedArtists } from "@/lib/saved-artists";
import { SavedArtistsList } from "@/components/saved/SavedArtistsList";

export default async function SavedPage() {
  const user = await getUser();
  const artists = user ? await getSavedArtists() : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold">Saved Artists</h1>
      <p className="mt-2 text-muted">
        Your personal library of hidden gems.
      </p>

      <div className="mt-10">
        <SavedArtistsList artists={artists} isLoggedIn={Boolean(user)} />
      </div>
    </div>
  );
}
