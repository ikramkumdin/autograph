import { getTranslations } from "next-intl/server";
import PublicNav from "@/components/PublicNav";
import ContributorForm from "@/components/ContributorForm";
import type { SignQuestion } from "@/components/SignForm";
import { createClient } from "@/lib/supabase/server";

// The design's friend-facing "contributor" page: book header + the
// Add-Your-Message form + a privacy-safe "before you write" preview.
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

  // Approved entries are the only ones anon may read (RLS) — enough for stats.
  const supabase = await createClient();
  const { data: approved } = await supabase
    .from("entries")
    .select("signer_name")
    .eq("book_id", book.id)
    .eq("status", "approved")
    .eq("is_intro", false);
  const rows = (approved ?? []) as { signer_name: string }[];
  const messages = rows.length;
  const contributors = new Set(rows.map((r) => r.signer_name)).size;

  return (
    <div style={{ background: "var(--paper-warm)", minHeight: "100vh" }}>
      <PublicNav note={book.title} hideSignIn />

      <section className="book-header">
        <div className="avatar-lg" />
        <div>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 30,
              fontWeight: 600,
            }}
          >
            {book.title}
          </h1>
          <div className="script" style={{ fontSize: 21, color: "#a08a6f", marginTop: 2 }}>
            {t("tagline")}
          </div>
          {inviteLabel && (
            <span
              className="chip-tag"
              style={{ display: "inline-block", marginTop: 10 }}
            >
              {t("inviteFor", { label: inviteLabel })}
            </span>
          )}
        </div>
        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            alignItems: "center",
            gap: 28,
          }}
        >
          <div style={{ textAlign: "center" }}>
            <b style={{ fontSize: 22 }}>{messages}</b>
            <div style={{ fontSize: 12, color: "var(--ink-faint)" }}>
              {t("messages")}
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <b style={{ fontSize: 22 }}>{contributors}</b>
            <div style={{ fontSize: 12, color: "var(--ink-faint)" }}>
              {t("contributors")}
            </div>
          </div>
        </div>
      </section>

      <main className="contributor-grid">
        <ContributorForm
          bookId={book.id}
          inviteId={inviteId}
          locale={locale}
          questions={questions}
        />
        <aside>
          <div className="card" style={{ padding: "28px 32px" }}>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 24,
                fontWeight: 600,
              }}
            >
              {t("beforeWrite")}
            </div>
            <div className="script" style={{ fontSize: 20, color: "#a08a6f", marginTop: 4 }}>
              {t("beforeWriteSub")}
            </div>
            <ol
              style={{
                margin: "18px 0 0",
                paddingLeft: 22,
                display: "flex",
                flexDirection: "column",
                gap: 10,
                fontSize: 15,
                lineHeight: 1.5,
                color: "var(--ink-soft)",
              }}
            >
              {questions.map((q) => (
                <li key={q.id}>{q.label}</li>
              ))}
            </ol>
            <div className="script" style={{ fontSize: 19, color: "#a9b585", marginTop: 22 }}>
              {t("thenAdd")}
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
