"use server";

import { createClient } from "@/lib/supabase/server";

export type SignState = { sent?: boolean; error?: "name" | "submit" };

type AnswerRow = { entry_id: string; question_id: string; value: string };
type MediaRow = {
  entry_id: string;
  kind: "photo" | "sticker" | "quote";
  storage_path: string;
  meta: Record<string, unknown>;
};

// Anonymous signer submits a whole book-page composition: a note, photo,
// stickers, and a quote per prompt page. RLS only allows inserts into OPEN books
// with status 'pending', and we never read rows back (anon can't SELECT pending).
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
  const entryId = crypto.randomUUID();

  const { error } = await supabase.from("entries").insert({
    id: entryId,
    book_id: bookId,
    invite_id: inviteId,
    signer_name: name,
    locale: locale === "am" ? "am" : "en",
    status: "pending",
    is_intro: false,
  });
  if (error) return { error: "submit" };

  const answers: AnswerRow[] = [];
  const media: MediaRow[] = [];

  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") {
      const v = value.trim();
      if (!v) continue;
      if (key.startsWith("q_")) {
        answers.push({ entry_id: entryId, question_id: key.slice(2), value: v });
      } else if (key.startsWith("quote_")) {
        media.push({
          entry_id: entryId,
          kind: "quote",
          storage_path: "",
          meta: { text: v, question_id: key.slice(6) },
        });
      } else if (key.startsWith("stickers_")) {
        const qid = key.slice("stickers_".length);
        v.split(",")
          .map((s) => s.trim())
          .filter(Boolean)
          .forEach((nm) =>
            media.push({
              entry_id: entryId,
              kind: "sticker",
              storage_path: "",
              meta: { name: nm, question_id: qid },
            }),
          );
      }
    } else if (
      value instanceof File &&
      value.size > 0 &&
      key.startsWith("photo_")
    ) {
      const qid = key.slice("photo_".length);
      const ext = (value.type.split("/")[1] ?? "jpg").replace("jpeg", "jpg");
      const path = `signer/${bookId}/${entryId}/${qid}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from("media")
        .upload(path, value, { upsert: true, contentType: value.type });
      if (!upErr) {
        const { data: pub } = supabase.storage.from("media").getPublicUrl(path);
        media.push({
          entry_id: entryId,
          kind: "photo",
          storage_path: pub.publicUrl,
          meta: { question_id: qid },
        });
      }
    }
  }

  if (answers.length) await supabase.from("answers").insert(answers);
  if (media.length) await supabase.from("media").insert(media);
  return { sent: true };
}
