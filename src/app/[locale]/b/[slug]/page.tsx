import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ContributorView from "@/components/ContributorView";
import PublicNav from "@/components/PublicNav";
import type { SignQuestion } from "@/components/SignForm";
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
    .select("id, title, status")
    .eq("share_slug", slug)
    .maybeSingle<{ id: string; title: string; status: string }>();
  if (!book) notFound();

  const t = await getTranslations("Sign");
  const open = book.status === "open";

  if (!open) {
    return (
      <div style={{ background: "var(--paper-warm)", minHeight: "100vh" }}>
        <PublicNav note={book.title} hideSignIn />
        <main
          className="page-bg"
          style={{ padding: "70px 48px", display: "flex", justifyContent: "center" }}
        >
          <div
            className="card"
            style={{ padding: "40px 44px", maxWidth: 460, textAlign: "center" }}
          >
            <div className="script" style={{ fontSize: 32 }}>
              {t("notOpenTitle")}
            </div>
            <p style={{ marginTop: 12, color: "var(--ink-mute)", lineHeight: 1.7 }}>
              {t("notOpenBody")}
            </p>
          </div>
        </main>
      </div>
    );
  }

  // Base questions only (the public link isn't tied to any invite).
  const { data } = await supabase
    .from("questions")
    .select("id, prompt, type, required, options")
    .eq("book_id", book.id)
    .eq("is_intro", false)
    .is("invite_id", null)
    .order("position");
  const questions: SignQuestion[] = buildSignQuestions(data, locale);

  return (
    <ContributorView
      locale={locale}
      book={{ id: book.id, title: book.title }}
      questions={questions}
      inviteId={null}
    />
  );
}
