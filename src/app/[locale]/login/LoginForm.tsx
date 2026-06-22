"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { sendMagicLink, type LoginState } from "./actions";

export default function LoginForm({ locale }: { locale: string }) {
  const t = useTranslations("Auth");
  const [state, action, pending] = useActionState<LoginState, FormData>(
    sendMagicLink.bind(null, locale),
    {},
  );

  if (state.sent) {
    return (
      <div className="rounded-2xl border border-black/10 bg-paper-2 p-6 text-center card-lift">
        <p className="font-hand text-3xl text-ink">{t("sentTitle")}</p>
        <p className="mt-2 text-ink-soft">
          {t("sentBody", { email: state.email ?? "" })}
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-3">
      <label htmlFor="email" className="text-sm font-medium text-ink-soft">
        {t("emailLabel")}
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder={t("emailPlaceholder")}
        className="rounded-xl border border-black/15 bg-paper-2 px-4 py-3 text-ink outline-none focus:border-ink/40"
      />
      {state.error && (
        <p className="text-sm text-rose">{t(state.error)}</p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="card-lift mt-1 inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 font-hand text-xl font-bold text-paper-2 transition-transform hover:scale-105 disabled:opacity-60"
      >
        {pending ? t("sending") : t("send")}
      </button>
    </form>
  );
}
