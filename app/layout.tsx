import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Seohyeon Min — Links",
  description: "Seohyeon Min의 Instagram, GitHub, LinkedIn 링크를 한곳에서 만나보세요.",
  metadataBase: new URL("https://seohyeon-min.github.io/MyLinks/"),
  openGraph: {
    title: "Seohyeon Min — Links",
    description: "Hi! Welcome to my little corner of the web.",
    images: ["/MyLinks/public/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Seohyeon Min — Links",
    description: "Hi! Welcome to my little corner of the web.",
    images: ["/MyLinks/public/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className={geist.variable}>{children}</body>
    </html>
  );
}
