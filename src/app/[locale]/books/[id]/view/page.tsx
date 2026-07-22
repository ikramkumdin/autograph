import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import AppNav from "@/components/AppNav";
import BookViewer, { type FriendPage } from "@/components/BookViewer";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

type Loc = Record<string, string | undefined>;

export default async function BookViewPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<{ entry?: string }>;
}) {
  const { locale, id } = await params;
  const { entry } = await searchParams;
  setRequestLocale(locale);
  const user = await requireUser(locale);

  const supabase = await createClient();
  const { data: book } = await supabase
    .from("books")
    .select("id, owner_id, title, cover_url, intro_text, default_locale")
    .eq("id", id)
    .single<{
      id: string;
      owner_id: string;
      title: string;
      cover_url: string | null;
      intro_text: string | null;
      default_locale: "en" | "am";
    }>();
  if (!book || book.owner_id !== user.id) notFound();

  const text = (p: Loc) => p?.[book.default_locale] ?? p?.en ?? p?.am ?? "";

  const [{ data: introEntry }, { data: questions }, { data: entries }] =
    await Promise.all([
      supabase
        .from("entries")
        .select("signer_name")
        .eq("book_id", id)
        .eq("is_intro", true)
        .maybeSingle<{ signer_name: string }>(),
      supabase
        .from("questions")
        .select("id, prompt, invite_id")
        .eq("book_id", id)
        .eq("is_intro", false)
        .order("position"),
      supabase
        .from("entries")
        .select(
          "id, signer_name, created_at, answers(question_id, value), media(kind, storage_path, meta)",
        )
        .eq("book_id", id)
        .eq("is_intro", false)
        .eq("status", "approved")
        .order("created_at"),
    ]);

  // Question labels (all non-intro) + the base list for the "questions" page.
  const qLabel = new Map<string, string>();
  const baseQuestions: string[] = [];
  for (const q of (questions ?? []) as {
    id: string;
    prompt: Loc;
    invite_id: string | null;
  }[]) {
    const label = text(q.prompt);
    qLabel.set(q.id, label);
    if (!q.invite_id) baseQuestions.push(label);
  }

  const pages: FriendPage[] = (
    (entries ?? []) as {
      id: string;
      signer_name: string;
      answers: { question_id: string; value: string }[];
      media: { kind: string; storage_path: string; meta: Record<string, unknown> }[];
    }[]
  ).map((e) => ({
    id: e.id,
    name: e.signer_name,
    answers: (e.answers ?? [])
      .map((a) => ({ label: qLabel.get(a.question_id) ?? "", value: String(a.value ?? "").trim() }))
      .filter((a) => a.value),
    photos: (e.media ?? []).filter((m) => m.kind === "photo").map((m) => m.storage_path),
    quotes: (e.media ?? [])
      .filter((m) => m.kind === "quote")
      .map((m) => String((m.meta as { text?: string })?.text ?? ""))
      .filter(Boolean),
    stickers: (e.media ?? [])
      .filter((m) => m.kind === "sticker")
      .map((m) => String((m.meta as { name?: string })?.name ?? ""))
      .filter(Boolean),
  }));

  // Parse the denormalized intro blurb (about / motto) for the intro page.
  let about: string | null = null;
  let motto: string | null = null;
  if (book.intro_text) {
    try {
      const j = JSON.parse(book.intro_text) as { about?: string; motto?: string };
      about = j.about || null;
      motto = j.motto || null;
    } catch {
      about = book.intro_text;
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <AppNav locale={locale} avatarUrl={book.cover_url} note={book.title} />
      <BookViewer
        title={book.title}
        owner={{
          name: introEntry?.signer_name ?? "",
          photo: book.cover_url,
          about,
          motto,
        }}
        questions={baseQuestions}
        pages={pages}
        initialEntryId={entry}
      />
    </div>
  );
}
