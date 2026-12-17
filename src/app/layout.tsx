import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="bg-[#FAFAFA] font-sans text-[#0A0A0A] antialiased selection:bg-[#0F172A] selection:text-white">
        {children}
      </body>
    </html>
  );
}
