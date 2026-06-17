import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import LocaleSwitcher from "@/components/LocaleSwitcher";

// The two friends signing the book (language-neutral nicknames).
const friends = [
  { name: "Mahi", doodle: "🌸", tilt: "-rotate-6", accent: "bg-rose/20", pin: "🩷" },
  { name: "Bez", doodle: "⭐️", tilt: "rotate-3", accent: "bg-sky/20", pin: "💙" },
];

// Scattered 90's stickers (emoji + position + motion). Decorative only.
const stickers = [
  { e: "😎", cls: "left-1 top-2 text-4xl", anim: "anim-float", r: "-12deg", d: "0s" },
  { e: "🌈", cls: "right-2 top-0 text-4xl", anim: "anim-wiggle", r: "8deg", d: ".3s" },
  { e: "⚡️", cls: "left-6 bottom-4 text-3xl", anim: "anim-wiggle", r: "-6deg", d: ".6s" },
  { e: "✌️", cls: "right-4 bottom-6 text-4xl", anim: "anim-float", r: "10deg", d: ".2s" },
  { e: "🦋", cls: "left-1/2 -top-3 text-3xl", anim: "anim-float", r: "0deg", d: ".9s" },
  { e: "🛹", cls: "right-10 top-1/2 text-3xl", anim: "anim-wiggle", r: "14deg", d: ".5s" },
];

const stepAccents = ["bg-rose", "bg-sky", "bg-sun", "bg-mint"];

export default function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("Landing");
  const c = useTranslations("Common");

  const steps = [t("step1"), t("step2"), t("step3"), t("step4")];

  return (
    <div className="flex flex-1 flex-col overflow-x-hidden">
      {/* Top bar */}
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-5">
        <span className="flex items-center gap-1 font-hand text-4xl font-bold leading-none text-ink">
          {c("appName")}
          <span className="sticker anim-wiggle text-2xl">✍️</span>
        </span>
        <LocaleSwitcher />
      </header>

      <main className="mx-auto w-full max-w-5xl px-5 pb-20">
        {/* Hero: an open hardcover book + floating stickers */}
        <section className="relative py-8">
          {/* scattered 90's stickers */}
          {stickers.map((s, i) => (
            <span
              key={i}
              aria-hidden
              className={`sticker pointer-events-none absolute z-20 ${s.cls} ${s.anim}`}
              style={
                {
                  ["--r" as string]: s.r,
                  animationDelay: s.d,
                } as React.CSSProperties
              }
            >
              {s.e}
            </span>
          ))}

          <div className="book mx-auto max-w-3xl">
            <div className="relative">
              <div className="book-cover" aria-hidden />
              <div className="book-spread card-lift relative">
                <div className="book-bind md:hidden" aria-hidden />
                <div className="book-gutter hidden md:block" aria-hidden />

                {/* Left page (desktop): scrapbook collage */}
                <div className="book-page hidden flex-col items-center justify-center gap-4 text-center md:flex">
                  <span className="sticker anim-float text-5xl" style={{ ["--r" as string]: "-8deg" } as React.CSSProperties}>
                    📸
                  </span>
                  <p className="font-hand text-3xl font-bold text-ink">
                    {t("scrapbook")}
                  </p>
                  <div className="flex gap-3 text-3xl">
                    <span className="sticker anim-wiggle" style={{ ["--r" as string]: "6deg" } as React.CSSProperties}>🎀</span>
                    <span className="sticker anim-float" style={{ ["--r" as string]: "-10deg" } as React.CSSProperties}>📼</span>
                    <span className="sticker anim-wiggle" style={{ ["--r" as string]: "12deg" } as React.CSSProperties}>💖</span>
                    <span className="sticker anim-float" style={{ ["--r" as string]: "-4deg" } as React.CSSProperties}>🌼</span>
                  </div>
                </div>

                {/* Right page: the welcome */}
                <div className="book-page pl-7">
                  <p className="font-hand text-2xl text-ink-soft">
                    {t("salutation")}
                  </p>
                  <h1 className="mt-1 text-3xl font-semibold leading-tight tracking-tight text-ink">
                    {t("tagline")}
                  </h1>
                  <p className="mt-3 text-[15px] leading-7 text-ink-soft">
                    {t("description")}
                  </p>
                  <a
                    href={`/${locale}/login`}
                    className="card-lift mt-5 inline-flex rotate-[-1.5deg] items-center gap-2 rounded-full bg-ink px-6 py-3 font-hand text-xl font-bold text-paper-2 transition-transform hover:rotate-0 hover:scale-105"
                  >
                    {t("createCta")}
                    <span aria-hidden>→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Friends already signing */}
          <div className="relative z-10 mx-auto mt-10 flex max-w-sm flex-wrap justify-center gap-6 md:max-w-none">
            {friends.map((f) => (
              <div
                key={f.name}
                className={`card-lift ${f.tilt} ${f.accent} relative flex h-40 w-32 flex-col items-center justify-between rounded-sm border border-black/10 bg-paper-2 p-3 text-center transition-transform hover:rotate-0`}
              >
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-lg">
                  {f.pin}
                </span>
                <span className="sticker mt-2 text-4xl">{f.doodle}</span>
                <span className="h-px w-full bg-black/10" />
                <span className="font-hand text-2xl font-bold text-ink">
                  — {f.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="mt-12">
          <h2 className="mb-6 inline-block -rotate-1 rounded-full bg-sun/40 px-4 py-1 font-hand text-2xl font-bold text-ink">
            {t("howItWorks")} 🌟
          </h2>
          <ol className="grid gap-4 sm:grid-cols-2">
            {steps.map((step, i) => (
              <li
                key={i}
                className="card-lift flex items-start gap-4 rounded-lg border border-black/10 bg-paper-2 p-4"
              >
                <span
                  className={`${stepAccents[i]} flex h-10 w-10 shrink-0 -rotate-3 items-center justify-center rounded-full font-hand text-2xl font-bold text-paper-2`}
                >
                  {i + 1}
                </span>
                <span className="pt-1 text-base leading-7 text-ink">{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-5xl px-5 pb-8 text-center font-hand text-xl text-ink-soft">
        {c("appName")} · 💌
      </footer>
    </div>
  );
}
