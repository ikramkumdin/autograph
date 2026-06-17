// Hand-built 90's "puffy/die-cut" stickers — real SVG art, not emoji.
// Each has a thick white outline (paint-order: stroke) and gets a drop shadow
// from the `.sticker` class. viewBox is a 100×100 square; size via className.

type Props = { className?: string };

const OUTLINE = { stroke: "#fff", strokeWidth: 7, paintOrder: "stroke" as const };

export function StarSticker({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        d="M50 6 L62 38 L96 39 L69 60 L79 94 L50 74 L21 94 L31 60 L4 39 L38 38 Z"
        fill="#f5c64c"
        strokeLinejoin="round"
        {...OUTLINE}
      />
    </svg>
  );
}

export function HeartSticker({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        d="M50 86 C14 60 10 34 28 23 C40 16 50 25 50 33 C50 25 60 16 72 23 C90 34 86 60 50 86 Z"
        fill="#ef6f8e"
        strokeLinejoin="round"
        {...OUTLINE}
      />
    </svg>
  );
}

export function SmileySticker({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="50" cy="50" r="40" fill="#f5c64c" {...OUTLINE} />
      <circle cx="37" cy="43" r="5" fill="#2c2a26" />
      <circle cx="63" cy="43" r="5" fill="#2c2a26" />
      <path
        d="M33 62 Q50 79 67 62"
        fill="none"
        stroke="#2c2a26"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BoltSticker({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        d="M58 4 L24 56 L45 56 L38 96 L78 40 L55 40 Z"
        fill="#57b6e6"
        strokeLinejoin="round"
        {...OUTLINE}
      />
    </svg>
  );
}

export function FlowerSticker({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          cx="50"
          cy="27"
          rx="12"
          ry="19"
          fill="#b59be3"
          transform={`rotate(${a} 50 50)`}
          {...OUTLINE}
          strokeWidth={6}
        />
      ))}
      <circle cx="50" cy="50" r="13" fill="#f5c64c" {...OUTLINE} strokeWidth={6} />
    </svg>
  );
}

export function RainbowSticker({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <g fill="none" strokeLinecap="round">
        <path d="M12 82 A38 38 0 0 1 88 82" stroke="#fff" strokeWidth="38" />
        <path d="M12 82 A38 38 0 0 1 88 82" stroke="#ef6f8e" strokeWidth="9" />
        <path d="M24 82 A26 26 0 0 1 76 82" stroke="#f5c64c" strokeWidth="9" />
        <path d="M36 82 A14 14 0 0 1 64 82" stroke="#57b6e6" strokeWidth="9" />
      </g>
    </svg>
  );
}

// Elegant dried-flower / botanical sprig (line art) for the kraft journal look.
export function BotanicalSprig({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <g
        fill="none"
        stroke="#7f8a55"
        strokeWidth="2.4"
        strokeLinecap="round"
      >
        <path d="M50 96 C50 70 49 40 54 8" />
        {[
          [54, 8],
          [50, 26],
          [49, 44],
          [49, 62],
          [49, 78],
        ].map(([x, y], i) => (
          <g key={i}>
            <path d={`M${x} ${y} q-16 -6 -22 -18`} />
            <path d={`M${x} ${y} q16 -6 22 -18`} />
          </g>
        ))}
      </g>
      <g fill="#9aa86a">
        {[
          [27, -6],
          [73, -6],
          [31, 12],
          [69, 12],
          [32, 30],
          [68, 30],
        ].map(([cx, cy], i) => (
          <ellipse
            key={i}
            cx={cx}
            cy={cy + 14}
            rx="7"
            ry="11"
            transform={`rotate(${cx < 50 ? -35 : 35} ${cx} ${cy + 14})`}
          />
        ))}
      </g>
      <circle cx="54" cy="8" r="6" fill="#ef6f8e" />
    </svg>
  );
}

// A warm faux "photo" for the polaroid (sunset + hill + heart).
export function PhotoMemory({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 100 80" className={className} aria-hidden preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd9a8" />
          <stop offset="1" stopColor="#f6b9a3" />
        </linearGradient>
      </defs>
      <rect width="100" height="80" fill="url(#sky)" />
      <circle cx="70" cy="26" r="13" fill="#f7c75a" />
      <path d="M0 80 Q26 52 52 66 T100 58 V80 Z" fill="#c7a877" />
      <path d="M0 80 Q34 66 64 74 T100 70 V80 Z" fill="#a98a5e" />
      <path
        d="M30 40 c-7 -6 -16 1 -10 9 c3 4 10 9 10 9 s7 -5 10 -9 c6 -8 -3 -15 -10 -9 z"
        fill="#ef6f8e"
        opacity="0.9"
      />
    </svg>
  );
}

export function PeaceSticker({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="50" cy="50" r="40" fill="#74cda2" {...OUTLINE} />
      <g stroke="#fff" strokeWidth="7" strokeLinecap="round">
        <line x1="50" y1="14" x2="50" y2="86" />
        <line x1="50" y1="50" x2="24" y2="74" />
        <line x1="50" y1="50" x2="76" y2="74" />
      </g>
    </svg>
  );
}
