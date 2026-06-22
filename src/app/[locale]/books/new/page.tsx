import { getTranslations, setRequestLocale } from "next-intl/server";
import AppHeader from "@/components/AppHeader";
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
      <main className="mx-auto w-full max-w-md flex-1 px-5 py-10">
        <h1 className="mb-6 text-3xl font-semibold tracking-tight text-ink">
          {t("title")}
        </h1>
        <form
          action={createBook.bind(null, locale)}
          className="flex flex-col gap-4 rounded-2xl border border-black/10 bg-paper-2 p-6 card-lift"
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="title" className="text-sm font-medium text-ink-soft">
              {t("nameLabel")}
            </label>
            <input
              id="title"
              name="title"
              required
              maxLength={80}
              placeholder={t("namePlaceholder")}
              className="rounded-xl border border-black/15 bg-white px-4 py-3 text-ink outline-none focus:border-ink/40"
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
              className="rounded-xl border border-black/15 bg-white px-4 py-3 text-ink outline-none focus:border-ink/40"
            >
              <option value="en">English</option>
              <option value="am">አማርኛ</option>
            </select>
          </div>
          <button
            type="submit"
            className="card-lift mt-1 inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 font-hand text-xl font-bold text-paper-2 transition-transform hover:scale-105"
          >
            {t("create")}
          </button>
        </form>
      </main>
    </div>
  );
}
