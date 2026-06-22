"use server";

import { createClient } from "@/lib/supabase/server";

export type SignState = { sent?: boolean; error?: "name" | "submit" };

// Anonymous signer submits a page. RLS only allows inserts into OPEN books with
// status 'pending', so a closed/draft book naturally rejects this.
export async function submitEntry(
  bookId: string,
  inviteId: string | null,
  locale: string,
  _prev: SignState,
  formData: FormData,
): Promise<SignState> {
  const name = String(formData.get("signer_name") ?? "").trim();
  if (!name) return { error: "name" };

  const supabase = await createClient();

  // Generate the id ourselves: an anonymous signer has no SELECT policy for a
  // pending entry, so we must NOT read it back (no .select()) after insert.
  const entryId = crypto.randomUUID();
  const { error } = await supabase.from("entries").insert({
    id: entryId,
    book_id: bookId,
    invite_id: inviteId,
    signer_name: name,
    signer_nickname:
      String(formData.get("signer_nickname") ?? "").trim() || null,
    locale: locale === "am" ? "am" : "en",
    status: "pending",
    is_intro: false,
  });

  if (error) return { error: "submit" };

  const rows: { entry_id: string; question_id: string; value: string }[] = [];
  for (const [key, value] of formData.entries()) {
    if (key.startsWith("q_") && typeof value === "string" && value.trim()) {
      rows.push({
        entry_id: entryId,
        question_id: key.slice(2),
        value: value.trim(),
      });
    }
  }
  if (rows.length) await supabase.from("answers").insert(rows);

  return { sent: true };
}
