# Autograph — Plan

> A digital reboot of the childhood autograph/slam book: a keepsake where friends
> answer playful questions and leave photos, quotes, doodles, and stickers before
> you part ways (end of school, moving, graduation). Mobile-first, also great on web.

---

## 1. Concept & Decisions

**The metaphor:** You own a *book*. You pass it around (a link/QR instead of a
physical book). Each friend fills one *page* — answering prompts ("how did we
meet?", "what do you like about me?", "a memory of us", age, nickname) and
decorating it with images, quotes, art, and stickers. The finished book is a
momento you keep forever.

**Book structure:** The book opens with the **owner's intro page** — an "About me"
the creator writes about themselves ("Hi, I'm Maya, I'm this and that…", photo,
a few favorites). After that, each **friend's filled-in page is a "chapter"** —
the signed entries, in order. So: *page 1 = the owner; chapters = the friends.*

**Locked decisions:**
- **Ownership model:** One owner, many signers. Each person creates their own book.
- **Intro page:** Owner writes their own About-me first page using a small fixed
  set of **self-intro prompts** (name, age, about me, favorites, motto + photo —
  see default-questions.md). First-person, so the Amharic is gender-neutral. It
  always renders as the book's opening page, before any friend chapters.
- **Signer auth:** No account needed — friends sign via a shared link. Owner
  moderates/approves entries. (Signers may *optionally* claim an entry later.)
- **Per-friend invites:** Besides one common book, the owner can create a named
  invite per friend (e.g. "For Sara") with its own *personalized* questions on top
  of the book's base questions. Each invite has its own unique link, so questions
  can differ person to person.
- **Multilingual:** Amharic + English from day one. Per-user language toggle,
  persisted; owner and each signer pick independently. (Architected so more
  languages can be added later.)
- **Stack:** Next.js (PWA) + Supabase (Auth, Postgres, Storage, Realtime).

---

## 2. Core User Flows

### Owner (account holder)
1. Sign up / log in (email magic link or OAuth). Pick UI language (am/en).
2. Create a book → pick a title, theme/skin, cover, and a set of **base** question
   prompts (from templates + custom questions). Questions can be authored in
   Amharic or English.
3. Write the **intro page** — their own About-me ("Hi, I'm Maya…", photo, a few
   favorites). This becomes the book's opening page.
4. Share it one of two ways:
   - **Common link/QR** — anyone with it answers the base questions.
   - **Personalized invites** — create a named invite ("For Sara"), add custom
     questions just for that person; they get their own unique link.
5. Set book to open/closed; optional access code.
6. Receive entries → review in a moderation queue → approve / hide / delete.
7. Browse the finished book — intro page first, then friend chapters
   (flip-through / feed view). Export to PDF / share.

### Signer (no account)
1. Open shared link (or scan QR) on phone. Pick language (am/en) — remembered.
2. See a friendly intro ("Sign Ekram's autograph book ✍️"). A personalized invite
   may greet them by name.
3. Fill the page: required name + answers to the prompts (base + any personalized
   ones); attach photos, pick a quote, drop stickers, optional doodle.
4. Submit → "Thanks! Your page is waiting for {owner} to peek." Optional: enter
   email to get notified / edit within a grace window.

---

## 3. Data Model (Postgres / Supabase)

```
users            (Supabase auth) — owners only
  id, email, display_name, avatar_url, locale (am|en), created_at

books
  id, owner_id -> users, title, theme, cover_url, intro_text,
  status (draft|open|closed), access_code (nullable),
  share_slug (unique, common link),
  default_locale (am|en), created_at, closes_at (nullable)

invites                         -- a personalized link for one friend (optional)
  id, book_id -> books, label (e.g. "For Sara"), greeting (nullable),
  token (unique, used in URL), status (active|revoked), created_at

questions                       -- prompts; base (book) OR personalized (invite)
  id, book_id -> books, invite_id -> invites (nullable = base question),
  prompt jsonb { en, am },      -- bilingual content; either side optional
  type (text|long_text|date|choice), position, required,
  options jsonb (for choice; each option { en, am })

entries                         -- one page; a friend's submission OR the owner intro
  id, book_id -> books, invite_id -> invites (nullable),
  is_intro boolean default false, -- true = the owner's opening About-me page
  signer_name, signer_nickname, signer_email (nullable),
  locale (am|en),               -- language used
  status (pending|approved|hidden), theme_overrides (jsonb),
  created_at, claim_token

answers
  id, entry_id -> entries, question_id -> questions, value (text/jsonb)

media                           -- images, doodles attached to an entry
  id, entry_id -> entries, kind (photo|doodle|sticker|quote),
  storage_path, position (jsonb: x,y,rotation,scale,z), meta (jsonb), created_at
```

Notes:
- `share_slug` is the common link (`/b/{slug}`); each invite's `token` is a
  personalized link (`/i/{token}`). When a signer opens an invite, they see the
  book's base questions (invite_id = null) **plus** that invite's questions.
- `claim_token` lets a signer edit their page without an account.
- **Intro page** = an `entry` with `is_intro = true`, authored by the owner and
  auto-`approved`. Reusing `entries` means the owner's About-me gets the same
  page layout, photos, and stickers as friend chapters. The book view always
  renders the intro first, then friend entries in order.
- **i18n:** UI chrome is translated via message catalogs (see Architecture).
  User-generated content (question prompts, options) is stored bilingually as
  `jsonb { en, am }` and rendered in the viewer's chosen language, falling back
  to whichever side was authored. Answers are stored as written (free text in
  either language) plus the `locale` used.
- Media positions stored as layout data so a page can be a free-form collage,
  not just a form. Start simple (stacked) and grow into drag-to-place.

---

## 4. Features

### MVP (v1 — ship this first)
- Owner auth (magic link).
- **Bilingual UI (Amharic + English)** with a persisted per-user toggle.
- Create book: title, one built-in theme, default question set + add/remove/reorder
  custom questions (authored in am and/or en).
- Common share link + QR; optional access code; open/closed toggle.
- **Personalized invites:** create a named invite with its own extra questions and
  a unique link; list/revoke invites.
- Signer page: name + answer prompts (base + personalized) + attach up to N photos.
  No account. Language toggle.
- Moderation queue: approve / hide / delete entries.
- Book view: simple scrollable feed of approved pages.
- Basic abuse guards: rate-limit by IP, image size/type limits, profanity filter,
  owner approval before anything is public.

### v2 — the "keepsake" magic
- Multiple themes/skins + custom cover.
- Stickers, quote cards, and a simple doodle/drawing canvas.
- Page collage editor (drag/rotate/scale media).
- Flip-through "book" view with page-turn animation.
- Export book to PDF; shareable read-only public link.
- Email notifications (new entry for owner; "approved!" for signer).

### v3+ — nice-to-haves
- Group/yearbook mode (everyone signs everyone).
- Voice/audio notes; short video clips.
- Reactions/comments from owner on a page.
- "Time capsule": book locks until a future date, then unlocks.
- Native wrappers (Capacitor) if app-store presence is wanted.

---

## 5. Architecture

- **Frontend:** Next.js (App Router) + TypeScript, React Server Components where
  it helps. Tailwind CSS for fast, mobile-first styling. PWA manifest + service
  worker so it installs to a phone home screen and works offline-ish.
- **i18n:** `next-intl` (locale-segmented routes `/[locale]/...`) for UI strings;
  `en.json` + `am.json` message catalogs. Bundle **Noto Sans Ethiopic** for proper
  Amharic (Geʼez script) rendering. Amharic is LTR, so no RTL work. Locale stored
  on the user/profile and in a cookie for anonymous signers. UGC (questions/answers)
  rendered per the bilingual jsonb model in §3.
- **Backend:** Supabase — Auth (owners), Postgres (data), Storage (media),
  Realtime (live moderation queue / new-entry pings). Row Level Security:
  - Owners can read/write only their own books/entries.
  - Anonymous signers can `insert` entries/answers/media into an **open** book
    (via slug), but cannot read others' pending entries.
  - Public can read only `approved` entries of a `closed`/public book.
- **Media:** Upload to Supabase Storage; client-side resize/compress before
  upload (phone photos are huge). Signed URLs for private, public URLs for
  approved+public books.
- **Hosting:** Vercel (frontend) + Supabase (managed). Both have free tiers.

### Key technical challenges to design for
1. **Frictionless anonymous writes + safety.** RLS must allow inserts to open
   books without exposing data. Lean on owner moderation + rate limits + Turnstile/
   captcha on submit to stop spam.
2. **Mobile image handling.** Resize/compress in-browser; show upload progress;
   handle flaky mobile networks (retry, optimistic UI).
3. **The creative editor.** The collage/doodle is where the charm lives but also
   the most build effort — explicitly deferred to v2 so MVP ships.
4. **Offline drafts.** Save a signer's in-progress page to localStorage so a
   dropped connection doesn't lose their writing.

---

## 6. Screens / Routes

| Route | Who | Purpose |
|---|---|---|
| `/` | all | Landing: what it is, "Create your book" CTA |
| `/login` | owner | Magic-link auth |
| `/dashboard` | owner | List of my books, create new |
| `/books/[id]/edit` | owner | Title, theme, base questions, share settings |
| `/books/[id]/invites` | owner | Create/list/revoke personalized invites + their questions |
| `/books/[id]/review` | owner | Moderation queue (realtime) |
| `/books/[id]` | owner | View finished book |
| `/b/[slug]` | signer | Common-link intro + "sign this book" |
| `/i/[token]` | signer | Personalized invite (greets by name, extra questions) |
| `/b/[slug]/sign`, `/i/[token]/sign` | signer | The page-filling form/editor |
| `/.../thanks` | signer | Confirmation + optional claim/edit |

> All routes are locale-prefixed (`/[locale]/...`, e.g. `/am/dashboard`).

---

## 7. Roadmap / Milestones

- **M0 — Setup:** Next.js + Tailwind + Supabase project, schema + RLS, auth,
  i18n scaffold (next-intl, en/am catalogs, Noto Sans Ethiopic).
- **M1 — Owner core:** create/edit book, base questions, share link + QR,
  personalized invites (named + custom questions + unique link).
- **M2 — Signer core:** common + invite sign pages, submit entry + photos, anti-spam.
- **M3 — Moderation + view:** approval queue (realtime), book feed view.
- **M4 — Polish + PWA:** themes, responsive pass, installable PWA, empty/error states.
- **M5 — Keepsake (v2):** stickers/quotes/doodle, collage editor, flip view, PDF export.

MVP = M0–M4.

---

## 8. Open Questions

- **Privacy of minors:** target audience includes kids/teens. Need clear consent,
  no public-by-default, and a content policy. (Possibly an age gate / "made by an
  adult" note.) → decide before any public launch.
- **Monetization (if any):** free with limits? paid themes / PDF export / unlimited
  books? Decide later — does not affect MVP architecture.
- **Naming:** project dir is `Autoraph` (typo?) — confirm product name & spelling
  ("Autograph"?).
- **Default question set:** finalize the starter prompts (name, age, where we met,
  what you like about me, a memory, advice, predict my future, signature/doodle) —
  needed in **both Amharic and English**.
- **UGC translation:** do we auto-translate questions/answers between am/en, or
  only show what was authored? MVP = show-as-authored (no auto-translate).
- **Mixed-language pages:** an owner might author a question in Amharic while a
  signer answers in English — that's fine and expected; just confirm the viewer
  language only swaps UI + question prompts, never the answers.

---

## 9. Suggested First Steps

1. Confirm name/spelling + the default question list.
2. Scaffold: `create-next-app` (TS, Tailwind, App Router) + init Supabase project.
3. Write schema migration + RLS policies (Section 3 & 5).
4. Build M1 owner flow end-to-end, then M2 signer flow. Ship MVP, then layer v2.
