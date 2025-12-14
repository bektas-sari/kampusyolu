import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "KampusYolu - Üniversite ve Yurt Rehberi",
  description: "Üniversite ve yurt hayatınızı kolaylaştıran platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={inter.className}>
        {/* HEADER - ÜST MENÜ */}
        <SiteHeader />
        
        {/* ANA İÇERİK */}
        <main className="min-h-screen">{children}</main>
        
        {/* FOOTER - ALT BİLGİ */}
        <SiteFooter />
      </body>
    </html>
  );
}