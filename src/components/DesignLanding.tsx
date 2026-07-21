"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link, useRouter, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

// Renders the exact design export (fixed 1600px-wide HTML/CSS) scaled to fit,
// with Maya's photo in the hero slot and real clickable hotspots on top.
const NATIVE_W = 1600;
const NATIVE_H = 1995;
const SLOT = { x: 681, y: 370, w: 206, h: 168 }; // hero polaroid
const HOT = {
  lang: { x: 1298, y: 16, w: 135, h: 50 },
  signin: { x: 1443, y: 18, w: 103, h: 47 },
  create: { x: 54, y: 595, w: 243, h: 61 },
  start: { x: 1337, y: 1533, w: 184, h: 51 },
};

export default function DesignLanding({
  html,
  locale,
}: {
  html: string;
  locale: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / NATIVE_W);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const box = (b: { x: number; y: number; w: number; h: number }): CSSProperties => ({
    position: "absolute",
    left: b.x,
    top: b.y,
    width: b.w,
    height: b.h,
  });
  const other = routing.locales.find((l) => l !== locale) ?? "am";

  return (
    <div
      ref={wrapRef}
      className="w-full overflow-hidden"
      style={{ height: scale ? NATIVE_H * scale : undefined }}
    >
      <div
        style={{
          width: NATIVE_W,
          height: NATIVE_H,
          transform: `scale(${scale || 1})`,
          transformOrigin: "top left",
          position: "relative",
          visibility: scale ? "visible" : "hidden",
        }}
      >
        <div dangerouslySetInnerHTML={{ __html: html }} />
        {/* Maya's photo in the hero polaroid */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/design/maya.png"
          alt="Maya"
          style={{ ...box(SLOT), objectFit: "cover", transform: "rotate(-1deg)" }}
        />

        {/* functional hotspots over the design */}
        <button
          type="button"
          aria-label="Switch language"
          onClick={() => router.replace(pathname, { locale: other })}
          style={{ ...box(HOT.lang), cursor: "pointer" }}
        />
        <Link href="/login" aria-label="Sign in" style={box(HOT.signin)} />
        <Link href="/login" aria-label="Create your book" style={box(HOT.create)} />
        <Link href="/login" aria-label="Start my book" style={box(HOT.start)} />
      </div>
    </div>
  );
}
