import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { Link } from "@/i18n/navigation";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import { Avatar, LeafSprig, HeartSticker } from "@/components/Stickers";
import {
  ShareIcon,
  CollectIcon,
  KeepIcon,
  LockIcon,
  ShieldIcon,
  ControlIcon,
  DownloadIcon,
} from "@/components/Icons";
import { THEMES } from "@/lib/themes";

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

        {/* Open book */}
        <div className="relative">
          <LeafSprig className="pointer-events-none absolute -right-3 -top-4 z-10 h-16 w-16 rotate-12" />
          <div
            className="grid grid-cols-2 overflow-hidden rounded-xl shadow-[0_30px_60px_-24px_rgba(60,42,18,0.5)]"
            style={{ transform: "rotate(-0.5deg)" }}
          >
            {/* left page */}
            <div className="relative bg-[#faf4ea] p-6">
              <span className="absolute left-6 top-3 h-5 w-16 -rotate-6 rounded-sm bg-[#e6d6bf]/80" />
              <p className="mt-4 font-hand text-xl text-ink-soft">
                {t("bookBelongs")}
              </p>
              <p className="font-hand text-4xl font-bold text-rose">
                Maya <span className="align-middle text-xl">♥</span>
              </p>
              <div className="mt-3 w-32 -rotate-3 bg-white p-1.5 pb-4 shadow-md">
                <div className="overflow-hidden">
                  <Avatar name="maya" className="h-24 w-full" />
                </div>
              </div>
              <LeafSprig className="absolute bottom-1 right-1 h-14 w-14" />
            </div>
            {/* right page */}
            <div className="relative bg-[#f7efe1] p-6">
              <span className="absolute right-5 top-3 h-5 w-16 rotate-6 rounded-sm bg-rose/40" />
              <p className="mt-4 font-hand text-2xl leading-snug text-ink">
                {t("heroNote")}
                <span className="align-middle text-lg text-rose"> ♥</span>
              </p>
              <div className="mt-5 w-40 rotate-2 rounded-sm bg-rose/25 p-3 shadow-sm">
                <p className="font-hand text-2xl leading-tight text-ink">
                  {t("heroSticky")}
                </p>
              </div>
            </div>
          </div>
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

        <div className="mt-8 flex snap-x gap-5 overflow-x-auto pb-4">
          {THEMES.map((th) => (
            <Link
              key={th.id}
              href="/login"
              className="group w-52 shrink-0 snap-start"
            >
              <div className="relative">
                {th.popular && (
                  <span className="absolute -left-1 top-2 z-10 rounded-full bg-rose px-2.5 py-0.5 text-xs font-semibold text-white shadow">
                    {t("popular")}
                  </span>
                )}
                {/* book cover */}
                <div
                  className="relative aspect-[3/4] overflow-hidden rounded-lg shadow-[0_16px_30px_-14px_rgba(60,42,18,0.5)] transition-transform group-hover:-translate-y-1"
                  style={{ background: th.coverBg }}
                >
                  <span className="absolute inset-y-0 left-0 w-2.5 bg-black/15" />
                  <span
                    className="absolute inset-0 flex items-center justify-center px-4 text-center font-hand text-2xl leading-tight"
                    style={{ color: th.coverInk }}
                  >
                    {th.name}
                  </span>
                  <span
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 text-lg"
                    style={{ color: th.coverInk }}
                  >
                    ♥
                  </span>
                </div>
              </div>
              <div className="mt-2 flex gap-1">
                {th.swatches.map((s, i) => (
                  <span
                    key={i}
                    className="h-3.5 w-3.5 rounded-full ring-1 ring-black/10"
                    style={{ background: s }}
                  />
                ))}
              </div>
              <p className="mt-1.5 text-center text-sm text-ink-soft">
                {th.desc}
              </p>
            </Link>
          ))}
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
