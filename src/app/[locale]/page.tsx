import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import LocaleSwitcher from "@/components/LocaleSwitcher";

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
    <div className="flex flex-1 flex-col items-center bg-zinc-50 font-sans dark:bg-black">
      <header className="flex w-full max-w-3xl items-center justify-between px-6 py-5">
        <span className="text-lg font-semibold tracking-tight">
          {c("appName")}
        </span>
        <LocaleSwitcher />
      </header>

      <main className="flex w-full max-w-3xl flex-1 flex-col gap-12 px-6 py-12">
        <section className="flex flex-col gap-5">
          <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight">
            {t("tagline")}
          </h1>
          <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            {t("description")}
          </p>
          <div>
            <button
              type="button"
              className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-6 font-medium text-background transition-opacity hover:opacity-90"
            >
              {t("createCta")}
            </button>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
            {t("howItWorks")}
          </h2>
          <ol className="flex flex-col gap-3">
            {steps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-medium text-background">
                  {i + 1}
                </span>
                <span className="text-base leading-7">{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
