import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import AppHeader from "@/components/AppHeader";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

type BookRow = {
  id: string;
  title: string;
  status: "draft" | "open" | "closed";
  entries: { count: number }[];
};

const STATUS_KEY = {
  draft: "statusDraft",
  open: "statusOpen",
  closed: "statusClosed",
} as const;

const STATUS_COLOR = {
  draft: "bg-ink/10 text-ink-soft",
  open: "bg-mint/30 text-ink",
  closed: "bg-sun/30 text-ink",
} as const;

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
    .select("id, title, status, entries(count)")
    .order("created_at", { ascending: false });
  const books = (data ?? []) as BookRow[];

  const t = await getTranslations("Dashboard");

  return (
    <div className="flex flex-1 flex-col">
      <AppHeader locale={locale} />
      <main className="mx-auto w-full max-w-5xl px-5 pb-20">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-ink">
              {t("title")}
            </h1>
            <p className="mt-1 text-ink-soft">{t("subtitle")}</p>
          </div>
          <Link
            href="/books/new"
            className="card-lift shrink-0 rounded-full bg-ink px-5 py-2.5 font-hand text-xl font-bold text-paper-2 transition-transform hover:scale-105"
          >
            + {t("newBook")}
          </Link>
        </div>

        {books.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-black/20 bg-paper-2/60 p-12 text-center text-ink-soft">
            {t("empty")}
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {books.map((b) => {
              const pages = b.entries?.[0]?.count ?? 0;
              return (
                <li key={b.id}>
                  <Link
                    href={`/books/${b.id}`}
                    className="card-lift block h-full -rotate-1 rounded-md border border-black/10 bg-paper-2 p-5 transition-transform hover:rotate-0"
                  >
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_COLOR[b.status]}`}
                    >
                      {t(STATUS_KEY[b.status])}
                    </span>
                    <h2 className="mt-3 font-hand text-3xl font-bold leading-tight text-ink">
                      {b.title}
                    </h2>
                    <p className="mt-2 text-sm text-ink-soft">
                      {t("pagesCount", { count: pages })}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </main>
    </div>
  );
}
