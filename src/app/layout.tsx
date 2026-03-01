import type { Metadata } from "next";
import { Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Scroll — Deep Dungeon",
  description:
    "Turn doomscrolling into a rogue-like. Go deep. Complete Touch Grass quests to escape.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen font-display bg-noir-bg text-zinc-100">
        {children}
      </body>
    </html>
  );
}
