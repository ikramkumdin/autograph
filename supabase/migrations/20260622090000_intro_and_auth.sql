-- M1: intro pages, auto-profile on signup, and a media storage bucket.

-- ---------------------------------------------------------------------------
-- is_intro flags
--   questions.is_intro = true  -> owner self-intro prompts (page 1)
--   entries.is_intro   = true  -> the owner's intro entry (auto-approved)
-- ---------------------------------------------------------------------------
alter table questions add column if not exists is_intro boolean not null default false;
alter table entries   add column if not exists is_intro boolean not null default false;

-- At most one intro entry per book.
create unique index if not exists one_intro_per_book
  on entries (book_id) where is_intro;

-- ---------------------------------------------------------------------------
-- Seed BOTH friend questions and owner self-intro questions on book creation.
-- ---------------------------------------------------------------------------
create or replace function seed_book_questions()
returns trigger language plpgsql as $$
declare
  friend_defaults jsonb := '[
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
  intro_defaults jsonb := '[
    {"type":"text",      "required":true,  "prompt":{"en":"My name",                                  "am":"ስሜ"}},
    {"type":"text",      "required":false, "prompt":{"en":"Age",                                      "am":"ዕድሜ"}},
    {"type":"long_text", "required":false, "prompt":{"en":"A little about me",                         "am":"ስለ እኔ በጥቂቱ"}},
    {"type":"long_text", "required":false, "prompt":{"en":"My favorite things (music, food, places…)", "am":"የምወዳቸው ነገሮች (ሙዚቃ፣ ምግብ፣ ስፍራ…)"}},
    {"type":"text",      "required":false, "prompt":{"en":"My motto",                                  "am":"መሪ ቃሌ"}}
  ]'::jsonb;
  item jsonb;
  idx int;
begin
  idx := 0;
  for item in select * from jsonb_array_elements(friend_defaults) loop
    insert into questions (book_id, prompt, type, position, required, is_intro)
    values (new.id, item -> 'prompt', (item ->> 'type')::question_type, idx,
            (item ->> 'required')::boolean, false);
    idx := idx + 1;
  end loop;

  idx := 0;
  for item in select * from jsonb_array_elements(intro_defaults) loop
    insert into questions (book_id, prompt, type, position, required, is_intro)
    values (new.id, item -> 'prompt', (item ->> 'type')::question_type, idx,
            (item ->> 'required')::boolean, true);
    idx := idx + 1;
  end loop;

  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Auto-create a profile row when a new auth user signs up.
-- ---------------------------------------------------------------------------
create or replace function handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ---------------------------------------------------------------------------
-- Media storage bucket (cover photos, intro/friend page photos).
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "media public read" on storage.objects;
create policy "media public read" on storage.objects
  for select using (bucket_id = 'media');

drop policy if exists "media authed insert" on storage.objects;
create policy "media authed insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'media');

drop policy if exists "media authed update" on storage.objects;
create policy "media authed update" on storage.objects
  for update to authenticated using (bucket_id = 'media');

drop policy if exists "media authed delete" on storage.objects;
create policy "media authed delete" on storage.objects
  for delete to authenticated using (bucket_id = 'media');
