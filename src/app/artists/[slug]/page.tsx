import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArtistProfileTracker } from "@/components/artists/ArtistProfileTracker";
import {
  SaveArtistButton,
  ShareArtistButton,
} from "@/components/artists/SaveArtistButton";
import { SimilarArtists } from "@/components/artists/SimilarArtists";
import { StreamingLinks } from "@/components/artists/StreamingLinks";
import { Badge } from "@/components/ui/Badge";
import { POPULARITY_TIER_LABELS } from "@/lib/constants";
import { getArtistBySlug, getSimilarArtists } from "@/lib/artists";
import { getUser } from "@/lib/auth";
import { isArtistSaved } from "@/lib/saved-artists";

interface ArtistPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ArtistPageProps): Promise<Metadata> {
  const { slug } = await params;
  const artist = await getArtistBySlug(slug);
  if (!artist) return { title: "Artist not found" };

  return {
    title: artist.name,
    description: artist.bio ?? `Discover ${artist.name} on BookedSession.`,
  };
}

const GRADIENTS = [
  "artist-gradient-1",
  "artist-gradient-2",
  "artist-gradient-3",
  "artist-gradient-4",
  "artist-gradient-5",
];

export default async function ArtistPage({ params }: ArtistPageProps) {
  const { slug } = await params;
  const artist = await getArtistBySlug(slug);

  if (!artist) notFound();

  const [similar, user, isSaved] = await Promise.all([
    getSimilarArtists(artist),
    getUser(),
    isArtistSaved(artist.id),
  ]);
  const gradient = GRADIENTS[artist.name.charCodeAt(0) % GRADIENTS.length];
  const initials = artist.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div>
      <ArtistProfileTracker slug={slug} />

      {/* Cover */}
      <div className={`relative h-48 sm:h-64 ${gradient}`}>
        {artist.cover_image_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={artist.cover_image_url}
            alt=""
            className="h-full w-full object-cover opacity-60"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="-mt-16 relative flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-8">
          {/* Profile image */}
          <div
            className={`h-32 w-32 shrink-0 overflow-hidden rounded-2xl border-4 border-background shadow-xl sm:h-40 sm:w-40 ${gradient}`}
          >
            {artist.profile_image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={artist.profile_image_url}
                alt={artist.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-display text-3xl font-bold text-foreground/30">
                  {initials}
                </span>
              </div>
            )}
          </div>

          <div className="flex-1 pb-2">
            <div className="flex flex-wrap items-center gap-2">
              {artist.is_featured && <Badge variant="accent">Featured</Badge>}
              {artist.popularity_tier && (
                <Badge variant="muted">
                  {POPULARITY_TIER_LABELS[artist.popularity_tier]}
                </Badge>
              )}
            </div>
            <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
              {artist.name}
            </h1>
            <p className="mt-1 text-muted">
              {artist.genre}
              {artist.subgenre ? ` · ${artist.subgenre}` : ""}
              {artist.city ? ` · ${artist.city}, ${artist.country}` : ` · ${artist.country}`}
            </p>
          </div>

          <div className="flex gap-2 pb-2 sm:shrink-0">
            <SaveArtistButton
              artist={artist}
              initialIsSaved={isSaved}
              isLoggedIn={Boolean(user)}
            />
            <ShareArtistButton artist={artist} />
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            {artist.bio && (
              <section>
                <h2 className="font-display text-xl font-bold">About</h2>
                <p className="mt-3 leading-relaxed text-muted">{artist.bio}</p>
              </section>
            )}

            {(artist.popular_song || artist.latest_release) && (
              <section>
                <h2 className="font-display text-xl font-bold">Music</h2>
                <div className="mt-3 space-y-2 text-sm">
                  {artist.popular_song && (
                    <p>
                      <span className="text-muted">Popular track:</span>{" "}
                      <span className="font-medium">{artist.popular_song}</span>
                    </p>
                  )}
                  {artist.latest_release && (
                    <p>
                      <span className="text-muted">Latest release:</span>{" "}
                      <span className="font-medium">{artist.latest_release}</span>
                    </p>
                  )}
                </div>
              </section>
            )}

            {artist.mood_tags.length > 0 && (
              <section>
                <h2 className="font-display text-xl font-bold">Mood</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {artist.mood_tags.map((mood) => (
                    <Badge key={mood} variant="default">{mood}</Badge>
                  ))}
                </div>
              </section>
            )}

            {artist.reference_artist && (
              <section>
                <h2 className="font-display text-xl font-bold">Sounds like</h2>
                <p className="mt-2 text-muted">
                  Fans of <span className="text-foreground">{artist.reference_artist}</span> might enjoy this artist.
                </p>
              </section>
            )}
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <StreamingLinks artist={artist} />
            </div>
          </div>
        </div>

        <div className="mt-16 pb-16">
          <SimilarArtists artists={similar} />
        </div>
      </div>
    </div>
  );
}
