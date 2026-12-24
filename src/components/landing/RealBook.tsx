import type { CSSProperties } from "react";
import type { BookLook } from "@/lib/bookLook";

// ─── small hand-drawn bits ───

export function Heart({ color = "#d9608a", size = 34, fill = false, style }: { color?: string; size?: number; fill?: boolean; style?: CSSProperties }) {
  return (
    <svg className="doodle" width={size} height={size} viewBox="0 0 40 40" style={style} aria-hidden="true">
      <path
        d="M20 34c-2-2-15-10-15-19 0-5 4-8 8-8 3 0 5 2 7 5 2-3 4-5 7-5 4 0 8 3 8 8 0 9-13 17-15 19z"
        fill={fill ? color : "none"}
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Star({ color = "#f2b544", size = 26, style }: { color?: string; size?: number; style?: CSSProperties }) {
  return (
    <svg className="doodle" width={size} height={size} viewBox="0 0 40 40" style={style} aria-hidden="true">
      <path d="M20 4l4.6 10.2 11 1.1-8.3 7.4 2.4 10.9L20 28l-9.7 5.6 2.4-10.9-8.3-7.4 11-1.1z" fill={color} stroke={color} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function Spark({ color = "#f2b544", size = 40, style }: { color?: string; size?: number; style?: CSSProperties }) {
  return (
    <svg className="doodle" width={size} height={size} viewBox="0 0 40 40" style={style} aria-hidden="true">
      <g stroke={color} strokeWidth="3.4" strokeLinecap="round">
        <path d="M8 22l7 1" /><path d="M12 9l6 7" /><path d="M24 5l0 9" />
      </g>
    </svg>
  );
}

export function Signature({ color = "#2b2350", d = 0, style }: { color?: string; d?: number; style?: CSSProperties }) {
  const paths = [
    "M4 30c8-20 14-26 16-14s-6 20-2 18 12-24 20-22-4 20 2 18 10-14 16-12 2 10 8 8 10-10 16-8 4 6 10 4 18-6 30-10",
    "M6 26c10-16 18-18 14-6s-10 16-4 14 20-26 22-20-8 18-2 16 14-12 18-10 0 8 6 6 22-8 40-6",
    "M4 34c6-8 10-26 18-24s-10 24-4 22 10-14 14-14 2 10 8 9 6-8 12-8 30 2 44-4M30 20c10 2 30 0 50-4",
  ];
  return (
    <svg className="doodle" width="140" height="48" viewBox="0 0 140 48" style={style} aria-hidden="true">
      <path d={paths[d % paths.length]} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Pen({ style }: { style?: CSSProperties }) {
  return (
    <svg className="pen" width="64" height="420" viewBox="0 0 64 420" style={style} aria-hidden="true">
      <defs>
        <linearGradient id="penBody" x1="0" x2="1">
          <stop offset="0" stopColor="#3b1f6e" /><stop offset=".45" stopColor="#7d52c4" /><stop offset=".6" stopColor="#6a3fb3" /><stop offset="1" stopColor="#2c1655" />
        </linearGradient>
        <linearGradient id="penGold" x1="0" x2="1">
          <stop offset="0" stopColor="#9a6a1c" /><stop offset=".5" stopColor="#f4d27a" /><stop offset="1" stopColor="#a8761f" />
        </linearGradient>
      </defs>
      <rect x="18" y="20" width="28" height="300" rx="13" fill="url(#penBody)" />
      <rect x="16" y="150" width="32" height="14" fill="url(#penGold)" />
      <rect x="40" y="26" width="8" height="120" rx="4" fill="url(#penGold)" />
      <path d="M18 318h28l-10 70h-8z" fill="url(#penBody)" />
      <path d="M28 386h8l-4 22z" fill="url(#penGold)" />
      <rect x="18" y="8" width="28" height="18" rx="8" fill="url(#penGold)" />
    </svg>
  );
}

// ─── a taped polaroid ───

export function Polaroid({
  src,
  caption,
  tilt = 0,
  tape = "pink",
  style,
  className = "",
  pos,
}: {
  src: string;
  caption?: string;
  tilt?: number;
  tape?: "pink" | "cream" | "lilac" | null;
  style?: CSSProperties;
  className?: string;
  pos?: string; // object-position
}) {
  return (
    <figure className={`pol ${className}`} style={{ transform: `rotate(${tilt}deg)`, ...style }}>
      {tape && <span className={`pol-tape tape-${tape}`} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" style={pos ? { objectPosition: pos } : undefined} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

// ─── a closed book in 3D, for picking a cover ───

export function ClosedBook({ look, title, width = 140 }: { look: BookLook; title: string; width?: number }) {
  return (
    <span className="c3-wrap" style={{ "--bw": `${width}px` } as CSSProperties} aria-hidden="true">
      <span className="c3-shadow" />
      <span className={`c3 c3-${look.material}`}>
        <span className="c3-back" style={{ background: look.cover }} />
        <span className="c3-spine" style={{ background: look.cover }} />
        <span className="c3-pages" />
        <span className="c3-front" style={{ background: look.cover }}>
          <span className="c3-grain" />
          <span className="c3-sheen" />
          <span className="c3-hinge" />
          <span className="c3-title" style={{ color: look.foil }}>
            {title}
          </span>
          <span className="c3-ribbon" style={{ background: look.ribbon }} />
        </span>
      </span>
    </span>
  );
}
