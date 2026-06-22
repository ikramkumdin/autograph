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
    <details className="mt-4 rounded-2xl border border-dashed border-black/25 bg-paper-2/60 p-4">
      <summary className="cursor-pointer font-hand text-2xl font-bold text-ink">
        + {t("qNew")}
      </summary>
      <form
        action={addQuestion.bind(null, locale, bookId, defaultLocale)}
        className="mt-4 flex flex-col gap-3"
      >
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-ink-soft">
            {t("qPrompt")}
          </label>
          <input
            name="prompt"
            required
            maxLength={200}
            className="rounded-xl border border-black/15 bg-white px-4 py-2.5 text-ink outline-none focus:border-ink/40"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-ink-soft">
              {t("qType")}
            </label>
            <select
              name="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="rounded-xl border border-black/15 bg-white px-3 py-2.5 text-ink outline-none focus:border-ink/40"
            >
              {TYPES.map((ty) => (
                <option key={ty.value} value={ty.value}>
                  {t(ty.key)}
                </option>
              ))}
            </select>
          </div>
          <label className="mt-6 flex items-center gap-2 text-sm text-ink">
            <input type="checkbox" name="required" className="h-4 w-4" />
            {t("qRequired")}
          </label>
        </div>

        {type === "choice" && (
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-ink-soft">
              {t("qOptions")}
            </label>
            <textarea
              name="options"
              rows={3}
              className="rounded-xl border border-black/15 bg-white px-4 py-2.5 text-ink outline-none focus:border-ink/40"
            />
          </div>
        )}

        <button className="card-lift mt-1 self-start rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper-2">
          {t("qAdd")}
        </button>
      </form>
    </details>
  );
}
