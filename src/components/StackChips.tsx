import { TECH_ICONS } from "@/lib/techIcons";

/** Chip teknologi berlogo (Simple Icons CC0 / ikon buatan sendiri). */
export function StackChips({ stack, className = "" }: { stack: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Tech stack">
      {stack.map((s) => {
        const icon = TECH_ICONS[s];
        return (
          <li
            key={s}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg/50 px-2.5 py-1.5 font-mono text-xs transition-colors hover:border-accent/60"
          >
            {icon && (
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className="h-3.5 w-3.5"
                style={{ color: icon.color }}
                {...(icon.stroke
                  ? { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }
                  : { fill: "currentColor" })}
              >
                <path d={icon.path} />
              </svg>
            )}
            {s}
          </li>
        );
      })}
    </ul>
  );
}
