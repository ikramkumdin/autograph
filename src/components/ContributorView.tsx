import { getTranslations } from "next-intl/server";
import PublicNav from "@/components/PublicNav";
import InviteFlow from "@/components/InviteFlow";
import type { SignQuestion } from "@/components/SignForm";
import { createClient } from "@/lib/supabase/server";

// Friend-facing flow host: nav + the stepped Meet → Questions → Decorate flow.
export default async function ContributorView({
  locale,
  book,
  questions,
  inviteId,
  inviteLabel,
}: {
  locale: string;
  book: { id: string; title: string };
  questions: SignQuestion[];
  inviteId: string | null;
  inviteLabel?: string | null;
}) {
  const t = await getTranslations("Sign");
  const supabase = await createClient();

  // Owner intro that anon may read: name from the (approved) intro entry;
  // photo + blurb denormalized onto the public books row by saveIntro.
  const [{ data: b }, { data: intro }] = await Promise.all([
    supabase
      .from("books")
      .select("cover_url, intro_text")
      .eq("id", book.id)
      .maybeSingle<{ cover_url: string | null; intro_text: string | null }>(),
    supabase
      .from("entries")
      .select("signer_name")
      .eq("book_id", book.id)
      .eq("is_intro", true)
      .maybeSingle<{ signer_name: string }>(),
  ]);

  let about: string | null = null;
  let sub: string | null = null;
  let motto: string | null = null;
  if (b?.intro_text) {
    try {
      const j = JSON.parse(b.intro_text) as {
        age?: string;
        about?: string;
        favorites?: string;
        motto?: string;
      };
      about = j.about || null;
      motto = j.motto || null;
      sub = [j.age, j.favorites].filter(Boolean).join(" · ") || null;
    } catch {
      about = b.intro_text; // legacy plain-text blurb
    }
  }
  const owner = {
    name: intro?.signer_name ?? "",
    photo: b?.cover_url ?? null,
    about,
    sub,
    motto,
  };
  // Strip a leading "for " so a label like "For Lilisho" doesn't read
  // "A page for For Lilisho".
  const cleanLabel = inviteLabel?.replace(/^for\s+/i, "").trim();
  const note = cleanLabel ? t("inviteFor", { label: cleanLabel }) : book.title;

  return (
    <div style={{ background: "var(--paper-warm)", minHeight: "100vh" }}>
      <PublicNav note={note} noteClassName="invite-tag" hideSignIn />
      <InviteFlow
        locale={locale}
        book={book}
        owner={owner}
        questions={questions}
        inviteId={inviteId}
      />
    </div>
  );
}
