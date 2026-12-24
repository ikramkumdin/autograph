"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import PublicNav from "@/components/PublicNav";
import { THEMES } from "@/lib/landingThemes";
import { BOOK_LOOKS, saveCover, useStoredCover } from "@/lib/bookLook";
import { ClosedBook, Heart, Pen, Polaroid, Signature, Spark, Star } from "@/components/landing/RealBook";

const P = (n: string) => `/photos/${n}.jpg`;

// Heart-shaped photo collage: 9 columns x 8 rows, "#" = a tile.
const HEART = [
  ".##...##.",
  "####.####",
  "#########",
  "#########",
  ".#######.",
  "..#####..",
  "...###...",
  "....#....",
];
const TILE_PHOTOS = ["sunset", "lake", "fields", "valley", "highlands", "dallol"];
const TINTS = ["#e9ddf7", "#f7d9e4", "#dcd0f2", "#f2e6fa"];

type Tile = { key: string; r: number; c: number; photo: string | null; pos: string; tint: string };

const TILES: Tile[] = (() => {
  const out: Tile[] = [];
  let i = 0;
  HEART.forEach((row, r) =>
    [...row].forEach((ch, c) => {
      if (ch !== "#") return;
      out.push({
        key: `${r}-${c}`,
        r: r + 1,
        c: c + 1,
        photo: i % 5 === 3 ? null : TILE_PHOTOS[(i * 7) % TILE_PHOTOS.length],
        pos: `${(i * 37) % 100}% ${(i * 53) % 100}%`,
        tint: TINTS[i % TINTS.length],
      });
      i++;
    }),
  );
  return out;
})();

export default function DesignHome() {
  const t = useTranslations("Landing");
  const h = useTranslations("Home");
  const tn = useTranslations("ThemeName");
  const td = useTranslations("ThemeDesc");

  // The cover picked last time on this device, kept across visits.
  const selected = useStoredCover() ?? 1;
  const themeId = THEMES[selected].id;

  const messages = [
    { text: h("m1"), by: h("m1by"), cls: "m-dancing", color: "#2a5bb5", style: { left: "6%", top: "6%", width: "50%", transform: "rotate(-6deg)" } },
    { text: h("m2"), by: h("m2by"), cls: "m-kalam", color: "#2b2350", style: { left: "62%", top: "5%", width: "32%", transform: "rotate(4deg)" } },
    { text: h("m3"), by: h("m3by"), cls: "m-marker", color: "#c8344f", style: { left: "7%", top: "58%", width: "42%", transform: "rotate(-3deg)" } },
    { text: h("m4"), by: h("m4by"), cls: "m-apple", color: "#7d3fb8", style: { left: "56%", top: "46%", width: "38%", transform: "rotate(-8deg)" } },
    { text: h("m5"), by: h("m5by"), cls: "m-reenie", color: "#1d6b5a", style: { left: "52%", top: "76%", width: "40%", transform: "rotate(3deg)" } },
    { text: h("m6"), by: h("m6by"), cls: "m-shadows", color: "#d2557a", style: { left: "8%", top: "82%", width: "36%", transform: "rotate(5deg)" } },
  ];

  return (
    <div className="lx">
      <PublicNav />

      {/* ── hero ── */}
      <section className="hx">
        <span className="hx-blob hx-blob-a" />
        <span className="hx-blob hx-blob-b" />
        <div className="hx-copy">
          <Spark style={{ position: "absolute", left: -44, top: -26 }} />
          <h1>{h.rich("heroTitle", { s: (c) => <em>{c}</em> })}</h1>
          <p>{h("heroSub")}</p>
          <div className="hx-actions">
            <Link href={{ pathname: "/login", query: { theme: themeId } }} className="btn-p">
              {t("createCta")} <span aria-hidden="true">→</span>
            </Link>
            <a href="#sample" className="btn-o">
              {h("ctaSee")}
            </a>
          </div>
        </div>

        <div className="hx-stage" aria-hidden="true">
          <div className="hb">
            <div className="hb-book">
              <div className="hb-cover" />
              <div className="hb-pages">
                <div className="hb-page hb-left">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="hb-avatar hb-avatar-sara" src="/photos/avatar-sara.jpg" alt="" />
                  <p className="note m-dancing" style={{ color: "#5b2f9e", left: "12%", top: "12%" }}>
                    {h("n1")} <Heart color="#7d4cc4" size={24} />
                    <span className="by">— {h("n1by")}</span>
                  </p>
                  <Polaroid className="hb-pol-a" src={P("fields")} caption={h("ph3")} tilt={-7} tape="pink" />
                </div>
                <div className="hb-page hb-right">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="hb-avatar hb-avatar-ahmed" src="/photos/avatar-ahmed.jpg" alt="" />
                  <p className="note m-kalam" style={{ color: "#2a4fa0", left: "12%", top: "16%", maxWidth: "52%" }}>
                    {h("n2")}
                    <span className="by">— {h("n2by")}</span>
                  </p>
                  <p className="note m-apple" style={{ color: "#b2386a", left: "12%", top: "54%" }}>
                    {h("n3")}
                    <span className="by big">{h("n3by")}</span>
                  </p>
                  <Heart color="#d9608a" size={28} style={{ position: "absolute", right: "14%", top: "62%" }} />
                </div>
              </div>
              <Polaroid className="hb-pol-top" src={P("sunset")} caption={h("ph1")} tilt={5} tape="cream" />
            </div>
            <Pen style={{ position: "absolute", right: "-4%", bottom: "-12%", transform: "rotate(30deg)" }} />
          </div>
          <Star style={{ position: "absolute", left: "4%", top: "62%" }} />
          <Heart color="#d9608a" size={44} style={{ position: "absolute", left: "8%", top: "4%" }} />
          <Star size={20} style={{ position: "absolute", right: "34%", top: "-4%" }} />
        </div>
      </section>

      {/* ── three things ── */}
      <ul className="fx">
        {(["f1", "f2", "f3"] as const).map((k, i) => (
          <li key={k}>
            <span className={`fx-ico fx-ico-${i}`} aria-hidden="true">
              {i === 0 ? <Heart color="#6b3fb3" size={26} /> : i === 1 ? <Signature d={1} color="#6b3fb3" style={{ width: 40, height: 20 }} /> : <Star color="#f2b544" size={26} />}
            </span>
            <span>
              <b>{h(`${k}t`)}</b>
              <small>{h(`${k}d`)}</small>
            </span>
          </li>
        ))}
      </ul>

      {/* ── a finished book ── */}
      <section className="sx" id="sample">
        <div className="lx-head">
          <h2>{h("sampleHeading")}</h2>
          <p>{h("sampleSub")}</p>
        </div>
        <div className="sp">
          <div className="sp-page sp-left">
            {messages.map((m) => (
              <p key={m.by} className={`msg ${m.cls}`} style={{ color: m.color, ...m.style }}>
                {m.text}
                <span className="by">— {m.by}</span>
              </p>
            ))}
            <p className="msg m-marker msg-big" style={{ color: "#5b2f9e", left: "56%", top: "27%", width: "38%", transform: "rotate(-9deg)" }}>
              {h("m7")}
            </p>
            <Signature d={0} color="#1b1b1b" style={{ position: "absolute", left: "26%", top: "40%" }} />
            <Signature d={2} color="#7d3fb8" style={{ position: "absolute", right: "3%", top: "66%", transform: "scale(.7)" }} />
            <Heart color="#c8344f" size={30} fill style={{ position: "absolute", left: "38%", top: "68%" }} />
            <Star color="#f2b544" size={22} style={{ position: "absolute", left: "42%", top: "90%" }} />
          </div>
          <div className="sp-page sp-right">
            <p className="sp-title m-dancing">{h("congrats")}</p>
            <div className="collage">
              {TILES.map((tile) => (
                <span
                  key={tile.key}
                  className="tile"
                  style={
                    tile.photo
                      ? { gridRow: tile.r, gridColumn: tile.c, backgroundImage: `url(${P(tile.photo)})`, backgroundPosition: tile.pos }
                      : { gridRow: tile.r, gridColumn: tile.c, background: tile.tint }
                  }
                />
              ))}
            </div>
            <p className="sp-note m-dancing">
              {h("collageNote")} <Heart color="#d9608a" size={22} fill />
              <span className="by">— {h("collageBy")}</span>
            </p>
          </div>
        </div>
      </section>

      {/* ── covers ── */}
      <section className="lx-covers" id="covers">
        <div className="lx-head">
          <div className="lx-eyebrow">{h("coversEyebrow")}</div>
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
              onClick={() => saveCover(i)}
            >
              {i === selected && (
                <span className="lx-check" aria-hidden="true">✓</span>
              )}
              <ClosedBook look={BOOK_LOOKS[i]} />
              <span className="lx-cover-name">{tn(th.id)}</span>
              <span className="lx-cover-desc">{td(th.id)}</span>
            </button>
          ))}
        </div>
        <div className="lx-start">
          <span className="lx-start-note">
            <i aria-hidden="true">i</i> {h("changeNote")}
          </span>
          <span className="lx-start-btns">
            <Link href="/login" className="lx-link">
              {h("later")}
            </Link>
            <Link href={{ pathname: "/login", query: { theme: themeId } }} className="btn-p">
              {h("startWith", { name: tn(themeId) })} <span aria-hidden="true">→</span>
            </Link>
          </span>
        </div>
      </section>

      {/* ── how it works ── */}
      <section className="lx-how">
        <div className="lx-head">
          <h2>{h("howHeading")}</h2>
        </div>
        <ol className="lx-steps">
          {(["step1", "step2", "step3", "step4"] as const).map((s, i) => (
            <li key={s}>
              <span className="lx-step-n">{i + 1}</span>
              <span>{t(s)}</span>
            </li>
          ))}
        </ol>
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
