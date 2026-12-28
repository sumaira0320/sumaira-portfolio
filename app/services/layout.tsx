import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "Web development, e-commerce dashboards and backend services by Sumaira Ghazal, with live projects as proof.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | Sumaira Ghazal",
    description: "Web development, e-commerce dashboards and backend services by Sumaira Ghazal, with live projects as proof.",
    url: "/services",
    type: "website",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
