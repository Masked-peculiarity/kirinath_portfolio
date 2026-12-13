import type { SkillGroup } from "../data/skills";

export function Pill({ children }: { children: string }) {
  return <span className="pill !text-lg">{children}</span>;
}

export default function SkillCard({ group, className = "" }: { group: SkillGroup; className?: string }) {
  return (
    <div className={`nb-card p-6 ${className}`}>
      <h3 className="mb-4 font-heading text-xl font-bold uppercase">{group.title}</h3>
      <div className="flex flex-wrap gap-2">{group.tags.map((t) => <Pill key={t}>{t}</Pill>)}</div>
    </div>
  );
}
