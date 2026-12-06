import { profile } from "@/data/profile";
import { ArrowUpIcon, GithubIcon, LinkedinIcon, MailIcon } from "./icons";

const nav = [
  { href: "/#beranda", label: "Home" },
  { href: "/#tentang", label: "About" },
  { href: "/#pengalaman", label: "Experience" },
  { href: "/#portofolio", label: "Portfolio" },
  { href: "/#kontak", label: "Contact" },
];

export function Footer() {
  const social = [
    { href: profile.github, label: "GitHub", Icon: GithubIcon, external: true },
    { href: profile.linkedin, label: "LinkedIn", Icon: LinkedinIcon, external: true },
    { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon, external: false },
  ];
  return (
    <footer className="border-t border-line/60 bg-bg/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.5fr_1fr_1fr] md:px-8">
        <div>
          <p className="font-display text-lg font-bold">
            {profile.name}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-2 max-w-xs text-sm text-muted">
            {profile.role}. {profile.tagline}.
          </p>
        </div>
        <div>
          <p className="font-mono text-xs font-semibold uppercase text-accent-soft">Navigation</p>
          <ul lang="en" className="mt-3 space-y-2 text-sm">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-muted transition-colors hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs font-semibold uppercase text-accent-soft">Connect</p>
          <ul className="mt-3 flex gap-2">
            {social.map(({ href, label, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  title={label}
                  className="glass inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-accent hover:text-fg"
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 border-t border-line/60 px-5 py-5 font-mono text-xs text-muted md:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a
          href="#konten"
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line px-3 transition-colors hover:border-accent hover:text-fg"
        >
          Back to top <ArrowUpIcon className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
