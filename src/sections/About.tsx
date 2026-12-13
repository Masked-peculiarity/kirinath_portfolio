import { Code2, Wrench, Binoculars, Telescope } from "lucide-react";
import SectionHeading, { Reveal } from "../components/SectionHeading";

const interests = [
  { Icon: Code2, title: "Problem Solver", text: "Breaking complex problems into practical engineering solutions.", bg: "bg-lav" },
  { Icon: Wrench, title: "Builder", text: "Creating complete applications, from idea to implementation.", bg: "bg-sun" },
  { Icon: Binoculars, title: "Explorer", text: "Exploring AI, ML, backend engineering and emerging technologies.", bg: "bg-card" },
  { Icon: Telescope, title: "Continuous Learner", text: "Strengthening fundamentals through experimentation and practice.", bg: "bg-brand" },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHeading num="02" lines={["ABOUT"]} />
      <div className="grid gap-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <p className="mb-4 font-heading text-3xl font-bold uppercase leading-tight">Curious.<br />Creative.</p>
          
          <p className="text-lg text-muted">I enjoy building intelligent systems, applications,
            and software that solves real-world problems.

            From backend engineering and full-stack development to
            machine learning and agentic AI, I love turning complex
            ideas into working products.</p>
        </Reveal>
        <div className="grid grid-cols-2 gap-5 lg:col-span-3">
          {interests.map(({ Icon, title, text, bg }, i) => (
            <Reveal key={title} delay={i * 0.08} className={i === 0 || i === 3 ? "row-span-1" : ""}>
              <div className={`nb-card h-full p-5 ${bg} ${i % 2 ? "mt-6" : ""}`}>
                <Icon size={28} aria-hidden />
                <h3 className="mt-3 font-heading text-lg font-bold uppercase">{title}</h3>
                <p className="mt-1 text-sm opacity-80">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
