"use client";

import { useState, type ReactNode } from "react";
import { StarSticker } from "@/components/Stickers";

type Tab = { id: string; label: string; done: boolean };

// A gamified "setup track": stations on a dashed rail double as tabs. Completed
// stations get a star; the rest show their step number.
export default function EditorTabs({
  tabs,
  panels,
  setupLabel,
  readyLabel,
}: {
  tabs: Tab[];
  panels: Record<string, ReactNode>;
  setupLabel: string;
  readyLabel: string;
}) {
  const firstUndone = tabs.find((tb) => !tb.done)?.id;
  const [active, setActive] = useState(firstUndone ?? tabs[0]?.id);

  const done = tabs.filter((tb) => tb.done).length;
  const allDone = done === tabs.length;

  return (
    <div>
      {/* progress header */}
      <div className="mb-3 flex items-center gap-2">
        {allDone && <StarSticker className="sticker h-6 w-6" />}
        <span className="font-hand text-2xl font-bold text-ink">
          {allDone ? readyLabel : setupLabel}
        </span>
        <span className="ml-auto rounded-full bg-ink/10 px-3 py-1 text-sm font-medium text-ink-soft">
          {done}/{tabs.length}
        </span>
      </div>

      {/* train track */}
      <div className="relative mb-6 overflow-x-auto">
        <div className="absolute left-7 right-7 top-6 h-0.5 border-t-2 border-dashed border-black/20" />
        <div className="relative flex min-w-max justify-between gap-2 sm:min-w-0">
          {tabs.map((tb, i) => {
            const isActive = tb.id === active;
            return (
              <button
                key={tb.id}
                type="button"
                onClick={() => setActive(tb.id)}
                className="flex flex-1 flex-col items-center gap-1.5 px-2"
              >
                <span
                  className={`flex aspect-square h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 transition-transform ${
                    isActive ? "scale-110" : ""
                  } ${
                    tb.done
                      ? "border-mint bg-mint/40"
                      : isActive
                        ? "border-ink bg-paper-2"
                        : "border-black/15 bg-paper-2"
                  }`}
                >
                  {tb.done ? (
                    <StarSticker className="h-7 w-7" />
                  ) : (
                    <span className="font-hand text-2xl font-bold text-ink">
                      {i + 1}
                    </span>
                  )}
                </span>
                <span
                  className={`whitespace-nowrap text-sm ${
                    isActive ? "font-bold text-ink" : "text-ink-soft"
                  }`}
                >
                  {tb.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* active panel */}
      <div>{panels[active]}</div>
    </div>
  );
}
