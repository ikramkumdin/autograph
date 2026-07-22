"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { addInviteQuestion, deleteQuestion } from "@/app/[locale]/books/actions";

export type InviteQ = { id: string; label: string; typeLabel: string };

const TYPES = [
  { value: "text", key: "qTypeText" },
  { value: "long_text", key: "qTypeLong" },
  { value: "date", key: "qTypeDate" },
  { value: "choice", key: "qTypeChoice" },
] as const;

export default function InviteQuestions({
  locale,
  bookId,
  inviteId,
  defaultLocale,
  items: initial,
}: {
  locale: string;
  bookId: string;
  inviteId: string;
  defaultLocale: string;
  items: InviteQ[];
}) {
  const t = useTranslations("Editor");
  const [items, setItems] = useState<InviteQ[]>(initial);
  const [type, setType] = useState("text");
  const [, startTransition] = useTransition();

  function remove(id: string) {
    setItems((prev) => prev.filter((x) => x.id !== id));
    startTransition(() => void deleteQuestion(locale, bookId, id));
  }

  return (
    <div style={{ marginTop: 14 }}>
      {items.length > 0 && (
        <div className="q-rows" style={{ marginBottom: 12 }}>
          {items.map((q, i) => (
            <div key={q.id} className="q-row">
              <span className="num">{i + 1}.</span>
              <span className="q">{q.label}</span>
              <span className="spacer" />
              <span className="chip-tag">{q.typeLabel}</span>
              <button
                type="button"
                onClick={() => remove(q.id)}
                aria-label={t("qDelete")}
                title={t("qDelete")}
                className="icon-btn"
                style={{ width: 28, height: 28, fontSize: 11 }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      <details>
        <summary
          className="q-add"
          style={{ width: "100%", cursor: "pointer", listStyle: "none" }}
        >
          <span style={{ color: "var(--rose)", fontSize: 13 }}>▸</span> +{" "}
          {t("qNew")}
        </summary>
        <form
          action={addInviteQuestion.bind(null, locale, bookId, inviteId, defaultLocale)}
          className="card"
          style={{ marginTop: 12 }}
        >
          <div style={{ padding: "20px 22px", display: "grid", gap: 12 }}>
            <div>
              <div className="label">{t("qPrompt")}</div>
              <input name="prompt" required maxLength={200} className="input" />
            </div>
            <div
              style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: 16 }}
            >
              <div>
                <div className="label">{t("qType")}</div>
                <select
                  name="type"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="input"
                  style={{ minWidth: 160 }}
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
    </div>
  );
}
