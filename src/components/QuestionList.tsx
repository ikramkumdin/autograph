"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { deleteQuestion, reorderQuestions } from "@/app/[locale]/books/actions";

export type QItem = {
  id: string;
  label: string;
  typeLabel: string;
  required: boolean;
};

export default function QuestionList({
  locale,
  bookId,
  items: initial,
}: {
  locale: string;
  bookId: string;
  items: QItem[];
}) {
  const t = useTranslations("Editor");
  const [items, setItems] = useState<QItem[]>(initial);
  const [dragId, setDragId] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  function persist(order: QItem[]) {
    startTransition(() => {
      void reorderQuestions(
        locale,
        bookId,
        order.map((q) => q.id),
      );
    });
  }

  function moveTo(fromId: string, toId: string) {
    setItems((prev) => {
      const from = prev.findIndex((x) => x.id === fromId);
      const to = prev.findIndex((x) => x.id === toId);
      if (from < 0 || to < 0 || from === to) return prev;
      const next = [...prev];
      const [m] = next.splice(from, 1);
      next.splice(to, 0, m);
      return next;
    });
  }

  function nudge(index: number, dir: -1 | 1) {
    const to = index + dir;
    if (to < 0 || to >= items.length) return;
    const next = [...items];
    [next[index], next[to]] = [next[to], next[index]];
    setItems(next);
    persist(next);
  }

  function remove(id: string) {
    setItems((prev) => prev.filter((x) => x.id !== id));
    startTransition(() => {
      void deleteQuestion(locale, bookId, id);
    });
  }

  return (
    <ol className="space-y-2">
      {items.map((q, i) => (
        <li
          key={q.id}
          draggable
          onDragStart={() => setDragId(q.id)}
          onDragOver={(e) => {
            e.preventDefault();
            if (dragId && dragId !== q.id) moveTo(dragId, q.id);
          }}
          onDragEnd={() => {
            setDragId(null);
            persist(items);
          }}
          className={`flex items-center gap-2 rounded-lg border border-black/10 bg-paper-2 px-3 py-2.5 ${
            dragId === q.id ? "opacity-50" : ""
          }`}
        >
          <span
            className="cursor-grab select-none text-lg leading-none text-ink-soft"
            aria-hidden
            title="Drag to reorder"
          >
            ⠿
          </span>
          <span className="font-hand text-xl text-ink-soft">{i + 1}.</span>
          <span className="min-w-0 flex-1 truncate text-ink">{q.label}</span>
          <span className="rounded-full bg-ink/5 px-2 py-0.5 text-xs text-ink-soft">
            {q.typeLabel}
          </span>
          {q.required && (
            <span className="rounded-full bg-rose/20 px-2 py-0.5 text-xs text-ink-soft">
              {t("required")}
            </span>
          )}
          {/* touch / keyboard fallback */}
          <span className="flex flex-col leading-none">
            <button
              type="button"
              onClick={() => nudge(i, -1)}
              disabled={i === 0}
              aria-label="Move up"
              className="px-1 text-xs text-ink-soft hover:text-ink disabled:opacity-30"
            >
              ▲
            </button>
            <button
              type="button"
              onClick={() => nudge(i, 1)}
              disabled={i === items.length - 1}
              aria-label="Move down"
              className="px-1 text-xs text-ink-soft hover:text-ink disabled:opacity-30"
            >
              ▼
            </button>
          </span>
          <button
            type="button"
            onClick={() => remove(q.id)}
            aria-label={t("qDelete")}
            title={t("qDelete")}
            className="rounded-full border border-black/15 px-2 py-0.5 text-sm text-ink-soft hover:text-rose"
          >
            ✕
          </button>
        </li>
      ))}
    </ol>
  );
}
