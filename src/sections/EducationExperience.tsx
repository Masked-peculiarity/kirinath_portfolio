import { Briefcase, GraduationCap } from "lucide-react";
import SectionHeading, { Reveal } from "../components/SectionHeading";
import { education, experience } from "../data/experience";

export function Pill({ children }: { children: string }) {
  return <span className="pill text-ink !text-base">{children}</span>;
}

export default function EducationExperience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHeading num="03" lines={["EDUCATION & EXPERIENCE"]} />
      <div className="grid gap-8 md:grid-cols-5">
        <Reveal className="md:col-span-2">
          <div className="nb-card h-full bg-lav p-6">
            <GraduationCap size={32} aria-hidden />
            <p className="mt-4 font-mono text-xs font-bold">EDUCATION</p>
            <h3 className="font-heading text-3xl font-bold uppercase">{education.school}</h3>
            <p className="mt-1 font-medium">{education.degree}</p>
            <p className="mt-3 font-mono text-sm opacity-80">{education.period}</p>
            <p className="mt-2 text-sm font-bold">{education.note}</p>
            <p className="mt-2 text-sm opacity-90"><span className="mt-1 font-bold">Coursework : </span>{education.coursework}</p>
            <p className="mt-4 pill text-ink !text-base">Currently pursuing</p>
            
          </div>
        </Reveal>
        <div className="flex flex-col gap-6 md:col-span-3">
          {experience.map((e, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="nb-card p-6">
                <div className="flex items-center gap-3"><Briefcase size={22} aria-hidden /><p className="font-mono text-xs font-bold">EXPERIENCE</p></div>
                <h3 className="mt-2 font-heading text-2xl font-bold uppercase">{e.role}</h3>
                <p className="font-medium">{e.org} <span className="font-mono text-sm text-muted">| {e.period}</span></p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <div className="mt-4 flex flex-wrap gap-2">{e.skillTags.map((t) => <Pill key={t}>{t}</Pill>)}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
