// Generated soft SVG section backgrounds.
const bg = (c1: string, c2: string) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="1600" height="900" fill="url(#g)"/><circle cx="1350" cy="140" r="320" fill="rgba(255,255,255,0.35)"/><circle cx="180" cy="760" r="260" fill="rgba(255,255,255,0.30)"/></svg>`,
  ).toString("base64");

export const sectionBackgrounds: Record<string, string> = {
  hero: bg("#e6edf3", "#ffffff"),
  estatehub: bg("#eaf2f8", "#ffffff"),
  services: bg("#f7f9fb", "#e6edf3"),
  projects: bg("#e6edf3", "#ffffff"),
  about: bg("#f7f9fb", "#ffffff"),
  certificates: bg("#eaf2f8", "#ffffff"),
  contact: bg("#0b2a4a", "#16456e"),
  footer: bg("#0d0d0d", "#16456e"),
};
