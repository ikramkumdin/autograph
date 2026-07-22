import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import ContributorView from "@/components/ContributorView";
import type { SignQuestion } from "@/components/SignForm";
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
    .select("id, title, default_locale")
    .eq("id", invite.book_id)
    .maybeSingle<{ id: string; title: string; default_locale: string }>();
  if (!book) notFound();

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
    <ContributorView
      locale={locale}
      book={{ id: book.id, title: book.title }}
      questions={questions}
      inviteId={invite.id}
      inviteLabel={invite.label}
    />
  );
}
