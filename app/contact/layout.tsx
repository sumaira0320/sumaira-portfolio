import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Sumaira Ghazal for internship or project opportunities. Email sumairaghazal0320@gmail.com, Mananwala, Sheikhupura, Pakistan.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Sumaira Ghazal",
    description: "Contact Sumaira Ghazal for internship or project opportunities. Email sumairaghazal0320@gmail.com, Mananwala, Sheikhupura, Pakistan.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
