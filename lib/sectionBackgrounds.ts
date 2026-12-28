// Subtle patterned SVG section backgrounds (no external images).
const bg = (c1: string, c2: string, accent: string) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><pattern id="dots" width="56" height="56" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="3" fill="${accent}" fill-opacity="0.14"/></pattern></defs><rect width="1600" height="900" fill="url(#g)"/><rect width="1600" height="900" fill="url(#dots)"/><circle cx="1380" cy="120" r="340" fill="${accent}" fill-opacity="0.10"/><circle cx="160" cy="800" r="280" fill="${accent}" fill-opacity="0.08"/><path d="M0 720 Q 400 600 800 700 T 1600 640 V900 H0 Z" fill="${accent}" fill-opacity="0.07"/></svg>`,
  ).toString("base64");

export const sectionBackgrounds: Record<string, string> = {
  hero: bg("#e6edf3", "#ffffff", "#0067b8"),
  estatehub: bg("#eaf2f8", "#ffffff", "#0067b8"),
  services: bg("#f7f9fb", "#e6edf3", "#0e7c5b"),
  projects: bg("#e6edf3", "#ffffff", "#6d28d9"),
  about: bg("#f7f9fb", "#ffffff", "#d90429"),
  certificates: bg("#eaf2f8", "#ffffff", "#b45309"),
  contact: bg("#0b2a4a", "#16456e", "#7cc4ff"),
  footer: bg("#0d0d0d", "#16456e", "#7cc4ff"),
};
