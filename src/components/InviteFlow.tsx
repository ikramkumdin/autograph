"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { submitEntry, type SignState } from "@/lib/sign-actions";
import { downscaleImage, svgToPngFile } from "@/lib/image";
import { AVATARS, POSTERS, svgDataUrl } from "@/lib/presets";
import type { SignQuestion } from "@/components/SignForm";

type Owner = {
  name: string;
  photo?: string | null;
  about?: string | null;
  sub?: string | null;
  motto?: string | null;
};
type Item = {
  id: number;
  kind: "photo" | "note" | "sticker";
  x: number;
  y: number;
  rot: number;
  url?: string;
  file?: File;
  text?: string;
  emoji?: string;
};

const STICKER_EMOJIS = ["🌸", "✨", "🦋", "🌙", "☀️", "🍃", "💌", "🎀"];
const MAX_PHOTOS = 3;
const MAX_NOTES = 4;
const MAX_STICKERS = 4;

export default function InviteFlow({
  locale,
  book,
  owner,
  questions,
  inviteId,
}: {
  locale: string;
  book: { id: string; title: string };
  owner: Owner;
  questions: SignQuestion[];
  inviteId: string | null;
}) {
  const t = useTranslations("Invite");
  const s = useTranslations("Sign");
  const [state, dispatch, pending] = useActionState<SignState, FormData>(
    submitEntry.bind(null, book.id, inviteId, locale),
    {},
  );

  // A synthetic "Your name" question leads the stepper (design step 1).
  const steps: SignQuestion[] = [
    { id: "__name__", label: t("yourName"), type: "text", required: true },
    ...questions,
  ];

  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [qi, setQi] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [items, setItems] = useState<Item[]>([]);
  const nextId = useRef(1);
  const fileRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; sx: number; sy: number; ox: number; oy: number } | null>(null);

  // --- draft autosave (survives refresh) ---
  const draftKey = `autograph:draft:${book.id}:${inviteId ?? "public"}`;
  const restored = useRef(false);
  const saveReady = useRef(false);

  useEffect(() => {
    if (restored.current) return;
    restored.current = true;
    try {
      const raw = localStorage.getItem(draftKey);
      if (!raw) return;
      const d = JSON.parse(raw) as {
        answers?: Record<string, string>;
        items?: Item[];
        step?: number;
        qi?: number;
      };
      /* eslint-disable react-hooks/set-state-in-effect */
      if (d.answers) setAnswers(d.answers);
      if (Array.isArray(d.items)) {
        setItems(d.items);
        nextId.current = d.items.reduce((m, i) => Math.max(m, i.id), 0) + 1;
      }
      if (d.step === 1 || d.step === 2) setStep(d.step);
      if (typeof d.qi === "number") setQi(d.qi);
      /* eslint-enable react-hooks/set-state-in-effect */
    } catch {
      /* ignore malformed draft */
    }
  }, [draftKey]);

  useEffect(() => {
    // Skip the first run so we don't clobber a stored draft before restore.
    if (!saveReady.current) {
      saveReady.current = true;
      return;
    }
    try {
      // Photos hold File objects / blob URLs that can't be serialized; persist
      // only the text-based decorations.
      const persistItems = items
        .filter((i) => i.kind === "note" || i.kind === "sticker")
        .map(({ id, kind, x, y, rot, text, emoji }) => ({ id, kind, x, y, rot, text, emoji }));
      localStorage.setItem(
        draftKey,
        JSON.stringify({ answers, items: persistItems, step, qi }),
      );
    } catch {
      /* storage full / unavailable — ignore */
    }
  }, [answers, items, step, qi, draftKey]);

  useEffect(() => {
    if (state.sent) {
      try {
        localStorage.removeItem(draftKey);
      } catch {
        /* ignore */
      }
    }
  }, [state.sent, draftKey]);

  // Drag placed items around the canvas (window listeners so a fast drag that
  // leaves the item still tracks).
  useEffect(() => {
    function move(e: PointerEvent) {
      const d = drag.current;
      if (!d) return;
      const el = canvasRef.current;
      const rect = el?.getBoundingClientRect();
      const scale = rect && el ? rect.width / (el.offsetWidth || 1) : 1;
      const nx = d.ox + (e.clientX - d.sx) / scale;
      const ny = d.oy + (e.clientY - d.sy) / scale;
      setItems((prev) =>
        prev.map((i) => (i.id === d.id ? { ...i, x: nx, y: ny } : i)),
      );
    }
    function up() {
      drag.current = null;
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  const ownerName = owner.name || book.title;
  const noteCount = items.filter((i) => i.kind === "note").length;
  const stickerCount = items.filter((i) => i.kind === "sticker").length;

  // ---- thank-you ----
  if (state.sent) {
    return (
      <main className="page-bg" style={{ padding: "70px 48px", display: "flex", justifyContent: "center" }}>
        <div className="card" style={{ padding: "44px 48px", maxWidth: 460, textAlign: "center" }}>
          <div style={{ fontSize: 40 }}>♡</div>
          <div className="script" style={{ fontSize: 36, marginTop: 8 }}>
            {s("sentTitle")}
          </div>
          <p style={{ marginTop: 12, color: "var(--ink-mute)", lineHeight: 1.7 }}>
            {s("sentBody")}
          </p>
        </div>
      </main>
    );
  }

  // ---- add / drag helpers ----
  function addItem(it: Omit<Item, "id">) {
    setItems((prev) => [...prev, { ...it, id: nextId.current++ }]);
  }
  const photoCount = items.filter((i) => i.kind === "photo").length;

  async function addFiles(files: FileList | null) {
    if (!files) return;
    const current = items.filter((i) => i.kind === "photo").length;
    let slot = current;
    for (const f of [...files]) {
      if (!f.type.startsWith("image/")) continue;
      if (slot >= MAX_PHOTOS) break; // at most 3 photos per page
      const small = await downscaleImage(f);
      addItem({
        kind: "photo",
        file: small,
        url: URL.createObjectURL(small),
        x: 150 + (slot - current) * 26,
        y: 120 + (slot - current) * 26,
        rot: Math.round((slot % 2 ? 1 : -1) * 3),
      });
      slot++;
    }
  }
  async function addPreset(svg: string, kind: "avatar" | "poster") {
    if (photoCount >= MAX_PHOTOS) return;
    try {
      const file = await svgToPngFile(svg, `${kind}.png`);
      addItem({
        kind: "photo",
        file,
        url: URL.createObjectURL(file),
        x: 150,
        y: 130,
        rot: kind === "poster" ? -2 : 3,
      });
    } catch {
      /* ignore rasterization failure */
    }
  }
  function onDown(id: number, e: React.PointerEvent) {
    e.preventDefault();
    const it = items.find((i) => i.id === id);
    if (!it) return;
    drag.current = { id, sx: e.clientX, sy: e.clientY, ox: it.x, oy: it.y };
  }

  function submit() {
    const fd = new FormData();
    fd.set("signer_name", (answers["__name__"] ?? "").trim() || "Friend");
    for (const q of questions) {
      const v = (answers[q.id] ?? "").trim();
      if (v) fd.set(`q_${q.id}`, v);
    }
    let p = 0;
    const stickerEmojis: string[] = [];
    for (const it of items) {
      if (it.kind === "photo" && it.file) fd.set(`photo_${p++}`, it.file);
      else if (it.kind === "note" && it.text?.trim())
        fd.set(`quote_note${it.id}`, it.text.trim());
      else if (it.kind === "sticker" && it.emoji) stickerEmojis.push(it.emoji);
    }
    if (stickerEmojis.length) fd.set("stickers_page", stickerEmojis.join(","));
    startTransition(() => dispatch(fd));
  }

  // ================= STEP 0 — MEET =================
  if (step === 0) {
    return (
      <main className="page-bg invite-hero">
        <div>
          <div className="script" style={{ fontSize: 27, color: "var(--rose)" }}>
            {t("invited")}
          </div>
          <h1>{t("wantsPage", { owner: ownerName })}</h1>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--ink-mute)", maxWidth: "46ch", marginTop: 16 }}>
            {t("intro", { owner: ownerName })}
          </p>
          <div className="steps">
            <div>
              <span className="step-n rose">1</span>
              <span>{t("step1", { owner: ownerName })}</span>
            </div>
            <div>
              <span className="step-n sage">2</span>
              <span>{t("step2")}</span>
            </div>
            <div>
              <span className="step-n gold">3</span>
              <span>{t("step3")}</span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 30 }}>
            <button
              className="btn-dark"
              onClick={() => setStep(1)}
              style={{ fontSize: 16, padding: "16px 38px", cursor: "pointer" }}
            >
              {t("startFilling")} ›
            </button>
            <span className="script" style={{ fontSize: 20, color: "#a08a6f" }}>
              {t("noAccount")}
            </span>
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <span
            style={{
              position: "absolute",
              top: -14,
              left: 44,
              width: 96,
              height: 28,
              background: "rgba(224,199,158,.8)",
              transform: "rotate(-3deg)",
              boxShadow: "0 2px 5px rgba(90,70,55,.15)",
              zIndex: 2,
            }}
          />
          <div className="intro-page">
            <div className="script" style={{ fontSize: 21, color: "#6b5f4c" }}>
              {t("hiIm")}
            </div>
            <div className="script" style={{ fontSize: 42, fontWeight: 600, color: "var(--rose)" }}>
              {ownerName} ♡
            </div>
            <div style={{ display: "flex", gap: 16, alignItems: "flex-start", marginTop: 12 }}>
              <figure
                className="polaroid"
                style={{ position: "static", width: 110, padding: "8px 8px 24px", flex: "none", transform: "rotate(-2.5deg)" }}
              >
                <div
                  className="photo"
                  style={{
                    aspectRatio: "1",
                    ...(owner.photo
                      ? { backgroundImage: `url(${owner.photo})`, backgroundSize: "cover", backgroundPosition: "center" }
                      : {}),
                  }}
                />
              </figure>
              {owner.sub && (
                <div className="script" style={{ fontSize: 19, lineHeight: 1.45, color: "var(--ink-soft)" }}>
                  {owner.sub}
                </div>
              )}
            </div>
            {owner.about && (
              <div className="script" style={{ fontSize: 19, lineHeight: 1.55, color: "var(--ink-soft)", marginTop: 16 }}>
                {owner.about}
              </div>
            )}
            {owner.motto && (
              <div
                className="sticky-note"
                style={{ position: "static", transform: "rotate(1.5deg)", marginTop: 18, width: "78%", padding: "12px 14px" }}
              >
                <div className="script" style={{ fontSize: 17, lineHeight: 1.4, color: "var(--rose-deep)" }}>
                  “{owner.motto}”
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    );
  }

  // ================= STEP 1 — QUESTIONS =================
  if (step === 1) {
    const q = steps[qi];
    const val = answers[q.id] ?? "";
    const answeredCount = steps.filter((s) => (answers[s.id] ?? "").trim()).length;
    const isLast = qi === steps.length - 1;
    const nameEmpty = q.id === "__name__" && !val.trim();
    const go = (d: number) => {
      const n = qi + d;
      if (n < 0) return setStep(0);
      if (n >= steps.length) return setStep(2);
      setQi(n);
    };
    return (
      <main className="page-bg stepper-wrap">
        <div className="dots">
          {steps.map((s, j) => (
            <span
              key={s.id}
              className={`${j < qi || (answers[s.id] ?? "").trim() ? "done" : ""} ${j === qi ? "current" : ""}`}
            />
          ))}
        </div>
        <div style={{ font: "500 12.5px var(--font-body)", color: "var(--ink-faint)", marginBottom: 22 }}>
          {t("questionOf", { n: qi + 1, total: steps.length })}
          {answeredCount > 0 && (
            <>
              {" · "}
              <span style={{ color: "#a9b585" }}>{t("answered", { n: answeredCount })}</span>
            </>
          )}
        </div>
        <div className="q-card">
          <span className="tape" />
          <div className="script" style={{ fontSize: 21, color: "var(--rose)" }}>
            {t("asks", { owner: ownerName })}
          </div>
          <h2>{q.label}</h2>
          <textarea
            className="answer-input"
            value={val}
            maxLength={300}
            placeholder={t("writeHere")}
            onChange={(e) => setAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
          />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
            <span style={{ fontSize: 11.5, color: "#a5998a" }}>{t("anyLanguage")}</span>
            <span style={{ fontSize: 11.5, color: "#a5998a" }}>{val.length}/300</span>
          </div>
          <div className="q-actions">
            <button className="btn-outline" onClick={() => go(-1)} style={{ cursor: "pointer" }}>
              ← {t("back")}
            </button>
            {q.id !== "__name__" && (
              <button className="skip" onClick={() => go(1)} type="button">
                {t("skip")}
              </button>
            )}
            <button
              className="btn-dark-sm"
              onClick={() => go(1)}
              disabled={nameEmpty}
              style={{ marginLeft: q.id === "__name__" ? "auto" : undefined }}
            >
              {isLast ? `${t("finishSeePage")} →` : `${t("next")} →`}
            </button>
          </div>
        </div>
        <div className="script" style={{ fontSize: 20, color: "#a08a6f", marginTop: 22 }}>
          {t("answersLand")}
        </div>
      </main>
    );
  }

  // ================= STEP 2 — DECORATE =================
  const firstAnswer = questions
    .map((q) => ({ q, v: (answers[q.id] ?? "").trim() }))
    .find((r) => r.v);

  return (
    <main className="page-bg decorate-grid">
      <aside className="toolbox">
        <div style={{ font: "600 13px var(--font-body)" }}>{t("decorateTitle")}</div>
        <label
          className="dropzone"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            addFiles(e.dataTransfer.files);
          }}
        >
          <div style={{ fontSize: 20, color: "#a5998a" }}>⬆</div>
          <div style={{ font: "500 13px var(--font-body)", color: "var(--ink-soft)", marginTop: 6 }}>
            {t("uploadAnything")}
          </div>
          <div style={{ fontSize: 11.5, color: "var(--ink-faint)", marginTop: 4, lineHeight: 1.5 }}>
            {t("uploadHint")} · {photoCount}/{MAX_PHOTOS}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={() => addFiles(fileRef.current?.files ?? null)}
          />
        </label>
        <div className="tool-grid">
          <button
            type="button"
            className="tool"
            disabled={photoCount >= MAX_PHOTOS}
            onClick={() => fileRef.current?.click()}
            style={{ opacity: photoCount >= MAX_PHOTOS ? 0.45 : 1, cursor: photoCount >= MAX_PHOTOS ? "default" : "pointer" }}
          >
            <div style={{ fontSize: 16 }}>▣</div>
            <div style={{ font: "500 11px var(--font-body)", color: "var(--ink-mute)", marginTop: 4 }}>
              {s("photo")}
            </div>
          </button>
          <button
            type="button"
            className="tool"
            disabled={noteCount >= MAX_NOTES}
            onClick={() =>
              noteCount < MAX_NOTES &&
              addItem({ kind: "note", text: "", x: 200, y: 200, rot: 2 })
            }
            style={{ opacity: noteCount >= MAX_NOTES ? 0.45 : 1, cursor: noteCount >= MAX_NOTES ? "default" : "pointer" }}
          >
            <div style={{ fontSize: 16 }}>✎</div>
            <div style={{ font: "500 11px var(--font-body)", color: "var(--ink-mute)", marginTop: 4 }}>
              {t("toolNote")}
            </div>
          </button>
        </div>
        <div style={{ font: "600 13px var(--font-body)", marginTop: 8 }}>
          {t("stickersLabel")} · {stickerCount}/{MAX_STICKERS}
        </div>
        <div
          className="sticker-tray"
          style={{ opacity: stickerCount >= MAX_STICKERS ? 0.45 : 1 }}
        >
          {STICKER_EMOJIS.map((em) => (
            <span
              key={em}
              onClick={() =>
                stickerCount < MAX_STICKERS &&
                addItem({ kind: "sticker", emoji: em, x: 60, y: 200, rot: Math.round((em.charCodeAt(0) % 24) - 12) })
              }
            >
              {em}
            </span>
          ))}
        </div>
        <div style={{ font: "600 13px var(--font-body)", marginTop: 8 }}>
          {t("noPhoto")}
        </div>
        <div style={{ font: "500 11px var(--font-body)", color: "var(--ink-mute)" }}>
          {t("avatars")}
        </div>
        <div
          className="sticker-tray"
          style={{ opacity: photoCount >= MAX_PHOTOS ? 0.45 : 1 }}
        >
          {AVATARS.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => addPreset(a.svg, "avatar")}
              style={{ border: "none", background: "none", padding: 0, cursor: "pointer", lineHeight: 0 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={svgDataUrl(a.svg)} alt="" width={40} height={40} style={{ borderRadius: 8, display: "block" }} />
            </button>
          ))}
        </div>
        <div style={{ font: "500 11px var(--font-body)", color: "var(--ink-mute)" }}>
          {t("posters")}
        </div>
        <div
          className="sticker-tray"
          style={{ opacity: photoCount >= MAX_PHOTOS ? 0.45 : 1 }}
        >
          {POSTERS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => addPreset(p.svg, "poster")}
              style={{ border: "none", background: "none", padding: 0, cursor: "pointer", lineHeight: 0 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={svgDataUrl(p.svg)} alt="" width={34} height={44} style={{ borderRadius: 6, display: "block" }} />
            </button>
          ))}
        </div>
        <div className="tip">{t("dragTip")}</div>
      </aside>

      <section>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, gap: 12, flexWrap: "wrap" }}>
          <div style={{ font: "500 12px var(--font-body)", color: "var(--ink-faint)" }}>
            {t("pageGoes", { owner: ownerName })}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn-outline" onClick={() => setStep(1)} style={{ fontSize: 12.5, padding: "9px 20px", cursor: "pointer" }}>
              ← {t("back")}
            </button>
            <button
              className="btn-rose"
              onClick={submit}
              disabled={pending}
              style={{ fontSize: 12.5, padding: "10px 24px", border: "none", cursor: "pointer", opacity: pending ? 0.6 : 1 }}
            >
              {pending ? t("sending") : t("addToBook")}
            </button>
          </div>
        </div>

        <div className="page-canvas" ref={canvasRef}>
          <div style={{ position: "absolute", top: 24, left: 32 }} className="script">
            <span style={{ fontSize: 26, color: "#6b5f4c" }}>
              {t("pageTitle", { name: (answers["__name__"] ?? "").trim() || "…" })}{" "}
              <span style={{ color: "var(--rose)" }}>♡</span>
            </span>
          </div>

          {firstAnswer && (
            <div style={{ position: "absolute", left: 32, top: 70, width: 300 }}>
              <div style={{ font: "500 11px var(--font-body)", color: "#a5998a" }}>
                {firstAnswer.q.label}
              </div>
              <div className="script" style={{ fontSize: 22, lineHeight: 1.4, color: "var(--ink-soft)", marginTop: 4 }}>
                {firstAnswer.v}
              </div>
            </div>
          )}

          {items.map((it) => {
            const common = {
              onPointerDown: (e: React.PointerEvent) => onDown(it.id, e),
              className: "draggable",
              style: { left: it.x, top: it.y, transform: `rotate(${it.rot}deg)` } as React.CSSProperties,
            };
            if (it.kind === "photo") {
              return (
                <figure
                  key={it.id}
                  {...common}
                  style={{ ...common.style, width: 140, padding: "9px 9px 26px" }}
                  className="polaroid draggable"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={it.url}
                    alt=""
                    style={{ width: "100%", aspectRatio: "1", objectFit: "cover", display: "block", pointerEvents: "none" }}
                  />
                </figure>
              );
            }
            if (it.kind === "note") {
              return (
                <div
                  key={it.id}
                  {...common}
                  className="sticky-note draggable"
                  style={{ ...common.style, width: 150, padding: "16px 16px 18px" }}
                >
                  <textarea
                    value={it.text}
                    onChange={(e) =>
                      setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, text: e.target.value } : x)))
                    }
                    onPointerDown={(e) => e.stopPropagation()}
                    placeholder={t("writeHere")}
                    className="script"
                    style={{
                      width: "100%",
                      border: "none",
                      background: "transparent",
                      resize: "none",
                      outline: "none",
                      fontSize: 20,
                      lineHeight: 1.35,
                      color: "var(--rose-deep)",
                    }}
                  />
                </div>
              );
            }
            return (
              <div key={it.id} {...common} style={{ ...common.style, fontSize: 30 }}>
                {it.emoji}
              </div>
            );
          })}
        </div>

        {state.error && (
          <p style={{ color: "var(--rose)", fontSize: 13, marginTop: 12, textAlign: "center" }}>
            {s(state.error === "name" ? "errName" : "errSubmit")}
          </p>
        )}

        <div className="own-book-nudge">
          {t("ownBook")}{" "}
          <a href={`/${locale}/login`} style={{ fontWeight: 500, borderBottom: "1px dashed var(--rose)" }}>
            {t("createOne")}
          </a>
        </div>
      </section>
    </main>
  );
}
