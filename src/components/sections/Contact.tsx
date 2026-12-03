import { profile } from "@/data/profile";
import { Scramble } from "../Scramble";
import { CV_PUBLIC_PATH } from "@/lib/cv";
import { ButtonLink } from "../ButtonLink";
import { SplitReveal } from "../SplitReveal";

export function Contact({ cvAvailable }: { cvAvailable: boolean }) {
  return (
    <section id="kontak" aria-labelledby="judul-kontak" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-32">
      <p className="font-mono text-sm text-accent">
        <Scramble text="// kontak" />
      </p>
      <h2 id="judul-kontak" className="mt-3 font-display text-4xl font-bold tracking-tight md:text-7xl">
        <SplitReveal text="Mari terhubung." />
      </h2>
      <p className="mt-4 max-w-xl text-muted md:text-lg">
        Terbuka untuk kesempatan kerja sebagai software engineer. Cara tercepat menghubungi saya lewat email.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-8 inline-block break-all font-display text-xl font-bold text-accent underline-offset-4 hover:underline md:text-3xl"
      >
        {profile.email}
      </a>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href={profile.github} variant="ghost" external>
          GitHub <span aria-hidden>↗</span>
        </ButtonLink>
        <ButtonLink href={profile.linkedin} variant="ghost" external>
          LinkedIn <span aria-hidden>↗</span>
        </ButtonLink>
        {cvAvailable && (
          <ButtonLink href={CV_PUBLIC_PATH} download="CV-Fikri-Al-Hashif.pdf">
            Unduh CV <span aria-hidden>↓</span>
          </ButtonLink>
        )}
      </div>
    </section>
  );
}
