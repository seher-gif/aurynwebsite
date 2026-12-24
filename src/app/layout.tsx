import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Optimize font loading with display swap
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: "Auryn Dijital - Veri Odaklı Dijital Pazarlama & SEO",
    template: "%s | Auryn Dijital",
  },
  description: "SEO, Google Ads ve sosyal medya stratejileriyle işletmenizin büyüme potansiyelini açığa çıkarıyoruz.",
  keywords: ["SEO", "dijital pazarlama", "Google Ads", "sosyal medya yönetimi", "içerik pazarlaması", "Antalya"],
  authors: [{ name: "Auryn Dijital" }],
  creator: "Auryn Dijital",
  publisher: "Auryn Dijital",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://auryndijital.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Auryn Dijital - Veri Odaklı Dijital Pazarlama & SEO",
    description: "SEO, Google Ads ve sosyal medya stratejileriyle işletmenizin büyüme potansiyelini açığa çıkarıyoruz.",
    url: "https://auryndijital.com",
    siteName: "Auryn Dijital",
    locale: "tr_TR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: "Auryn Dijital - Veri Odaklı Dijital Pazarlama & SEO",
    description: "SEO, Google Ads ve sosyal medya stratejileriyle işletmenizin büyüme potansiyelini açığa çıkarıyoruz.",
  },
};

import Providers from "@/components/providers/session-provider";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { ContactClickTracker } from "@/components/contact-click-tracker";
import { CookieConsent } from "@/components/cookie-consent";
import { HeaderScripts, BodyScripts, FooterScripts } from "@/components/digital-tools";

// ... (imports remain the same)

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        {/* <HeaderScripts /> */}
      </head>
      <body className="antialiased">
        <BodyScripts />
        <Providers>
          {children}
        </Providers>
        <WhatsAppFloat />
        <ContactClickTracker />
        {/* Analytics, Tag Manager ve Meta Pixel yalnızca onaydan sonra yüklenir (lib/consent.ts) */}
        <CookieConsent />
        <FooterScripts />
      </body>
    </html>
  );
}
