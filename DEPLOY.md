# Deploying Autograph to Vercel

Autograph is a standard Next.js 16 app — Vercel auto-detects the framework, so
there's no custom build config. You only need to (1) get the code to Vercel and
(2) set three environment variables, then (3) point Supabase auth at the domain.

## 1. Push the code to GitHub

```bash
gh auth login                     # one-time
gh repo create autograph --private --source=. --push
```

(Or create a repo in the GitHub UI and `git remote add origin … && git push -u origin main`.)

The Supabase secrets live only in `.env.local`, which is git-ignored — they are
never pushed. Set them in Vercel instead (next step).

## 2. Import into Vercel + set environment variables

- vercel.com → **Add New… → Project** → import the GitHub repo.
- Framework preset: **Next.js** (auto). Build command / output: leave default.
- Add **Environment Variables** (Production + Preview):

  | Name | Value |
  |------|-------|
  | `NEXT_PUBLIC_SUPABASE_URL` | `https://<your>.supabase.co` |
  | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | your Supabase **anon/publishable** key (not service_role) |
  | `NEXT_PUBLIC_SITE_URL` | your deployed origin, e.g. `https://autograph.vercel.app` |

- Deploy. After the first deploy you'll know the real domain — update
  `NEXT_PUBLIC_SITE_URL` to it and redeploy if it differs.

CLI alternative: `npm i -g vercel && vercel && vercel --prod`, then add the vars
with `vercel env add <NAME>`.

## 3. Point Supabase auth at the deployed domain

Supabase → **Authentication → URL Configuration**:

- **Site URL**: `https://<your-domain>`
- **Redirect URLs**: add `https://<your-domain>/**` (and keep
  `http://localhost:3000/**` for local dev).

Magic-link sign-in redirects to `/auth/callback`; without the domain in the
allowlist, sign-in will fail on production.

## Notes

- `NEXT_PUBLIC_SITE_URL` is what share links, invite links, and QR codes are
  built from — set it to the real domain or those will point at localhost.
- Database schema lives in `supabase/migrations/`. The production Supabase
  project must already have these applied (it does if you've been using it).
- Photo uploads use the public **`media`** storage bucket (already configured in
  the migrations).
