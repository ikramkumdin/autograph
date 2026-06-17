-- Autograph — initial schema, RLS, and default-question seeding.
-- Model: one owner per book, many anonymous signers, optional per-friend invites,
-- bilingual (am/en) question content. See plan.md §3 and §5.

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
create type book_status as enum ('draft', 'open', 'closed');
create type entry_status as enum ('pending', 'approved', 'hidden');
create type invite_status as enum ('active', 'revoked');
create type question_type as enum ('text', 'long_text', 'date', 'choice');
create type media_kind as enum ('photo', 'doodle', 'sticker', 'quote');

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

-- Owner profiles (mirrors auth.users; signers have no profile).
create table profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  avatar_url  text,
  locale      text not null default 'en' check (locale in ('en', 'am')),
  created_at  timestamptz not null default now()
);

create table books (
  id             uuid primary key default gen_random_uuid(),
  owner_id       uuid not null references profiles (id) on delete cascade,
  title          text not null,
  theme          text not null default 'classic',
  cover_url      text,
  intro_text     text,
  status         book_status not null default 'draft',
  access_code    text,
  share_slug     text not null unique,
  default_locale text not null default 'en' check (default_locale in ('en', 'am')),
  closes_at      timestamptz,
  created_at     timestamptz not null default now()
);
create index books_owner_idx on books (owner_id);

-- A personalized link for one friend (optional; books also have a common link).
create table invites (
  id         uuid primary key default gen_random_uuid(),
  book_id    uuid not null references books (id) on delete cascade,
  label      text not null,           -- e.g. "For Sara"
  greeting   text,
  token      text not null unique,
  status     invite_status not null default 'active',
  created_at timestamptz not null default now()
);
create index invites_book_idx on invites (book_id);

-- Prompts: invite_id null = base book question; set = personalized for that invite.
create table questions (
  id         uuid primary key default gen_random_uuid(),
  book_id    uuid not null references books (id) on delete cascade,
  invite_id  uuid references invites (id) on delete cascade,
  prompt     jsonb not null,          -- { "en": "...", "am": "..." } (either optional)
  type       question_type not null default 'text',
  position   int not null default 0,
  required   boolean not null default false,
  options    jsonb                    -- for type = 'choice'; each option { en, am }
);
create index questions_book_idx on questions (book_id);
create index questions_invite_idx on questions (invite_id);

-- One page = one signer's submission.
create table entries (
  id             uuid primary key default gen_random_uuid(),
  book_id        uuid not null references books (id) on delete cascade,
  invite_id      uuid references invites (id) on delete set null,
  signer_name    text not null,
  signer_nickname text,
  signer_email   text,
  locale         text not null default 'en' check (locale in ('en', 'am')),
  status         entry_status not null default 'pending',
  theme_overrides jsonb,
  claim_token    uuid not null default gen_random_uuid(),
  created_at     timestamptz not null default now()
);
create index entries_book_idx on entries (book_id);

create table answers (
  id          uuid primary key default gen_random_uuid(),
  entry_id    uuid not null references entries (id) on delete cascade,
  question_id uuid not null references questions (id) on delete cascade,
  value       jsonb
);
create index answers_entry_idx on answers (entry_id);

create table media (
  id           uuid primary key default gen_random_uuid(),
  entry_id     uuid not null references entries (id) on delete cascade,
  kind         media_kind not null,
  storage_path text not null,
  position     jsonb,                 -- { x, y, rotation, scale, z }
  meta         jsonb,
  created_at   timestamptz not null default now()
);
create index media_entry_idx on media (entry_id);

-- ---------------------------------------------------------------------------
-- Helper functions (SECURITY DEFINER to read across RLS for access checks)
-- ---------------------------------------------------------------------------
create or replace function owns_book(p_book_id uuid)
returns boolean language sql security definer stable
set search_path = public as $$
  select exists (
    select 1 from books b
    where b.id = p_book_id and b.owner_id = auth.uid()
  );
$$;

create or replace function book_is_open(p_book_id uuid)
returns boolean language sql security definer stable
set search_path = public as $$
  select exists (
    select 1 from books b where b.id = p_book_id and b.status = 'open'
  );
$$;

create or replace function book_is_public(p_book_id uuid)
returns boolean language sql security definer stable
set search_path = public as $$
  select exists (
    select 1 from books b where b.id = p_book_id and b.status in ('open', 'closed')
  );
$$;

-- ---------------------------------------------------------------------------
-- Seed default questions whenever a book is created (owner can edit afterward).
-- Bilingual prompts use the polite/gender-neutral Amharic form. See default-questions.md.
-- ---------------------------------------------------------------------------
create or replace function seed_book_questions()
returns trigger language plpgsql as $$
declare
  defaults jsonb := '[
    {"type":"text",      "required":true,  "prompt":{"en":"Your name",                                                 "am":"ስም"}},
    {"type":"text",      "required":false, "prompt":{"en":"Nickname",                                                  "am":"ቅጽል ስም"}},
    {"type":"text",      "required":false, "prompt":{"en":"Age",                                                       "am":"ዕድሜ"}},
    {"type":"text",      "required":false, "prompt":{"en":"Where did we meet?",                                        "am":"የት ተዋወቅን?"}},
    {"type":"long_text", "required":false, "prompt":{"en":"What do you like about me?",                                "am":"ስለ እኔ ምን ትወዳለህ/ትወጃለሽ?"}},
    {"type":"long_text", "required":false, "prompt":{"en":"A favorite memory of us",                                   "am":"ስለ እኛ የማይረሳ ትዝታ"}},
    {"type":"text",      "required":false, "prompt":{"en":"Describe me in three words",                                "am":"በሦስት ቃላት ግለጸኝ/ግለጪኝ"}},
    {"type":"long_text", "required":false, "prompt":{"en":"The best advice you ever got",                              "am":"እስካሁን ያገኘኸው/ያገኘሽው ምርጥ ምክር ምንድን ነው?"}},
    {"type":"long_text", "required":false, "prompt":{"en":"The worst advice you ever got",                             "am":"እስካሁን ያገኘኸው/ያገኘሽው መጥፎ ምክር ምንድን ነው?"}},
    {"type":"long_text", "required":false, "prompt":{"en":"If you could change 3 things about me, what would they be?", "am":"ስለ እኔ ሦስት ነገር መቀየር ብትችል/ብትችዪ ምን ምን ይሆናሉ?"}},
    {"type":"long_text", "required":false, "prompt":{"en":"If we meet 10 years from now, what is your first question?", "am":"ከ10 ዓመት በኋላ ብንገናኝ የመጀመሪያ ጥያቄህ/ጥያቄሽ ምን ይሆናል?"}},
    {"type":"text",      "required":false, "prompt":{"en":"A quote or motto for me",                                   "am":"ለእኔ የሚሆን ጥቅስ ወይም መሪ ቃል"}},
    {"type":"text",      "required":false, "prompt":{"en":"Your signature / a little doodle",                          "am":"ፊርማህ/ፊርማሽ ወይም ትንሽ ሥዕል"}}
  ]'::jsonb;
  item jsonb;
  idx int := 0;
begin
  for item in select * from jsonb_array_elements(defaults) loop
    insert into questions (book_id, prompt, type, position, required)
    values (
      new.id,
      item -> 'prompt',
      (item ->> 'type')::question_type,
      idx,
      (item ->> 'required')::boolean
    );
    idx := idx + 1;
  end loop;
  return new;
end;
$$;

create trigger trg_seed_book_questions
  after insert on books
  for each row execute function seed_book_questions();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- NOTE: anonymous signer writes are intentionally narrow. A follow-up should
-- move submission into a SECURITY DEFINER RPC + captcha + rate limiting before
-- any public launch (see plan.md §5 "Key technical challenges").
-- ---------------------------------------------------------------------------
alter table profiles  enable row level security;
alter table books     enable row level security;
alter table invites   enable row level security;
alter table questions enable row level security;
alter table entries   enable row level security;
alter table answers   enable row level security;
alter table media     enable row level security;

-- profiles: a user manages only their own row.
create policy profiles_self on profiles
  for all using (id = auth.uid()) with check (id = auth.uid());

-- books: owner full control; anyone may read open/closed books (to render pages).
create policy books_owner_all on books
  for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy books_public_read on books
  for select using (status in ('open', 'closed'));

-- invites: owner full control; anyone may read active invites of open books.
create policy invites_owner_all on invites
  for all using (owns_book(book_id)) with check (owns_book(book_id));
create policy invites_public_read on invites
  for select using (status = 'active' and book_is_open(book_id));

-- questions: owner full control; anyone may read questions of open books.
create policy questions_owner_all on questions
  for all using (owns_book(book_id)) with check (owns_book(book_id));
create policy questions_public_read on questions
  for select using (book_is_open(book_id));

-- entries: owner reads/moderates own; anyone may submit (pending) to an open book;
--          approved entries are publicly readable on open/closed books.
create policy entries_owner_all on entries
  for all using (owns_book(book_id)) with check (owns_book(book_id));
create policy entries_public_insert on entries
  for insert with check (book_is_open(book_id) and status = 'pending');
create policy entries_public_read_approved on entries
  for select using (status = 'approved' and book_is_public(book_id));

-- answers/media: follow the parent entry's permissions.
create policy answers_owner_all on answers
  for all using (owns_book((select book_id from entries e where e.id = entry_id)))
  with check (owns_book((select book_id from entries e where e.id = entry_id)));
create policy answers_public_insert on answers
  for insert with check (
    book_is_open((select book_id from entries e where e.id = entry_id))
  );

create policy media_owner_all on media
  for all using (owns_book((select book_id from entries e where e.id = entry_id)))
  with check (owns_book((select book_id from entries e where e.id = entry_id)));
create policy media_public_insert on media
  for insert with check (
    book_is_open((select book_id from entries e where e.id = entry_id))
  );
