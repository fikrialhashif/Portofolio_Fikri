import { About } from "@/components/sections/About";
import { CampusProjects } from "@/components/sections/CampusProjects";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Featured } from "@/components/sections/Featured";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/Marquee";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { Skills } from "@/components/sections/Skills";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { isCvAvailable } from "@/lib/cv";

export default function Page() {
  const cvAvailable = isCvAvailable();
  const featured = projects.find((p) => p.featured)!;
  const others = projects.filter((p) => !p.featured);
  return (
    <main id="konten" tabIndex={-1} className="outline-none">
      <Hero cvAvailable={cvAvailable} />
      <Marquee items={profile.skills.flatMap((g) => g.items)} />
      <Featured project={featured} />
      <ProjectGrid projects={others} />
      <CampusProjects items={profile.campusProjects} />
      <Experience />
      <Skills />
      <About />
      <Contact cvAvailable={cvAvailable} />
    </main>
  );
}
