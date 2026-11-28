import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { portfolioData } from "@/content/profile";
import { getSiteUrl } from "@/lib/security";
import { MotionProvider } from "@/components/motion/motion-provider";
import "@/styles/globals.css";

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    {
      path: "./fonts/instrument-serif-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/instrument-serif-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: portfolioData.meta.title,
    template: "%s · Sabrian Eka Putra",
  },
  description: portfolioData.meta.description,
  keywords: portfolioData.meta.keywords,
  authors: [
    {
      name: "Sabrian Eka Putra",
      url: portfolioData.contact.linkedInUrl,
    },
  ],
  creator: "Sabrian Eka Putra",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    locale: portfolioData.meta.locale,
    url: "/",
    siteName: "Sabrian Eka Putra — Portfolio",
    title: portfolioData.meta.title,
    description: portfolioData.meta.description,
    firstName: "Sabrian",
    lastName: "Eka Putra",
    username: "sabrianeka",
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioData.meta.title,
    description: portfolioData.meta.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1220",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen bg-midnight text-ink-dark antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-cyan focus:bg-cobalt focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-warm-white"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
