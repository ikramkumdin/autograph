import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import AppNav from "@/components/AppNav";
import IntroEditor, { type IntroField } from "@/components/IntroEditor";
import { requireUser } from "@/lib/auth";
import { getOwnerAvatar } from "@/lib/avatar";
import { createClient } from "@/lib/supabase/server";

type Loc = Record<string, string | undefined>;
type Question = {
  id: string;
  prompt: Loc;
  type: "text" | "long_text" | "date" | "choice";
  required: boolean;
};

export default async function IntroEditorPage({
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
    .select("id, owner_id, title, status, default_locale")
    .eq("id", id)
    .single<{
      id: string;
      owner_id: string;
      title: string;
      status: "draft" | "open" | "closed";
      default_locale: "en" | "am";
    }>();
  if (!book || book.owner_id !== user.id) notFound();

  const { data: questions } = await supabase
    .from("questions")
    .select("id, prompt, type, required")
    .eq("book_id", id)
    .eq("is_intro", true)
    .order("position");

  const { data: entry } = await supabase
    .from("entries")
    .select("id, signer_name, answers(question_id, value), media(kind, storage_path)")
    .eq("book_id", id)
    .eq("is_intro", true)
    .maybeSingle();

  const initialAnswers: Record<string, string> = {};
  for (const a of (entry?.answers ?? []) as {
    question_id: string;
    value: string;
  }[]) {
    initialAnswers[a.question_id] =
      typeof a.value === "string" ? a.value : "";
  }
  const initialPhoto = (entry?.media ?? []).find(
    (m: { kind: string }) => m.kind === "photo",
  )?.storage_path as string | undefined;

  const d = await getTranslations("Dashboard");
  const text = (p: Loc) => p?.[book.default_locale] ?? p?.en ?? p?.am ?? "";

  const fields: IntroField[] = (questions ?? []).map((q: Question) => ({
    id: q.id,
    label: text(q.prompt),
    type: q.type,
    required: q.required,
  }));

  const statusNote =
    book.status === "open"
      ? d("statusOpen")
      : book.status === "closed"
        ? d("statusClosed")
        : d("statusDraft");
  const avatarUrl = initialPhoto ?? (await getOwnerAvatar(user.id));

  return (
    <>
      <AppNav
        locale={locale}
        avatarUrl={avatarUrl}
        note={`${book.title} · ${statusNote}`}
      />
      <main className="page-bg edit-grid">
        <IntroEditor
          locale={locale}
          bookId={book.id}
          fields={fields}
          initialAnswers={initialAnswers}
          initialPhoto={initialPhoto}
        />
      </main>
    </>
  );
}
