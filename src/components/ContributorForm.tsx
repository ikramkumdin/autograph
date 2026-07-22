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
  RainbowSticker,
  PeaceSticker,
} from "@/components/Stickers";

const STICKERS = [
  { name: "star", Comp: StarSticker },
  { name: "heart", Comp: HeartSticker },
  { name: "flower", Comp: FlowerSticker },
  { name: "smiley", Comp: SmileySticker },
  { name: "rainbow", Comp: RainbowSticker },
  { name: "peace", Comp: PeaceSticker },
] as const;

type Extra = "photo" | "quote" | "poster" | "wishes" | "doodle";

export default function ContributorForm({
  bookId,
  inviteId,
  locale,
  questions,
}: {
  bookId: string;
  inviteId: string | null;
  locale: string;
  questions: SignQuestion[];
}) {
  const t = useTranslations("Sign");
  const [state, action, pending] = useActionState<SignState, FormData>(
    submitEntry.bind(null, bookId, inviteId, locale),
    {},
  );
  const [open, setOpen] = useState<Record<Extra, boolean>>({
    photo: false,
    quote: false,
    poster: false,
    wishes: false,
    doodle: false,
  });
  const [photo, setPhoto] = useState<string>();
  const [poster, setPoster] = useState<string>();
  const [stickers, setStickers] = useState<string[]>([]);

  if (state.sent) {
    return (
      <div className="card" style={{ padding: "44px 40px", textAlign: "center" }}>
        <div style={{ fontSize: 40 }}>♡</div>
        <div className="script" style={{ fontSize: 34, marginTop: 8 }}>
          {t("sentTitle")}
        </div>
        <p
          style={{
            fontSize: 14.5,
            lineHeight: 1.7,
            color: "var(--ink-mute)",
            marginTop: 12,
          }}
        >
          {t("sentBody")}
        </p>
      </div>
    );
  }

  const toggle = (k: Extra) => setOpen((o) => ({ ...o, [k]: !o[k] }));

  const ADD_MORE: { key: Extra; glyph: string; label: string }[] = [
    { key: "photo", glyph: "▣", label: t("photo") },
    { key: "quote", glyph: "66", label: t("quote") },
    { key: "poster", glyph: "▤", label: t("poster") },
    { key: "wishes", glyph: "✩", label: t("wishes") },
    { key: "doodle", glyph: "✎", label: t("doodle") },
  ];

  return (
    <form
      className="card"
      action={action}
      style={{ padding: "30px 32px", alignSelf: "start" }}
    >
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 23,
          fontWeight: 600,
        }}
      >
        {t("addYourMessage")}
      </h2>

      {/* name */}
      <div style={{ marginTop: 20 }}>
        <div className="label">{t("nameLabel")}</div>
        <input
          className="input"
          name="signer_name"
          required
          maxLength={80}
          placeholder={t("namePlaceholder")}
        />
      </div>

      {/* questions */}
      {questions.map((q) => (
        <div key={q.id} style={{ marginTop: 22 }}>
          <div
            style={{
              fontSize: 14.5,
              fontWeight: 500,
              color: "var(--ink-soft)",
              lineHeight: 1.5,
              marginBottom: 10,
            }}
          >
            {q.label}
            {q.required && (
              <span style={{ color: "var(--rose)" }}> *</span>
            )}
          </div>
          {q.type === "choice" && q.options?.length ? (
            <select className="input" name={`q_${q.id}`} required={q.required}>
              <option value="">{t("chooseOne")}</option>
              {q.options.map((o, i) => (
                <option key={i} value={o}>
                  {o}
                </option>
              ))}
            </select>
          ) : q.type === "date" ? (
            <input
              className="input"
              type="date"
              name={`q_${q.id}`}
              required={q.required}
            />
          ) : q.type === "long_text" ? (
            <textarea
              className="input"
              name={`q_${q.id}`}
              rows={4}
              required={q.required}
              placeholder={t("writeAnswer")}
            />
          ) : (
            <input
              className="input"
              name={`q_${q.id}`}
              required={q.required}
              placeholder={t("writeAnswer")}
            />
          )}
        </div>
      ))}

      {/* add more */}
      <div className="label" style={{ fontSize: 11.5, marginTop: 24 }}>
        {t("addMore")}
      </div>
      <div style={{ display: "flex", gap: 18, marginTop: 12, flexWrap: "wrap" }}>
        {ADD_MORE.map((m) => (
          <div
            key={m.key}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}
          >
            <button
              type="button"
              onClick={() => toggle(m.key)}
              className="icon-btn"
              aria-pressed={open[m.key]}
              style={{
                width: 48,
                height: 48,
                fontSize: m.glyph === "66" ? 14 : 16,
                fontFamily: m.glyph === "66" ? "var(--font-display)" : undefined,
                fontWeight: m.glyph === "66" ? 600 : undefined,
                ...(open[m.key]
                  ? { background: "var(--rose)", color: "#fff", borderColor: "var(--rose)" }
                  : {}),
              }}
            >
              {m.glyph}
            </button>
            <span style={{ fontSize: 10.5, color: "var(--ink-faint)" }}>
              {m.label}
            </span>
          </div>
        ))}
      </div>

      {/* revealed extras */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 16 }}>
        {open.photo && (
          <div>
            <div className="label">{t("photo")}</div>
            <input
              type="file"
              name="photo_photo"
              accept="image/*"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setPhoto(URL.createObjectURL(f));
              }}
            />
            {photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photo}
                alt=""
                style={{ marginTop: 10, width: 96, height: 96, objectFit: "cover", borderRadius: 8 }}
              />
            )}
          </div>
        )}
        {open.quote && (
          <div>
            <div className="label">{t("quote")}</div>
            <input className="input" name="quote_quote" maxLength={160} placeholder={t("quotePlaceholder")} />
          </div>
        )}
        {open.poster && (
          <div>
            <div className="label">{t("poster")}</div>
            <input
              type="file"
              name="photo_poster"
              accept="image/*"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setPoster(URL.createObjectURL(f));
              }}
            />
            {poster && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={poster}
                alt=""
                style={{ marginTop: 10, width: 96, height: 96, objectFit: "cover", borderRadius: 8 }}
              />
            )}
          </div>
        )}
        {open.wishes && (
          <div>
            <div className="label">{t("wishes")}</div>
            <textarea className="input" name="quote_wishes" rows={3} placeholder={t("writeAnswer")} />
          </div>
        )}
        {open.doodle && (
          <div>
            <div className="label">{t("doodle")}</div>
            <input type="hidden" name="stickers_doodle" value={stickers.join(",")} />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {STICKERS.map(({ name, Comp }) => {
                const active = stickers.includes(name);
                return (
                  <button
                    key={name}
                    type="button"
                    aria-label={name}
                    aria-pressed={active}
                    onClick={() =>
                      setStickers((prev) =>
                        prev.includes(name)
                          ? prev.filter((n) => n !== name)
                          : [...prev, name],
                      )
                    }
                    className="icon-btn"
                    style={{
                      width: 42,
                      height: 42,
                      padding: 6,
                      ...(active ? { borderColor: "var(--rose)", background: "var(--rose-tint)" } : {}),
                    }}
                  >
                    <Comp className="h-full w-full" />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {state.error && (
        <p style={{ color: "var(--rose)", fontSize: 13, marginTop: 14 }}>
          {t(state.error === "name" ? "errName" : "errSubmit")}
        </p>
      )}

      <button
        className="btn-rose"
        type="submit"
        disabled={pending}
        style={{ width: "100%", marginTop: 28, border: "none", cursor: "pointer", opacity: pending ? 0.6 : 1 }}
      >
        {pending ? t("submitting") : `${t("submit")} ♡`}
      </button>
    </form>
  );
}
