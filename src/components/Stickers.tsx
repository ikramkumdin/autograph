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

// Distinct Habesha avatar looks — different skin, hair style, accent, background.
type AvatarVariant = {
  skin: string;
  hair: string;
  accent: string;
  style: "afro" | "puffs" | "braids" | "wrap" | "short";
  bg: [string, string];
  male?: boolean;
};

const AVATARS: Record<string, AvatarVariant> = {
  maya: { skin: "#b06a3f", hair: "#2a201a", accent: "#ef6f8e", style: "puffs", bg: ["#ffe9c9", "#ffc9b0"] },
  mahi: { skin: "#9c5f37", hair: "#241c18", accent: "#57b6e6", style: "braids", bg: ["#dbeeff", "#bcdcf3"] },
  bez: { skin: "#7c4d2d", hair: "#1f1712", accent: "#74cda2", style: "wrap", bg: ["#def5ea", "#c2e7d4"] },
  abel: { skin: "#8a5230", hair: "#211a15", accent: "#f5c64c", style: "short", bg: ["#fff0cf", "#ffe0a8"], male: true },
};

// One avatar bust (shoulders-up), rendered per variant.
function Girl({ x, v }: { x: number; v: AvatarVariant }) {
  const { skin, hair, accent, style, male } = v;
  const eye = "#1f1712";
  const bangs =
    "M-12 -2 Q-11 -12 0 -12 Q11 -12 12 -2 Q6 -8 0 -7 Q-6 -8 -12 -2 Z";
  return (
    <g transform={`translate(${x} 42)`}>
      {/* clothing: netela (female) or tee (male) */}
      {male ? (
        <path d="M-23 40 Q-23 16 0 16 Q23 16 23 40 Z" fill={accent} />
      ) : (
        <>
          <path d="M-23 40 Q-23 15 0 15 Q23 15 23 40 Z" fill="#f5efe1" />
          <path d="M-18 24 Q0 33 18 24" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <path d="M-18 28 Q0 36 18 28" fill="none" stroke="#e0b343" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
      {/* neck */}
      <rect x="-4.5" y="7" width="9" height="11" rx="3" fill={skin} />
      <rect x="-4.5" y="7" width="9" height="4.5" fill="rgba(0,0,0,0.12)" />

      {/* hair (back layers) */}
      {style === "afro" && (
        <g fill={hair}>
          <circle cx="0" cy="-6" r="20" /><circle cx="0" cy="-18" r="10" />
          <circle cx="-12" cy="-14" r="9" /><circle cx="12" cy="-14" r="9" />
          <circle cx="-15" cy="-1" r="9" /><circle cx="15" cy="-1" r="9" />
          <circle cx="-10" cy="7" r="7" /><circle cx="10" cy="7" r="7" />
        </g>
      )}
      {style === "puffs" && (
        <g fill={hair}>
          <ellipse cx="0" cy="-9" rx="13" ry="10" />
          <circle cx="-12" cy="-15" r="8.5" /><circle cx="12" cy="-15" r="8.5" />
        </g>
      )}
      {style === "braids" && (
        <g>
          <ellipse cx="0" cy="-8" rx="13.5" ry="11" fill={hair} />
          <path d="M-11 -2 Q-17 12 -15 27" stroke={hair} strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M11 -2 Q17 12 15 27" stroke={hair} strokeWidth="7" fill="none" strokeLinecap="round" />
          {[10, 18, 26].map((yy) => (
            <g key={yy} fill={accent}>
              <circle cx="-15.5" cy={yy} r="1.9" />
              <circle cx="15.5" cy={yy} r="1.9" />
            </g>
          ))}
        </g>
      )}
      {style === "wrap" && <ellipse cx="0" cy="-6" rx="18" ry="16.5" fill={accent} />}

      {/* face */}
      <ellipse cx="0" cy="2" rx="12.3" ry="14" fill={skin} />

      {/* ears + gold hoops (female) */}
      {!male && (
        <>
          <circle cx="-12" cy="4" r="2.4" fill={skin} />
          <circle cx="12" cy="4" r="2.4" fill={skin} />
          <circle cx="-12" cy="8.5" r="2" fill="none" stroke="#e7bb46" strokeWidth="1.5" />
          <circle cx="12" cy="8.5" r="2" fill="none" stroke="#e7bb46" strokeWidth="1.5" />
        </>
      )}

      {/* hair (front layers) */}
      {(style === "puffs" || style === "braids") && <path d={bangs} fill={hair} />}
      {style === "short" && (
        <path d="M-13 1 Q-14 -16 0 -16 Q14 -16 13 1 Q12 -8 7 -9 Q3 -11 0 -10 Q-4 -11 -8 -9 Q-12 -8 -13 1 Z" fill={hair} />
      )}
      {style === "wrap" && (
        <>
          <path d="M-13 -1 Q-14 -17 0 -18 Q14 -17 13 -1 Q6 -9 0 -8 Q-6 -9 -13 -1 Z" fill={accent} />
          <path d="M-12 -2 Q0 -8 12 -2" stroke="rgba(0,0,0,0.12)" strokeWidth="1.6" fill="none" />
          <circle cx="11" cy="-15" r="3.4" fill={accent} stroke="rgba(0,0,0,0.1)" strokeWidth="0.6" />
        </>
      )}

      {/* eyes */}
      <ellipse cx="-5" cy="3" rx="2.7" ry="3.5" fill="#fff" />
      <circle cx="-5" cy="3.7" r="2.1" fill={eye} />
      <circle cx="-4.2" cy="2.7" r="0.7" fill="#fff" />
      <ellipse cx="5" cy="3" rx="2.7" ry="3.5" fill="#fff" />
      <circle cx="5" cy="3.7" r="2.1" fill={eye} />
      <circle cx="5.8" cy="2.7" r="0.7" fill="#fff" />
      {/* brows + blush + smile */}
      <path d="M-8 -1 q3 -1.6 6 0" stroke={hair} strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M2 -1 q3 -1.6 6 0" stroke={hair} strokeWidth="1" fill="none" strokeLinecap="round" />
      <ellipse cx="-7.5" cy="8.5" rx="2.6" ry="1.5" fill="#cf7a52" opacity="0.7" />
      <ellipse cx="7.5" cy="8.5" rx="2.6" ry="1.5" fill="#cf7a52" opacity="0.7" />
      <path d="M-3 10.5 q3 3 6 0" stroke="#5e3322" strokeWidth="1.2" fill="none" strokeLinecap="round" />

      {/* hair flower (afro/puffs only) */}
      {!male && (style === "afro" || style === "puffs") && (
        <g transform="translate(-12 -12)">
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx="0" cy="-2.4" r="1.9" fill={accent} transform={`rotate(${a})`} />
          ))}
          <circle r="1.6" fill="#f5c64c" />
        </g>
      )}
    </g>
  );
}

// A named avatar (creator or friend). Placeholder for an uploaded photo.
export function Avatar({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  const v = AVATARS[name] ?? AVATARS.maya;
  const gid = `av-${name}`;
  return (
    <svg
      viewBox="0 0 100 80"
      className={className}
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={v.bg[0]} />
          <stop offset="1" stopColor={v.bg[1]} />
        </linearGradient>
      </defs>
      <rect width="100" height="80" fill={`url(#${gid})`} />
      <path d="M16 14 c-2 -2 -5 0 -5 2.4 c0 2.4 5 4.8 5 4.8 c0 0 5 -2.4 5 -4.8 c0 -2.4 -3 -4.4 -5 -2.4 z" fill="#fff" opacity="0.45" />
      <g transform="translate(50 40) scale(1.3) translate(-50 -40)">
        <Girl x={50} v={v} />
      </g>
    </svg>
  );
}

// A realistic-looking leaf sprig (blade + midrib + veins on a stem).
export function LeafSprig({ className = "" }: Props) {
  const leaf = (tf: string) => (
    <g transform={tf}>
      <path
        d="M0 0 C-9 -7 -9 -23 0 -32 C9 -23 9 -7 0 0 Z"
        fill="url(#leaf-grad)"
        stroke="#3f6128"
        strokeWidth="1"
      />
      <path d="M0 -1 L0 -29" stroke="#3f6128" strokeWidth="1" fill="none" />
      <path
        d="M0 -8 q-5 -2 -7 -6 M0 -14 q-5 -2 -7 -6 M0 -20 q-4 -1.5 -6 -5 M0 -8 q5 -2 7 -6 M0 -14 q5 -2 7 -6 M0 -20 q4 -1.5 6 -5"
        stroke="#3f6128"
        strokeWidth="0.7"
        fill="none"
        opacity="0.7"
      />
    </g>
  );
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <defs>
        <linearGradient id="leaf-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9ac45f" />
          <stop offset="1" stopColor="#4e7d33" />
        </linearGradient>
      </defs>
      <path
        d="M54 98 C51 74 48 44 58 10"
        stroke="#5c7a3a"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
      />
      {leaf("translate(58 12) rotate(10) scale(0.8)")}
      {leaf("translate(50 40) rotate(-44) scale(0.98)")}
      {leaf("translate(52 64) rotate(42) scale(0.9)")}
      {leaf("translate(50 86) rotate(-30) scale(0.78)")}
    </svg>
  );
}

// A latte in a fluted cup on a wooden saucer with a leaf — die-cut sticker.
export function CoffeeCup({ className = "" }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      {/* leaf peeking from behind */}
      <g>
        <path
          d="M22 72 Q6 64 10 49 Q25 55 27 68 Q27 73 22 72 Z"
          fill="#6f9a4d"
          stroke="#fff"
          strokeWidth="4"
          paintOrder="stroke"
        />
        <path d="M12 52 Q20 62 25 70" stroke="#4f7536" strokeWidth="1" fill="none" />
      </g>

      {/* wooden saucer */}
      <ellipse cx="48" cy="83" rx="40" ry="11" fill="#5d3a22" stroke="#fff" strokeWidth="5" paintOrder="stroke" />
      <ellipse cx="48" cy="81" rx="40" ry="11" fill="#7d4e2e" />
      <ellipse cx="48" cy="80.5" rx="22" ry="6" fill="#6a4327" />
      <path d="M16 80 q32 11 64 0" stroke="#69411f" strokeWidth="1" fill="none" opacity="0.5" />

      {/* steam */}
      <g fill="none" stroke="#d9cdbb" strokeWidth="2.6" strokeLinecap="round" opacity="0.8">
        <path d="M40 34 q-5 -6 0 -11 q5 -6 0 -11" />
        <path d="M52 32 q-5 -6 0 -11 q5 -6 0 -11" />
      </g>

      {/* handle */}
      <path d="M66 49 q16 1 16 13 q0 13 -16 12" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" />
      <path d="M66 49 q16 1 16 13 q0 13 -16 12" fill="none" stroke="#fbf3e6" strokeWidth="6.5" strokeLinecap="round" />

      {/* cup */}
      <path
        d="M24 46 Q24 41 29 41 L63 41 Q68 41 68 46 Q68 67 55 74 Q50 77 46 77 Q42 77 37 74 Q24 67 24 46 Z"
        fill="#fbf3e6"
        stroke="#fff"
        strokeWidth="5"
        strokeLinejoin="round"
        paintOrder="stroke"
      />
      {/* flutes + left shading */}
      <g stroke="#ecdcc4" strokeWidth="1.3" fill="none" opacity="0.8" strokeLinecap="round">
        <path d="M34 45 Q33 61 40 72" />
        <path d="M46 45 L46 77" />
        <path d="M58 45 Q59 61 52 72" />
      </g>
      <path d="M28 47 Q28 64 38 73" stroke="#e7d6bd" strokeWidth="3" fill="none" opacity="0.6" strokeLinecap="round" />

      {/* latte + swirl art */}
      <ellipse cx="46" cy="45.5" rx="20.5" ry="5.7" fill="#8a5a37" />
      <ellipse cx="46" cy="45.5" rx="20.5" ry="5.7" fill="none" stroke="#a3744a" strokeWidth="1.4" />
      <path
        d="M39 45 q3 -4 7 -2 q4 2 1 5 q-4 3 -8 -1 q-4 -5 4 -7"
        fill="none"
        stroke="#f1e2c9"
        strokeWidth="1.7"
        strokeLinecap="round"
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
