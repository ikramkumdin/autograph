"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { saveIntro } from "@/app/[locale]/books/actions";
import { downscaleImage } from "@/lib/image";

export type IntroField = {
  id: string;
  label: string;
  type: "text" | "long_text" | "date" | "choice";
  required: boolean;
};

export default function IntroEditor({
  locale,
  bookId,
  fields,
  initialAnswers,
  initialPhoto,
}: {
  locale: string;
  bookId: string;
  fields: IntroField[];
  initialAnswers: Record<string, string>;
  initialPhoto?: string;
}) {
  const t = useTranslations("Editor");
  const c = useTranslations("Common");
  const [vals, setVals] = useState<Record<string, string>>(initialAnswers);
  const [photo, setPhoto] = useState<string | undefined>(initialPhoto);
  const fileRef = useRef<HTMLInputElement>(null);

  const set = (id: string, v: string) =>
    setVals((prev) => ({ ...prev, [id]: v }));

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    const small = await downscaleImage(f);
    // Put the compressed image back into the input so the form submits it.
    const dt = new DataTransfer();
    dt.items.add(small);
    if (fileRef.current) fileRef.current.files = dt.files;
    setPhoto(URL.createObjectURL(small));
  }

  // Positional roles (intro questions are seeded in a fixed order).
  const nameField = fields[0];
  const name = nameField ? (vals[nameField.id] ?? "") : "";
  const age = fields[1] ? (vals[fields[1].id] ?? "") : "";
  const about = fields[2] ? (vals[fields[2].id] ?? "") : "";
  const favorites = fields[3] ? (vals[fields[3].id] ?? "") : "";
  const motto = fields[4] ? (vals[fields[4].id] ?? "") : "";

  const optTag = (f: IntroField) =>
    !f.required ? <span className="opt"> ({t("optional")})</span> : null;

  function fieldControl(f: IntroField) {
    const value = vals[f.id] ?? "";
    if (f.type === "long_text") {
      return (
        <>
          <textarea
            className="input"
            name={`q_${f.id}`}
            rows={4}
            maxLength={400}
            value={value}
            onChange={(e) => set(f.id, e.target.value)}
          />
          <div
            style={{
              textAlign: "right",
              fontSize: 11,
              color: "#a5998a",
              marginTop: 5,
            }}
          >
            {value.length}/400
          </div>
        </>
      );
    }
    return (
      <input
        className="input"
        name={`q_${f.id}`}
        value={value}
        onChange={(e) => set(f.id, e.target.value)}
      />
    );
  }

  return (
    <>
      <section>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 6,
          }}
        >
          <Link
            href={`/books/${bookId}`}
            style={{ fontSize: 15, color: "var(--ink-faint)" }}
          >
            ←
          </Link>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 30,
              fontWeight: 600,
            }}
          >
            {t("introEditTitle")}
          </h1>
        </div>
        <div
          className="script-sub"
          style={{ fontSize: 21, marginBottom: 24 }}
        >
          {t("introHint")} ♡
        </div>

        <form
          className="card"
          action={saveIntro.bind(null, locale, bookId)}
          style={{
            padding: "32px 36px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {/* photo */}
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ position: "relative", width: 76, height: 76, flex: "none" }}>
              <div
                className="avatar"
                style={{
                  width: 76,
                  height: 76,
                  borderWidth: 2,
                  ...(photo
                    ? {
                        backgroundImage: `url(${photo})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }
                    : {}),
                }}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                style={{
                  position: "absolute",
                  right: -2,
                  bottom: -2,
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  background: "var(--rose)",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  border: "2px solid #fff",
                  cursor: "pointer",
                }}
                aria-label={t("uploadNew")}
              >
                ✎
              </button>
            </div>
            <div
              style={{ fontSize: 13, color: "var(--ink-faint)", lineHeight: 1.6 }}
            >
              {t("photoHint")}
              <br />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                style={{
                  borderBottom: "1px dashed var(--rose)",
                  color: "var(--rose)",
                  cursor: "pointer",
                }}
              >
                {t("uploadNew")}
              </button>
            </div>
            <input
              ref={fileRef}
              type="file"
              name="photo"
              accept="image/*"
              onChange={onFile}
              style={{ display: "none" }}
            />
          </div>

          {/* name + age */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 160px",
              gap: 18,
            }}
          >
            {nameField && (
              <div>
                <div className="label">
                  {nameField.label}
                  {optTag(nameField)}
                </div>
                {fieldControl(nameField)}
                <input type="hidden" name="name" value={name} />
              </div>
            )}
            {fields[1] && (
              <div>
                <div className="label">
                  {fields[1].label}
                  {optTag(fields[1])}
                </div>
                {fieldControl(fields[1])}
              </div>
            )}
          </div>

          {/* remaining fields */}
          {fields.slice(2).map((f) => (
            <div key={f.id}>
              <div className="label">
                {f.label}
                {optTag(f)}
              </div>
              {fieldControl(f)}
            </div>
          ))}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              marginTop: 6,
            }}
          >
            <button
              className="btn-rose"
              type="submit"
              style={{ border: "none", cursor: "pointer" }}
            >
              {t("saveChanges")}
            </button>
            <Link className="btn-outline" href={`/books/${bookId}`}>
              {c("cancel")}
            </Link>
          </div>
        </form>
      </section>

      {/* live preview */}
      <aside style={{ position: "sticky", top: 24 }}>
        <div
          className="label"
          style={{ textAlign: "center", marginBottom: 12 }}
        >
          {t("livePreview")}
        </div>
        <div className="page-preview">
          <div className="script" style={{ fontSize: 22, color: "#6b5f4c" }}>
            {t("belongsTo")}
          </div>
          <div
            className="script"
            style={{
              fontSize: 44,
              fontWeight: 600,
              color: "var(--rose)",
              marginTop: -2,
            }}
          >
            {name || "…"} <span style={{ fontSize: 26 }}>♡</span>
          </div>
          <div
            style={{
              display: "flex",
              gap: 18,
              alignItems: "flex-start",
              marginTop: 18,
            }}
          >
            <figure
              className="polaroid"
              style={{ position: "static", width: 120, padding: "8px 8px 26px", flex: "none" }}
            >
              <span
                className="tape"
                style={{ marginLeft: -30, width: 60, height: 18 }}
              />
              <div
                className="photo"
                style={{
                  aspectRatio: "1",
                  ...(photo
                    ? {
                        backgroundImage: `url(${photo})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }
                    : {}),
                }}
              />
            </figure>
            {(age || favorites) && (
              <div
                className="script"
                style={{ fontSize: 18, lineHeight: 1.45, color: "var(--ink-soft)" }}
              >
                {age}
                {age && favorites ? " · " : ""}
                {favorites}
              </div>
            )}
          </div>
          {about && (
            <div
              className="script"
              style={{
                fontSize: 19,
                lineHeight: 1.55,
                color: "var(--ink-soft)",
                marginTop: 20,
              }}
            >
              {about}
            </div>
          )}
          {motto && (
            <div
              className="sticky-note"
              style={{
                position: "static",
                transform: "rotate(1.8deg)",
                marginTop: 22,
                width: "80%",
                padding: "14px 16px",
              }}
            >
              <div
                className="script"
                style={{ fontSize: 18, lineHeight: 1.4, color: "var(--rose-deep)" }}
              >
                “{motto}”
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
