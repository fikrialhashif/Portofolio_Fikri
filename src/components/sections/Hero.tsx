import Image from "next/image";
import { profile } from "@/data/profile";
import { CV_PUBLIC_PATH } from "@/lib/cv";
import { ButtonLink } from "../ButtonLink";
import { BadgeSlot } from "../badge/BadgeSlot";
import { HeroParallax } from "../HeroParallax";
import { InternStatus } from "../InternStatus";

/** Pecah kata menjadi huruf beranimasi; teks utuh tetap terbaca (textContent sama). */
function Letters({ words, start }: { words: string[]; start: number }) {
  let i = start;
  return words.map((word, w) => (
    <span key={word + w}>
      {w > 0 && " "}
      <span className="inline-block whitespace-nowrap">
        {[...word].map((ch, k) => (
          <span key={k} className="letter" style={{ "--i": i++ } as React.CSSProperties}>
            {ch}
          </span>
        ))}
      </span>
    </span>
  ));
}

export function Hero({ cvAvailable }: { cvAvailable: boolean }) {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <section
      aria-labelledby="judul-utama"
      className="mx-auto overflow-x-clip max-w-6xl px-5 pb-20 pt-12 md:px-8 md:pb-28 md:pt-20"
    >
      <div className="grid items-center gap-12 md:grid-cols-[1fr_auto] md:gap-16">
        <div className="min-w-0">
          <p className="hero-fade font-mono text-sm text-accent">
            {"// "}
            {profile.role.toLowerCase()}
          </p>
          <HeroParallax>
            <h1
              id="judul-utama"
              className="mt-4 font-display text-[clamp(3.25rem,15vw,8.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em]"
            >
              <span className="block">
                <Letters words={[first]} start={0} />
              </span>{" "}
              <span className="block text-accent">
                <Letters words={rest} start={first.length} />
              </span>
            </h1>
          </HeroParallax>
          <div
            className="hero-fade mt-8 space-y-1.5 text-base text-muted md:text-lg"
            style={{ "--d": "650ms" } as React.CSSProperties}
          >
            <p>{profile.tagline}</p>
            <p className="flex items-center gap-2 text-fg">
              <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-accent" />
              <InternStatus />
            </p>
          </div>
          <div className="hero-fade mt-10 flex flex-wrap gap-3" style={{ "--d": "800ms" } as React.CSSProperties}>
            <ButtonLink href="#proyek">Lihat Proyek</ButtonLink>
            {cvAvailable && (
              <ButtonLink href={CV_PUBLIC_PATH} variant="ghost" download="CV-Fikri-Al-Hashif.pdf">
                Unduh CV <span aria-hidden>↓</span>
              </ButtonLink>
            )}
          </div>
        </div>

        <BadgeSlot>
          <figure className="badge-drop relative mx-auto w-[17rem] md:w-72">
            {/* Tali gantungan ala ID card */}
            <div aria-hidden className="mx-auto h-10 w-px bg-gradient-to-b from-transparent to-accent" />
            <div className="rounded-2xl border border-line bg-surface p-3 shadow-[0_30px_80px_-30px_rgba(255,122,26,0.35)] motion-safe:transition-transform motion-safe:duration-500 md:-rotate-2 md:hover:rotate-0">
              <div aria-hidden className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-bg" />
              <div className="overflow-hidden rounded-xl border border-accent/60">
                <Image
                  src={profile.photo}
                  alt={`Foto ${profile.name}`}
                  width={800}
                  height={1274}
                  priority
                  sizes="(min-width: 768px) 288px, 272px"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              <figcaption className="flex items-end justify-between gap-2 px-1 pb-1 pt-3">
                <span className="font-display text-sm font-bold uppercase leading-tight">{profile.name}</span>
                <span className="shrink-0 font-mono text-[10px] uppercase text-accent">fullstack</span>
              </figcaption>
            </div>
          </figure>
        </BadgeSlot>
      </div>
    </section>
  );
}
