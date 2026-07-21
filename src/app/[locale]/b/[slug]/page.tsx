import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import SignBook from "@/components/SignBook";
import type { SignQuestion } from "@/components/SignForm";
import SignShell from "@/components/SignShell";
import ThemedSurface from "@/components/ThemedSurface";
import { createClient } from "@/lib/supabase/server";
import { buildSignQuestions } from "@/lib/signQuestions";

export default async function SignBySlug({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const supabase = await createClient();
  const { data: book } = await supabase
    .from("books")
    .select("id, title, status, theme")
    .eq("share_slug", slug)
    .maybeSingle();
  if (!book) notFound();

  const t = await getTranslations("Sign");
  const open = book.status === "open";

  let questions: SignQuestion[] = [];
  if (open) {
    const { data } = await supabase
      .from("questions")
      .select("id, prompt, type, required, options")
      .eq("book_id", book.id)
      .eq("is_intro", false)
      .order("position");
    questions = buildSignQuestions(data, locale);
  }

  return (
    <ThemedSurface
      themeId={book.theme}
      className="flex flex-1 flex-col bg-paper text-ink"
    >
    <SignShell title={open ? undefined : book.title}>
      {open ? (
        <SignBook
          bookId={book.id}
          inviteId={null}
          locale={locale}
          title={book.title}
          questions={questions}
        />
      ) : (
        <div className="rounded-2xl border border-black/10 bg-paper-2 p-8 text-center card-lift">
          <p className="font-hand text-3xl font-bold text-ink">
            {t("notOpenTitle")}
          </p>
          <p className="mt-2 text-ink-soft">{t("notOpenBody")}</p>
        </div>
      )}
    </SignShell>
    </ThemedSurface>
  );
}
