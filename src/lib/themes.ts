// Autograph book themes. Each theme is a palette applied per-book via CSS vars
// (see ThemedSurface), plus a cover "vibe" for the picker gallery.

export type ThemeVars = {
  paper: string;
  paper2: string;
  ink: string;
  inkSoft: string;
  rose: string;
  sky: string;
  sun: string;
  mint: string;
  lilac: string;
  line: string;
};

export type Theme = {
  id: string;
  name: string;
  desc: string;
  swatches: string[]; // dots shown on the card
  coverBg: string; // CSS background for the cover preview
  coverInk: string; // title color on the cover
  dark?: boolean;
  vars: ThemeVars;
};

export const THEMES: Theme[] = [
  {
    id: "simple-elegant",
    name: "Simple & Elegant",
    desc: "Clean, minimal and timeless.",
    swatches: ["#e7d8c0", "#d7a3a6", "#d8b48c", "#9db2c3", "#97a578"],
    coverBg: "linear-gradient(160deg,#faf4ea,#e7d8c0)",
    coverInk: "#3a4148",
    vars: {
      paper: "#f2e9db", paper2: "#faf4ea", ink: "#2e3a40", inkSoft: "#7a736a",
      rose: "#d7a3a6", sky: "#9db2c3", sun: "#d8b48c", mint: "#97a578",
      lilac: "#c2a9c9", line: "#ddd0ba",
    },
  },
  {
    id: "dreamy-pastel",
    name: "Dreamy Pastel",
    desc: "Soft colors and dreamy vibes.",
    swatches: ["#f0c8de", "#c9b3e8", "#a9c6e8", "#a9d8c4", "#f3d19e"],
    coverBg: "linear-gradient(160deg,#f0c8de,#c9b3e8 55%,#a9c6e8)",
    coverInk: "#5a4f72",
    vars: {
      paper: "#f4eef8", paper2: "#fdf8fc", ink: "#4a4160", inkSoft: "#8a82a0",
      rose: "#e7a9c6", sky: "#a9c6e8", sun: "#f3d19e", mint: "#a9d8c4",
      lilac: "#c9b3e8", line: "#e6dcee",
    },
  },
  {
    id: "dark-gold",
    name: "Dark & Gold",
    desc: "Bold, classy and modern.",
    swatches: ["#14141c", "#d9b25a", "#f0e6cf", "#33475b", "#e0b3a0"],
    coverBg: "radial-gradient(circle at 68% 22%,#2a2a3a,#14141c)",
    coverInk: "#d9b25a",
    dark: true,
    vars: {
      paper: "#15151d", paper2: "#212130", ink: "#f3ead2", inkSoft: "#b7ad93",
      rose: "#e0b3a0", sky: "#8fb0c8", sun: "#d9b25a", mint: "#9bb08a",
      lilac: "#b7a6d6", line: "#3a3a48",
    },
  },
  {
    id: "scrapbook",
    name: "Scrapbook",
    desc: "Fun, creative and nostalgic.",
    swatches: ["#8a6a3a", "#8b9a6b", "#cf9a5a", "#ece0c6", "#8ba7bd"],
    coverBg: "linear-gradient(160deg,#e6d6b6,#cbb083)",
    coverInk: "#4a3b2a",
    vars: {
      paper: "#dcc7a2", paper2: "#efe4cb", ink: "#4a3b2a", inkSoft: "#6f5c45",
      rose: "#c98f86", sky: "#8ba7bd", sun: "#cf9a5a", mint: "#8b9a6b",
      lilac: "#b39ab9", line: "#bfad86",
    },
  },
  {
    id: "floral-garden",
    name: "Floral Garden",
    desc: "Fresh, natural and beautiful.",
    swatches: ["#9cc09a", "#e2a6b0", "#e6c98a", "#a7c4cf", "#8aa06e"],
    coverBg: "linear-gradient(160deg,#f2f6ea,#cfe0c0)",
    coverInk: "#3f4a3a",
    vars: {
      paper: "#eef2e6", paper2: "#f9fbf3", ink: "#3f4a3a", inkSoft: "#78806e",
      rose: "#e2a6b0", sky: "#a7c4cf", sun: "#e6c98a", mint: "#9cc09a",
      lilac: "#cbb1d6", line: "#d9e0cd",
    },
  },
  {
    id: "photo-collage",
    name: "Photo Collage",
    desc: "Photos speak louder.",
    swatches: ["#cbb07a", "#6b6a50", "#8f9a6f", "#cf9a90", "#2f2c26"],
    coverBg: "linear-gradient(160deg,#efe9df,#cbb07a)",
    coverInk: "#2f2c26",
    vars: {
      paper: "#efe9df", paper2: "#faf6ef", ink: "#2f2c26", inkSoft: "#746d60",
      rose: "#cf9a90", sky: "#9aa9a0", sun: "#cbb07a", mint: "#8f9a6f",
      lilac: "#b6a48f", line: "#ddd3c4",
    },
  },
  {
    id: "galaxy-vibes",
    name: "Galaxy Vibes",
    desc: "For the dreamers.",
    swatches: ["#2a1f4d", "#b9a0ea", "#8fa9e0", "#e6a6c6", "#e8c06a"],
    coverBg: "radial-gradient(circle at 60% 25%,#3a2a66,#1c1730)",
    coverInk: "#e7dcff",
    dark: true,
    vars: {
      paper: "#1c1730", paper2: "#292142", ink: "#eee6f7", inkSoft: "#b4a9cf",
      rose: "#e6a6c6", sky: "#8fa9e0", sun: "#e8c06a", mint: "#9fd0c0",
      lilac: "#b9a0ea", line: "#3a3357",
    },
  },
  {
    id: "boho-soul",
    name: "Boho Soul",
    desc: "Earthy, warm and artistic.",
    swatches: ["#c07a4f", "#d1a768", "#9aa06e", "#ece0d0", "#7a5a42"],
    coverBg: "linear-gradient(160deg,#ece0d0,#c98a6a)",
    coverInk: "#4a382c",
    vars: {
      paper: "#ece0d0", paper2: "#f7efe3", ink: "#4a382c", inkSoft: "#7c6a58",
      rose: "#c98a6a", sky: "#a2ab97", sun: "#d1a768", mint: "#9aa06e",
      lilac: "#bfa08c", line: "#dccbb4",
    },
  },
  {
    id: "minimal-bw",
    name: "Minimal Black & White",
    desc: "Simple, stylish and crisp.",
    swatches: ["#1a1a1a", "#7a7a7a", "#bdbdbd", "#e2e2e2", "#ffffff"],
    coverBg: "linear-gradient(160deg,#ffffff,#eaeaea)",
    coverInk: "#1a1a1a",
    vars: {
      paper: "#ffffff", paper2: "#f4f4f4", ink: "#1a1a1a", inkSoft: "#777777",
      rose: "#9a9a9a", sky: "#a8a8a8", sun: "#c2c2c2", mint: "#b0b0b0",
      lilac: "#c8c8c8", line: "#e4e4e4",
    },
  },
  {
    id: "kids-fun",
    name: "Kids & Fun",
    desc: "Colorful, playful and happy.",
    swatches: ["#ffd35c", "#86d6a6", "#ff9ec2", "#7fc6ef", "#b79cf0"],
    coverBg: "linear-gradient(160deg,#fffdf5,#ffe6b0)",
    coverInk: "#3a3550",
    vars: {
      paper: "#fffdf5", paper2: "#ffffff", ink: "#3a3550", inkSoft: "#7a7590",
      rose: "#ff9ec2", sky: "#7fc6ef", sun: "#ffd35c", mint: "#86d6a6",
      lilac: "#b79cf0", line: "#ffe6b0",
    },
  },
];

export const DEFAULT_THEME = "simple-elegant";
export const THEME_IDS = THEMES.map((t) => t.id);

export function getTheme(id: string | null | undefined): Theme {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}

// The CSS custom properties to spread onto a wrapper's `style`.
export function themeStyle(id: string | null | undefined): React.CSSProperties {
  const v = getTheme(id).vars;
  return {
    "--color-paper": v.paper,
    "--color-paper-2": v.paper2,
    "--color-ink": v.ink,
    "--color-ink-soft": v.inkSoft,
    "--color-rose": v.rose,
    "--color-sky": v.sky,
    "--color-sun": v.sun,
    "--color-mint": v.mint,
    "--color-lilac": v.lilac,
    "--color-line": v.line,
  } as React.CSSProperties;
}
