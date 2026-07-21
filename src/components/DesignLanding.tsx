"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "@/i18n/navigation";

// Renders the exact design export (fixed 1600px-wide HTML/CSS) scaled to fit,
// with Maya's photo dropped into the hero slot. Any click starts the sign-in.
const NATIVE_W = 1600;
const NATIVE_H = 1995;
// hero polaroid slot within the 1600×1995 frame
const SLOT = { x: 681, y: 370, w: 206, h: 168 };

export default function DesignLanding({ html }: { html: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / NATIVE_W);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className="w-full cursor-pointer overflow-hidden"
      style={{ height: scale ? NATIVE_H * scale : undefined }}
      onClick={() => router.push("/login" as never)}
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
          style={{
            position: "absolute",
            left: SLOT.x,
            top: SLOT.y,
            width: SLOT.w,
            height: SLOT.h,
            objectFit: "cover",
            transform: "rotate(-1deg)",
          }}
        />
      </div>
    </div>
  );
}
