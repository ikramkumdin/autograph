"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

export type FriendPage = {
  id: string;
  name: string;
  answers: { label: string; value: string }[];
  photos: string[];
  quotes: string[];
  stickers: string[];
};

type Owner = {
  name: string;
  photo?: string | null;
  about?: string | null;
  motto?: string | null;
};

type Descriptor =
  | { type: "cover" }
  | { type: "intro" }
  | { type: "questions" }
  | { type: "friend"; page: FriendPage }
  | { type: "blank" };

const STICKER_GLYPH: Record<string, string> = {
  star: "★",
  heart: "♡",
  flower: "✿",
  smiley: "☺",
  rainbow: "🌈",
  peace: "☮",
  bolt: "⚡",
  coffee: "☕",
};
const glyph = (s: string) => STICKER_GLYPH[s] ?? s;

export default function BookViewer({
  owner,
  title,
  questions,
  pages,
  initialEntryId,
}: {
  owner: Owner;
  title: string;
  questions: string[];
  pages: FriendPage[];
  initialEntryId?: string;
}) {
  const t = useTranslations("Book");

  // Flatten to logical pages, then pair into two-faced sheets.
  const flat: Descriptor[] = [
    { type: "cover" },
    { type: "intro" },
    { type: "questions" },
    ...pages.map((page) => ({ type: "friend", page }) as Descriptor),
  ];
  if (flat.length % 2 !== 0) flat.push({ type: "blank" });
  const sheets: { front: Descriptor; back: Descriptor }[] = [];
  for (let i = 0; i < flat.length; i += 2) {
    sheets.push({ front: flat[i], back: flat[i + 1] });
  }

  // Open directly to a requested friend's page (deep link from Responses).
  const j = initialEntryId ? pages.findIndex((p) => p.id === initialEntryId) : -1;
  const initialFlipped =
    j < 0 ? 0 : Math.min(Math.ceil((3 + j) / 2), sheets.length);
  const [flipped, setFlipped] = useState(initialFlipped);

  const next = () => setFlipped((f) => Math.min(f + 1, sheets.length));
  const prev = () => setFlipped((f) => Math.max(f - 1, 0));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sheets.length]);

  function face(d: Descriptor) {
    if (d.type === "cover") {
      return (
        <>
          <div className="cover-frame" />
          <div className="script" style={{ fontSize: 27, color: "#f7ecd4" }}>
            {t("invited")}
          </div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 34,
              fontWeight: 600,
              color: "#3f3120",
              textAlign: "center",
              lineHeight: 1.2,
            }}
          >
            {title}
          </div>
          <figure
            className="polaroid"
            style={{ position: "static", width: 130, padding: "8px 8px 26px", transform: "rotate(-2.5deg)" }}
          >
            <span className="tape" style={{ marginLeft: -30, width: 60, height: 18 }} />
            <div
              className="photo"
              style={{
                aspectRatio: "114/110",
                ...(owner.photo
                  ? { backgroundImage: `url(${owner.photo})`, backgroundSize: "cover", backgroundPosition: "center" }
                  : {}),
              }}
            />
          </figure>
          <div className="open-cta">{t("tapToOpen")}</div>
        </>
      );
    }
    if (d.type === "intro") {
      return (
        <>
          <div className="script" style={{ fontSize: 24, color: "#6b5f4c" }}>
            {t("belongsTo")}
          </div>
          <div className="script" style={{ fontSize: 46, fontWeight: 600, color: "var(--rose)", marginTop: -2 }}>
            {owner.name || title} <span style={{ fontSize: 28 }}>♡</span>
          </div>
          {owner.about && (
            <div className="script" style={{ fontSize: 20, lineHeight: 1.5, color: "var(--ink-soft)", marginTop: 14 }}>
              {owner.about}
            </div>
          )}
          {owner.motto && (
            <div
              className="sticky-note"
              style={{ position: "static", transform: "rotate(1.5deg)", marginTop: 18, width: "82%", padding: "12px 16px" }}
            >
              <div className="script" style={{ fontSize: 18, lineHeight: 1.4, color: "var(--rose-deep)" }}>
                “{owner.motto}”
              </div>
            </div>
          )}
          <span className="folio left">1 · intro</span>
        </>
      );
    }
    if (d.type === "questions") {
      return (
        <>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 600 }}>
            {t("questionsTitle")}
          </div>
          <div className="script" style={{ fontSize: 20, color: "#a08a6f", marginTop: 4 }}>
            {t("questionsSub")}
          </div>
          <ol className="q-list">
            {questions.slice(0, 7).map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ol>
          <span className="folio right">2 · questions</span>
        </>
      );
    }
    if (d.type === "friend") {
      const p = d.page;
      const primary = p.answers[0];
      const rest = p.answers.slice(1, 3);
      return (
        <>
          <div className="script" style={{ fontSize: 21, color: "#a08a6f" }}>
            from {p.name} ♡
          </div>
          {primary && (
            <div className="script" style={{ fontSize: 23, lineHeight: 1.4, color: "var(--ink-soft)", marginTop: 10 }}>
              {primary.value}
            </div>
          )}
          {p.photos[0] && (
            <figure
              className="polaroid"
              style={{ position: "static", width: 130, padding: "8px 8px 22px", transform: "rotate(2deg)", marginTop: 14 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.photos[0]} alt="" style={{ width: "100%", aspectRatio: "1", objectFit: "cover", display: "block" }} />
            </figure>
          )}
          {rest.map((a, i) => (
            <div key={i} style={{ marginTop: 12 }}>
              <div style={{ font: "500 11px var(--font-body)", color: "#a5998a" }}>{a.label}</div>
              <div style={{ fontSize: 14, lineHeight: 1.5, color: "var(--ink-soft)" }}>{a.value}</div>
            </div>
          ))}
          {p.quotes[0] && (
            <div
              className="sticky-note"
              style={{ position: "static", transform: "rotate(-1.5deg)", marginTop: 16, width: "80%", padding: "12px 16px" }}
            >
              <div className="script" style={{ fontSize: 18, lineHeight: 1.4, color: "var(--rose-deep)" }}>
                “{p.quotes[0]}”
              </div>
            </div>
          )}
          {p.stickers.length > 0 && (
            <div style={{ marginTop: 12, fontSize: 22, letterSpacing: 6, color: "var(--rose)" }}>
              {p.stickers.map(glyph).join(" ")}
            </div>
          )}
        </>
      );
    }
    return null;
  }

  const label =
    flipped === 0
      ? t("cover")
      : t("page", { n: flipped, total: sheets.length });

  return (
    <div
      className="stage-wrap"
      style={{ background: "linear-gradient(180deg,#efe7da,#e5dbc9)" }}
    >
      <div className="book-stage">
        <div className="desk-shadow" />
        <div className={`board board-left${flipped > 0 ? " visible" : ""}`} />
        <div className="board board-right">
          <div className="script" style={{ fontSize: 38, color: "#f2e7cf" }}>
            {t("theEnd")}
          </div>
          <div style={{ font: "500 12px var(--font-body)", color: "#d9c7a8", letterSpacing: ".1em" }}>
            {t("madeWith")}
          </div>
        </div>

        {sheets.map((sheet, i) => {
          const isCoverSheet = i === 0;
          return (
            <div
              key={i}
              className={`sheet${i < flipped ? " flipped" : ""}`}
              style={{ zIndex: i < flipped ? i + 1 : 12 - i }}
            >
              <div
                className={`face front${isCoverSheet ? " cover-face" : ""}`}
                onClick={next}
              >
                {face(sheet.front)}
              </div>
              <div className="face back" onClick={prev}>
                {face(sheet.back)}
              </div>
            </div>
          );
        })}
      </div>

      <div className="controls">
        <button className="nav-btn" onClick={prev} disabled={flipped === 0}>
          ← {t("prev")}
        </button>
        <span className="page-label">{label}</span>
        <button
          className="nav-btn"
          onClick={next}
          disabled={flipped === sheets.length}
        >
          {t("next")} →
        </button>
      </div>
    </div>
  );
}
