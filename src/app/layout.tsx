import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import I18nProvider from "@/components/I18nProvider";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Insight Pro — Growth Marketing, Production & Automation Software",
  description:
    "We bring customers through performance marketing and production, then capture, confirm, and route every order automatically with custom software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${ibmPlexArabic.variable}`}
    >
      <body className="bg-[#FAFAFA] font-sans text-[#0A0A0A] antialiased selection:bg-[#0F172A] selection:text-white">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
