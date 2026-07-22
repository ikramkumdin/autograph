"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { HeartSticker } from "@/components/Stickers";

// Public navbar styled to match the design's landing header (globe language
// pill + Sign In), so auth pages are consistent with the home page.
export default function SiteNav() {
  const c = useTranslations("Common");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const label = locale === "am" ? "አማርኛ" : "English";
  const other = routing.locales.find((l) => l !== locale) ?? "am";

  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5">
      <Link
        href="/"
        className="flex items-center gap-1.5 font-hand text-3xl font-bold text-ink"
      >
        {c("appName")}
        <HeartSticker className="h-5 w-5" />
      </Link>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => router.replace(pathname, { locale: other })}
          className="card-lift flex items-center gap-1.5 rounded-full border border-black/10 bg-paper-2 px-4 py-1.5 text-sm font-medium text-ink"
          aria-label="Switch language"
        >
          <span aria-hidden>🌐</span>
          {label}
          <span aria-hidden className="text-xs text-ink-soft">
            ▾
          </span>
        </button>
        <Link
          href="/login"
          className="card-lift rounded-full border border-black/10 bg-paper-2 px-4 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper-2"
        >
          {c("signIn")}
        </Link>
      </div>
    </header>
  );
}
