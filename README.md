# The Scroll — Deep Dungeon

A gamified web app that turns doomscrolling into a rogue-like: the more you scroll, the deeper you go. **Survive** the falling social-media fragments for 30 seconds to earn a Focus Token and clear the abyss.

## Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** + shadcn-style components (CVA, clsx, tailwind-merge)
- **Framer Motion** for animations
- **Zustand** (with persist) for state
- **Supabase** for high-score leaderboard (optional)

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How it works

1. Click **Enter the Dungeon** when you feel the scroll pulling you in.
2. Scroll on the page — your **depth** increases and the narrator’s dialogue gets darker.
3. Play **Survive the Abyss**: your character (a small pixel) is trapped in a box. Dodge falling TikTok (note) and Instagram (camera) fragments for **30 seconds**.
4. **Win** → you get a Focus Token, the screen clears, and you can copy a share link: *"I survived the Abyss for 30s. Can you even last 10?"*
5. **Lose** → the screen stays glitched (blurry/dark) until you click **Try again**.

## Leaderboard (Supabase)

1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL editor, run:

```sql
create table if not exists scores (
  id uuid primary key default gen_random_uuid(),
  survival_seconds int not null,
  created_at timestamptz default now()
);

-- optional: allow anonymous inserts/reads
alter table scores enable row level security;
create policy "Allow anonymous read" on scores for select using (true);
create policy "Allow anonymous insert" on scores for insert with check (true);
```

3. Add to `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

4. Restart the dev server. Survival times are submitted on win and shown in the **High scores** leaderboard.

## Deploy

The app is ready to deploy. Recommended for Next.js:

### Vercel (recommended)

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. **Add New Project** → import **foggyhead/scroll-deep-dungeon**.
3. Leave build settings as default (`npm run build`, output: Next.js).
4. If you use the leaderboard, add env vars in Project Settings → Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy. Future pushes to `main` will auto-deploy.

### Netlify

1. [netlify.com](https://netlify.com) → Add new site → Import from Git → choose this repo.
2. Build command: `npm run build`, publish directory: `.next` (use the Next.js preset if offered).
3. Add the same Supabase env vars in Site settings → Environment variables.

## Design doc

See [docs/plans/2025-03-01-scroll-deep-dungeon-design.md](docs/plans/2025-03-01-scroll-deep-dungeon-design.md).
