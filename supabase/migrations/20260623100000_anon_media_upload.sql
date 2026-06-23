-- M2.1: allow anonymous signers to upload page photos to the media bucket.
-- Public read already exists; owner moderation is the safety net. A scoped path
-- ('signer/...') keeps signer uploads identifiable.
drop policy if exists "media anon insert" on storage.objects;
create policy "media anon insert" on storage.objects
  for insert to anon with check (bucket_id = 'media');
