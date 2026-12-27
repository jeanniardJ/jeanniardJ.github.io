import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Jonathan Jeanniard | Développeur Full Stack – recherche de stage 2027";
const description =
  "Jonathan Jeanniard, développeur Full Stack (C#/.NET, PHP/Symfony, React), en formation Concepteur Développeur d'Applications à l'ESRP de Millau. Recherche un stage de janvier à juin 2027 à Toulouse / Montauban.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jonathanjeanniard.me"),
  title,
  description,
  alternates: { canonical: "/" },
  manifest: "/manifest.json",
  icons: {
    icon: "/images/jj_logo_blanc.png",
    apple: "/images/jj_logo_blanc.png",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: "Jonathan Jeanniard",
    title,
    description,
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Jonathan Jeanniard, développeur Full Stack, recherche un stage de janvier à juin 2027",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="antialiased font-sans relative">
        <div className="crt-overlay"></div>
        <div className="fixed inset-0 grid-bg -z-10"></div>
        {children}
      </body>
    </html>
  );
}
