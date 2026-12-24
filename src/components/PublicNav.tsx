"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const NAMES: Record<string, string> = { en: "English", am: "አማርኛ" };

// The public nav (landing + auth pages): logo, language menu, Sign In.
export default function PublicNav({
  note,
  noteClassName = "nav-note",
  hideSignIn = false,
}: {
  note?: string;
  noteClassName?: string;
  hideSignIn?: boolean;
} = {}) {
  const c = useTranslations("Common");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // Close on a click outside or on Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function choose(l: string) {
    setOpen(false);
    // Keep the query (e.g. the chosen cover) when switching language.
    const query = Object.fromEntries(new URLSearchParams(window.location.search));
    router.replace({ pathname, query }, { locale: l });
  }

  return (
    <header className="nav">
      <Link href="/" className="logo">
        አutograph
      </Link>
      <div className="nav-actions">
        {note && <span className={noteClassName}>{note}</span>}
        <div className="lang" ref={box}>
          <button
            type="button"
            className="pill"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-label={c("language")}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="lang-full">{NAMES[locale]}</span>
            <span className="lang-short">{locale === "am" ? "አማ" : "EN"}</span>
            <span className="caret" aria-hidden="true">▾</span>
          </button>
          {open && (
            <ul className="lang-menu" role="listbox" aria-label={c("language")}>
              {routing.locales.map((l) => (
                <li key={l}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={l === locale}
                    lang={l}
                    onClick={() => choose(l)}
                  >
                    {NAMES[l]}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        {!hideSignIn && (
          <Link href="/login" className="pill">
            {c("signIn")}
          </Link>
        )}
      </div>
    </header>
  );
}
