import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Inter is the cross-platform stand-in for SF Pro (per DESIGN-apple.md).
// Apple devices still resolve real SF Pro via -apple-system in the font stack.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

export const metadata: Metadata = {
  title: "웹툰 배경 마켓",
  description: "프로 작가와 스튜디오를 위한 웹툰 배경 에셋 마켓플레이스",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
