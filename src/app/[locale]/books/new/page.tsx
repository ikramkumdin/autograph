import { getTranslations, setRequestLocale } from "next-intl/server";
import AppNav from "@/components/AppNav";
import BookThemePicker from "@/components/BookThemePicker";
import { requireUser } from "@/lib/auth";
import { getOwnerAvatar } from "@/lib/avatar";
import { createBook } from "../actions";

export default async function NewBookPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser(locale);
  const avatarUrl = await getOwnerAvatar(user.id);
  const t = await getTranslations("NewBook");

  return (
    <>
      <AppNav locale={locale} avatarUrl={avatarUrl} />
      <main
        className="page-bg"
        style={{
          padding: "36px 48px 120px",
          display: "flex",
          flexDirection: "column",
          gap: 28,
        }}
      >
        <form
          action={createBook.bind(null, locale)}
          style={{ display: "flex", flexDirection: "column", gap: 28 }}
        >
          <section
            style={{
              display: "flex",
              gap: 24,
              alignItems: "flex-end",
              flexWrap: "wrap",
            }}
          >
            <div style={{ flex: "1 1 320px" }}>
              <div className="label">{t("nameLabel")}</div>
              <input
                className="title-input"
                name="title"
                required
                maxLength={80}
                placeholder={t("namePlaceholder")}
                style={{ width: "100%", boxSizing: "border-box" }}
              />
            </div>
            <div>
              <div className="label">{t("langLabel")}</div>
              <select
                name="locale"
                defaultValue={locale}
                className="input"
                style={{ width: "auto", minWidth: 150 }}
              >
                <option value="en">English</option>
                <option value="am">አማርኛ</option>
              </select>
            </div>
          </section>

          <section>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 34,
                fontWeight: 600,
              }}
            >
              {t("themeHeading")}
            </h1>
            <p
              className="templates-sub"
              style={{ margin: "6px 0 22px", textAlign: "left" }}
            >
              {t("themeSub")}
            </p>
            <BookThemePicker />
          </section>

          <div
            style={{
              position: "sticky",
              bottom: 24,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <button className="btn-dark" type="submit">
              {t("start")} <span>→</span>
            </button>
          </div>
        </form>
      </main>
    </>
  );
}
