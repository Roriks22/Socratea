import "../src/assets/styles/main.scss";
import MainNavigation from "../src/assets/components/MainNavigation";
import Footer from "../src/assets/pages/home/Footer";
import CookieConsentBanner from "../src/assets/components/CookieConsentBanner";
import RouteScrollManager from "../src/assets/components/RouteScrollManager";
import StructuredDataMarkup from "../src/assets/components/StructuredDataMarkup";
import RevealManager from "./RevealManager";
import type { ReactNode } from "react";
import styles from "../src/assets/styles/StyleAliases.module.scss";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.socratea.net"),
  title: "SOCRATEA | Expert-comptable à Amiens et partout en France",
  description:
    "SOCRATEA accompagne les PME en comptabilité, fiscalité, pilotage, paie, juridique et automatisation.",
  authors: [{ name: "SOCRATEA" }],
  applicationName: "SOCRATEA",
  creator: "SOCRATEA",
  publisher: "SOCRATEA",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: "SOCRATEA",
    title: "SOCRATEA | Expert-comptable à Amiens et partout en France",
    description:
      "SOCRATEA accompagne les PME en comptabilité, fiscalité, pilotage, paie, juridique et automatisation.",
    images: [
      {
        url: "/og-socratea.jpg",
        width: 1200,
        height: 630,
        alt: "SOCRATEA, expert-comptable",
      },
    ],
  },
  alternates: {
    canonical: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "SOCRATEA | Expert-comptable à Amiens et partout en France",
    description:
      "SOCRATEA accompagne les PME en comptabilité, fiscalité, pilotage, paie, juridique et automatisation.",
    images: ["/og-socratea.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <a className={`${styles.skipLink}`} href="#contenu-principal">
          Aller au contenu
        </a>
        <RouteScrollManager />
        <StructuredDataMarkup />
        <RevealManager />
        <MainNavigation />
        <CookieConsentBanner />
        {children}
        <Footer />
      </body>
    </html>
  );
}
