import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About Sumaira Ghazal, BSIT final-year student at Baba Guru Nanak University and Full Stack Developer (MERN & Django) from Mananwala, Pakistan.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Sumaira Ghazal",
    description: "About Sumaira Ghazal, BSIT final-year student at Baba Guru Nanak University and Full Stack Developer (MERN & Django) from Mananwala, Pakistan.",
    url: "/about",
    type: "website",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
