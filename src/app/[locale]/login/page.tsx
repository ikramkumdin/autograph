import { use } from "react";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import PublicNav from "@/components/PublicNav";
import LoginForm from "./LoginForm";

export default function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("Auth");

  return (
    <>
      <PublicNav />
      <main className="page-bg auth-wrap">
        <div className="book-mark">
          <span />
        </div>
        <h1>{t("title")}</h1>
        <div className="script-sub" style={{ marginTop: 8 }}>
          {t("subtitle")} ♡
        </div>
        <LoginForm locale={locale} />
      </main>
    </>
  );
}
