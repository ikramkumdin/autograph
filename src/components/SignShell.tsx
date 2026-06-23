import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import LocaleSwitcher from "@/components/LocaleSwitcher";

// Public layout for the signer pages (no auth): wordmark + language + a header.
export default async function SignShell({
  title,
  subtitle,
  badge,
  children,
}: {
  title?: string;
  subtitle?: string;
  badge?: string;
  children: ReactNode;
}) {
  const c = await getTranslations("Common");
  return (
    <div className="flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-xl items-center justify-between px-5 py-5">
        <Link href="/" className="font-hand text-3xl font-bold text-ink">
          {c("appName")}
        </Link>
        <LocaleSwitcher />
      </header>
      <main className="mx-auto w-full max-w-xl flex-1 px-5 pb-24">
        {(title || badge) && (
          <div className="mb-6 text-center">
            {badge && (
              <p className="mb-2 inline-block -rotate-1 rounded-full bg-sun/40 px-3 py-1 font-hand text-lg text-ink">
                {badge}
              </p>
            )}
            {title && (
              <h1 className="font-hand text-4xl font-bold leading-tight text-ink">
                {title}
              </h1>
            )}
            {subtitle && <p className="mt-2 text-ink-soft">{subtitle}</p>}
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
