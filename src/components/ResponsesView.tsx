"use client";

import { startTransition, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { setEntryStatus } from "@/app/[locale]/books/actions";

export type Resp = {
  id: string;
  name: string;
  status: "pending" | "approved" | "hidden";
  signedDate: string;
  group?: string | null;
  answers: { label: string; value: string }[];
  photos: string[];
  quotes: string[];
  stickers: string[];
};

export default function ResponsesView({
  locale,
  bookId,
  responses,
}: {
  locale: string;
  bookId: string;
  responses: Resp[];
}) {
  const t = useTranslations("Responses");
  const [selectedId, setSelectedId] = useState(responses[0]?.id ?? null);
  const [query, setQuery] = useState("");
  const [byQuestion, setByQuestion] = useState(false);

  const filtered = useMemo(
    () =>
      responses.filter((r) =>
        r.name.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [responses, query],
  );
  const selected =
    responses.find((r) => r.id === selectedId) ?? filtered[0] ?? null;

  function summary(r: Resp) {
    const parts = [t("answers", { n: r.answers.length })];
    if (r.photos.length) parts.push(t("photoTag"));
    if (r.quotes.length) parts.push(t("noteTag"));
    return parts.join(" · ");
  }

  function statusMeta(s: Resp["status"]) {
    if (s === "approved") return { cls: "in", label: t("inBook") };
    if (s === "hidden") return { cls: "hid", label: t("hidden") };
    return { cls: "new", label: t("new") };
  }

  function change(id: string, status: Resp["status"]) {
    startTransition(() => void setEntryStatus(locale, bookId, id, status));
  }

  function exportCsv() {
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const rows = [["Name", "Status", "Question", "Answer"]];
    for (const r of responses) {
      if (r.answers.length === 0) rows.push([r.name, r.status, "", ""]);
      for (const a of r.answers) rows.push([r.name, r.status, a.label, a.value]);
    }
    const csv = rows.map((row) => row.map(esc).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "autograph-answers.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  // Group answers by question for the "by question" view.
  const byQuestionGroups = useMemo(() => {
    const map = new Map<string, { name: string; value: string }[]>();
    for (const r of responses) {
      for (const a of r.answers) {
        const arr = map.get(a.label) ?? [];
        arr.push({ name: r.name, value: a.value });
        map.set(a.label, arr);
      }
    }
    return [...map.entries()];
  }, [responses]);

  return (
    <main className="page-bg" style={{ padding: "32px 48px 56px" }}>
      <nav className="tabs">
        <Link className="tab" href={`/books/${bookId}`}>
          {t("tabSetup")}
        </Link>
        <span className="tab active">
          {t("tabResponses")} <span className="count">{responses.length}</span>
        </span>
        <Link className="tab" href={`/books/${bookId}/view`}>
          {t("tabBook")}
        </Link>
        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            alignItems: "center",
            gap: 10,
            paddingBottom: 12,
          }}
        >
          <div className="view-toggle">
            <button
              className={!byQuestion ? "on" : ""}
              onClick={() => setByQuestion(false)}
            >
              {t("byPerson")}
            </button>
            <button
              className={byQuestion ? "on" : ""}
              onClick={() => setByQuestion(true)}
            >
              {t("byQuestion")}
            </button>
          </div>
          <button
            className="pill-white"
            onClick={exportCsv}
            style={{ fontSize: 12, padding: "8px 18px", cursor: "pointer" }}
          >
            ⬇ {t("export")}
          </button>
        </div>
      </nav>

      {responses.length === 0 ? (
        <p style={{ color: "var(--ink-faint)" }}>{t("empty")}</p>
      ) : byQuestion ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {byQuestionGroups.map(([label, list], i) => (
            <section key={i} className="card" style={{ padding: "22px 28px" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 600, marginBottom: 6 }}>
                {label}
              </div>
              {list.map((a, k) => (
                <div key={k} className="answer-row">
                  <div className="answer-q">{a.name}</div>
                  <div className="answer-a">{a.value}</div>
                </div>
              ))}
            </section>
          ))}
        </div>
      ) : (
        <div className="resp-grid">
          <aside style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div className="search">
              ⌕
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("searchPeople")}
              />
            </div>
            {filtered.map((r) => {
              const sm = statusMeta(r.status);
              return (
                <button
                  key={r.id}
                  className={`person${selected?.id === r.id ? " active" : ""}`}
                  onClick={() => setSelectedId(r.id)}
                >
                  <div className="avatar" />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ fontSize: 13.5 }}>{r.name}</b>
                    <div style={{ fontSize: 11, color: "var(--ink-faint)" }}>
                      {summary(r)}
                    </div>
                  </div>
                  <span className={`status ${sm.cls}`}>{sm.label}</span>
                </button>
              );
            })}
          </aside>

          <section className="card" style={{ padding: "30px 34px" }}>
            {selected ? (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 8, flexWrap: "wrap" }}>
                  <div className="avatar" style={{ width: 52, height: 52, flex: "none" }} />
                  <div>
                    <b style={{ fontSize: 17 }}>{selected.name}</b>
                    <div style={{ fontSize: 12, color: "var(--ink-faint)" }}>
                      {t("signedOn", { date: selected.signedDate })}
                      {selected.group ? ` · ${selected.group}` : ""}
                    </div>
                  </div>
                  <div style={{ marginLeft: "auto", display: "flex", gap: 10 }}>
                    {selected.status === "approved" ? (
                      <button
                        className="btn-outline"
                        style={{ fontSize: 12.5, padding: "9px 20px", cursor: "pointer" }}
                        onClick={() => change(selected.id, "hidden")}
                      >
                        {t("hideFromBook")}
                      </button>
                    ) : (
                      <button
                        className="btn-outline"
                        style={{ fontSize: 12.5, padding: "9px 20px", cursor: "pointer" }}
                        onClick={() => change(selected.id, "approved")}
                      >
                        {t("addToBook")}
                      </button>
                    )}
                    {selected.status === "approved" && (
                      <Link
                        className="btn-dark"
                        href={`/books/${bookId}/view?entry=${selected.id}`}
                        style={{ fontSize: 12.5, padding: "10px 20px" }}
                      >
                        {t("viewInBook")} →
                      </Link>
                    )}
                  </div>
                </div>

                {selected.answers.map((a, i) => (
                  <div key={i} className="answer-row">
                    <div className="answer-q">
                      {i + 1} · {a.label}
                    </div>
                    <div className="answer-a">{a.value}</div>
                  </div>
                ))}

                {(selected.photos.length > 0 ||
                  selected.quotes.length > 0) && (
                  <div style={{ display: "flex", gap: 14, marginTop: 14, alignItems: "flex-end", flexWrap: "wrap" }}>
                    {selected.photos.map((src, i) => (
                      <figure
                        key={i}
                        className="polaroid"
                        style={{ position: "static", width: 110, padding: "8px 8px 24px", transform: "rotate(-2deg)", border: "1px solid var(--line)" }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={src} alt="" style={{ width: "100%", aspectRatio: "94/88", objectFit: "cover", display: "block" }} />
                      </figure>
                    ))}
                    {selected.quotes.map((q, i) => (
                      <div
                        key={i}
                        className="sticky-note"
                        style={{ position: "static", transform: "rotate(1.5deg)", padding: "12px 14px", width: "auto" }}
                      >
                        <div className="script" style={{ fontSize: 18, lineHeight: 1.3, color: "var(--rose-deep)" }}>
                          {q}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <p style={{ color: "var(--ink-faint)" }}>{t("noneSelected")}</p>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
