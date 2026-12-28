// Generated SVG project covers for Sumaira Ghazal's projects.
const cover = (title: string, sub: string, c1: string, c2: string) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="1200" height="675" fill="url(#g)"/><circle cx="1020" cy="110" r="180" fill="rgba(255,255,255,0.12)"/><circle cx="140" cy="580" r="140" fill="rgba(255,255,255,0.10)"/><text x="80" y="330" font-family="Arial, sans-serif" font-size="92" font-weight="800" fill="#ffffff">${title}</text><text x="84" y="400" font-family="Arial, sans-serif" font-size="36" fill="rgba(255,255,255,0.85)">${sub}</text><text x="84" y="590" font-family="Arial, sans-serif" font-size="26" letter-spacing="4" fill="rgba(255,255,255,0.7)">SUMAIRA GHAZAL</text></svg>`,
  ).toString("base64");

export const projectCovers: Record<string, string> = {
  estatehub: cover("EstateHub", "MERN Real Estate Platform", "#0b2a4a", "#0067b8"),
  aura: cover("Aura.", "Django E-Commerce Platform", "#581c87", "#9333ea"),
  connecthub: cover("ConnectHub", "Social Web App", "#0b1526", "#2563eb"),
  portfolio: cover("Sumaira Ghazal", "Full Stack Developer Portfolio", "#7f1d2d", "#d90429"),
};
