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
