import type { Metadata } from "next";
import { fontDisplay, fontMono, fontSans } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fikri Al Hashif — Fullstack Software Engineer",
  description:
    "Portofolio Fikri Al Hashif, Fullstack Software Engineer dan mahasiswa D4 Teknik Informatika Politeknik Caltex Riau.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable}`}>
      <body className="bg-bg text-fg font-sans">{children}</body>
    </html>
  );
}
