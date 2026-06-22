-- M2 fix: anonymous signers couldn't attach answers/media to their own pending
-- entry. The previous answers/media insert policies read the parent entry via a
-- subquery, which is evaluated under the caller's RLS — anon can't SELECT a
-- pending entry, so the check failed. Use a SECURITY DEFINER helper instead.

create or replace function entry_book_is_open(p_entry_id uuid)
returns boolean language sql security definer stable
set search_path = public as $$
  select exists (
    select 1
    from entries e
    join books b on b.id = e.book_id
    where e.id = p_entry_id and b.status = 'open'
  );
$$;

drop policy if exists answers_public_insert on answers;
create policy answers_public_insert on answers
  for insert with check (entry_book_is_open(entry_id));

drop policy if exists media_public_insert on media;
create policy media_public_insert on media
  for insert with check (entry_book_is_open(entry_id));
