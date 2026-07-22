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
    <div className="q-rows">
      {items.map((q, i) => (
        <div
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
          className="q-row"
          style={{ opacity: dragId === q.id ? 0.5 : 1 }}
        >
          <span className="grip" title="Drag to reorder" aria-hidden>
            ⠿
          </span>
          <span className="num">{i + 1}.</span>
          <span className="q">{q.label}</span>
          <span className="spacer" />
          <span className="chip-tag">{q.typeLabel}</span>
          {q.required && <span className="chip-req">{t("required")}</span>}
          <span
            style={{
              color: "#a5998a",
              fontSize: 11,
              display: "flex",
              flexDirection: "column",
              lineHeight: 1,
            }}
          >
            <button
              type="button"
              onClick={() => nudge(i, -1)}
              disabled={i === 0}
              aria-label="Move up"
              style={{ opacity: i === 0 ? 0.3 : 1 }}
            >
              ▲
            </button>
            <button
              type="button"
              onClick={() => nudge(i, 1)}
              disabled={i === items.length - 1}
              aria-label="Move down"
              style={{ opacity: i === items.length - 1 ? 0.3 : 1 }}
            >
              ▼
            </button>
          </span>
          <button
            type="button"
            onClick={() => remove(q.id)}
            aria-label={t("qDelete")}
            title={t("qDelete")}
            className="icon-btn"
            style={{ width: 28, height: 28, fontSize: 11 }}
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
