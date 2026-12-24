"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import PublicNav from "@/components/PublicNav";
import { THEMES } from "@/lib/landingThemes";
import { BOOK_LOOKS, PHOTOS, saveCover, useStoredCover } from "@/lib/bookLook";
import { ClosedBook, OpenBook, Photo } from "@/components/landing/RealBook";

export default function DesignHome() {
  const t = useTranslations("Landing");
  const h = useTranslations("Home");
  const tn = useTranslations("ThemeName");
  const td = useTranslations("ThemeDesc");
  // The cover picked last time on this device, kept across visits.
  const selected = useStoredCover() ?? 0;
  const pick = (i: number) => saveCover(i);

  const look = BOOK_LOOKS[selected];
  const themeId = THEMES[selected].id;

  const sample = {
    belongs: t("bookBelongs"),
    owner: h("owner"),
    aboutTitle: h("aboutTitle"),
    about: h("about"),
    caption: h("caption"),
    friendName: h("friendName"),
    rows: [
      { q: h("q1"), a: h("a1") },
      { q: h("q2"), a: h("a2") },
      { q: h("q3"), a: h("a3") },
    ],
    wish: h("wish"),
    ownerPhoto: h("ownerPhoto"),
    friendPhoto: h("friendPhoto"),
  };

  const inside = [
    ["wiQuestions", "wiQuestionsD"],
    ["wiPhotos", "wiPhotosD"],
    ["wiQuotes", "wiQuotesD"],
    ["wiPosters", "wiPostersD"],
    ["wiWishes", "wiWishesD"],
    ["wiDoodles", "wiDoodlesD"],
  ] as const;

  return (
    <div className="lx">
      <PublicNav />

      {/* A real photo first */}
      <section className="lx-hero">
        <Photo src={PHOTOS.hero} label={h("heroPhoto")} className="lx-hero-photo" />
        <div className="lx-hero-shade" />
        <div className="lx-hero-copy">
          <h1>{h("heroTitle")}</h1>
          <p>{t("description")}</p>
          <div className="lx-actions">
            <Link href={{ pathname: "/login", query: { theme: themeId } }} className="lx-btn">
              {t("createCta")}
            </Link>
            <a href="#covers" className="lx-btn lx-btn-ghost">
              {h("ctaSee")}
            </a>
          </div>
        </div>
      </section>

      {/* The book, open on the table */}
      <section className="lx-book">
        <div className="lx-head">
          <h2>{h("bookHeading")}</h2>
          <p>{h("bookSub")}</p>
        </div>
        <OpenBook
          look={look}
          text={sample}
          ownerPhoto={PHOTOS.owner}
          friendPhoto={PHOTOS.friend}
        />
      </section>

      {/* Covers: they change the book, nothing else */}
      <section className="lx-covers" id="covers">
        <div className="lx-head">
          <h2>{h("coversHeading")}</h2>
          <p>{h("coversSub")}</p>
        </div>
        <div className="lx-cover-grid" role="radiogroup" aria-label={h("coversHeading")}>
          {THEMES.map((th, i) => (
            <button
              key={th.id}
              type="button"
              role="radio"
              aria-checked={i === selected}
              className={`lx-cover${i === selected ? " is-on" : ""}`}
              onClick={() => pick(i)}
            >
              <ClosedBook look={BOOK_LOOKS[i]} title={h("coverWord")} />
              <span className="lx-cover-name">
                {tn(th.id)}
                {i === selected && <span className="lx-chosen"> · {h("chosen")}</span>}
              </span>
              <span className="lx-cover-desc">{td(th.id)}</span>
            </button>
          ))}
        </div>
        <div className="lx-start">
          <Link href={{ pathname: "/login", query: { theme: themeId } }} className="lx-btn">
            {h("startWith", { name: tn(themeId) })}
          </Link>
          <Link href="/login" className="lx-link">
            {h("later")}
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="lx-how">
        <div className="lx-head">
          <h2>{t("howItWorks")}</h2>
        </div>
        <ol className="lx-steps">
          {(["step1", "step2", "step3", "step4"] as const).map((k, i) => (
            <li key={k}>
              <span className="lx-step-n">{i + 1}</span>
              <span>{t(k)}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* What friends can leave */}
      <section className="lx-inside">
        <div className="lx-head">
          <h2>{h("insideHeading")}</h2>
        </div>
        <ul className="lx-inside-grid">
          {inside.map(([title, desc]) => (
            <li key={title}>
              <b>{t(title)}</b>
              <span>{t(desc)}</span>
            </li>
          ))}
        </ul>
      </section>

      <footer className="lx-foot">
        <div>
          <b>{t("safetyTitle")}</b>
          <span>{t("safetySub")}</span>
        </div>
        <ul>
          <li>{t("safe1")}</li>
          <li>{t("safe2")}</li>
          <li>{t("safe3")}</li>
        </ul>
      </footer>
    </div>
  );
}
