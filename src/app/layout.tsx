import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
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
      <body className="bg-bg font-sans text-fg">
        <a
          href="#konten"
          className="sr-only z-50 rounded-full bg-accent px-4 py-2 font-semibold text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Lewati ke konten
        </a>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
