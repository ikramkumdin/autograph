import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import AppNav from "@/components/AppNav";
import ResponsesView, { type Resp } from "@/components/ResponsesView";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

type Loc = Record<string, string | undefined>;

export default async function ResponsesPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const user = await requireUser(locale);

  const supabase = await createClient();
  const { data: book } = await supabase
    .from("books")
    .select("id, owner_id, title, cover_url, default_locale")
    .eq("id", id)
    .single<{
      id: string;
      owner_id: string;
      title: string;
      cover_url: string | null;
      default_locale: "en" | "am";
    }>();
  if (!book || book.owner_id !== user.id) notFound();

  const text = (p: Loc) => p?.[book.default_locale] ?? p?.en ?? p?.am ?? "";
  const fmtDate = new Intl.DateTimeFormat(book.default_locale === "am" ? "am-ET" : "en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const [{ data: questions }, { data: invites }, { data: entries }] =
    await Promise.all([
      supabase
        .from("questions")
        .select("id, prompt")
        .eq("book_id", id)
        .eq("is_intro", false),
      supabase.from("invites").select("id, label").eq("book_id", id),
      supabase
        .from("entries")
        .select(
          "id, signer_name, status, created_at, invite_id, answers(question_id, value), media(kind, storage_path, meta)",
        )
        .eq("book_id", id)
        .eq("is_intro", false)
        .order("created_at", { ascending: false }),
    ]);

  const qLabel = new Map<string, string>();
  for (const q of (questions ?? []) as { id: string; prompt: Loc }[]) {
    qLabel.set(q.id, text(q.prompt));
  }
  const inviteLabel = new Map<string, string>();
  for (const iv of (invites ?? []) as { id: string; label: string }[]) {
    inviteLabel.set(iv.id, iv.label);
  }

  const responses: Resp[] = (
    (entries ?? []) as {
      id: string;
      signer_name: string;
      status: "pending" | "approved" | "hidden";
      created_at: string;
      invite_id: string | null;
      answers: { question_id: string; value: string }[];
      media: { kind: string; storage_path: string; meta: Record<string, unknown> }[];
    }[]
  ).map((e) => ({
    id: e.id,
    name: e.signer_name,
    status: e.status,
    signedDate: fmtDate.format(new Date(e.created_at)),
    group: e.invite_id ? (inviteLabel.get(e.invite_id) ?? null) : null,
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

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <AppNav locale={locale} avatarUrl={book.cover_url} note={book.title} />
      <ResponsesView locale={locale} bookId={book.id} responses={responses} />
    </div>
  );
}
