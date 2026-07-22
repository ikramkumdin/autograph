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
      <>
        <div className="card auth-card sent">
          <span className="tape" />
          <div className="envelope">
            <span>♡</span>
          </div>
          <div className="script" style={{ fontSize: 34 }}>
            {t("sentTitle")}
          </div>
          <div
            style={{
              fontSize: 14.5,
              lineHeight: 1.7,
              color: "var(--ink-mute)",
              marginTop: 12,
            }}
          >
            {t("sentBody", { email: state.email ?? "" })}
          </div>
        </div>
        <div className="auth-footnote">{t("footnote")}</div>
      </>
    );
  }

  return (
    <>
      <form className="card auth-card" action={action}>
        <div className="label">{t("emailLabel")}</div>
        <input
          className="input"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder={t("emailPlaceholder")}
        />
        {state.error && (
          <div style={{ color: "var(--rose)", fontSize: 13, marginTop: 10 }}>
            {t(state.error)}
          </div>
        )}
        <button
          className="btn-rose"
          type="submit"
          disabled={pending}
          style={{ width: "100%", marginTop: 22, opacity: pending ? 0.6 : 1 }}
        >
          {pending ? t("sending") : `${t("send")} →`}
        </button>
        <div
          style={{
            textAlign: "center",
            fontSize: 12,
            color: "var(--ink-faint)",
            marginTop: 18,
          }}
        >
          {t("newHere")}
        </div>
      </form>
      <div className="auth-footnote">{t("footnote")}</div>
    </>
  );
}
