"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";
import { DEFAULT_THEME, THEME_IDS } from "@/lib/themes";

function randomToken(len = 8) {
  return crypto.randomUUID().replace(/-/g, "").slice(0, len);
}

export async function createBook(locale: string, formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect({ href: "/login", locale });

  const title = String(formData.get("title") ?? "").trim() || "Autograph Book";
  const defaultLocale =
    String(formData.get("locale") ?? locale) === "am" ? "am" : "en";
  const rawTheme = String(formData.get("theme") ?? "");
  const theme = THEME_IDS.includes(rawTheme) ? rawTheme : DEFAULT_THEME;

  const { data, error } = await supabase
    .from("books")
    .insert({
      owner_id: user!.id,
      title,
      theme,
      default_locale: defaultLocale,
      share_slug: randomToken(8),
    })
    .select("id")
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? "Could not create book");
  }
  redirect({ href: `/books/${data.id}`, locale });
}

export async function updateBookTitle(
  locale: string,
  bookId: string,
  formData: FormData,
) {
  const supabase = await createClient();
  const title = String(formData.get("title") ?? "").trim();
  if (title) {
    await supabase.from("books").update({ title }).eq("id", bookId);
  }
  revalidatePath(`/${locale}/books/${bookId}`);
}

export async function setBookTheme(
  locale: string,
  bookId: string,
  formData: FormData,
) {
  const theme = String(formData.get("theme") ?? "");
  if (THEME_IDS.includes(theme)) {
    const supabase = await createClient();
    await supabase.from("books").update({ theme }).eq("id", bookId);
  }
  redirect({ href: `/books/${bookId}`, locale });
}

export async function setBookStatus(
  locale: string,
  bookId: string,
  status: "draft" | "open" | "closed",
) {
  const supabase = await createClient();
  await supabase.from("books").update({ status }).eq("id", bookId);
  revalidatePath(`/${locale}/books/${bookId}`);
}

export async function createInvite(
  locale: string,
  bookId: string,
  formData: FormData,
) {
  const supabase = await createClient();
  const label = String(formData.get("label") ?? "").trim();
  if (!label) return;
  await supabase
    .from("invites")
    .insert({ book_id: bookId, label, token: randomToken(10) });
  revalidatePath(`/${locale}/books/${bookId}`);
}

const QUESTION_TYPES = ["text", "long_text", "date", "choice"] as const;
const ENTRY_STATUSES = ["pending", "approved", "hidden"] as const;

// Owner moderates a friend's submission: add to the book, or hide it.
export async function setEntryStatus(
  locale: string,
  bookId: string,
  entryId: string,
  status: (typeof ENTRY_STATUSES)[number],
) {
  if (!ENTRY_STATUSES.includes(status)) return;
  const supabase = await createClient();
  await supabase
    .from("entries")
    .update({ status })
    .eq("id", entryId)
    .eq("book_id", bookId);
  revalidatePath(`/${locale}/books/${bookId}/responses`);
  revalidatePath(`/${locale}/books/${bookId}/view`);
}

export async function addQuestion(
  locale: string,
  bookId: string,
  defaultLocale: string,
  formData: FormData,
) {
  const supabase = await createClient();
  const prompt = String(formData.get("prompt") ?? "").trim();
  if (!prompt) return;

  const rawType = String(formData.get("type") ?? "text");
  const type = (QUESTION_TYPES as readonly string[]).includes(rawType)
    ? rawType
    : "text";
  const required = formData.get("required") === "on";

  const key = defaultLocale === "am" ? "am" : "en";
  const promptJson: Record<string, string> = { [key]: prompt };

  let options: { [k: string]: string }[] | null = null;
  if (type === "choice") {
    options = String(formData.get("options") ?? "")
      .split("\n")
      .map((o) => o.trim())
      .filter(Boolean)
      .map((o) => ({ [key]: o }));
    if (options.length === 0) options = null;
  }

  // Append after the last friend question.
  const { count } = await supabase
    .from("questions")
    .select("*", { count: "exact", head: true })
    .eq("book_id", bookId)
    .eq("is_intro", false);

  await supabase.from("questions").insert({
    book_id: bookId,
    prompt: promptJson,
    type,
    required,
    options,
    is_intro: false,
    position: count ?? 0,
  });
  revalidatePath(`/${locale}/books/${bookId}`);
}

// Like addQuestion, but tied to one invite — shown only to that friend.
export async function addInviteQuestion(
  locale: string,
  bookId: string,
  inviteId: string,
  defaultLocale: string,
  formData: FormData,
) {
  const supabase = await createClient();
  const prompt = String(formData.get("prompt") ?? "").trim();
  if (!prompt) return;

  const rawType = String(formData.get("type") ?? "text");
  const type = (QUESTION_TYPES as readonly string[]).includes(rawType)
    ? rawType
    : "text";
  const required = formData.get("required") === "on";

  const key = defaultLocale === "am" ? "am" : "en";
  const promptJson: Record<string, string> = { [key]: prompt };

  let options: { [k: string]: string }[] | null = null;
  if (type === "choice") {
    options = String(formData.get("options") ?? "")
      .split("\n")
      .map((o) => o.trim())
      .filter(Boolean)
      .map((o) => ({ [key]: o }));
    if (options.length === 0) options = null;
  }

  const { count } = await supabase
    .from("questions")
    .select("*", { count: "exact", head: true })
    .eq("book_id", bookId)
    .eq("invite_id", inviteId);

  // Offset keeps per-invite questions after the base ones when ordered.
  await supabase.from("questions").insert({
    book_id: bookId,
    invite_id: inviteId,
    prompt: promptJson,
    type,
    required,
    options,
    is_intro: false,
    position: 1000 + (count ?? 0),
  });
  revalidatePath(`/${locale}/books/${bookId}`);
}

export async function reorderQuestions(
  locale: string,
  bookId: string,
  orderedIds: string[],
) {
  const supabase = await createClient();
  await Promise.all(
    orderedIds.map((qid, i) =>
      supabase
        .from("questions")
        .update({ position: i })
        .eq("id", qid)
        .eq("book_id", bookId),
    ),
  );
  revalidatePath(`/${locale}/books/${bookId}`);
}

export async function deleteQuestion(
  locale: string,
  bookId: string,
  questionId: string,
) {
  const supabase = await createClient();
  await supabase
    .from("questions")
    .delete()
    .eq("id", questionId)
    .eq("book_id", bookId);
  revalidatePath(`/${locale}/books/${bookId}`);
}

export async function saveIntro(
  locale: string,
  bookId: string,
  formData: FormData,
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect({ href: "/login", locale });

  // Display name for the intro entry's signer_name.
  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name")
    .eq("id", user!.id)
    .single();
  const signerName =
    String(formData.get("name") ?? "").trim() ||
    profile?.display_name ||
    "Me";

  // Find or create the single intro entry for this book.
  const { data: existing } = await supabase
    .from("entries")
    .select("id")
    .eq("book_id", bookId)
    .eq("is_intro", true)
    .maybeSingle();

  let entryId = existing?.id as string | undefined;
  if (!entryId) {
    const { data: created, error } = await supabase
      .from("entries")
      .insert({
        book_id: bookId,
        is_intro: true,
        status: "approved",
        signer_name: signerName,
        locale,
      })
      .select("id")
      .single();
    if (error || !created) throw new Error(error?.message ?? "intro insert");
    entryId = created.id;
  } else {
    await supabase
      .from("entries")
      .update({ signer_name: signerName })
      .eq("id", entryId);
  }

  // Replace the answers to the intro questions.
  const { data: introQs } = await supabase
    .from("questions")
    .select("id, position")
    .eq("book_id", bookId)
    .eq("is_intro", true)
    .order("position");
  const qRows = (introQs ?? []) as { id: string; position: number }[];
  const qIds = qRows.map((q) => q.id);

  if (qIds.length) {
    await supabase.from("answers").delete().eq("entry_id", entryId).in(
      "question_id",
      qIds,
    );
    const rows = qIds
      .map((qid) => ({
        entry_id: entryId!,
        question_id: qid,
        value: String(formData.get(`q_${qid}`) ?? "").trim(),
      }))
      .filter((r) => r.value.length > 0);
    if (rows.length) await supabase.from("answers").insert(rows);
  }

  // Denormalize the intro onto the public book row so anonymous friends can see
  // it on the "Meet" step (RLS blocks anon from reading intro answers directly).
  // Seeded intro order: 0 name, 1 age, 2 about, 3 favorites, 4 motto.
  const ansAt = (pos: number) => {
    const id = qRows.find((q) => q.position === pos)?.id ?? qRows[pos]?.id;
    return id ? String(formData.get(`q_${id}`) ?? "").trim() : "";
  };
  const introBlob = {
    age: ansAt(1),
    about: ansAt(2),
    favorites: ansAt(3),
    motto: ansAt(4),
  };
  const hasAny = Object.values(introBlob).some(Boolean);
  await supabase
    .from("books")
    .update({ intro_text: hasAny ? JSON.stringify(introBlob) : null })
    .eq("id", bookId);

  // Optional photo upload.
  const photo = formData.get("photo");
  if (photo instanceof File && photo.size > 0) {
    const ext = (photo.type.split("/")[1] ?? "jpg").replace("jpeg", "jpg");
    const path = `${bookId}/intro-${entryId}.${ext}`;
    const { error: upErr } = await supabase.storage
      .from("media")
      .upload(path, photo, { upsert: true, contentType: photo.type });
    if (!upErr) {
      const { data: pub } = supabase.storage.from("media").getPublicUrl(path);
      await supabase.from("media").delete().eq("entry_id", entryId).eq(
        "kind",
        "photo",
      );
      await supabase.from("media").insert({
        entry_id: entryId,
        kind: "photo",
        storage_path: pub.publicUrl,
      });
    }
  }

  // Mirror the current intro photo onto the public book row so friends see it.
  // Runs even when no new file was uploaded this save (file inputs don't
  // resubmit the previously chosen file).
  const { data: photoRow } = await supabase
    .from("media")
    .select("storage_path")
    .eq("entry_id", entryId)
    .eq("kind", "photo")
    .maybeSingle();
  await supabase
    .from("books")
    .update({ cover_url: photoRow?.storage_path ?? null })
    .eq("id", bookId);

  revalidatePath(`/${locale}/books/${bookId}/intro`);
  redirect({ href: `/books/${bookId}`, locale });
}

export async function revokeInvite(
  locale: string,
  bookId: string,
  inviteId: string,
) {
  const supabase = await createClient();
  await supabase
    .from("invites")
    .update({ status: "revoked" })
    .eq("id", inviteId);
  revalidatePath(`/${locale}/books/${bookId}`);
}
