type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  download?: boolean | string;
  external?: boolean;
};

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors";
const variants = {
  primary: "bg-accent-strong text-white shadow-[0_8px_30px_-8px_rgba(37,99,235,0.7)] hover:bg-accent",
  ghost: "glass border border-line text-fg hover:border-accent hover:text-accent-soft",
};

export function ButtonLink({ href, children, variant = "primary", download, external }: Props) {
  return (
    <a
      href={href}
      download={download}
      className={`${base} ${variants[variant]}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
