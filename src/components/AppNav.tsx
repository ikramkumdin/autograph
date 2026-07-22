"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { signOut } from "@/lib/actions";

// The design's signed-in nav (app-nav): logo, language dropdown, log out, avatar.
export default function AppNav({
  locale,
  avatarUrl,
  note,
}: {
  locale: string;
  avatarUrl?: string | null;
  note?: string;
}) {
  const c = useTranslations("Common");
  const active = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const label = active === "am" ? "አማርኛ" : "English";

  return (
    <header className="app-nav">
      <Link href="/dashboard" className="logo">
        አutograph <span className="logo-heart">♡</span>
      </Link>
      <div className="nav-right">
        {note && <span className="nav-note">{note}</span>}
        <div style={{ position: "relative" }}>
          <button className="pill-white" onClick={() => setOpen((o) => !o)}>
            <span className="globe">🌐</span> {label}{" "}
            <span className="caret">▼</span>
          </button>
          {open && (
            <div
              style={{
                position: "absolute",
                right: 0,
                top: "115%",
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
                    background: l === active ? "#f6ede2" : "#fff",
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
        <form action={signOut.bind(null, locale)}>
          <button type="submit" className="pill-white">
            {c("logout")}
          </button>
        </form>
        <div
          className="avatar"
          style={
            avatarUrl
              ? {
                  backgroundImage: `url(${avatarUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : undefined
          }
        />
      </div>
    </header>
  );
}
