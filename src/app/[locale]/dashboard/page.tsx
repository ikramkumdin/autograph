import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import AppNav from "@/components/AppNav";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { getTheme } from "@/lib/themes";

type BookRow = {
  id: string;
  title: string;
  status: "draft" | "open" | "closed";
  theme: string | null;
  entries: { count: number }[];
};

const STATUS_KEY = {
  draft: "statusDraft",
  open: "statusOpen",
  closed: "statusClosed",
} as const;

// The badge on each cover thumb; open uses the design's sage default.
const BADGE_STYLE: Record<BookRow["status"], React.CSSProperties> = {
  open: {},
  draft: { background: "#ece1d2", color: "#8a7a5c" },
  closed: { background: "var(--rose-tint)", color: "#a05c4a" },
};

export default async function Dashboard({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(locale);

  const supabase = await createClient();
  const { data } = await supabase
    .from("books")
    .select("id, title, status, theme, entries(count)")
    .order("created_at", { ascending: false });
  const books = (data ?? []) as BookRow[];

  const t = await getTranslations("Dashboard");

  return (
    <>
      <AppNav locale={locale} />
      <main className="page-bg" style={{ padding: "40px 48px 56px" }}>
        <div className="books-head">
          <div>
            <div className="script-lead">{t("lead")} ♡</div>
            <h1>{t("title")}</h1>
            <p>{t("tagline")}</p>
          </div>
          <Link href="/books/new" className="btn-dark">
            + {t("newBook")}
          </Link>
        </div>

        <div className="books-grid">
          {books.map((b) => {
            const th = getTheme(b.theme);
            const pages = b.entries?.[0]?.count ?? 0;
            return (
              <article key={b.id} className="book-card">
                <div
                  className="book-cover-thumb"
                  style={{ background: th.coverBg }}
                >
                  <span className="badge-open" style={BADGE_STYLE[b.status]}>
                    {t(STATUS_KEY[b.status])}
                  </span>
                  <div className="title" style={{ color: th.coverInk }}>
                    {b.title}
                  </div>
                  <div style={{ fontSize: 12, color: th.coverInk }}>♡</div>
                </div>
                <div className="book-card-meta">
                  <div>
                    <b style={{ fontSize: 14 }}>{b.title}</b>
                    <div
                      style={{
                        fontSize: 12,
                        color: "var(--ink-faint)",
                        marginTop: 3,
                      }}
                    >
                      {t("pagesCount", { count: pages })}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <Link href={`/books/${b.id}`} className="icon-btn">
                      ✎
                    </Link>
                    <Link href={`/books/${b.id}`} className="icon-btn go">
                      →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}

          <Link href="/books/new" className="new-book-card">
            <div
              className="feature-icon rose"
              style={{ width: 56, height: 56, fontSize: 22 }}
            >
              +
            </div>
            <div
              className="script"
              style={{ fontSize: 26, color: "var(--ink-soft)" }}
            >
              {t("newCardTitle")}
            </div>
            <div
              style={{
                fontSize: 12.5,
                color: "var(--ink-faint)",
                maxWidth: "24ch",
                lineHeight: 1.5,
              }}
            >
              {t("newCardSub")}
            </div>
          </Link>
        </div>
      </main>
    </>
  );
}
