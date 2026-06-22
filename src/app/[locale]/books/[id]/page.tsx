import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import AppHeader from "@/components/AppHeader";
import CopyButton from "@/components/CopyButton";
import EditorTabs from "@/components/EditorTabs";
import QuestionBuilder from "@/components/QuestionBuilder";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import {
  createInvite,
  deleteQuestion,
  revokeInvite,
  setBookStatus,
  updateBookTitle,
} from "../actions";

type Loc = Record<string, string | undefined>;
type QType = "text" | "long_text" | "date" | "choice";
type Question = { id: string; prompt: Loc; required: boolean; type: QType };
type Invite = { id: string; label: string; token: string; status: string };
type Book = {
  id: string;
  owner_id: string;
  title: string;
  status: "draft" | "open" | "closed";
  share_slug: string;
  default_locale: "en" | "am";
};

const STATUSES = ["draft", "open", "closed"] as const;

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
    .select("id, owner_id, title, status, share_slug, default_locale")
    .eq("id", id)
    .single<Book>();

  if (!book || book.owner_id !== user.id) notFound();

  const [{ data: questions }, { data: invites }, { data: introEntry }, { data: introQs }] =
    await Promise.all([
      supabase
        .from("questions")
        .select("id, prompt, required, type")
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

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const shareUrl = `${siteUrl}/${book.default_locale}/b/${book.share_slug}`;
  const qr = await QRCode.toDataURL(shareUrl, { margin: 1, width: 220 });
  const text = (p: Loc) => p?.[book.default_locale] ?? p?.en ?? p?.am ?? "";

  const introPanel = (
    <section>
      <p className="mb-3 text-sm text-ink-soft">{t("introHint")}</p>
      {hasIntro ? (
        <div className="rounded-2xl border border-black/10 bg-paper-2 p-5 card-lift">
          <div className="flex items-center gap-3">
            {introPhoto && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={introPhoto}
                alt=""
                className="h-14 w-14 rounded-full border-2 border-white object-cover"
              />
            )}
            <span className="font-hand text-2xl font-bold text-ink">
              {introEntry!.signer_name}
            </span>
            <Link
              href={`/books/${book.id}/intro`}
              className="ml-auto rounded-full border border-black/15 px-4 py-1.5 text-sm font-medium text-ink-soft hover:text-ink"
            >
              {t("introEdit")}
            </Link>
          </div>
          {introFilled.length > 0 && (
            <dl className="mt-3 space-y-2">
              {introFilled.map((r, i) => (
                <div key={i}>
                  <dt className="text-xs text-ink-soft">{text(r.prompt)}</dt>
                  <dd className="text-ink">{r.answer}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      ) : (
        <Link
          href={`/books/${book.id}/intro`}
          className="card-lift inline-flex rounded-full border border-black/15 bg-paper-2 px-4 py-2 text-sm font-medium text-ink hover:bg-ink hover:text-paper-2"
        >
          {t("introEdit")} →
        </Link>
      )}
    </section>
  );

  const typeLabel: Record<QType, string> = {
    text: t("qTypeText"),
    long_text: t("qTypeLong"),
    date: t("qTypeDate"),
    choice: t("qTypeChoice"),
  };

  const questionsPanel = (
    <section>
      <p className="mb-3 text-sm text-ink-soft">{t("questionsHint")}</p>
      <ol className="space-y-2">
        {(questions ?? []).map((q: Question, i) => (
          <li
            key={q.id}
            className="flex items-center gap-3 rounded-lg border border-black/10 bg-paper-2 px-4 py-2.5"
          >
            <span className="font-hand text-xl text-ink-soft">{i + 1}.</span>
            <span className="text-ink">{text(q.prompt)}</span>
            <span className="ml-auto rounded-full bg-ink/5 px-2 py-0.5 text-xs text-ink-soft">
              {typeLabel[q.type]}
            </span>
            {q.required && (
              <span className="rounded-full bg-rose/20 px-2 py-0.5 text-xs text-ink-soft">
                {t("required")}
              </span>
            )}
            <form action={deleteQuestion.bind(null, locale, book.id, q.id)}>
              <button
                aria-label={t("qDelete")}
                title={t("qDelete")}
                className="rounded-full border border-black/15 px-2 py-0.5 text-sm text-ink-soft hover:text-rose"
              >
                ✕
              </button>
            </form>
          </li>
        ))}
      </ol>
      <QuestionBuilder
        locale={locale}
        bookId={book.id}
        defaultLocale={book.default_locale}
      />
    </section>
  );

  const invitesPanel = (
    <section>
      <p className="mb-3 text-sm text-ink-soft">{t("invitesHint")}</p>
      <form
        action={createInvite.bind(null, locale, book.id)}
        className="mb-4 flex gap-2"
      >
        <input
          name="label"
          required
          maxLength={60}
          placeholder={t("inviteLabelPlaceholder")}
          className="flex-1 rounded-xl border border-black/15 bg-paper-2 px-4 py-2.5 text-ink outline-none focus:border-ink/40"
        />
        <button className="card-lift rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper-2">
          + {t("addInvite")}
        </button>
      </form>
      {(invites ?? []).length === 0 ? (
        <p className="text-sm text-ink-soft">{t("noInvites")}</p>
      ) : (
        <ul className="space-y-2">
          {(invites as Invite[]).map((inv) => {
            const inviteUrl = `${siteUrl}/${book.default_locale}/i/${inv.token}`;
            return (
              <li
                key={inv.id}
                className="flex flex-wrap items-center gap-3 rounded-lg border border-black/10 bg-paper-2 px-4 py-2.5"
              >
                <span className="font-hand text-xl font-bold text-ink">
                  {inv.label}
                </span>
                <code className="text-xs text-ink-soft">/i/{inv.token}</code>
                <div className="ml-auto flex items-center gap-2">
                  <CopyButton value={inviteUrl} label={t("copyLink")} />
                  <form action={revokeInvite.bind(null, locale, book.id, inv.id)}>
                    <button className="rounded-full border border-black/15 px-3 py-1.5 text-sm text-ink-soft hover:text-rose">
                      {t("revoke")}
                    </button>
                  </form>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );

  const sharePanel = (
    <section className="space-y-6">
      <div>
        <p className="mb-2 text-sm text-ink-soft">{t("statusHint")}</p>
        <div className="inline-flex gap-2">
          {STATUSES.map((s) => (
            <form key={s} action={setBookStatus.bind(null, locale, book.id, s)}>
              <button
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  book.status === s
                    ? "bg-ink text-paper-2"
                    : "border border-black/15 bg-paper-2 text-ink-soft hover:text-ink"
                }`}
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
      </div>
      <div className="rounded-2xl border border-black/10 bg-paper-2 p-5 card-lift">
        <p className="mb-3 text-sm text-ink-soft">{t("shareHint")}</p>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={qr}
            alt={t("qrAlt")}
            width={120}
            height={120}
            className="h-28 w-28 rounded-lg border border-black/10 bg-white"
          />
          <div className="flex-1">
            <code className="block break-all rounded-lg bg-ink/5 px-3 py-2 text-sm text-ink">
              {shareUrl}
            </code>
            <div className="mt-2">
              <CopyButton value={shareUrl} label={t("copyLink")} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const tabs = [
    { id: "intro", label: t("tabIntro"), done: hasIntro },
    { id: "questions", label: t("tabQuestions"), done: true },
    { id: "invites", label: t("tabInvites"), done: (invites ?? []).length > 0 },
    { id: "share", label: t("tabShare"), done: book.status === "open" },
  ];

  return (
    <div className="flex flex-1 flex-col">
      <AppHeader locale={locale} />
      <main className="mx-auto w-full max-w-3xl px-5 pb-24">
        <Link href="/dashboard" className="text-sm text-ink-soft hover:text-ink">
          ← {t("backToBooks")}
        </Link>

        {/* Title (always editable) */}
        <form
          action={updateBookTitle.bind(null, locale, book.id)}
          className="mt-3 mb-7 flex items-end gap-3"
        >
          <div className="flex-1">
            <label className="text-sm font-medium text-ink-soft">
              {t("titleLabel")}
            </label>
            <input
              name="title"
              defaultValue={book.title}
              maxLength={80}
              className="mt-1 w-full rounded-xl border border-black/15 bg-paper-2 px-4 py-2.5 font-hand text-3xl font-bold text-ink outline-none focus:border-ink/40"
            />
          </div>
          <button className="card-lift rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper-2">
            {c("save")}
          </button>
        </form>

        <EditorTabs
          tabs={tabs}
          setupLabel={t("setupTitle")}
          readyLabel={t("ready")}
          panels={{
            intro: introPanel,
            questions: questionsPanel,
            invites: invitesPanel,
            share: sharePanel,
          }}
        />
      </main>
    </div>
  );
}
