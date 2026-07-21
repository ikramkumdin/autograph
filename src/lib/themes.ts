// Autograph book styles. Each is a palette applied per-book via CSS vars
// (see ThemedSurface), plus a cover "vibe" for the picker/showcase gallery.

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
  swatches: string[];
  coverBg: string;
  coverInk: string;
  dark?: boolean;
  popular?: boolean;
  vars: ThemeVars;
};

export const THEMES: Theme[] = [
  {
    id: "blush-bloom",
    name: "Blush Bloom",
    desc: "Soft, romantic and timeless.",
    popular: true,
    swatches: ["#d98a9a", "#e0a48f", "#e6cfa8", "#9fb6c4"],
    coverBg: "linear-gradient(160deg,#f2d3d0,#e7b8bd)",
    coverInk: "#7a4a4e",
    vars: {
      paper: "#f6ece8", paper2: "#fdf6f3", ink: "#4a3a3c", inkSoft: "#8a787a",
      rose: "#d98a9a", sky: "#9db6c4", sun: "#e6cfa8", mint: "#9caf8e",
      lilac: "#c9a9c2", line: "#eddcd6",
    },
  },
  {
    id: "sage-garden",
    name: "Sage Garden",
    desc: "Calm, natural and refreshing.",
    swatches: ["#8faa72", "#c9c39a", "#e7ddc4", "#9fb6c4"],
    coverBg: "linear-gradient(160deg,#9db187,#7e9468)",
    coverInk: "#eef2e4",
    vars: {
      paper: "#eef1e8", paper2: "#f8faf3", ink: "#3f4a3a", inkSoft: "#77806e",
      rose: "#cf9aa0", sky: "#a7bcc4", sun: "#d6c088", mint: "#8faa72",
      lilac: "#bfb0c9", line: "#dce2d0",
    },
  },
  {
    id: "vintage-journal",
    name: "Vintage Journal",
    desc: "Classic, nostalgic and heartfelt.",
    swatches: ["#8a6a3a", "#c7a06a", "#e6d6b6", "#8b9a6b"],
    coverBg: "linear-gradient(160deg,#e3d3ad,#cdb384)",
    coverInk: "#5a4632",
    vars: {
      paper: "#e8dabf", paper2: "#f3e9d4", ink: "#4a3b2a", inkSoft: "#6f5c45",
      rose: "#c98f86", sky: "#8ba7bd", sun: "#cf9a5a", mint: "#8b9a6b",
      lilac: "#b39ab9", line: "#cbb88f",
    },
  },
  {
    id: "midnight-stars",
    name: "Midnight Stars",
    desc: "Elegant, modern and sophisticated.",
    dark: true,
    swatches: ["#141a2c", "#8a93a8", "#c9cede", "#d9b25a"],
    coverBg: "radial-gradient(circle at 65% 26%,#26305a,#141a2c)",
    coverInk: "#d9b25a",
    vars: {
      paper: "#141a2c", paper2: "#1f2740", ink: "#eef1f8", inkSoft: "#a9b2cf",
      rose: "#d9a6b0", sky: "#8fa9c8", sun: "#d9b25a", mint: "#9bb08a",
      lilac: "#b7a6d6", line: "#333b57",
    },
  },
  {
    id: "dreamy-pastel",
    name: "Dreamy Pastel",
    desc: "Soft, dreamy and whimsical.",
    swatches: ["#e9b8d6", "#c9b3e8", "#a9c6e8", "#e6cfa8"],
    coverBg: "linear-gradient(160deg,#f3cfe2,#cdbced 60%,#bcd3ee)",
    coverInk: "#6a5a78",
    vars: {
      paper: "#f4eef8", paper2: "#fdf8fc", ink: "#4a4160", inkSoft: "#8a82a0",
      rose: "#e7a9c6", sky: "#a9c6e8", sun: "#f3d19e", mint: "#a9d8c4",
      lilac: "#c9b3e8", line: "#e6dcee",
    },
  },
  {
    id: "memories-unfold",
    name: "Memories Unfold",
    desc: "Creative, fun and personal.",
    swatches: ["#6e4a2c", "#c19a6a", "#e6d6b6", "#8b9a6b"],
    coverBg: "linear-gradient(160deg,#cdb389,#b1966a)",
    coverInk: "#4a3b2a",
    vars: {
      paper: "#ddccb0", paper2: "#efe4cd", ink: "#4a3b2a", inkSoft: "#6f5c45",
      rose: "#c98f86", sky: "#8ba7bd", sun: "#cf9a5a", mint: "#8b9a6b",
      lilac: "#b39ab9", line: "#c8b58c",
    },
  },
  {
    id: "golden-hour",
    name: "Golden Hour",
    desc: "Warm, golden and joyful.",
    swatches: ["#e6b45e", "#e0a07f", "#efd9b6", "#a2ab8a"],
    coverBg: "linear-gradient(160deg,#f4d29a,#e6a878)",
    coverInk: "#5a4230",
    vars: {
      paper: "#f6ece0", paper2: "#fdf6ee", ink: "#4a3a2e", inkSoft: "#837062",
      rose: "#e0a07f", sky: "#a9b9bd", sun: "#e6b45e", mint: "#a2ab8a",
      lilac: "#c9a9b9", line: "#ecdcca",
    },
  },
  {
    id: "kids-fun",
    name: "Kids & Fun",
    desc: "Colorful, playful and happy.",
    swatches: ["#ffd35c", "#86d6a6", "#ff9ec2", "#7fc6ef"],
    coverBg: "linear-gradient(160deg,#fff3c9,#ffd9e6)",
    coverInk: "#5a5170",
    vars: {
      paper: "#fffdf5", paper2: "#ffffff", ink: "#3a3550", inkSoft: "#7a7590",
      rose: "#ff9ec2", sky: "#7fc6ef", sun: "#ffd35c", mint: "#86d6a6",
      lilac: "#b79cf0", line: "#ffe6b0",
    },
  },
];

export const DEFAULT_THEME = "blush-bloom";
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
