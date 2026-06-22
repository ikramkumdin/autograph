import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import { signOut } from "@/lib/actions";

// Header for signed-in pages: wordmark + language + log out.
export default async function AppHeader({ locale }: { locale: string }) {
  const c = await getTranslations("Common");
  return (
    <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-5">
      <Link
        href="/dashboard"
        className="font-hand text-3xl font-bold leading-none text-ink"
      >
        {c("appName")}
      </Link>
      <div className="flex items-center gap-3">
        <LocaleSwitcher />
        <form action={signOut.bind(null, locale)}>
          <button
            type="submit"
            className="rounded-full border border-black/10 bg-paper-2 px-3 py-1.5 text-sm text-ink-soft transition-colors hover:text-ink"
          >
            {c("logout")}
          </button>
        </form>
      </div>
    </header>
  );
}
