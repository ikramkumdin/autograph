import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import AppHeader from "@/components/AppHeader";
import ThemePicker from "@/components/ThemePicker";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { DEFAULT_THEME } from "@/lib/themes";
import { setBookTheme } from "../../actions";

export default async function ChangeThemePage({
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
    .select("id, owner_id, theme")
    .eq("id", id)
    .single<{ id: string; owner_id: string; theme: string | null }>();
  if (!book || book.owner_id !== user.id) notFound();

  const t = await getTranslations("NewBook");
  const e = await getTranslations("Editor");
  const c = await getTranslations("Common");

  return (
    <div className="flex flex-1 flex-col">
      <AppHeader locale={locale} />
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-8">
        <Link href={`/books/${id}`} className="text-sm text-ink-soft hover:text-ink">
          ← {e("backToBooks")}
        </Link>
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink">
          {e("changeTheme")}
        </h1>
        <p className="mb-4 text-sm text-ink-soft">{t("themeSub")}</p>
        <form action={setBookTheme.bind(null, locale, id)} className="flex flex-col gap-6">
          <ThemePicker defaultValue={book.theme ?? DEFAULT_THEME} />
          <div className="flex justify-end gap-3">
            <Link
              href={`/books/${id}`}
              className="rounded-full border border-black/15 px-6 py-3 text-ink-soft hover:text-ink"
            >
              {c("cancel")}
            </Link>
            <button
              type="submit"
              className="card-lift rounded-full bg-ink px-7 py-3 font-hand text-xl font-bold text-paper-2 transition-transform hover:scale-105"
            >
              {c("save")}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
