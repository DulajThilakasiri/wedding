# Dulaj & Sevini — Wedding Invitation

React + Vite + Supabase. Deploys to Vercel.

## Run
```bash
npm install
cp .env.example .env.local   # add your Supabase URL + anon key
npm run dev
```

## Supabase
1. Create a project, then run `supabase/schema.sql` in the SQL Editor.
2. Put the Project URL and **anon** key in `.env.local`. Never use the service role key in this app.
3. RSVPs are insert-only for guests. Read them in the dashboard Table Editor.

## Add your photos
Drop images into `public/gallery/` and list them in `src/config.js` (`GALLERY_PHOTOS`). Placeholders disappear automatically.

## Change details
All names, dates and venue text live in `src/config.js`.

## Deploy to Vercel
Import the repo, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables, deploy. `vercel.json` is already set.
