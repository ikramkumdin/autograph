// Built-in artwork friends can add when they don't want to upload a photo.
// Authored as self-contained SVGs (no external refs) so they rasterize cleanly.

function avatarSvg(c1: string, c2: string, id: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="160" height="160" rx="24" fill="url(#${id})"/><circle cx="80" cy="62" r="28" fill="#ffffff" opacity="0.92"/><path d="M34 150 C34 108 60 92 80 92 C100 92 126 108 126 150 Z" fill="#ffffff" opacity="0.92"/></svg>`;
}

function posterSvg(c1: string, c2: string, ink: string, text: string, id: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="260" viewBox="0 0 200 260"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="200" height="260" rx="12" fill="url(#${id})"/><circle cx="162" cy="40" r="16" fill="${ink}" opacity="0.35"/><circle cx="38" cy="222" r="11" fill="${ink}" opacity="0.3"/><text x="100" y="140" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-size="26" fill="${ink}">${text}</text></svg>`;
}

export const AVATARS: { id: string; svg: string }[] = [
  ["#f6c9d4", "#e79bb0"],
  ["#cdb4e8", "#a98fd8"],
  ["#a9d8c4", "#7cc0a6"],
  ["#f3d19e", "#e0a95f"],
  ["#a9c6e8", "#7ba3d8"],
  ["#e8b9a0", "#d18f6f"],
].map(([c1, c2], i) => ({ id: `av${i}`, svg: avatarSvg(c1, c2, `av${i}`) }));

export const POSTERS: { id: string; svg: string }[] = [
  ["#f7d8e2", "#dcd4f0", "#6d6394", "Good vibes"],
  ["#241c11", "#0f0b07", "#d9b36a", "Stay golden"],
  ["#faf3e6", "#f1e6d2", "#8a7a5c", "Bloom"],
  ["#584a92", "#1e1840", "#ece6fa", "Dream big"],
  ["#f2e4d0", "#c96f3f", "#7a4a2a", "Sunshine"],
  ["#fdf7ec", "#f7ecd8", "#4a443c", "Be kind"],
].map(([c1, c2, ink, text], i) => ({
  id: `ps${i}`,
  svg: posterSvg(c1, c2, ink, text, `ps${i}`),
}));

// Inline data URL for previews / <img> sources.
export function svgDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
