import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Featured } from "@/components/sections/Featured";
import { Hero } from "@/components/sections/Hero";
import { Music } from "@/components/sections/Music";
import { Portfolio } from "@/components/sections/Portfolio";
import { Marquee } from "@/components/Marquee";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { isCvAvailable } from "@/lib/cv";

export default function Page() {
  const cvAvailable = isCvAvailable();
  const featured = projects.find((p) => p.featured)!;
  return (
    <main id="konten" tabIndex={-1} className="outline-none">
      <Hero cvAvailable={cvAvailable} />
      <Marquee items={profile.skills.flatMap((g) => g.items)} />
      <About cvAvailable={cvAvailable} />
      <Experience />
      <Featured project={featured} />
      <Portfolio projects={projects} />
      <Music />
      <Contact cvAvailable={cvAvailable} />
    </main>
  );
}
