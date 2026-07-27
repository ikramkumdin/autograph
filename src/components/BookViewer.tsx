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

type Media = { t: "photo"; src: string } | { t: "quote"; text: string };

type Chunk = {
  id: string;
  name: string;
  first: boolean;
  answers: { label: string; value: string }[];
  media: Media[];
  stickers: string[];
};

type Descriptor =
  | { type: "cover" }
  | { type: "intro" }
  | { type: "questions" }
  | { type: "friend"; chunk: Chunk }
  | { type: "blank" };

// A friend's pages: answers first (paginated), then their photos/posters/notes
// grouped together on trailing "scrapbook" page(s) — not one item per page.
const ANSWERS_PER_PAGE = 3;
const MEDIA_PER_PAGE = 4;
function chunkFriend(p: FriendPage): Chunk[] {
  const base = { id: p.id, name: p.name };
  const chunks: Chunk[] = [];
  const mk = (partial: Partial<Chunk>): Chunk => ({
    ...base,
    first: chunks.length === 0,
    answers: [],
    media: [],
    stickers: [],
    ...partial,
  });

  for (let i = 0; i < p.answers.length; i += ANSWERS_PER_PAGE) {
    chunks.push(mk({ answers: p.answers.slice(i, i + ANSWERS_PER_PAGE) }));
  }

  const media: Media[] = [
    ...p.photos.map((src) => ({ t: "photo", src }) as Media),
    ...p.quotes.map((text) => ({ t: "quote", text }) as Media),
  ];
  if (media.length > 0) {
    for (let i = 0; i < media.length; i += MEDIA_PER_PAGE) {
      chunks.push(
        mk({
          media: media.slice(i, i + MEDIA_PER_PAGE),
          stickers: i === 0 ? p.stickers : [],
        }),
      );
    }
  } else if (p.stickers.length > 0) {
    chunks.push(mk({ stickers: p.stickers }));
  }

  if (chunks.length === 0) chunks.push(mk({}));
  return chunks;
}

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
    ...pages.flatMap((page) =>
      chunkFriend(page).map((chunk) => ({ type: "friend", chunk }) as Descriptor),
    ),
  ];
  if (flat.length % 2 !== 0) flat.push({ type: "blank" });
  const sheets: { front: Descriptor; back: Descriptor }[] = [];
  for (let i = 0; i < flat.length; i += 2) {
    sheets.push({ front: flat[i], back: flat[i + 1] });
  }

  // Open directly to a requested friend's first page (deep link from Responses).
  const target = initialEntryId
    ? flat.findIndex((d) => d.type === "friend" && d.chunk.id === initialEntryId)
    : -1;
  const initialFlipped =
    target < 0 ? 0 : Math.min(Math.ceil(target / 2), sheets.length);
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
      const c = d.chunk;
      return (
        <>
          {c.first ? (
            <div className="script" style={{ fontSize: 21, color: "#a08a6f" }}>
              from {c.name} ♡
            </div>
          ) : (
            <div style={{ font: "500 11px var(--font-body)", color: "#a5998a" }}>
              {c.name} · cont’d
            </div>
          )}
          {c.answers.map((a, i) => (
            <div key={i} style={{ marginTop: 12 }}>
              <div className="answer-q">{a.label}</div>
              <div
                className="script"
                style={{ fontSize: 19, lineHeight: 1.35, color: "var(--ink-soft)", marginTop: 2 }}
              >
                {a.value}
              </div>
            </div>
          ))}
          {c.media.length > 0 && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 14,
                alignItems: "flex-end",
                marginTop: 16,
              }}
            >
              {c.media.map((m, i) =>
                m.t === "photo" ? (
                  <figure
                    key={i}
                    className="polaroid"
                    style={{ position: "static", width: 108, padding: "7px 7px 18px", transform: `rotate(${i % 2 ? 2 : -2}deg)` }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.src} alt="" style={{ width: "100%", aspectRatio: "1", objectFit: "cover", display: "block" }} />
                  </figure>
                ) : (
                  <div
                    key={i}
                    className="sticky-note"
                    style={{ position: "static", transform: `rotate(${i % 2 ? -1.5 : 1.5}deg)`, padding: "12px 14px", width: "auto", maxWidth: 190 }}
                  >
                    <div className="script" style={{ fontSize: 18, lineHeight: 1.35, color: "var(--rose-deep)" }}>
                      “{m.text}”
                    </div>
                  </div>
                ),
              )}
            </div>
          )}
          {c.stickers.length > 0 && (
            <div style={{ marginTop: 14, fontSize: 24, letterSpacing: 8, color: "var(--rose)" }}>
              {c.stickers.map(glyph).join(" ")}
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
