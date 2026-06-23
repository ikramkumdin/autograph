"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { submitEntry, type SignState } from "@/lib/sign-actions";
import type { SignQuestion } from "@/components/SignForm";
import {
  StarSticker,
  HeartSticker,
  FlowerSticker,
  SmileySticker,
  BoltSticker,
  RainbowSticker,
  PeaceSticker,
  CoffeeCup,
} from "@/components/Stickers";

const STICKERS = [
  { name: "star", Comp: StarSticker },
  { name: "heart", Comp: HeartSticker },
  { name: "flower", Comp: FlowerSticker },
  { name: "smiley", Comp: SmileySticker },
  { name: "bolt", Comp: BoltSticker },
  { name: "rainbow", Comp: RainbowSticker },
  { name: "peace", Comp: PeaceSticker },
  { name: "coffee", Comp: CoffeeCup },
] as const;
const byName = Object.fromEntries(STICKERS.map((s) => [s.name, s.Comp]));

// Scatter positions for placed stickers (cycled).
const SPOTS = [
  { left: "6%", top: "4%", rot: -10 },
  { left: "72%", top: "10%", rot: 12 },
  { left: "34%", top: "50%", rot: -6 },
  { left: "82%", top: "55%", rot: 8 },
  { left: "12%", top: "62%", rot: 14 },
  { left: "54%", top: "20%", rot: -14 },
];

export default function SignBook({
  bookId,
  inviteId,
  locale,
  title,
  questions,
}: {
  bookId: string;
  inviteId: string | null;
  locale: string;
  title: string;
  questions: SignQuestion[];
}) {
  const t = useTranslations("Sign");
  const [state, action, pending] = useActionState<SignState, FormData>(
    submitEntry.bind(null, bookId, inviteId, locale),
    {},
  );

  const total = questions.length + 2; // intro + prompts + sign
  const [page, setPage] = useState(0);
  const [stickers, setStickers] = useState<Record<string, string[]>>({});
  const [photos, setPhotos] = useState<Record<string, string>>({});
  const [trayOpen, setTrayOpen] = useState(false);

  if (state.sent) {
    return (
      <div className="rounded-2xl border border-black/10 bg-paper-2 p-8 text-center card-lift">
        <StarSticker className="sticker mx-auto h-12 w-12" />
        <p className="mt-3 font-hand text-3xl font-bold text-ink">
          {t("sentTitle")}
        </p>
        <p className="mt-2 text-ink-soft">{t("sentBody")}</p>
      </div>
    );
  }

  function addSticker(qid: string, name: string) {
    setStickers((prev) => {
      const cur = prev[qid] ?? [];
      if (cur.length >= SPOTS.length) return prev;
      return { ...prev, [qid]: [...cur, name] };
    });
  }
  function clearStickers(qid: string) {
    setStickers((prev) => ({ ...prev, [qid]: [] }));
  }

  const isIntro = page === 0;
  const isSign = page === total - 1;
  const qIndex = page - 1;
  const goNext = () => {
    setTrayOpen(false);
    setPage((p) => Math.min(p + 1, total - 1));
  };
  const goBack = () => {
    setTrayOpen(false);
    setPage((p) => Math.max(p - 1, 0));
  };

  return (
    <form action={action}>
      {/* progress dots */}
      <div className="mb-3 flex items-center justify-center gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={`h-2 rounded-full transition-all ${
              i === page ? "w-5 bg-ink" : "w-2 bg-ink/25"
            }`}
          />
        ))}
      </div>

      {/* ---- INTRO PAGE ---- */}
      <div className={isIntro ? "" : "hidden"}>
        <div className="journal-page rounded-2xl border border-black/10 text-center card-lift">
          <HeartSticker className="sticker mx-auto h-12 w-12" />
          <h2 className="mt-3 font-hand text-4xl font-bold text-ink">
            {t("introTitle")}
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-ink-soft">
            {t("introBody", { title })}
          </p>
        </div>
      </div>

      {/* ---- PROMPT PAGES ---- (kept mounted so values persist) */}
      {questions.map((q, i) => (
        <div key={q.id} className={!isIntro && !isSign && qIndex === i ? "" : "hidden"}>
          <div className="journal-page relative overflow-hidden rounded-2xl border border-black/10 card-lift">
            {/* placed stickers */}
            {(stickers[q.id] ?? []).map((nm, si) => {
              const S = byName[nm];
              const spot = SPOTS[si % SPOTS.length];
              return S ? (
                <span
                  key={si}
                  className="sticker pointer-events-none absolute h-9 w-9"
                  style={{
                    left: spot.left,
                    top: spot.top,
                    transform: `rotate(${spot.rot}deg)`,
                  }}
                >
                  <S className="h-full w-full" />
                </span>
              ) : null;
            })}

            <p className="font-hand text-3xl font-bold text-ink">
              {q.label}
              {q.required && (
                <span className="ml-2 align-middle text-xs text-rose">
                  {t("required")}
                </span>
              )}
            </p>

            <textarea
              name={`q_${q.id}`}
              rows={4}
              required={q.required}
              placeholder={t("writeHere")}
              className="mt-3 w-full resize-none rounded-xl border border-black/15 bg-white/70 px-4 py-2.5 font-hand text-2xl text-ink outline-none focus:border-ink/40"
            />

            {/* photo preview */}
            {photos[q.id] && (
              <div className="mt-3 inline-block rotate-[-3deg] bg-white p-1.5 pb-4 card-lift">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photos[q.id]} alt="" className="h-28 w-28 object-cover" />
              </div>
            )}

            {/* quote */}
            <div className="mt-3 flex items-center gap-2">
              <span className="font-hand text-3xl text-ink-soft">❝</span>
              <input
                name={`quote_${q.id}`}
                maxLength={120}
                placeholder={t("quotePlaceholder")}
                className="flex-1 rounded-xl border border-black/15 bg-white/70 px-3 py-2 font-hand text-xl italic text-ink outline-none focus:border-ink/40"
              />
            </div>

            {/* hidden sticker payload */}
            <input
              type="hidden"
              name={`stickers_${q.id}`}
              value={(stickers[q.id] ?? []).join(",")}
            />

            {/* toolbar */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <label className="card-lift cursor-pointer rounded-full bg-paper-2 px-3 py-1.5 text-sm font-medium text-ink hover:bg-ink hover:text-paper-2">
                {t("addPhoto")}
                <input
                  type="file"
                  name={`photo_${q.id}`}
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f)
                      setPhotos((prev) => ({
                        ...prev,
                        [q.id]: URL.createObjectURL(f),
                      }));
                  }}
                />
              </label>
              <button
                type="button"
                onClick={() => setTrayOpen((o) => !o)}
                className="card-lift flex items-center gap-1.5 rounded-full bg-paper-2 px-3 py-1.5 text-sm font-medium text-ink hover:bg-ink hover:text-paper-2"
              >
                <StarSticker className="h-4 w-4" />
                {t("addSticker")}
              </button>
              {(stickers[q.id]?.length ?? 0) > 0 && (
                <button
                  type="button"
                  onClick={() => clearStickers(q.id)}
                  className="rounded-full border border-black/15 px-3 py-1.5 text-sm text-ink-soft hover:text-rose"
                >
                  ✕
                </button>
              )}
            </div>

            {/* sticker tray */}
            {trayOpen && (
              <div className="mt-2 flex flex-wrap gap-2 rounded-xl border border-dashed border-black/20 bg-white/60 p-2">
                {STICKERS.map(({ name, Comp }) => (
                  <button
                    key={name}
                    type="button"
                    aria-label={name}
                    onClick={() => addSticker(q.id, name)}
                    className="rounded-lg p-1 hover:bg-ink/5"
                  >
                    <Comp className="h-8 w-8" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}

      {/* ---- SIGN PAGE ---- */}
      <div className={isSign ? "" : "hidden"}>
        <div className="journal-page rounded-2xl border border-black/10 text-center card-lift">
          <h2 className="font-hand text-4xl font-bold text-ink">
            {t("signTitle")}
          </h2>
          <p className="mt-2 text-ink-soft">{t("signBody")}</p>
          <input
            name="signer_name"
            required={isSign}
            maxLength={80}
            placeholder={t("namePlaceholder")}
            className="mx-auto mt-4 block w-full max-w-xs rounded-xl border border-black/15 bg-white px-4 py-3 text-center font-hand text-3xl text-ink outline-none focus:border-ink/40"
          />
          {state.error && (
            <p className="mt-2 text-sm text-rose">
              {t(state.error === "name" ? "errName" : "errSubmit")}
            </p>
          )}
        </div>
      </div>

      {/* ---- NAV ---- */}
      <div className="mt-5 flex items-center justify-between">
        <button
          type="button"
          onClick={goBack}
          disabled={isIntro}
          className="rounded-full border border-black/15 px-5 py-2.5 text-ink-soft hover:text-ink disabled:opacity-0"
        >
          ‹ {t("back")}
        </button>

        {isIntro ? (
          <button
            type="button"
            onClick={goNext}
            className="card-lift rounded-full bg-ink px-6 py-3 font-hand text-xl font-bold text-paper-2 transition-transform hover:scale-105"
          >
            {t("start")} ›
          </button>
        ) : isSign ? (
          <button
            type="submit"
            disabled={pending}
            className="card-lift inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-hand text-xl font-bold text-paper-2 transition-transform hover:scale-105 disabled:opacity-60"
          >
            {pending ? t("submitting") : t("finish")}
            <HeartSticker className="h-6 w-6" />
          </button>
        ) : (
          <button
            type="button"
            onClick={goNext}
            className="card-lift rounded-full bg-ink px-6 py-3 font-hand text-xl font-bold text-paper-2 transition-transform hover:scale-105"
          >
            {t("next")} ›
          </button>
        )}
      </div>
    </form>
  );
}
