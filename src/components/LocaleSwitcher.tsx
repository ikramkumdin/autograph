"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

// Lets owners and signers switch language; the choice persists via next-intl's
// locale cookie set on navigation.
export default function LocaleSwitcher() {
  const t = useTranslations("Common");
  const active = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const labels: Record<Locale, string> = {
    en: t("english"),
    am: t("amharic"),
  };

  return (
    <div
      className="card-lift inline-flex rotate-1 items-center rounded-full border border-black/10 bg-paper-2 p-1 text-sm"
      role="group"
      aria-label={t("language")}
    >
      {routing.locales.map((loc) => {
        const isActive = loc === active;
        return (
          <button
            key={loc}
            type="button"
            aria-pressed={isActive}
            onClick={() => router.replace(pathname, { locale: loc })}
            className={`rounded-full px-3 py-1 font-medium transition-colors ${
              isActive
                ? "bg-ink text-paper-2"
                : "text-ink-soft hover:text-ink"
            }`}
          >
            {labels[loc]}
          </button>
        );
      })}
    </div>
  );
}
