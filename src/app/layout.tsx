import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Cofounder.ai — Your AI-Native Company",
  description:
    "Run your entire company with AI agents. Engineering, Marketing, Sales, Operations — all managed by your AI co-founder. Built for solo founders and small teams worldwide.",
  keywords: [
    "AI company",
    "AI cofounder",
    "solo founder",
    "startup automation",
    "agent orchestration",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} h-full`}>
      <body className="min-h-full bg-bg-primary text-white font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
