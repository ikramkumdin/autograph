import { useSyncExternalStore } from "react";

// How each template looks as a real, physical book on the landing page.
// Index-aligned with THEMES in landingThemes.ts and lib/themes.ts.
// A template only ever changes the book: never the page around it.

export type BookLook = {
  id: string; // landing theme id
  cover: string; // base cover colour(s)
  material: "cloth" | "leather" | "paper" | "linen" | "kraft";
  foil: string; // title colour, stamped or printed
  titleFont: "serif" | "script" | "sans";
  page: string; // page paper tint
  ink: string; // handwriting ink on the pages
  ribbon: string;
};

export const BOOK_LOOKS: BookLook[] = [
  { id: "simple", cover: "linear-gradient(160deg,#efe6d2,#e0d3b6)", material: "linen", foil: "#8a6a3a", titleFont: "serif", page: "#fbf7ee", ink: "#1f2a44", ribbon: "#a0402f" },
  { id: "pastel", cover: "linear-gradient(150deg,#ecc9d6,#cbc2e6 60%,#b9cbe6)", material: "cloth", foil: "#fdfaff", titleFont: "script", page: "#fcf8fb", ink: "#3d3270", ribbon: "#8f7cc4" },
  { id: "dark", cover: "linear-gradient(165deg,#2a2117,#120d08)", material: "leather", foil: "#d8b066", titleFont: "serif", page: "#f7f0e1", ink: "#1b1b1b", ribbon: "#b8913f" },
  { id: "scrapbook", cover: "linear-gradient(160deg,#c6a274,#a88257)", material: "kraft", foil: "#3b2d1c", titleFont: "script", page: "#f6efdf", ink: "#3a2a1a", ribbon: "#7a5a36" },
  { id: "floral", cover: "linear-gradient(170deg,#e9efe1,#d6e0cb)", material: "linen", foil: "#6d7f55", titleFont: "serif", page: "#fbf8f0", ink: "#2c3a28", ribbon: "#c47a88" },
  { id: "collage", cover: "linear-gradient(160deg,#5d6a73,#3f4a52)", material: "cloth", foil: "#f2ede2", titleFont: "sans", page: "#f8f6f0", ink: "#1e2a36", ribbon: "#d8c39a" },
  { id: "galaxy", cover: "linear-gradient(160deg,#2c2a5a,#15132e)", material: "cloth", foil: "#cfd3ea", titleFont: "serif", page: "#f6f5f8", ink: "#262463", ribbon: "#8f86d8" },
  { id: "boho", cover: "linear-gradient(170deg,#b7653c,#8e4826)", material: "leather", foil: "#f1dcc0", titleFont: "script", page: "#f7eedf", ink: "#4a2a18", ribbon: "#e0b07a" },
  { id: "minimal", cover: "linear-gradient(170deg,#f6f5f1,#e8e6df)", material: "paper", foil: "#1c1c1a", titleFont: "sans", page: "#fdfdfb", ink: "#111111", ribbon: "#1c1c1a" },
  { id: "kids", cover: "linear-gradient(165deg,#f5c84c,#e9a92d)", material: "cloth", foil: "#2c4a7a", titleFont: "script", page: "#fffaf0", ink: "#1f4fa0", ribbon: "#e0566b" },
];

// Your own photos. Put the files in /public/photos and set the paths here.
// While a path is null, a plain labelled frame stands in for the photo.
export const PHOTOS: {
  hero: string | null;
  owner: string | null;
  friend: string | null;
} = {
  hero: null,
  owner: null,
  friend: null,
};

const KEY = "autograph.cover";

const EVENT = "autograph-cover";

export function saveCover(i: number) {
  try {
    localStorage.setItem(KEY, String(i));
    window.dispatchEvent(new Event(EVENT));
  } catch {}
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

// The cover picked last time on this device (null until one is picked).
export function useStoredCover(): number | null {
  return useSyncExternalStore(subscribe, loadCover, () => null);
}

export function loadCover(): number | null {
  try {
    const v = localStorage.getItem(KEY);
    if (v == null) return null;
    const n = Number(v);
    return Number.isInteger(n) && n >= 0 && n < BOOK_LOOKS.length ? n : null;
  } catch {
    return null;
  }
}
