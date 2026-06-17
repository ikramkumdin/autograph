import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import type { CSSProperties } from "react";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import {
  StarSticker,
  HeartSticker,
  SmileySticker,
  BoltSticker,
  FlowerSticker,
  RainbowSticker,
  PeaceSticker,
} from "@/components/Stickers";

// The friends already signing the book (language-neutral nicknames).
const friends = [
  { name: "Mahi", Doodle: FlowerSticker, tilt: "-rotate-6", accent: "bg-rose/20", pin: "bg-rose" },
  { name: "Bez", Doodle: StarSticker, tilt: "rotate-3", accent: "bg-sky/20", pin: "bg-sky" },
  { name: "Abel", Doodle: HeartSticker, tilt: "-rotate-2", accent: "bg-mint/20", pin: "bg-mint" },
];

// Real stickers scattered around the hero (component + place + motion).
const scattered = [
  { S: RainbowSticker, cls: "left-0 top-2 w-14 h-14", anim: "anim-float", r: "-10deg", d: "0s" },
  { S: SmileySticker, cls: "right-1 top-0 w-12 h-12", anim: "anim-wiggle", r: "8deg", d: ".3s" },
  { S: BoltSticker, cls: "left-4 bottom-2 w-10 h-10", anim: "anim-wiggle", r: "-6deg", d: ".6s" },
  { S: PeaceSticker, cls: "right-3 bottom-4 w-12 h-12", anim: "anim-float", r: "12deg", d: ".2s" },
  { S: StarSticker, cls: "right-1/3 -top-2 w-9 h-9", anim: "anim-float", r: "0deg", d: ".9s" },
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
        <span className="flex items-center gap-2 font-hand text-4xl font-bold leading-none text-ink">
          {c("appName")}
          <StarSticker className="sticker anim-wiggle h-7 w-7" />
        </span>
        <LocaleSwitcher />
      </header>

      <main className="mx-auto w-full max-w-5xl px-5 pb-20">
        {/* Hero: a real closed hardcover book + the welcome */}
        <section className="relative grid items-center gap-12 py-8 md:grid-cols-[minmax(0,1fr)_1.1fr]">
          {/* scattered real stickers */}
          {scattered.map(({ S, cls, anim, r, d }, i) => (
            <span
              key={i}
              className={`sticker pointer-events-none absolute z-20 ${cls} ${anim}`}
              style={{ "--r": r, animationDelay: d } as CSSProperties}
            >
              <S className="h-full w-full" />
            </span>
          ))}

          {/* The book */}
          <div className="cbook mx-auto w-full max-w-[18rem]">
            <div className="cbook-inner">
              <div className="cbook-pages" aria-hidden />
              <div className="cbook-cover flex aspect-[4/5] flex-col justify-between p-6 pl-9">
                <div className="cbook-spine" aria-hidden />

                {/* cover stickers */}
                <HeartSticker className="sticker absolute right-3 top-3 h-10 w-10 rotate-12" />
                <SmileySticker className="sticker absolute -bottom-1 left-7 h-11 w-11 -rotate-6" />

                <h2 className="text-center font-hand text-5xl font-bold leading-none text-paper-2 drop-shadow-[0_2px_2px_rgba(0,0,0,0.35)]">
                  {c("appName")}
                </h2>

                {/* name label, like an old exercise book */}
                <div className="card-lift mx-auto mb-2 w-44 -rotate-2 rounded-sm bg-paper-2/95 px-3 py-2">
                  <p className="font-hand text-base leading-tight text-ink-soft">
                    {t("ownerLabel")}
                  </p>
                  <span className="mt-1 block h-px w-full bg-ink/20" />
                </div>
              </div>
            </div>
          </div>

          {/* The welcome */}
          <div className="relative z-10">
            <p className="font-hand text-3xl text-ink-soft">{t("salutation")}</p>
            <h1 className="mt-1 text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
              {t("tagline")}
            </h1>
            <p className="mt-4 max-w-md text-base leading-7 text-ink-soft">
              {t("description")}
            </p>
            <a
              href={`/${locale}/login`}
              className="card-lift mt-6 inline-flex rotate-[-1.5deg] items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-hand text-2xl font-bold text-paper-2 transition-transform hover:rotate-0 hover:scale-105"
            >
              {t("createCta")}
              <span aria-hidden>→</span>
            </a>
          </div>
        </section>

        {/* Friends already signing */}
        <section className="mt-6 flex flex-wrap justify-center gap-6">
          {friends.map(({ name, Doodle, tilt, accent, pin }) => (
            <div
              key={name}
              className={`card-lift ${tilt} ${accent} relative flex h-40 w-32 flex-col items-center justify-between rounded-sm border border-black/10 bg-paper-2 p-3 text-center transition-transform hover:rotate-0`}
            >
              <span
                className={`${pin} absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white shadow`}
              />
              <Doodle className="sticker mt-3 h-12 w-12" />
              <span className="h-px w-full bg-black/10" />
              <span className="font-hand text-2xl font-bold text-ink">
                — {name}
              </span>
            </div>
          ))}
        </section>

        {/* How it works */}
        <section className="mt-14">
          <h2 className="mb-6 inline-flex items-center gap-2 -rotate-1 rounded-full bg-sun/40 px-4 py-1 font-hand text-2xl font-bold text-ink">
            {t("howItWorks")}
            <StarSticker className="sticker h-6 w-6" />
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

      <footer className="mx-auto flex w-full max-w-5xl items-center justify-center gap-2 px-5 pb-8 text-center font-hand text-xl text-ink-soft">
        {c("appName")}
        <HeartSticker className="sticker h-5 w-5" />
      </footer>
    </div>
  );
}
