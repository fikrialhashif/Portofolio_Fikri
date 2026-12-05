import type { Metadata } from "next";
import { ViewTransitions } from "next-view-transitions";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { Preloader } from "@/components/intro/Preloader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Starfield } from "@/components/Starfield";
import { fontDisplay, fontMono, fontSans } from "@/lib/fonts";
import { PRELOAD_SCRIPT } from "@/lib/intro";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: "Fikri Al Hashif — Fullstack Software Engineer",
  description:
    "Portofolio Fikri Al Hashif, Fullstack Software Engineer dan mahasiswa D4 Teknik Informatika Politeknik Caltex Riau.",
  openGraph: { type: "website", locale: "id_ID", siteName: "Fikri Al Hashif" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <ViewTransitions>
      {/* suppressHydrationWarning: skrip di <head> menambah kelas `preloading` sebelum React berjalan. */}
      <html
        lang="id"
        suppressHydrationWarning
        className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable}`}
      >
        <head>
          <script dangerouslySetInnerHTML={{ __html: PRELOAD_SCRIPT }} />
        </head>
        <body className="font-sans text-fg">
          <a
            href="#konten"
            className="sr-only z-50 rounded-full bg-accent-strong px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Lewati ke konten
          </a>
          <Starfield />
          <Preloader />
          <SmoothScroll />
          <Nav />
          {children}
          <Footer />
        </body>
      </html>
    </ViewTransitions>
  );
}
