import type { SignQuestion } from "@/components/SignForm";

type Loc = Record<string, string | undefined>;
type Row = {
  id: string;
  prompt: Loc;
  type: SignQuestion["type"];
  required: boolean;
  options: Loc[] | null;
};

// Flattens DB question rows into the viewer's locale for the signer form.
export function buildSignQuestions(
  rows: Row[] | null,
  locale: string,
): SignQuestion[] {
  const pick = (p: Loc) => p?.[locale] ?? p?.en ?? p?.am ?? "";
  return (rows ?? []).map((q) => ({
    id: q.id,
    label: pick(q.prompt),
    type: q.type,
    required: q.required,
    options: Array.isArray(q.options) ? q.options.map(pick) : undefined,
  }));
}
