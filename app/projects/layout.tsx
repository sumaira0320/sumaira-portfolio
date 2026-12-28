import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Live projects by Sumaira Ghazal: EstateHub MERN real estate, Aura Django e-commerce, ConnectHub social app and personal portfolio.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | Sumaira Ghazal",
    description: "Live projects by Sumaira Ghazal: EstateHub MERN real estate, Aura Django e-commerce, ConnectHub social app and personal portfolio.",
    url: "/projects",
    type: "website",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
