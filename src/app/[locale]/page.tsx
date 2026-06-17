import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import LocaleSwitcher from "@/components/LocaleSwitcher";

// Decorative sample "pages" — language-neutral (names + doodles only).
const samples = [
  { name: "Sara", doodle: "🌸", tilt: "-rotate-6", accent: "bg-rose/15" },
  { name: "Liya", doodle: "⭐️", tilt: "rotate-3", accent: "bg-sky/15" },
  { name: "Abel", doodle: "💛", tilt: "-rotate-2", accent: "bg-mint/20" },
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
    <div className="flex flex-1 flex-col">
      {/* Top bar */}
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-5">
        <span className="flex items-center gap-1 font-hand text-3xl font-bold leading-none text-ink">
          {c("appName")}
          <span className="text-xl">✍️</span>
        </span>
        <LocaleSwitcher />
      </header>

      <main className="mx-auto w-full max-w-5xl px-5 pb-20">
        {/* Hero */}
        <section className="grid items-center gap-10 py-8 md:grid-cols-2 md:py-12">
          {/* Notebook page */}
          <div className="relative -rotate-1">
            <div className="tape card-lift notebook notebook-margin relative rounded-md border border-black/10 px-7 py-8 pl-10">
              <p className="font-hand text-2xl text-ink-soft">{t("salutation")}</p>
              <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
                {t("tagline")}
              </h1>
              <p className="mt-4 text-base leading-7 text-ink-soft">
                {t("description")}
              </p>
              <a
                href={`/${locale}/login`}
                className="card-lift mt-6 inline-flex rotate-[-1.5deg] items-center gap-2 rounded-full bg-ink px-6 py-3 font-hand text-xl font-bold text-paper-2 transition-transform hover:rotate-0 hover:scale-105"
              >
                {t("createCta")}
                <span aria-hidden>→</span>
              </a>
            </div>
            <span className="absolute -left-3 -top-3 text-3xl">📖</span>
          </div>

          {/* Taped sample entries */}
          <div className="relative mx-auto flex max-w-sm flex-wrap justify-center gap-5 md:max-w-none">
            {samples.map((s) => (
              <div
                key={s.name}
                className={`card-lift ${s.tilt} ${s.accent} flex h-40 w-32 flex-col items-center justify-between rounded-sm border border-black/10 bg-paper-2 p-3 text-center transition-transform hover:rotate-0`}
              >
                <span className="text-4xl">{s.doodle}</span>
                <span className="h-px w-full bg-black/10" />
                <span className="font-hand text-2xl font-bold text-ink">
                  — {s.name}
                </span>
              </div>
            ))}
            <span className="absolute -right-2 top-10 rotate-12 text-2xl">
              ✨
            </span>
          </div>
        </section>

        {/* How it works */}
        <section className="mt-10">
          <h2 className="mb-6 inline-block -rotate-1 rounded-full bg-sun/40 px-4 py-1 font-hand text-2xl font-bold text-ink">
            {t("howItWorks")}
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
                <span className="pt-1 text-base leading-7 text-ink">
                  {step}
                </span>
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
