import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import AppHeader from "@/components/AppHeader";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { saveIntro } from "../../actions";

type Loc = Record<string, string | undefined>;
type Question = {
  id: string;
  prompt: Loc;
  type: "text" | "long_text" | "date" | "choice";
  required: boolean;
};

export default async function IntroEditor({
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
    .select("id, owner_id, default_locale")
    .eq("id", id)
    .single<{ id: string; owner_id: string; default_locale: "en" | "am" }>();
  if (!book || book.owner_id !== user.id) notFound();

  const { data: questions } = await supabase
    .from("questions")
    .select("id, prompt, type, required")
    .eq("book_id", id)
    .eq("is_intro", true)
    .order("position");

  const { data: entry } = await supabase
    .from("entries")
    .select("id, signer_name, answers(question_id, value), media(kind, storage_path)")
    .eq("book_id", id)
    .eq("is_intro", true)
    .maybeSingle();

  const answers = new Map<string, string>(
    (entry?.answers ?? []).map((a: { question_id: string; value: string }) => [
      a.question_id,
      typeof a.value === "string" ? a.value : "",
    ]),
  );
  const photo = (entry?.media ?? []).find(
    (m: { kind: string }) => m.kind === "photo",
  )?.storage_path as string | undefined;

  const t = await getTranslations("Editor");
  const c = await getTranslations("Common");
  const text = (p: Loc) => p?.[book.default_locale] ?? p?.en ?? p?.am ?? "";

  return (
    <div className="flex flex-1 flex-col">
      <AppHeader locale={locale} />
      <main className="mx-auto w-full max-w-xl px-5 pb-24">
        <Link
          href={`/books/${id}`}
          className="text-sm text-ink-soft hover:text-ink"
        >
          ← {t("backToBooks")}
        </Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink">
          {t("introTitle")}
        </h1>
        <p className="mt-1 text-ink-soft">{t("introHint")}</p>

        <form
          action={saveIntro.bind(null, locale, id)}
          className="mt-6 flex flex-col gap-5 rounded-2xl border border-black/10 bg-paper-2 p-6 card-lift"
        >
          {/* Photo */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-ink-soft">
              {t("photoLabel")}
            </span>
            {photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photo}
                alt=""
                className="h-24 w-24 rounded-full border-2 border-white object-cover card-lift"
              />
            )}
            <input
              type="file"
              name="photo"
              accept="image/*"
              className="text-sm text-ink-soft file:mr-3 file:rounded-full file:border-0 file:bg-ink file:px-4 file:py-2 file:text-paper-2"
            />
          </div>

          {/* Intro questions */}
          {(questions ?? []).map((q: Question) => (
            <div key={q.id} className="flex flex-col gap-1.5">
              <label
                htmlFor={`q_${q.id}`}
                className="font-hand text-2xl text-ink"
              >
                {text(q.prompt)}
                {q.required && (
                  <span className="ml-2 align-middle text-xs text-rose">
                    {t("required")}
                  </span>
                )}
              </label>
              {q.type === "long_text" ? (
                <textarea
                  id={`q_${q.id}`}
                  name={`q_${q.id}`}
                  rows={3}
                  required={q.required}
                  defaultValue={answers.get(q.id) ?? ""}
                  className="rounded-xl border border-black/15 bg-white px-4 py-2.5 text-ink outline-none focus:border-ink/40"
                />
              ) : (
                <input
                  id={`q_${q.id}`}
                  name={`q_${q.id}`}
                  required={q.required}
                  defaultValue={answers.get(q.id) ?? ""}
                  className="rounded-xl border border-black/15 bg-white px-4 py-2.5 text-ink outline-none focus:border-ink/40"
                />
              )}
            </div>
          ))}

          <div className="flex gap-3">
            <button className="card-lift rounded-full bg-ink px-6 py-3 font-hand text-xl font-bold text-paper-2 transition-transform hover:scale-105">
              {t("saveIntro")}
            </button>
            <Link
              href={`/books/${id}`}
              className="rounded-full border border-black/15 px-6 py-3 text-ink-soft hover:text-ink"
            >
              {c("cancel")}
            </Link>
          </div>
        </form>
      </main>
    </div>
  );
}
