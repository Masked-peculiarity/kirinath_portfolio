import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "../data/projects";
import { Pill } from "./SkillCard";

export default function ProjectCard({ project: p, className = "" }: { project: Project; className?: string }) {
  const [broken, setBroken] = useState(false);
  return (
    <article className={`nb-card group flex flex-col ${className}`}>
      <div className={`relative overflow-hidden border-b-[3px] border-ink bg-lav ${p.featured ? "min-h-64 flex-1" : "aspect-video"}`}>
        {broken && (
          <div className="absolute inset-0 grid place-items-center p-4 text-center font-mono text-xs text-ink">
            [ add image: public{p.image} ]
          </div>
        )}
        {!broken && (
          <img src={p.image} alt={`${p.title} screenshot`} onError={() => setBroken(true)}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
        )}
        {p.featured && <span className="absolute left-3 top-3 z-10 rounded-md border-2 border-[#171717] bg-sun px-2 py-0.5 font-mono text-xs font-bold text-[#171717]">FEATURED</span>}
      </div>
      <div className="flex flex-col gap-3 p-6">
        <h3 className={`font-heading font-bold uppercase ${p.featured ? "text-4xl" : "text-2xl"}`}>{p.title}</h3>
        <p className="font-medium">{p.tagline}</p>
        {p.featured && <p className="text-muted">{p.description}</p>}
        <div className="flex flex-wrap gap-2">{p.tags.map((t) => <Pill key={t}>{t}</Pill>)}</div>
        <div className="mt-1 flex gap-4 font-mono text-sm font-bold">
          <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-brand">Project <ArrowUpRight size={16} /></a>
          <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-brand"><Github size={16} /> Code</a>
        </div>
      </div>
    </article>
  );
}
