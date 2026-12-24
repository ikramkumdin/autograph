"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { THEMES as BOOK_THEMES } from "@/lib/themes";
import { THEMES as LANDING } from "@/lib/landingThemes";
import { BOOK_LOOKS, saveCover, useStoredCover } from "@/lib/bookLook";
import { ClosedBook } from "@/components/landing/RealBook";

// Pick a book's cover. LANDING, BOOK_LOOKS and BOOK_THEMES are index-aligned:
// we draw the real-looking cover but submit the matching book theme id.
// Without a value of its own, it starts on the cover chosen on the home page.
export default function BookThemePicker({
  name = "theme",
  defaultValue,
}: {
  name?: string;
  defaultValue?: string;
}) {
  const h = useTranslations("Home");
  const tn = useTranslations("ThemeName");
  const td = useTranslations("ThemeDesc");
  const start = BOOK_THEMES.findIndex((t) => t.id === defaultValue);
  const stored = useStoredCover();
  const [picked, setPicked] = useState<number | null>(null);
  const sel = picked ?? (start >= 0 ? start : (stored ?? 0));

  return (
    <>
      <input type="hidden" name={name} value={BOOK_THEMES[sel].id} />
      <div className="lx-cover-grid" role="radiogroup">
        {LANDING.map((th, i) => (
          <button
            key={th.id}
            type="button"
            role="radio"
            aria-checked={i === sel}
            className={`lx-cover${i === sel ? " is-on" : ""}`}
            onClick={() => {
              setPicked(i);
              saveCover(i);
            }}
          >
            <ClosedBook look={BOOK_LOOKS[i]} title={h("coverWord")} />
            <span className="lx-cover-name">
              {tn(th.id)}
              {i === sel && <span className="lx-chosen"> · {h("chosen")}</span>}
            </span>
            <span className="lx-cover-desc">{td(th.id)}</span>
          </button>
        ))}
      </div>
    </>
  );
}
