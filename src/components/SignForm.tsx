"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { submitEntry, type SignState } from "@/lib/sign-actions";
import { HeartSticker, StarSticker } from "@/components/Stickers";

export type SignQuestion = {
  id: string;
  label: string;
  type: "text" | "long_text" | "date" | "choice";
  required: boolean;
  options?: string[];
};

export default function SignForm({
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

  return (
    <form
      action={action}
      className="flex flex-col gap-5 rounded-2xl border border-black/10 bg-paper-2 p-6 card-lift"
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="signer_name" className="font-hand text-2xl text-ink">
          {t("nameLabel")}
        </label>
        <input
          id="signer_name"
          name="signer_name"
          required
          maxLength={80}
          placeholder={t("namePlaceholder")}
          className="rounded-xl border border-black/15 bg-white px-4 py-2.5 text-ink outline-none focus:border-ink/40"
        />
      </div>

      {questions.map((q) => (
        <div key={q.id} className="flex flex-col gap-1.5">
          <label htmlFor={`q_${q.id}`} className="font-hand text-2xl text-ink">
            {q.label}
            {q.required && (
              <span className="ml-2 align-middle text-xs text-rose">
                {t("required")}
              </span>
            )}
          </label>

          {q.type === "long_text" ? (
            <textarea
              id={`q_${q.id}`}
              name={`q_${q.id}`}
              rows={3}
              required={q.required}
              className="rounded-xl border border-black/15 bg-white px-4 py-2.5 text-ink outline-none focus:border-ink/40"
            />
          ) : q.type === "date" ? (
            <input
              id={`q_${q.id}`}
              name={`q_${q.id}`}
              type="date"
              required={q.required}
              className="rounded-xl border border-black/15 bg-white px-4 py-2.5 text-ink outline-none focus:border-ink/40"
            />
          ) : q.type === "choice" && q.options?.length ? (
            <div className="flex flex-col gap-1.5">
              {q.options.map((opt, i) => (
                <label key={i} className="flex items-center gap-2 text-ink">
                  <input
                    type="radio"
                    name={`q_${q.id}`}
                    value={opt}
                    required={q.required}
                    className="h-4 w-4"
                  />
                  {opt}
                </label>
              ))}
            </div>
          ) : (
            <input
              id={`q_${q.id}`}
              name={`q_${q.id}`}
              required={q.required}
              className="rounded-xl border border-black/15 bg-white px-4 py-2.5 text-ink outline-none focus:border-ink/40"
            />
          )}
        </div>
      ))}

      {state.error && (
        <p className="text-sm text-rose">
          {t(state.error === "name" ? "errName" : "errSubmit")}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="card-lift inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 font-hand text-2xl font-bold text-paper-2 transition-transform hover:scale-105 disabled:opacity-60"
      >
        {pending ? t("submitting") : t("submit")}
        <HeartSticker className="h-6 w-6" />
      </button>
    </form>
  );
}
