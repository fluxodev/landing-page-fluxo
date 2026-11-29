import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "../styles/design-tokens.css";
import "../styles/mineral.css";

const inter = localFont({
  src: "../public/fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "400 600",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Fluxo | Software House & Desenvolvimento Web",
    template: "%s | Fluxo",
  },
  description:
    "Software house especializada em desenvolvimento de sites, sistemas web, landing pages e soluções digitais sob medida.",
  keywords: [
    "software house",
    "desenvolvimento web",
    "criação de sites",
    "landing pages",
    "sistemas web",
    "empresa de tecnologia",
    "Campinas",
    "São Paulo"
  ],
  authors: [{ name: "Fluxo" }],
  creator: "Fluxo",
  metadataBase: new URL("https://sejafluxo.com"),
  openGraph: {
    title: "Fluxo | Software House",
    description: "Suas ideias, fluindo. Soluções digitais sob medida.",
    url: "https://sejafluxo.com",
    siteName: "Fluxo",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Fluxo Software House",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fluxo | Software House",
    description: "Desenvolvimento de sites, sistemas e landing pages.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br" className={inter.variable}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
