"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export default function CopyButton({
  value,
  label,
}: {
  value: string;
  label?: string;
}) {
  const c = useTranslations("Common");
  const [done, setDone] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        } catch {
          /* clipboard blocked */
        }
      }}
      className="rounded-full border border-black/15 bg-paper-2 px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper-2"
    >
      {done ? c("copied") : (label ?? c("copy"))}
    </button>
  );
}
