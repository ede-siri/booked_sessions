# BookedSession

A discovery-first web platform for finding emerging Nigerian Afrobeats artists.

**Find your next favourite Nigerian artist before they blow.**

## Stack

- **Frontend:** Next.js 16, React 19, Tailwind CSS 4
- **Backend:** Supabase (PostgreSQL, Auth, Storage)
- **Analytics:** PostHog
- **Deployment:** Vercel

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Run locally (mock data)

The app works out of the box with mock artist data — no Supabase required:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 3. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com)
2. Copy `.env.example` to `.env.local` and add your keys:

```bash
cp .env.example .env.local
```

3. In the Supabase **SQL Editor**, run:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/seed.sql` (optional sample data)

4. Enable **Email** and **Google** auth in Supabase → Authentication → Providers

5. Add redirect URLs in Supabase → Authentication → URL Configuration:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: `http://localhost:3000/auth/callback`

6. Make yourself admin (replace with your user ID after signing up):

```sql
update public.profiles set is_admin = true where id = 'YOUR_USER_ID';
```

7. Restart the dev server — the app will use live Supabase data instead of mocks.

### 4. PostHog (optional)

Add your PostHog project key to `.env.local`:

```
NEXT_PUBLIC_POSTHOG_KEY=phc_...
```

## Project structure

```
src/
├── app/                  # Next.js App Router pages
│   ├── page.tsx          # Homepage discovery feed
│   ├── search/           # Search + filters
│   ├── artists/[slug]/   # Artist profiles
│   ├── saved/            # Saved artists (auth required)
│   ├── login/ signup/    # Auth pages
│   └── admin/            # Admin dashboard
├── components/           # UI components
├── lib/                  # Data fetching, Supabase, analytics
└── types/                # TypeScript types
supabase/
├── migrations/           # Database schema
└── seed.sql              # Sample artist data
```

## MVP features

- [x] Curated discovery homepage
- [x] Artist search with filters
- [x] Artist profile pages
- [x] Similar artist recommendations (rules-based)
- [x] Save artist UI (auth wiring pending Supabase)
- [x] External streaming links
- [x] Admin dashboard shell
- [x] Mock data for development
- [x] Supabase auth (email + Google) — ready when keys are added
- [x] Save artist (local without Supabase; persisted with Supabase)
- [x] Saved artists page
- [ ] Admin artist CRUD
- [ ] Artist submission form (Phase 1.1)

## Deploy to Vercel

### 1. Push code to GitHub

```bash
git add .
git commit -m "BookedSession MVP"
gh repo create booked-session --private --source=. --push
```

Or create a repo manually on GitHub and push:

```bash
git remote add origin https://github.com/YOUR_USERNAME/booked-session.git
git push -u origin main
```

### 2. Import on Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repo
3. Framework preset: **Next.js** (auto-detected)
4. Add these **Environment Variables**:

| Variable | Value |
|----------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | From Supabase → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | From Supabase → Settings → API |
| `NEXT_PUBLIC_APP_URL` | Your Vercel URL, e.g. `https://booked-session.vercel.app` |
| `NEXT_PUBLIC_POSTHOG_KEY` | Optional — PostHog project key |

5. Click **Deploy**

No extra config needed — Vercel detects Next.js automatically.

### 3. Update Supabase for production

In Supabase → **Authentication → URL Configuration**:

- **Site URL:** `https://your-app.vercel.app`
- **Redirect URLs:** add `https://your-app.vercel.app/auth/callback`

If using Google OAuth, add the same redirect URL in Google Cloud Console.

### 4. Custom domain (optional)

In Vercel → Project → **Settings → Domains**, add your domain (e.g. `bookedsession.com`), then update Supabase redirect URLs to match.

## License

Private — all rights reserved.
