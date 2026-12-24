"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { THEMES } from "@/lib/landingThemes";
import { BOOK_LOOKS, saveCover } from "@/lib/bookLook";
import { ClosedBook } from "@/components/landing/RealBook";

// On the sign-in page: the cover picked on the home page, kept for the new book.
export default function ChosenCover({ theme }: { theme?: string }) {
  const a = useTranslations("Auth");
  const h = useTranslations("Home");
  const tn = useTranslations("ThemeName");
  const i = THEMES.findIndex((t) => t.id === theme);

  useEffect(() => {
    if (i >= 0) saveCover(i);
  }, [i]);

  if (i < 0) return null;
  return (
    <div className="chosen-cover">
      <div className="chosen-cover-book">
        <ClosedBook look={BOOK_LOOKS[i]} title={h("coverWord")} width={44} />
      </div>
      <div>
        <div>{a("yourCover", { name: tn(THEMES[i].id) })}</div>
        <Link href="/#covers" className="chosen-cover-change">
          {a("change")}
        </Link>
      </div>
    </div>
  );
}
