import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import {
  StarSticker,
  HeartSticker,
  FlowerSticker,
  LeafSprig,
  Avatar,
  CoffeeCup,
} from "@/components/Stickers";

// The friends already signing the book — each with their own avatar.
const friends = [
  { name: "Mahi", avatar: "mahi", tilt: "-rotate-6", accent: "bg-rose/20", pin: "bg-rose" },
  { name: "Bez", avatar: "bez", tilt: "rotate-3", accent: "bg-sky/20", pin: "bg-sky" },
  { name: "Abel", avatar: "abel", tilt: "-rotate-2", accent: "bg-mint/20", pin: "bg-mint" },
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
        {/* Hero: an open kraft-paper journal spread + the welcome */}
        <section className="relative grid items-center gap-12 py-8 md:grid-cols-[1.15fr_1fr]">
          {/* a few soft botanical/sticker accents */}
          <LeafSprig className="sticker anim-float pointer-events-none absolute -left-2 top-0 z-20 h-16 w-16 -rotate-12" />
          <HeartSticker className="sticker anim-wiggle pointer-events-none absolute right-1 top-2 z-20 h-9 w-9 rotate-12" />

          {/* The open journal */}
          <div className="journal">
            <div className="journal-spread card-lift">
              <div className="journal-crease" aria-hidden />

              {/* Left page: title + taped photo + botanical */}
              <div className="journal-page">
                <div className="washi washi-pink absolute -left-3 top-7 h-6 w-24 -rotate-12" />
                <h3 className="text-center font-hand text-4xl font-bold leading-none text-ink">
                  {t("sampleTitle")}
                </h3>

                <div className="relative mx-auto mt-4 w-36 rotate-[-4deg]">
                  <div className="washi washi-mint absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 rotate-3" />
                  <div className="polaroid">
                    <div className="overflow-hidden rounded-[1px]">
                      <Avatar name="maya" className="h-24 w-full" />
                    </div>
                    <p className="mt-1 text-center font-hand text-xl text-ink-soft">
                      {t("sampleCaption")} ♥
                    </p>
                  </div>
                </div>

                {/* coffee + a little quote under the photo */}
                <div className="mt-3 flex items-center justify-center gap-2">
                  <CoffeeCup className="sticker anim-wiggle h-14 w-14 -rotate-6" />
                  <span className="font-hand text-xl text-ink-soft">
                    {t("sampleQuote")}
                  </span>
                </div>

                <LeafSprig className="sticker absolute -bottom-1 right-1 h-16 w-16 rotate-6" />
              </div>

              {/* Right page: a "filled" sample — a sweet, funny handwritten note */}
              <div className="journal-page flex flex-col">
                <div className="flex items-center gap-2">
                  <FlowerSticker className="sticker h-7 w-7" />
                  <span className="font-hand text-2xl font-bold text-ink">
                    {t("sampleTitle")}
                  </span>
                </div>
                <p
                  className={`mt-3 font-hand leading-snug text-ink ${
                    locale === "am" ? "text-lg" : "text-2xl"
                  }`}
                >
                  {t("sampleNote")}
                </p>
                <div className="lace mt-auto w-full pt-4" />
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-hand text-2xl text-ink-soft">— Maya</span>
                  <HeartSticker className="sticker h-7 w-7" />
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
          {friends.map(({ name, avatar, tilt, accent, pin }) => (
            <div
              key={name}
              className={`card-lift ${tilt} ${accent} relative flex h-40 w-32 flex-col items-center justify-between rounded-sm border border-black/10 bg-paper-2 p-3 text-center transition-transform hover:rotate-0`}
            >
              <span
                className={`${pin} absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white shadow`}
              />
              <span className="card-lift mt-3 h-16 w-16 overflow-hidden rounded-full border-2 border-white">
                <Avatar name={avatar} className="h-full w-full" />
              </span>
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
