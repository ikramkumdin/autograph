import { getTranslations, setRequestLocale } from "next-intl/server";
import AppHeader from "@/components/AppHeader";
import ThemePicker from "@/components/ThemePicker";
import { requireUser } from "@/lib/auth";
import { createBook } from "../actions";

export default async function NewBookPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(locale);
  const t = await getTranslations("NewBook");

  return (
    <div className="flex flex-1 flex-col">
      <AppHeader locale={locale} />
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-8">
        <form action={createBook.bind(null, locale)} className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="flex flex-1 flex-col gap-2">
              <label htmlFor="title" className="text-sm font-medium text-ink-soft">
                {t("nameLabel")}
              </label>
              <input
                id="title"
                name="title"
                required
                maxLength={80}
                placeholder={t("namePlaceholder")}
                className="rounded-xl border border-black/15 bg-paper-2 px-4 py-3 font-display text-2xl text-ink outline-none focus:border-ink/40"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="locale" className="text-sm font-medium text-ink-soft">
                {t("langLabel")}
              </label>
              <select
                id="locale"
                name="locale"
                defaultValue={locale}
                className="rounded-xl border border-black/15 bg-paper-2 px-4 py-3 text-ink outline-none focus:border-ink/40"
              >
                <option value="en">English</option>
                <option value="am">አማርኛ</option>
              </select>
            </div>
          </div>

          <div>
            <h1 className="font-display text-2xl font-semibold text-ink">
              {t("themeHeading")}
            </h1>
            <p className="mb-4 text-sm text-ink-soft">{t("themeSub")}</p>
            <ThemePicker />
          </div>

          <div className="sticky bottom-4 flex justify-end">
            <button
              type="submit"
              className="card-lift inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-hand text-2xl font-bold text-paper-2 transition-transform hover:scale-105"
            >
              {t("start")} →
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
