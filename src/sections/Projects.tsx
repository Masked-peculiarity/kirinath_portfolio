import SectionHeading, { Reveal } from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

// Asymmetric bento layout: featured card is large, the rest fill around it.
const spans = ["lg:col-span-4 lg:row-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3", "lg:col-span-3"];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHeading num="01" lines={["Featured Projects"]} />
      <div className="grid gap-6 lg:grid-cols-6">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 0.08} className={`flex ${spans[i] ?? "lg:col-span-2"}`}>
            <ProjectCard project={p} className="w-full" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
