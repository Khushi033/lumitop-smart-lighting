import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lumitop — Cordless LED Lamps for Restaurants & Modern Homes",
  description:
    "Premium cordless rechargeable LED table lamps in brass, gold, white and silver. Wireless ambience for fine dining, hospitality, and considered interiors.",
  metadataBase: new URL("https://lumitop.shop"),
  openGraph: {
    title: "Lumitop — Cordless LED Lamps",
    description:
      "Premium cordless rechargeable LED lamps for restaurants and modern homes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground grain">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
