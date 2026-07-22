import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import AppNav from "@/components/AppNav";
import CopyButton from "@/components/CopyButton";
import InviteQuestions from "@/components/InviteQuestions";
import QuestionBuilder from "@/components/QuestionBuilder";
import QuestionList from "@/components/QuestionList";
import { requireUser } from "@/lib/auth";
import { getOwnerAvatar } from "@/lib/avatar";
import { createClient } from "@/lib/supabase/server";
import {
  createInvite,
  revokeInvite,
  setBookStatus,
  updateBookTitle,
} from "../actions";

type Loc = Record<string, string | undefined>;
type QType = "text" | "long_text" | "date" | "choice";
type Question = {
  id: string;
  prompt: Loc;
  required: boolean;
  type: QType;
  invite_id: string | null;
};
type Invite = { id: string; label: string; token: string; status: string };
type Book = {
  id: string;
  owner_id: string;
  title: string;
  status: "draft" | "open" | "closed";
  share_slug: string;
  default_locale: "en" | "am";
  theme: string | null;
};

const STATUSES = ["draft", "open", "closed"] as const;
const STAR_LEFT = ["6%", "34%", "62%", "88%"];

export default async function BookEditor({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const user = await requireUser(locale);

  const supabase = await createClient();
  const { data: book } = await supabase
    .from("books")
    .select("id, owner_id, title, status, share_slug, default_locale, theme")
    .eq("id", id)
    .single<Book>();

  if (!book || book.owner_id !== user.id) notFound();

  const [{ data: questions }, { data: invites }, { data: introEntry }, { data: introQs }] =
    await Promise.all([
      supabase
        .from("questions")
        .select("id, prompt, required, type, invite_id")
        .eq("book_id", id)
        .eq("is_intro", false)
        .order("position"),
      supabase
        .from("invites")
        .select("id, label, token, status")
        .eq("book_id", id)
        .eq("status", "active")
        .order("created_at"),
      supabase
        .from("entries")
        .select("id, signer_name, answers(question_id, value), media(kind, storage_path)")
        .eq("book_id", id)
        .eq("is_intro", true)
        .maybeSingle(),
      supabase
        .from("questions")
        .select("id, prompt")
        .eq("book_id", id)
        .eq("is_intro", true)
        .order("position"),
    ]);

  const introAnswers = new Map<string, string>(
    (introEntry?.answers ?? []).map((a: { question_id: string; value: string }) => [
      a.question_id,
      typeof a.value === "string" ? a.value : "",
    ]),
  );
  const introPhoto = (introEntry?.media ?? []).find(
    (m: { kind: string }) => m.kind === "photo",
  )?.storage_path as string | undefined;
  const introFilled = (introQs ?? [])
    .map((q: { id: string; prompt: Loc }) => ({
      prompt: q.prompt,
      answer: introAnswers.get(q.id) ?? "",
    }))
    .filter((r) => r.answer.length > 0);
  const hasIntro = Boolean(introEntry && (introFilled.length > 0 || introPhoto));

  const t = await getTranslations("Editor");
  const c = await getTranslations("Common");
  const d = await getTranslations("Dashboard");
  const bk = await getTranslations("Book");
  const rs = await getTranslations("Responses");

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const shareUrl = `${siteUrl}/${book.default_locale}/b/${book.share_slug}`;
  const qr = await QRCode.toDataURL(shareUrl, { margin: 1, width: 220 });
  const text = (p: Loc) => p?.[book.default_locale] ?? p?.en ?? p?.am ?? "";
  const avatarUrl = introPhoto ?? (await getOwnerAvatar(user.id));

  const typeLabel: Record<QType, string> = {
    text: t("qTypeText"),
    long_text: t("qTypeLong"),
    date: t("qTypeDate"),
    choice: t("qTypeChoice"),
  };
  const allQuestions = (questions ?? []) as Question[];
  const questionItems = allQuestions
    .filter((q) => !q.invite_id)
    .map((q) => ({
      id: q.id,
      label: text(q.prompt),
      typeLabel: typeLabel[q.type],
      required: q.required,
    }));
  // Per-invite extra questions, grouped by invite id.
  const inviteQuestions = new Map<
    string,
    { id: string; label: string; typeLabel: string }[]
  >();
  for (const q of allQuestions) {
    if (!q.invite_id) continue;
    const arr = inviteQuestions.get(q.invite_id) ?? [];
    arr.push({ id: q.id, label: text(q.prompt), typeLabel: typeLabel[q.type] });
    inviteQuestions.set(q.invite_id, arr);
  }
  // A QR code for each invite link.
  const inviteList = (invites ?? []) as Invite[];
  const inviteQrs = new Map<string, string>();
  await Promise.all(
    inviteList.map(async (inv) => {
      const url = `${siteUrl}/${book.default_locale}/i/${inv.token}`;
      inviteQrs.set(inv.id, await QRCode.toDataURL(url, { margin: 1, width: 200 }));
    }),
  );

  const steps = [
    { label: t("tabIntro"), done: hasIntro },
    { label: t("tabQuestions"), done: (questions ?? []).length > 0 },
    { label: t("tabInvites"), done: (invites ?? []).length > 0 },
    { label: t("tabShare"), done: book.status === "open" },
  ];
  const doneCount = steps.filter((s) => s.done).length;
  const allDone = doneCount === steps.length;

  const statusNote =
    book.status === "open"
      ? d("statusOpen")
      : book.status === "closed"
        ? d("statusClosed")
        : d("statusDraft");

  return (
    <>
      <AppNav
        locale={locale}
        avatarUrl={avatarUrl}
        note={`${book.title} · ${statusNote}`}
      />
      <main
        className="page-bg"
        style={{
          padding: "32px 48px 80px",
          display: "flex",
          flexDirection: "column",
          gap: 28,
        }}
      >
        {/* top actions */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link
            href="/dashboard"
            style={{ color: "var(--rose)", fontSize: 14, fontWeight: 500 }}
          >
            ← {t("backToBooks")}
          </Link>
          <div style={{ display: "flex", gap: 10 }}>
            <Link
              href={`/books/${book.id}/responses`}
              className="btn-outline"
              style={{ padding: "9px 22px", fontSize: 13 }}
            >
              {rs("tabResponses")}
            </Link>
            <Link
              href={`/books/${book.id}/view`}
              className="btn-outline"
              style={{ padding: "9px 22px", fontSize: 13 }}
            >
              {bk("viewBook")}
            </Link>
            <Link
              href={`/books/${book.id}/theme`}
              className="btn-outline"
              style={{ padding: "9px 22px", fontSize: 13 }}
            >
              {t("changeTheme")}
            </Link>
          </div>
        </div>

        {/* title */}
        <section>
          <div className="label">{t("titleLabel")}</div>
          <form
            action={updateBookTitle.bind(null, locale, book.id)}
            className="title-row"
          >
            <input
              className="title-input"
              name="title"
              defaultValue={book.title}
              maxLength={80}
            />
            <button
              className="btn-rose"
              type="submit"
              style={{ border: "none", cursor: "pointer", padding: "15px 34px" }}
            >
              {c("save")}
            </button>
          </form>
        </section>

        {/* tracker */}
        <section className="tracker">
          <div className="tracker-top">
            <div className="script" style={{ fontSize: 26 }}>
              <span style={{ color: "#c9a53c" }}>★</span>{" "}
              {allDone ? t("ready") : t("setupTitle")}
            </div>
            <span
              className="chip-tag"
              style={{
                background: "#fff",
                border: "1px solid var(--line-strong)",
                fontSize: 13,
                fontWeight: 600,
                padding: "6px 16px",
              }}
            >
              {doneCount}/{steps.length}
            </span>
          </div>
          <div className="tracker-line">
            {steps.map((s, i) => (
              <div
                key={i}
                className="tracker-star"
                style={{
                  left: STAR_LEFT[i],
                  ...(s.done
                    ? {}
                    : {
                        background: "#efe7db",
                        borderColor: "#e0d5c4",
                        color: "#c4b8a5",
                      }),
                }}
              >
                ★
              </div>
            ))}
            <div style={{ position: "absolute", right: 2, top: 2, fontSize: 18 }}>
              ⚑
            </div>
          </div>
          <div style={{ display: "flex", marginTop: 4, fontSize: 13 }}>
            {steps.map((s, i) => (
              <div
                key={i}
                style={{
                  width: "12%",
                  marginLeft: i === 0 ? "2%" : i === 3 ? "14%" : "16%",
                  textAlign: "center",
                  fontWeight: s.done ? 600 : 400,
                  color: s.done ? "var(--ink)" : "var(--ink-faint)",
                }}
              >
                {s.label}
              </div>
            ))}
          </div>
        </section>

        {/* intro */}
        <section>
          <div className="label" style={{ fontSize: 13.5, marginBottom: 12 }}>
            {t("introHint")}
          </div>
          <div className="card" style={{ padding: "30px 36px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                marginBottom: introFilled.length ? 22 : 0,
              }}
            >
              <div
                className="avatar"
                style={{
                  width: 56,
                  height: 56,
                  borderWidth: 2,
                  ...(introPhoto
                    ? {
                        backgroundImage: `url(${introPhoto})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }
                    : {}),
                }}
              />
              <div className="script" style={{ fontSize: 30 }}>
                {introEntry?.signer_name || book.title}
              </div>
              <Link
                className="btn-outline"
                href={`/books/${book.id}/intro`}
                style={{ marginLeft: "auto", padding: "10px 24px", fontSize: 13 }}
              >
                {t("introEdit")} →
              </Link>
            </div>
            {introFilled.length > 0 && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "18px 40px",
                }}
              >
                {introFilled.map((r, i) => (
                  <div key={i}>
                    <div
                      className="label"
                      style={{ color: "#a5998a", marginBottom: 3 }}
                    >
                      {text(r.prompt)}
                    </div>
                    <div
                      style={{
                        fontSize: 15,
                        lineHeight: 1.6,
                        color: "var(--ink-soft)",
                      }}
                    >
                      {r.answer}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* questions */}
        <section>
          <div className="label" style={{ fontSize: 13.5, marginBottom: 12 }}>
            {t("questionsHint")}
          </div>
          <QuestionBuilder
            locale={locale}
            bookId={book.id}
            defaultLocale={book.default_locale}
          />
          <QuestionList
            key={questionItems.map((q) => q.id).join("|")}
            locale={locale}
            bookId={book.id}
            items={questionItems}
          />
        </section>

        {/* invites */}
        <section>
          <div className="label" style={{ fontSize: 13.5, marginBottom: 12 }}>
            {t("invitesHint")}
          </div>
          <form
            action={createInvite.bind(null, locale, book.id)}
            style={{ display: "flex", gap: 10, marginBottom: 14 }}
          >
            <input
              name="label"
              required
              maxLength={60}
              placeholder={t("inviteLabelPlaceholder")}
              className="input"
              style={{ flex: 1 }}
            />
            <button
              className="btn-rose"
              type="submit"
              style={{ border: "none", cursor: "pointer", whiteSpace: "nowrap" }}
            >
              + {t("addInvite")}
            </button>
          </form>
          {inviteList.length === 0 ? (
            <p style={{ fontSize: 13.5, color: "var(--ink-faint)" }}>
              {t("noInvites")}
            </p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {inviteList.map((inv) => {
                const inviteUrl = `${siteUrl}/${book.default_locale}/i/${inv.token}`;
                return (
                  <div key={inv.id} className="card" style={{ padding: "20px 24px" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        flexWrap: "wrap",
                      }}
                    >
                      <span className="script" style={{ fontSize: 24 }}>
                        {inv.label}
                      </span>
                      <span className="spacer" />
                      <CopyButton value={inviteUrl} label={t("copyLink")} />
                      <form
                        action={revokeInvite.bind(null, locale, book.id, inv.id)}
                      >
                        <button
                          className="chip-tag"
                          type="submit"
                          style={{ cursor: "pointer" }}
                        >
                          {t("revoke")}
                        </button>
                      </form>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        gap: 20,
                        marginTop: 14,
                        alignItems: "flex-start",
                        flexWrap: "wrap",
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={inviteQrs.get(inv.id)}
                        alt={t("inviteQrAlt")}
                        width={104}
                        height={104}
                        style={{
                          width: 104,
                          height: 104,
                          borderRadius: 12,
                          border: "1px solid var(--line)",
                          background: "#fff",
                          flex: "none",
                        }}
                      />
                      <div style={{ flex: "1 1 260px", minWidth: 240 }}>
                        <code
                          style={{
                            display: "block",
                            wordBreak: "break-all",
                            background: "var(--paper-card)",
                            borderRadius: 10,
                            padding: "9px 13px",
                            fontSize: 12.5,
                            color: "var(--ink)",
                          }}
                        >
                          {inviteUrl}
                        </code>
                        <div
                          className="label"
                          style={{ marginTop: 14, marginBottom: 0 }}
                        >
                          {t("extraQuestions")}
                        </div>
                        <InviteQuestions
                          locale={locale}
                          bookId={book.id}
                          inviteId={inv.id}
                          defaultLocale={book.default_locale}
                          items={inviteQuestions.get(inv.id) ?? []}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* share + status */}
        <section>
          <div className="label" style={{ fontSize: 13.5, marginBottom: 12 }}>
            {t("statusHint")}
          </div>
          <div className="filters">
            {STATUSES.map((s) => (
              <form key={s} action={setBookStatus.bind(null, locale, book.id, s)}>
                <button
                  type="submit"
                  className={`filter${book.status === s ? " active" : ""}`}
                  style={{ cursor: "pointer" }}
                >
                  {d(
                    s === "draft"
                      ? "statusDraft"
                      : s === "open"
                        ? "statusOpen"
                        : "statusClosed",
                  )}
                </button>
              </form>
            ))}
          </div>
          <div
            className="card"
            style={{ padding: "26px 30px", marginTop: 16 }}
          >
            <div style={{ fontSize: 13.5, color: "var(--ink-faint)", marginBottom: 16 }}>
              {t("shareHint")}
            </div>
            <div
              style={{
                display: "flex",
                gap: 24,
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qr}
                alt={t("qrAlt")}
                width={120}
                height={120}
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: 12,
                  border: "1px solid var(--line)",
                  background: "#fff",
                }}
              />
              <div style={{ flex: "1 1 260px" }}>
                <code
                  style={{
                    display: "block",
                    wordBreak: "break-all",
                    background: "var(--paper-card)",
                    borderRadius: 10,
                    padding: "10px 14px",
                    fontSize: 13,
                    color: "var(--ink)",
                  }}
                >
                  {shareUrl}
                </code>
                <div style={{ marginTop: 10 }}>
                  <CopyButton value={shareUrl} label={t("copyLink")} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
