"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { THEMES as BOOK_THEMES } from "@/lib/themes";
import { THEMES as LANDING, DECO } from "@/lib/landingThemes";
import { decoStyle } from "@/lib/deco";

// The design's template cards (landing look) used to pick a book's theme.
// LANDING and BOOK_THEMES are index-aligned; we render the landing artwork
// but submit the matching book theme id.
export default function BookThemePicker({
  name = "theme",
  defaultValue,
}: {
  name?: string;
  defaultValue?: string;
}) {
  const td = useTranslations("ThemeDesc");
  const start = BOOK_THEMES.findIndex((t) => t.id === defaultValue);
  const [sel, setSel] = useState(start >= 0 ? start : 0);

  return (
    <>
      <input type="hidden" name={name} value={BOOK_THEMES[sel].id} />
      <div className="template-grid">
        {LANDING.map((th, i) => (
          <div
            key={th.id}
            className={`template-card${i === sel ? " selected" : ""}`}
            onClick={() => setSel(i)}
          >
            <div className="cover" style={{ background: th.cover }}>
              {(DECO[th.id] || []).map(([txt, css], k) => (
                <div key={k} className="deco" style={decoStyle(css)}>
                  {txt}
                </div>
              ))}
              <div className="check">{i === sel ? "✓" : ""}</div>
              <div
                className="cover-text"
                style={{ color: th.ink, whiteSpace: "pre-line" }}
              >
                {th.coverText}
              </div>
              <div className="cover-heart" style={{ color: th.glyphColor }}>
                ♡
              </div>
            </div>
            <div className="card-meta" style={{ color: "#4a4238" }}>
              <b>{th.name}</b>
              <div style={{ color: "#8a8177" }}>{td(th.id)}</div>
            </div>
            <div className="dots">
              {th.dots.map((d, k) => (
                <span key={k} style={{ background: d }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
