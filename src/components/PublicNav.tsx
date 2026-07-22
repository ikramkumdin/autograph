"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

// The design's public nav (landing + auth pages) — logo, language dropdown, Sign In.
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
  const label = locale === "am" ? "አማርኛ" : "English";

  return (
    <header className="nav">
      <Link href="/" className="logo">
        አutograph <span className="logo-heart">♡</span>
      </Link>
      <div className="nav-actions">
        {note && <span className={noteClassName}>{note}</span>}
        <div style={{ position: "relative" }}>
          <button className="pill" onClick={() => setOpen((o) => !o)}>
            🌐 {label} <span className="caret">▾</span>
          </button>
          {open && (
            <div
              style={{
                position: "absolute",
                right: 0,
                top: "110%",
                zIndex: 30,
                background: "#fff",
                border: "1px solid var(--line)",
                borderRadius: 12,
                boxShadow: "0 12px 28px rgba(90,70,55,.18)",
                overflow: "hidden",
                minWidth: 140,
              }}
            >
              {routing.locales.map((l) => (
                <button
                  key={l}
                  onClick={() => {
                    setOpen(false);
                    router.replace(pathname, { locale: l });
                  }}
                  style={{
                    display: "block",
                    width: "100%",
                    textAlign: "left",
                    padding: "10px 16px",
                    background: l === locale ? "#f6ede2" : "#fff",
                    color: "var(--ink)",
                    fontSize: 14,
                  }}
                >
                  {l === "am" ? "አማርኛ" : "English"}
                </button>
              ))}
            </div>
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
