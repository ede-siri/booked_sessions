-- BookedSession MVP Schema
-- Run this in the Supabase SQL Editor after creating your project.

-- ---------------------------------------------------------------------------
-- Extensions
-- ---------------------------------------------------------------------------
create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
create type public.popularity_tier as enum (
  'under_10k',
  'under_50k',
  'under_100k',
  'under_500k'
);

create type public.approval_status as enum (
  'pending',
  'approved',
  'rejected'
);

-- ---------------------------------------------------------------------------
-- Profiles (extends auth.users)
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  is_admin boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Artists
-- ---------------------------------------------------------------------------
create table public.artists (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  bio text,
  country text not null default 'Nigeria',
  city text,
  genre text not null,
  subgenre text,
  mood_tags text[] not null default '{}',
  popularity_tier public.popularity_tier,
  profile_image_url text,
  cover_image_url text,
  popular_song text,
  latest_release text,
  spotify_url text,
  apple_music_url text,
  youtube_url text,
  audiomack_url text,
  soundcloud_url text,
  instagram_url text,
  tiktok_url text,
  twitter_url text,
  preview_url text,
  reference_artist text,
  is_featured boolean not null default false,
  approval_status public.approval_status not null default 'approved',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index artists_slug_idx on public.artists (slug);
create index artists_genre_idx on public.artists (genre);
create index artists_city_idx on public.artists (city);
create index artists_popularity_tier_idx on public.artists (popularity_tier);
create index artists_is_featured_idx on public.artists (is_featured);
create index artists_approval_status_idx on public.artists (approval_status);
create index artists_mood_tags_idx on public.artists using gin (mood_tags);

-- ---------------------------------------------------------------------------
-- Discovery sections (homepage curation)
-- ---------------------------------------------------------------------------
create table public.discovery_sections (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  description text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.discovery_section_artists (
  section_id uuid not null references public.discovery_sections (id) on delete cascade,
  artist_id uuid not null references public.artists (id) on delete cascade,
  sort_order int not null default 0,
  primary key (section_id, artist_id)
);

-- ---------------------------------------------------------------------------
-- Saved artists
-- ---------------------------------------------------------------------------
create table public.saved_artists (
  user_id uuid not null references public.profiles (id) on delete cascade,
  artist_id uuid not null references public.artists (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, artist_id)
);

create index saved_artists_user_id_idx on public.saved_artists (user_id);

-- ---------------------------------------------------------------------------
-- Artist submissions (Phase 1.1)
-- ---------------------------------------------------------------------------
create table public.artist_submissions (
  id uuid primary key default gen_random_uuid(),
  artist_name text not null,
  bio text,
  genre text,
  subgenre text,
  country text not null default 'Nigeria',
  city text,
  contact_email text not null,
  spotify_url text,
  apple_music_url text,
  youtube_url text,
  audiomack_url text,
  soundcloud_url text,
  instagram_url text,
  tiktok_url text,
  profile_image_url text,
  status public.approval_status not null default 'pending',
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references public.profiles (id)
);

-- ---------------------------------------------------------------------------
-- Updated_at trigger
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger artists_set_updated_at
  before update on public.artists
  for each row execute function public.set_updated_at();

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Auto-create profile on signup
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.artists enable row level security;
alter table public.discovery_sections enable row level security;
alter table public.discovery_section_artists enable row level security;
alter table public.saved_artists enable row level security;
alter table public.artist_submissions enable row level security;

-- Profiles: users read/update own profile; admins read all
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Admins can view all profiles"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and is_admin = true
    )
  );

-- Artists: public read approved; admins full access
create policy "Anyone can view approved artists"
  on public.artists for select
  using (approval_status = 'approved');

create policy "Admins can manage artists"
  on public.artists for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and is_admin = true
    )
  );

-- Discovery sections: public read active
create policy "Anyone can view active discovery sections"
  on public.discovery_sections for select
  using (is_active = true);

create policy "Admins can manage discovery sections"
  on public.discovery_sections for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and is_admin = true
    )
  );

create policy "Anyone can view discovery section artists"
  on public.discovery_section_artists for select
  using (true);

create policy "Admins can manage discovery section artists"
  on public.discovery_section_artists for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and is_admin = true
    )
  );

-- Saved artists: users manage own saves
create policy "Users can view own saved artists"
  on public.saved_artists for select
  using (auth.uid() = user_id);

create policy "Users can save artists"
  on public.saved_artists for insert
  with check (auth.uid() = user_id);

create policy "Users can unsave artists"
  on public.saved_artists for delete
  using (auth.uid() = user_id);

-- Submissions: anyone can submit; admins review
create policy "Anyone can submit artist"
  on public.artist_submissions for insert
  with check (true);

create policy "Admins can manage submissions"
  on public.artist_submissions for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and is_admin = true
    )
  );
