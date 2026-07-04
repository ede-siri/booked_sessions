import { Button } from "@/components/ui/Button";
import { APP_NAME } from "@/lib/constants";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-medium uppercase tracking-widest text-accent">
        About {APP_NAME}
      </p>
      <h1 className="mt-4 font-display text-4xl font-bold tracking-tight">
        The discovery layer for Nigerian music
      </h1>

      <div className="mt-8 space-y-6 text-muted leading-relaxed">
        <p>
          {APP_NAME} helps you find emerging, independent, and underrated Nigerian
          Afrobeats artists — before they hit the mainstream.
        </p>
        <p>
          We&apos;re not a streaming platform. We&apos;re a tastemaker. A curated
          destination where music lovers, DJs, playlist curators, and content
          creators can discover the next wave of Nigerian talent faster.
        </p>
        <p>
          Browse curated discovery feeds, search by genre, city, mood, or
          popularity tier, explore artist profiles, find similar underground
          artists, save your favourites, and listen fully on Spotify, Apple
          Music, YouTube, Audiomack, or SoundCloud.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-surface p-6">
        <h2 className="font-display text-xl font-bold">How it works</h2>
        <ol className="mt-4 space-y-3 text-sm text-muted">
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/20 text-xs font-bold text-accent">1</span>
            Browse curated feeds of emerging Nigerian artists
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/20 text-xs font-bold text-accent">2</span>
            Search and filter by genre, city, mood, or popularity
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/20 text-xs font-bold text-accent">3</span>
            Open artist profiles and discover similar underground talent
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/20 text-xs font-bold text-accent">4</span>
            Save artists and listen on your preferred streaming platform
          </li>
        </ol>
      </div>

      <div className="mt-10">
        <Button href="/search" variant="primary" size="lg">
          Start discovering
        </Button>
      </div>
    </div>
  );
}
