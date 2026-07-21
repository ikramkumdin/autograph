import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import { HeartSticker } from "@/components/Stickers";
import LoginForm from "./LoginForm";

export default function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("Auth");
  const c = useTranslations("Common");

  return (
    <div className="flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-5">
        <Link
          href="/"
          className="flex items-center gap-1.5 font-hand text-3xl font-bold text-ink"
        >
          {c("appName")}
          <HeartSticker className="h-5 w-5" />
        </Link>
        <LocaleSwitcher />
      </header>

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 pb-24">
        <div className="mb-6 text-center">
          <span className="text-4xl">📖</span>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink">
            {t("title")}
          </h1>
          <p className="mt-2 text-ink-soft">{t("subtitle")}</p>
        </div>
        <LoginForm locale={locale} />
      </main>
    </div>
  );
}
