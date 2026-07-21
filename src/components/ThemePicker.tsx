"use client";

import { useState } from "react";
import { THEMES, DEFAULT_THEME } from "@/lib/themes";

export default function ThemePicker({
  name = "theme",
  defaultValue = DEFAULT_THEME,
}: {
  name?: string;
  defaultValue?: string;
}) {
  const [sel, setSel] = useState(defaultValue);

  return (
    <>
      <input type="hidden" name={name} value={sel} />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {THEMES.map((t) => {
          const active = sel === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSel(t.id)}
              aria-pressed={active}
              className={`rounded-2xl border bg-paper-2 p-2 text-left transition-all ${
                active
                  ? "border-ink ring-2 ring-ink/25 card-lift"
                  : "border-black/10 hover:border-black/25"
              }`}
            >
              <div
                className="relative aspect-[3/4] w-full overflow-hidden rounded-xl"
                style={{ background: t.coverBg }}
              >
                <span
                  className={`absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full border text-xs ${
                    active
                      ? "border-white bg-white text-ink"
                      : "border-white/70 text-transparent"
                  }`}
                >
                  ✓
                </span>
                <span
                  className="absolute inset-0 flex items-center justify-center px-3 text-center font-hand text-xl leading-tight"
                  style={{ color: t.coverInk }}
                >
                  {t.name}
                </span>
              </div>
              <p className="mt-2 text-sm font-semibold text-ink">{t.name}</p>
              <p className="text-xs leading-snug text-ink-soft">{t.desc}</p>
              <div className="mt-1.5 flex gap-1">
                {t.swatches.map((c, i) => (
                  <span
                    key={i}
                    className="h-3 w-3 rounded-full ring-1 ring-black/10"
                    style={{ background: c }}
                  />
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
}
