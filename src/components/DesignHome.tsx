"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import PublicNav from "@/components/PublicNav";
import { THEMES, DECO } from "@/lib/landingThemes";

export default function DesignHome() {
  const t = useTranslations("Landing");
  const [selected, setSelected] = useState(0);

  const theme = THEMES[selected];
  const phoneVars = {
    "--bg": theme.phone.bg,
    "--pink": theme.phone.ink,
    "--sub-c": theme.phone.sub,
    "--chip-bg": theme.phone.chip,
    "--btn-bg": theme.phone.btnBg,
    "--btn-ink": theme.phone.btnInk,
    "--accent": theme.phone.accent,
    background: theme.phone.bg,
  } as React.CSSProperties;

  return (
    <>
      <PublicNav />

      {/* HERO */}
      <section className="hero">
        <div className="hero-copy">
          <div className="script-lead">
            {t("eyebrow")} <span>♡</span>
          </div>
          <h1>
            {t("heroTitle")}
            <span className="underline-stroke" />
          </h1>
          <p className="sub">{t("heroSub")}</p>
          <div className="features">
            <div className="feature">
              <div className="feature-icon rose">☺</div>
              <b>{t("f1t")}</b>
              <span>{t("f1d")}</span>
            </div>
            <div className="feature">
              <div className="feature-icon sage">✎</div>
              <b>{t("f2t")}</b>
              <span>{t("f2d")}</span>
            </div>
            <div className="feature">
              <div className="feature-icon gold">❦</div>
              <b>{t("f3t")}</b>
              <span>{t("f3d")}</span>
            </div>
          </div>
          <Link href="/login" className="cta">
            {t("createCta")} <span>→</span>
          </Link>
        </div>

        <div className="book-scene">
          <div className="book-cover" />
          <div className="book-pagestack" />
          <div className="book-ribbon" />
          <div className="book-pages">
            <div className="page page-left">
              <div className="script small">{t("bookBelongs")}</div>
              <div className="script owner-name">
                Maya <span>♡</span>
              </div>
              <figure className="polaroid">
                <span className="tape" />
                <div
                  className="photo"
                  style={{
                    backgroundImage: "url(/design/maya.png)",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <figcaption>♥</figcaption>
              </figure>
              <div className="gutter gutter-right" />
            </div>
            <div className="page page-right">
              <span className="washi" />
              <div className="script quote">{t("heroNote")}</div>
              <div className="heart-accent">♡</div>
              <div className="sticky-note">
                <div className="script">{t("heroSticky")}</div>
                <span>♡</span>
              </div>
              <span className="leaf">❧</span>
              <div className="gutter gutter-left" />
            </div>
          </div>
        </div>
      </section>

      {/* TEMPLATE PICKER */}
      <section className="templates">
        <h2>
          {t("templatesHeading")} <span className="sparkle">✧</span>
        </h2>
        <p className="templates-sub">
          {t("templatesSub")} <span className="rose-text">♡</span>
        </p>

        <div className="picker-layout">
          <aside className="preview-col">
            <div className="phone">
              <div className="phone-screen" style={phoneVars}>
                <div className="statusbar">
                  <span>9:41</span>
                  <span className="notch" />
                  <span className="sig">▮▮ ⌔ ▊</span>
                </div>
                <div className="phone-body">
                  <div className="phone-title">
                    Let&apos;s create something beautiful{" "}
                    <span className="accent">♡</span>
                  </div>
                  <div className="phone-sub">Choose a theme for</div>
                  <div className="script phone-name accent">
                    Maya&apos;s Autograph Book
                  </div>
                  <figure className="polaroid phone-polaroid">
                    <span className="tape" />
                    <div
                      className="photo"
                      style={{
                        backgroundImage: "url(/design/maya.png)",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                  </figure>
                  <ul className="phone-feats">
                    <li>
                      <span className="chip">?</span> Answer fun questions
                    </li>
                    <li>
                      <span className="chip">▣</span> Share photos, quotes &amp;
                      more
                    </li>
                    <li>
                      <span className="chip">✎</span> Leave your best wishes
                    </li>
                  </ul>
                  <button className="phone-cta">Choose a Template</button>
                  <div className="phone-skip">I&apos;ll decide later</div>
                </div>
              </div>
            </div>
            <div className="whats-inside">
              <h3>What&apos;s inside?</h3>
              <div className="inside-grid">
                <div>
                  <span className="icon">?</span>
                  <b>Questions</b>
                  <small>Fun &amp; thoughtful questions</small>
                </div>
                <div>
                  <span className="icon">▣</span>
                  <b>Photos</b>
                  <small>Add your favorite moments</small>
                </div>
                <div>
                  <span className="icon">✻</span>
                  <b>Quotes</b>
                  <small>Inspire with your favorite words</small>
                </div>
                <div>
                  <span className="icon">▤</span>
                  <b>Posters</b>
                  <small>Creative posters &amp; designs</small>
                </div>
                <div>
                  <span className="icon">♡</span>
                  <b>Best Wishes</b>
                  <small>Leave your kind messages</small>
                </div>
                <div>
                  <span className="icon">✎</span>
                  <b>Doodles</b>
                  <small>Draw, doodle &amp; express</small>
                </div>
              </div>
            </div>
          </aside>

          <div className="grid-col">
            <div className="template-grid">
              {THEMES.map((th, i) => (
                <div
                  key={th.id}
                  className={`template-card${i === selected ? " selected" : ""}`}
                  onClick={() => setSelected(i)}
                >
                  <div className="cover" style={{ background: th.cover }}>
                    {(DECO[th.id] || []).map(([txt, css], k) => (
                      <div
                        key={k}
                        className="deco"
                        style={cssStringToObject(css)}
                      >
                        {txt}
                      </div>
                    ))}
                    <div className="check">{i === selected ? "✓" : ""}</div>
                    <div
                      className="cover-text"
                      style={{ color: th.ink, whiteSpace: "pre-line" }}
                    >
                      {th.coverText}
                    </div>
                    <div className="cover-heart" style={{ color: th.glyphColor }}>
                      ♡
                    </div>
                  </div>
                  <div className="card-meta">
                    <b>{th.name}</b>
                    <div>{th.desc}</div>
                  </div>
                  <div className="dots">
                    {th.dots.map((d, k) => (
                      <span key={k} style={{ background: d }} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="start-bar">
              <div>
                <b>
                  {t("startTitle")} <span className="rose-text">♡</span>
                </b>
                <small>{t("startSub")}</small>
              </div>
              <Link href="/login" className="dark-cta">
                {t("startBtn")} <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <footer className="trust">
        <div className="trust-lead">
          <div className="lock">🔒</div>
          <div>
            <b>{t("safetyTitle")}</b>
            <small>{t("safetySub")}</small>
          </div>
        </div>
        <span>🛡 {t("safe1")}</span>
        <span>☺ {t("safe2")}</span>
        <span>⬇ {t("safe3")}</span>
        <span className="script made-with">
          {t("madeWith")} ♡
        </span>
      </footer>
    </>
  );
}

// Convert an inline CSS string (from the design DECO data) to a style object.
function cssStringToObject(css: string): React.CSSProperties {
  const out: Record<string, string> = {};
  for (const decl of css.split(";")) {
    const idx = decl.indexOf(":");
    if (idx === -1) continue;
    const prop = decl.slice(0, idx).trim();
    const val = decl.slice(idx + 1).trim();
    if (!prop) continue;
    const camel = prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    out[camel] = val;
  }
  return out as React.CSSProperties;
}
