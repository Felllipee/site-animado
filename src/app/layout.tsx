import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import CursorTrail from "@/components/ui/CursorTrail";
import SeasonalEffects from "@/components/ui/SeasonalEffects";
import { getTrending } from "@/lib/tmdb";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FastPlayer Premium",
  description: "O melhor IPTV do mercado com interface de luxo.",
  // Alternativa de segurança para hospedagem estática (onde cabeçalhos HTTP
  // do next.config não são aplicados): limita o vazamento de referrer.
  referrer: "strict-origin-when-cross-origin",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const movies = await getTrending();

  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white overflow-x-hidden font-inter">
        <SeasonalEffects />
        <CursorTrail />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
