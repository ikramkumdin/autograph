"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { addQuestion } from "@/app/[locale]/books/actions";

const TYPES = [
  { value: "text", key: "qTypeText" },
  { value: "long_text", key: "qTypeLong" },
  { value: "date", key: "qTypeDate" },
  { value: "choice", key: "qTypeChoice" },
] as const;

export default function QuestionBuilder({
  locale,
  bookId,
  defaultLocale,
}: {
  locale: string;
  bookId: string;
  defaultLocale: string;
}) {
  const t = useTranslations("Editor");
  const [type, setType] = useState<string>("text");

  return (
    <details style={{ marginBottom: 16 }}>
      <summary
        className="q-add"
        style={{ width: "100%", cursor: "pointer", listStyle: "none" }}
      >
        <span style={{ color: "var(--rose)", fontSize: 13 }}>▸</span> +{" "}
        {t("qNew")}
      </summary>
      <form
        action={addQuestion.bind(null, locale, bookId, defaultLocale)}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 14,
          marginTop: 14,
        }}
        className="card"
      >
        <div style={{ padding: "22px 24px", display: "grid", gap: 14 }}>
          <div>
            <div className="label">{t("qPrompt")}</div>
            <input name="prompt" required maxLength={200} className="input" />
          </div>

          <div
            style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: 18 }}
          >
            <div>
              <div className="label">{t("qType")}</div>
              <select
                name="type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="input"
                style={{ minWidth: 170 }}
              >
                {TYPES.map((ty) => (
                  <option key={ty.value} value={ty.value}>
                    {t(ty.key)}
                  </option>
                ))}
              </select>
            </div>
            <label
              style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, paddingBottom: 12 }}
            >
              <input type="checkbox" name="required" /> {t("qRequired")}
            </label>
          </div>

          {type === "choice" && (
            <div>
              <div className="label">{t("qOptions")}</div>
              <textarea name="options" rows={3} className="input" />
            </div>
          )}

          <button
            className="btn-rose"
            style={{ border: "none", cursor: "pointer", alignSelf: "flex-start" }}
          >
            {t("qAdd")}
          </button>
        </div>
      </form>
    </details>
  );
}
