import type { ReactNode } from "react";

// The printed or stamped design on the front of each cover.
// Drawn on a 100 x 136 front board; cloth texture and light go on top in CSS.

const SERIF = "'Playfair Display', Georgia, serif";
const SCRIPT = "'Dancing Script', 'Caveat', cursive";
const MARKER = "'Caveat', cursive";

function Caps({ y, color, size = 8.4, children }: { y: number; color: string; size?: number; children: ReactNode }) {
  return (
    <text x="52" y={y} textAnchor="middle" fill={color} fontFamily={SERIF} fontSize={size} fontWeight="600" letterSpacing="1">
      {children}
    </text>
  );
}

function Script({ y, color, size = 15, x = 52, rotate = -4 }: { y: number; color: string; size?: number; x?: number; rotate?: number }) {
  return (
    <text x={x} y={y} textAnchor="middle" fill={color} fontFamily={SCRIPT} fontWeight="700" fontSize={size} transform={`rotate(${rotate} ${x} ${y})`}>
      Autograph
    </text>
  );
}

const leaf = (x: number, y: number, r: number, c: string, s = 1) => (
  <ellipse cx={x} cy={y} rx={3.2 * s} ry={6.6 * s} transform={`rotate(${r} ${x} ${y})`} fill="none" stroke={c} strokeWidth="1" />
);

const blossom = (x: number, y: number, s = 1, c = "#f6dbe2") => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 72, 144, 216, 288].map((a) => (
      <ellipse key={a} cx="0" cy="-3.2" rx="2.4" ry="3.2" fill={c} stroke="#e7a3b4" strokeWidth=".3" transform={`rotate(${a})`} />
    ))}
    <circle r=".9" fill="#c9566f" />
  </g>
);

const flower = (x: number, h: number, c: string) => (
  <g>
    <path d={`M${x} 136 C ${x - 3} ${136 - h / 2}, ${x + 3} ${136 - h / 1.4}, ${x} ${136 - h}`} stroke="#6f8a52" strokeWidth="1.1" fill="none" />
    <path d={`M${x} ${136 - h / 2} q -5 -3 -7 -8`} stroke="#6f8a52" strokeWidth=".9" fill="none" />
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <ellipse key={a} cx={x} cy={136 - h - 3} rx="1.9" ry="3.3" fill={c} transform={`rotate(${a} ${x} ${136 - h})`} />
    ))}
    <circle cx={x} cy={136 - h} r="1.5" fill="#e9b949" />
  </g>
);

const STARS = Array.from({ length: 38 }, (_, i) => ({ x: (i * 37.3) % 96 + 2, y: (i * 23.7) % 84 + 4, r: i % 7 === 0 ? 0.9 : 0.4 }));

export function CoverArt({ id }: { id: string }) {
  switch (id) {
    case "simple": // cream linen, a gold botanical sprig
      return (
        <>
          <rect width="100" height="136" fill="#ebe2cd" />
          <path d="M80 124 C 76 96, 82 70, 74 34" stroke="#a7834a" strokeWidth="1.1" fill="none" />
          {leaf(72, 50, -30, "#a7834a")}{leaf(81, 60, 30, "#a7834a")}{leaf(74, 72, -35, "#a7834a")}{leaf(83, 84, 28, "#a7834a")}{leaf(76, 96, -30, "#a7834a")}{leaf(82, 108, 25, "#a7834a")}{leaf(73, 40, -10, "#a7834a", .8)}
          <text x="40" y="60" textAnchor="middle" fill="#5a4630" fontFamily={SERIF} fontSize="10.5" fontWeight="500">Our</text>
          <text x="40" y="74" textAnchor="middle" fill="#5a4630" fontFamily={SERIF} fontSize="10.5" fontWeight="500">Autographs</text>
        </>
      );
    case "pastel": // blush cloth, cherry blossom branch
      return (
        <>
          <rect width="100" height="136" fill="#f0c3cd" />
          <path d="M0 14 C 16 22, 22 40, 36 46 M10 22 C 6 40, 14 54, 8 70 M22 34 C 32 28, 40 18, 50 14 M0 80 C 6 84, 8 92, 4 102" stroke="#6b4a3a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {blossom(36, 46, 1.5)}{blossom(50, 14, 1.3)}{blossom(8, 70, 1.4)}{blossom(18, 28, 1.2)}{blossom(40, 24, 1.1)}{blossom(5, 46, 1.3)}{blossom(26, 54, 1, "#fff")}{blossom(44, 6, 1, "#fff")}{blossom(4, 100, 1.2)}{blossom(12, 88, .9, "#fff")}{blossom(28, 38, .9)}
          <Script y={84} x={58} color="#4b2636" size={19} />
          <path d="M42 98 q 8 5 16 0 q 8 -5 16 0" stroke="#4b2636" strokeWidth=".8" fill="none" />
          <path d="M58 98 c -2.4 -3.6 -6 -1.2 -3.6 2.4 l 3.6 3.6 l 3.6 -3.6 c 2.4 -3.6 -1.2 -6 -3.6 -2.4z" fill="none" stroke="#4b2636" strokeWidth=".8" />
        </>
      );
    case "dark": // black cloth, gold foil frame
      return (
        <>
          <rect width="100" height="136" fill="#1f1d1b" />
          <rect x="12" y="12" width="80" height="112" fill="none" stroke="#c9a45a" strokeWidth=".6" />
          <rect x="15" y="15" width="74" height="106" fill="none" stroke="#c9a45a" strokeWidth=".3" />
          <Caps y={66} color="#d8b56b" size={9}>AUTOGRAPH</Caps>
          <line x1="38" y1="74" x2="66" y2="74" stroke="#c9a45a" strokeWidth=".7" />
          <text x="52" y="82" textAnchor="middle" fill="#c9a45a" fontFamily={SERIF} fontSize="5.4" letterSpacing="1.2">CLASS OF 2026</text>
        </>
      );
    case "scrapbook": // kraft board with a taped photo
      return (
        <>
          <rect width="100" height="136" fill="#b88b58" />
          <g transform="rotate(-4 52 52)">
            <rect x="24" y="22" width="56" height="60" fill="#fbf8f1" />
            <image href="/photos/lake.jpg" x="28" y="26" width="48" height="44" preserveAspectRatio="xMidYMid slice" />
            <text x="52" y="78" textAnchor="middle" fill="#3c2e1e" fontFamily={MARKER} fontSize="6">us, always</text>
            <rect x="40" y="18" width="24" height="8" fill="rgba(240,226,196,.85)" transform="rotate(6 52 22)" />
          </g>
          <Script y={112} color="#2f2214" size={19} rotate={-3} />
        </>
      );
    case "floral": // cream linen, painted wildflowers
      return (
        <>
          <rect width="100" height="136" fill="#efe8d8" />
          {flower(14, 70, "#b78bc7")}{flower(22, 50, "#e3a64b")}{flower(80, 64, "#c97a8a")}{flower(88, 44, "#b78bc7")}{flower(70, 36, "#e3a64b")}{flower(30, 32, "#c97a8a")}
          <Caps y={42} color="#4a5638" size={8.6}>AUTOGRAPHS</Caps>
          <text x="52" y="52" textAnchor="middle" fill="#6a7550" fontFamily={SERIF} fontSize="6" fontStyle="italic">a book of friends</text>
        </>
      );
    case "collage": // a printed photo cover
      return (
        <>
          <image href="/photos/highlands.jpg" x="0" y="0" width="100" height="136" preserveAspectRatio="xMidYMid slice" />
          <rect width="100" height="136" fill="url(#cvFade)" />
          <defs>
            <linearGradient id="cvFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1d1430" stopOpacity=".55" /><stop offset=".45" stopColor="#1d1430" stopOpacity="0" />
            </linearGradient>
          </defs>
          <Script y={42} color="#fff6ea" size={20} />
          <path d="M34 48 q 18 -4 36 -1" stroke="#fff6ea" strokeWidth=".7" fill="none" />
        </>
      );
    case "galaxy": // navy, stars, moon and pines
      return (
        <>
          <defs>
            <linearGradient id="cvSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#141a3f" /><stop offset="1" stopColor="#2a3778" />
            </linearGradient>
          </defs>
          <rect width="100" height="136" fill="url(#cvSky)" />
          {STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#eef0ff" opacity={0.5 + (i % 3) * 0.2} />)}
          <circle cx="72" cy="26" r="8" fill="#f4ecc8" />
          <circle cx="76" cy="23" r="7.4" fill="#1a2250" />
          <path d="M0 136 L0 116 L5 104 L10 116 L14 100 L19 116 L24 106 L29 118 L34 98 L40 118 L46 108 L52 120 L58 102 L64 118 L70 106 L76 120 L82 100 L88 116 L94 104 L100 114 L100 136z" fill="#0c1230" />
          <Script y={76} color="#f2f0ff" size={19} />
          <path d="M34 82 q 18 -4 36 -1" stroke="#f2f0ff" strokeWidth=".6" fill="none" />
        </>
      );
    case "boho": // terracotta, a stamped sun
      return (
        <>
          <rect width="100" height="136" fill="#b8572e" />
          <path d="M38 52 a 14 14 0 0 1 28 0z" fill="#e7c27c" />
          {Array.from({ length: 13 }, (_, i) => {
            const a = Math.PI - (i * Math.PI) / 12;
            return <line key={i} x1={52 + Math.cos(a) * 17} y1={52 - Math.sin(a) * 17} x2={52 + Math.cos(a) * 25} y2={52 - Math.sin(a) * 25} stroke="#e7c27c" strokeWidth=".9" strokeLinecap="round" />;
          })}
          <line x1="30" y1="54" x2="74" y2="54" stroke="#e7c27c" strokeWidth=".8" />
          <Caps y={74} color="#f2d9a6" size={10}>GOLDEN</Caps>
          <Caps y={88} color="#f2d9a6" size={10}>MEMORIES</Caps>
        </>
      );
    case "minimal": // white board, black type
      return (
        <>
          <rect width="100" height="136" fill="#f3f2ee" />
          <text x="52" y="62" textAnchor="middle" fill="#1b1b1a" fontFamily={SERIF} fontSize="15" fontWeight="500">Autograph</text>
          <line x1="42" y1="72" x2="62" y2="72" stroke="#1b1b1a" strokeWidth=".6" />
          <text x="52" y="83" textAnchor="middle" fill="#55554f" fontFamily={SERIF} fontSize="5.6" letterSpacing="1.4">VOLUME ONE</text>
        </>
      );
    case "kids": // sunny yellow with stickers
    default:
      return (
        <>
          <rect width="100" height="136" fill="#f3c546" />
          <path d="M22 44 a 30 30 0 0 1 60 0" fill="none" stroke="#e5566c" strokeWidth="4" />
          <path d="M27 44 a 25 25 0 0 1 50 0" fill="none" stroke="#f39a3d" strokeWidth="4" />
          <path d="M32 44 a 20 20 0 0 1 40 0" fill="none" stroke="#5bb07a" strokeWidth="4" />
          <path d="M37 44 a 15 15 0 0 1 30 0" fill="none" stroke="#4f8fd6" strokeWidth="4" />
          <Script y={82} color="#253f73" size={20} />
          <path d="M18 108 l2 4 4 .5 -3 3 .8 4 -3.8-2 -3.8 2 .8-4 -3-3 4-.5z" fill="#e5566c" />
          <path d="M80 100 c -2 -3 -6 -1 -4 2 l 4 4 l 4 -4 c 2 -3 -2 -5 -4 -2z" fill="#4f8fd6" />
          <circle cx="60" cy="116" r="3" fill="#5bb07a" />
        </>
      );
  }
}
