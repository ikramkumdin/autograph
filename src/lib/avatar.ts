import { createClient } from "@/lib/supabase/server";

// The owner's avatar for the app nav: their profile photo, or — if none — the
// photo they uploaded on any of their intro pages. Null when they have neither.
export async function getOwnerAvatar(userId: string): Promise<string | null> {
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("avatar_url")
    .eq("id", userId)
    .maybeSingle();
  if (profile?.avatar_url) return profile.avatar_url;

  const { data: entries } = await supabase
    .from("entries")
    .select("media(kind, storage_path)")
    .eq("is_intro", true)
    .limit(5);
  for (const e of (entries ?? []) as {
    media: { kind: string; storage_path: string }[];
  }[]) {
    const photo = (e.media ?? []).find((m) => m.kind === "photo")?.storage_path;
    if (photo) return photo;
  }
  return null;
}
