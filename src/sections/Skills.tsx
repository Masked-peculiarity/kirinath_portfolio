import SectionHeading, { Reveal } from "../components/SectionHeading";
import DinoRunner from "../components/DinoRunner";
import SkillCard from "../components/SkillCard";
import { skills } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHeading num="04" lines={["My toolkit"]} />
      <Reveal className="mb-12"><DinoRunner /></Reveal>
      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.06} className={i === 0 || i === 3 || i === 4 ? "md:col-span-2" : ""}>
            <SkillCard group={g} className="h-full" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
