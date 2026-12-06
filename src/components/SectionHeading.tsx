import { Scramble } from "./Scramble";
import { SplitReveal } from "./SplitReveal";

type Props = { label: string; title: string; id?: string };

export function SectionHeading({ label, title, id }: Props) {
  return (
    <div lang="en" className="mb-8 md:mb-10">
      <p className="font-mono text-sm text-accent">
        <Scramble text={label} />
      </p>
      <h2 id={id} className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
        <SplitReveal text={title} />
      </h2>
    </div>
  );
}
