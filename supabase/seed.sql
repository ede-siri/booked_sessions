-- BookedSession seed data for private beta
-- Run after 001_initial_schema.sql

insert into public.discovery_sections (title, slug, description, sort_order) values
  ('Featured Emerging Artists', 'featured-emerging', 'Hand-picked rising voices from the Nigerian underground.', 1),
  ('Rising Nigerian Artists', 'rising-nigerian', 'Artists gaining momentum before the mainstream catches on.', 2),
  ('Under 10K Monthly Listeners', 'under-10k', 'The deepest cuts — artists with under 10,000 monthly listeners.', 3),
  ('Afrobeats Hidden Gems', 'afrobeats-hidden-gems', 'Underrated Afrobeats sounds you need to hear.', 4),
  ('Afro-fusion Picks', 'afro-fusion-picks', 'Genre-blending artists pushing Nigerian music forward.', 5),
  ('Street Pop Rising', 'street-pop-rising', 'Raw energy from Lagos street pop and amapiano-influenced sounds.', 6),
  ('Alté / Alternative Nigerian Sounds', 'alte-alternative', 'Boundary-pushing alté and alternative Nigerian artists.', 7);

insert into public.artists (
  name, slug, bio, country, city, genre, subgenre, mood_tags,
  popularity_tier, popular_song, latest_release, reference_artist,
  is_featured, spotify_url, youtube_url, audiomack_url, instagram_url
) values
(
  'Temsie',
  'temsie',
  'Lagos-based singer blending neo-soul with Afrobeats undertones. Her intimate vocals and minimalist production have earned her a cult following among alté listeners.',
  'Nigeria', 'Lagos', 'Afro-fusion', 'Neo-soul',
  array['chill', 'introspective', 'late-night'],
  'under_10k', 'Soft Landing', 'Midnight in VI', 'Tems',
  true, 'https://open.spotify.com', 'https://youtube.com', 'https://audiomack.com', 'https://instagram.com'
),
(
  'Kola B',
  'kola-b',
  'Underground rapper from Abuja with sharp lyricism and drill-influenced beats. Kola B represents the new wave of Nigerian hip-hop beyond the Lagos bubble.',
  'Nigeria', 'Abuja', 'Hip-hop', 'Drill',
  array['aggressive', 'raw', 'street'],
  'under_10k', 'Capital City', 'District 01', 'Odumodublvck',
  true, 'https://open.spotify.com', 'https://youtube.com', null, 'https://instagram.com'
),
(
  'Nneka Wave',
  'nneka-wave',
  'Port Harcourt R&B singer crafting lush, emotional ballads with Afrobeats rhythm. Her sound sits between Wande Coal and SZA.',
  'Nigeria', 'Port Harcourt', 'R&B', 'Afro-R&B',
  array['romantic', 'smooth', 'emotional'],
  'under_50k', 'Ocean Drive', 'Tides EP', 'Wande Coal',
  true, 'https://open.spotify.com', 'https://youtube.com', 'https://audiomack.com', 'https://instagram.com'
),
(
  'DJ Smallz Lagos',
  'dj-smallz-lagos',
  'Street pop producer and vocalist bringing amapiano energy to Lagos clubs. His tracks are built for dance floors and TikTok moments alike.',
  'Nigeria', 'Lagos', 'Street Pop', 'Amapiano-influenced',
  array['party', 'energetic', 'dance'],
  'under_50k', 'Gbedu', 'Lagos Nights', 'Asake',
  false, 'https://open.spotify.com', 'https://youtube.com', 'https://audiomack.com', 'https://instagram.com'
),
(
  'The Violet Room',
  'the-violet-room',
  'Alté collective from Lagos experimenting with psychedelic Afrobeats and electronic textures. Think Cruel Santino meets FKA twigs.',
  'Nigeria', 'Lagos', 'Alté', 'Psychedelic Afro',
  array['experimental', 'dreamy', 'alternative'],
  'under_10k', 'Purple Haze', 'Room Service', 'Cruel Santino',
  true, 'https://open.spotify.com', 'https://youtube.com', null, 'https://instagram.com'
),
(
  'Amara J',
  'amara-j',
  'Emerging Afrobeats vocalist from Ibadan with a honeyed voice and infectious hooks. Her music bridges mainstream appeal with underground authenticity.',
  'Nigeria', 'Ibadan', 'Afrobeats', 'Pop Afrobeats',
  array['uplifting', 'feel-good', 'summer'],
  'under_100k', 'Sunshine', 'Golden Hour', 'Ayra Starr',
  false, 'https://open.spotify.com', 'https://youtube.com', 'https://audiomack.com', 'https://instagram.com'
),
(
  'Ghost Mode',
  'ghost-mode',
  'Anonymous producer-duo dropping dark, bass-heavy Afro-fusion tracks. Their identity is a mystery, but their sound is unmistakable.',
  'Nigeria', 'Lagos', 'Afro-fusion', 'Electronic',
  array['dark', 'moody', 'bass-heavy'],
  'under_10k', 'Phantom', 'Spectre EP', 'Burna Boy',
  false, 'https://open.spotify.com', 'https://youtube.com', null, 'https://instagram.com'
),
(
  'Zee Lyrical',
  'zee-lyrical',
  'Female rapper from Enugu spitting in Igbo and English over hard-hitting Afrobeats production. A voice for the South-East underground.',
  'Nigeria', 'Enugu', 'Hip-hop', 'Afro-rap',
  array['confident', 'lyrical', 'empowering'],
  'under_50k', 'Igbo Flow', 'East Side Stories', 'Tiwa Savage',
  false, 'https://open.spotify.com', 'https://youtube.com', 'https://audiomack.com', 'https://instagram.com'
);

-- Link artists to discovery sections
insert into public.discovery_section_artists (section_id, artist_id, sort_order)
select ds.id, a.id, row_number() over (partition by ds.id order by a.name)
from public.discovery_sections ds
cross join lateral (
  select id, name from public.artists
  where
    (ds.slug = 'featured-emerging' and is_featured = true)
    or (ds.slug = 'rising-nigerian' and popularity_tier in ('under_50k', 'under_100k'))
    or (ds.slug = 'under-10k' and popularity_tier = 'under_10k')
    or (ds.slug = 'afrobeats-hidden-gems' and genre = 'Afrobeats')
    or (ds.slug = 'afro-fusion-picks' and genre = 'Afro-fusion')
    or (ds.slug = 'street-pop-rising' and genre = 'Street Pop')
    or (ds.slug = 'alte-alternative' and genre = 'Alté')
  limit 4
) a;
