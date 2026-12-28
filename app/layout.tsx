import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ScrollToTop } from "@/components/ScrollToTop";
import { ConditionalNavbar, ConditionalFooter, ConditionalEmailFloat } from "../components/ConditionalLayout";
import { CookieConsent } from "@/components/CookieConsent";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://sumaira-portfolio-beta.vercel.app";

const SITE_DESCRIPTION =
  "Sumaira Ghazal is a BSIT final-year student and Full Stack Developer from Mananwala, Pakistan building web products with React, Node.js, Django and MongoDB. Creator of EstateHub, Aura and ConnectHub, all live.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sumaira Ghazal | Full Stack Developer — MERN & Django",
    template: "%s | Sumaira Ghazal",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Sumaira Ghazal",
    "Full Stack Developer Pakistan",
    "MERN Developer",
    "React Developer",
    "Django Developer",
    "Web Developer Mananwala",
    "Web Developer Sheikhupura",
    "estatehub.site",
  ],
  authors: [{ name: "Sumaira Ghazal", url: SITE_URL }],
  creator: "Sumaira Ghazal",
  publisher: "Sumaira Ghazal",
  category: "technology",
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Sumaira Ghazal — Full Stack Developer",
    title: "Sumaira Ghazal | Full Stack Developer — MERN & Django",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/profile-photo",
        width: 640,
        height: 640,
        alt: "Sumaira Ghazal, Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sumaira Ghazal | Full Stack Developer — MERN & Django",
    description: SITE_DESCRIPTION,
    images: ["/profile-photo"],
  },
  other: {
    "geo.region": "PK-PB",
    "geo.placename": "Mananwala, Sheikhupura, Pakistan",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Sumaira Ghazal",
      alternateName: "Sumaira Ghazal",
      url: SITE_URL,
      image: `${SITE_URL}/profile-photo`,
      jobTitle: "Full Stack Developer",
      description: SITE_DESCRIPTION,
      email: "sumairaghazal0320@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mananwala",
        addressRegion: "Sheikhupura, Punjab",
        addressCountry: "PK",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Baba Guru Nanak University",
      },
      knowsAbout: [
        "React", "Node.js", "Express", "MongoDB", "Python", "Django",
        "JavaScript", "MERN Stack", "REST APIs", "MySQL",
      ],
      sameAs: [
        "https://github.com/sumaira0320",
        "https://www.linkedin.com/in/sumaira-ghazal-b05b15407",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Sumaira Ghazal — Full Stack Developer",
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#0067b8",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors duration-300 flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          disableTransitionOnChange
        >
          <LayoutContent>{children}</LayoutContent>
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}

function LayoutContent({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ConditionalNavbar />
      <main className="flex-grow pt-[72px]">
        {children}
      </main>
      <ConditionalFooter />
      <ConditionalEmailFloat />
      <ScrollToTop />
      <CookieConsent />
    </>
  );
}
