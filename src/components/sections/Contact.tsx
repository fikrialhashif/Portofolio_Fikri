import { profile } from "@/data/profile";
import { CV_PUBLIC_PATH } from "@/lib/cv";
import { ArrowUpRightIcon, DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from "../icons";
import { Reveal } from "../Reveal";
import { Scramble } from "../Scramble";
import { SplitReveal } from "../SplitReveal";

export function Contact({ cvAvailable }: { cvAvailable: boolean }) {
  const handle = (url: string) => url.replace(/\/$/, "").split("/").pop();
  const cards = [
    { href: `mailto:${profile.email}`, title: "Email", sub: profile.email, Icon: MailIcon, external: false },
    { href: profile.github, title: "GitHub", sub: `@${handle(profile.github)}`, Icon: GithubIcon, external: true },
    { href: profile.linkedin, title: "LinkedIn", sub: profile.name, Icon: LinkedinIcon, external: true },
  ];
  return (
    <section id="kontak" aria-labelledby="judul-kontak" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:gap-16">
        <div>
          <p className="font-mono text-sm text-accent-soft">
            <Scramble text="// contact" />
          </p>
          <h2 id="judul-kontak" lang="en" className="mt-3 font-display text-4xl font-bold tracking-tight md:text-6xl">
            <SplitReveal text="Let's connect." />
          </h2>
          <p className="mt-4 max-w-md text-muted md:text-lg">
            Terbuka untuk kesempatan kerja sebagai software engineer. Cara tercepat menghubungi saya lewat email.
          </p>
          {cvAvailable && (
            <a
              href={CV_PUBLIC_PATH}
              download="CV-Fikri-Al-Hashif.pdf"
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent-strong px-5 text-sm font-semibold text-white shadow-[0_8px_30px_-8px_rgba(37,99,235,0.7)] transition-colors hover:bg-accent"
            >
              <DownloadIcon /> Download CV
            </a>
          )}
        </div>
        <ul className="grid gap-3 self-center">
          {cards.map(({ href, title, sub, Icon, external }, i) => (
            <Reveal as="li" key={title} delay={i * 90}>
              <a
                href={href}
                className="glass group flex items-center gap-4 rounded-2xl border border-line p-4 transition-colors hover:border-accent/70 md:p-5"
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent-soft transition-colors group-hover:bg-accent-strong group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{title}</span>
                  <span className="block truncate text-sm text-muted">{sub}</span>
                </span>
                <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-soft" />
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
