"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import { HeartSticker } from "@/components/Stickers";

// Shared public navbar (landing + auth pages) so they're consistent.
export default function SiteNav() {
  const c = useTranslations("Common");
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
        <LocaleSwitcher />
        <Link
          href="/login"
          className="rounded-full border border-black/10 bg-paper-2 px-4 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper-2"
        >
          {c("signIn")}
        </Link>
      </div>
    </header>
  );
}
