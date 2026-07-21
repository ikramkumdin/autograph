import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import SignBook from "@/components/SignBook";
import type { SignQuestion } from "@/components/SignForm";
import SignShell from "@/components/SignShell";
import ThemedSurface from "@/components/ThemedSurface";
import { createClient } from "@/lib/supabase/server";
import { buildSignQuestions } from "@/lib/signQuestions";

export default async function SignByInvite({
  params,
}: {
  params: Promise<{ locale: string; token: string }>;
}) {
  const { locale, token } = await params;
  setRequestLocale(locale);

  const supabase = await createClient();
  // RLS only returns active invites whose book is open.
  const { data: invite } = await supabase
    .from("invites")
    .select("id, label, book_id")
    .eq("token", token)
    .eq("status", "active")
    .maybeSingle();
  if (!invite) notFound();

  const { data: book } = await supabase
    .from("books")
    .select("id, title, theme")
    .eq("id", invite.book_id)
    .maybeSingle();
  if (!book) notFound();

  const t = await getTranslations("Sign");

  // Base questions (invite_id null) + this invite's custom ones.
  const { data } = await supabase
    .from("questions")
    .select("id, prompt, type, required, options")
    .eq("book_id", book.id)
    .eq("is_intro", false)
    .or(`invite_id.is.null,invite_id.eq.${invite.id}`)
    .order("position");
  const questions: SignQuestion[] = buildSignQuestions(data, locale);

  return (
    <ThemedSurface
      themeId={book.theme}
      className="flex flex-1 flex-col bg-paper text-ink"
    >
      <SignShell badge={t("inviteFor", { label: invite.label })}>
        <SignBook
          bookId={book.id}
          inviteId={invite.id}
          locale={locale}
          title={book.title}
          questions={questions}
        />
      </SignShell>
    </ThemedSurface>
  );
}
