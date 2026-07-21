import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { Link } from "@/i18n/navigation";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import { HeartSticker } from "@/components/Stickers";
import {
  ShareIcon,
  CollectIcon,
  KeepIcon,
  LockIcon,
  ShieldIcon,
  ControlIcon,
  DownloadIcon,
} from "@/components/Icons";

export default function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("Landing");
  const c = useTranslations("Common");

  const features = [
    { Icon: ShareIcon, t: t("f1t"), d: t("f1d"), tint: "bg-rose/20 text-rose" },
    { Icon: CollectIcon, t: t("f2t"), d: t("f2d"), tint: "bg-mint/25 text-mint" },
    { Icon: KeepIcon, t: t("f3t"), d: t("f3d"), tint: "bg-sun/30 text-ink" },
  ];

  return (
    <div className="flex flex-1 flex-col overflow-x-hidden">
      {/* Header */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5">
        <span className="flex items-center gap-1.5 font-hand text-3xl font-bold text-ink">
          {c("appName")}
          <HeartSticker className="h-5 w-5" />
        </span>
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

      {/* Hero */}
      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-8 md:grid-cols-2">
        <div>
          <p className="flex items-center gap-1.5 font-hand text-2xl text-rose">
            {t("eyebrow")}
            <HeartSticker className="h-4 w-4" />
          </p>
          <h1 className="mt-2 font-display text-5xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            {t("heroTitle")}
          </h1>
          <svg
            viewBox="0 0 300 12"
            className="mt-1 h-3 w-64 text-rose"
            fill="none"
            aria-hidden
          >
            <path
              d="M4 8 C60 2 120 2 180 6 S280 10 296 4"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
          <p className="mt-5 max-w-md text-lg leading-8 text-ink-soft">
            {t("heroSub")}
          </p>

          <div className="mt-7 flex flex-wrap gap-6">
            {features.map(({ Icon, t: ft, d, tint }) => (
              <div key={ft} className="max-w-[9.5rem]">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full ${tint}`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <p className="mt-2 text-sm font-semibold text-ink">{ft}</p>
                <p className="text-xs leading-snug text-ink-soft">{d}</p>
              </div>
            ))}
          </div>

          <Link
            href="/login"
            className="card-lift mt-8 inline-flex items-center gap-2 rounded-full bg-rose px-7 py-3.5 text-lg font-semibold text-white transition-transform hover:scale-105"
          >
            {t("createCta")}
            <span aria-hidden>→</span>
          </Link>
        </div>

        {/* Open hardcover book (design artwork) */}
        <div className="relative mx-auto w-full max-w-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/design/hero-book.png"
            alt="An open autograph book belonging to Maya"
            className="w-full drop-shadow-[0_30px_50px_-24px_rgba(60,42,18,0.5)]"
          />
        </div>
      </section>

      {/* Choose your book style */}
      <section className="mx-auto w-full max-w-6xl px-5 py-14">
        <div className="text-center">
          <h2 className="font-display text-4xl font-semibold text-ink">
            <span className="mx-2 text-ink-soft/40">✦</span>
            {t("chooseStyle")}
            <span className="mx-2 text-ink-soft/40">✦</span>
          </h2>
          <p className="mt-1 text-ink-soft">{t("chooseStyleSub")}</p>
        </div>

        <div className="mt-8 overflow-x-auto pb-2">
          <Link href="/login" className="block w-max">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/design/covers-row.png"
              alt="Book styles: Blush Bloom, Sage Garden, Vintage Journal, Midnight Stars, Dreamy Pastel, Memories Unfold"
              className="h-[300px] w-auto max-w-none sm:h-[360px]"
            />
          </Link>
        </div>
      </section>

      {/* Safety footer */}
      <section className="mx-auto mb-10 w-full max-w-6xl px-5">
        <div className="flex flex-col gap-4 rounded-2xl bg-paper-2 px-6 py-5 card-lift md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <LockIcon className="h-6 w-6 text-ink" />
            <div>
              <p className="font-semibold text-ink">{t("safetyTitle")}</p>
              <p className="text-sm text-ink-soft">{t("safetySub")}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-soft">
            <span className="flex items-center gap-1.5">
              <ShieldIcon className="h-5 w-5" /> {t("safe1")}
            </span>
            <span className="flex items-center gap-1.5">
              <ControlIcon className="h-5 w-5" /> {t("safe2")}
            </span>
            <span className="flex items-center gap-1.5">
              <DownloadIcon className="h-5 w-5" /> {t("safe3")}
            </span>
            <span className="flex items-center gap-1.5 font-hand text-lg text-rose">
              {t("madeWith")} <HeartSticker className="h-4 w-4" />
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
