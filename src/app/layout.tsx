import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Logistics Intelligence: BERToptic 专利挖掘交互看板",
  description: "基于 10w+ 专利数据的深度语义聚类分析",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={inter.variable}>
      <body className="min-h-screen bg-zinc-950 antialiased font-sans">{children}</body>
    </html>
  );
}
