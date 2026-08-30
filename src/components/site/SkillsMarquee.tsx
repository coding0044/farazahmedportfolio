import { useQuery } from "@tanstack/react-query";
import { skillsQuery } from "@/lib/queries";
import { SkillIcon } from "./SkillIcon";

export function SkillsMarquee() {
  const { data } = useQuery(skillsQuery);
  const skills = (data ?? []).filter((s: any) => s.visible !== false);
  if (skills.length === 0) return null;
  const loop = [...skills, ...skills];

  return (
    <section aria-label="Technologies I work with" className="relative py-8 md:py-10 border-y border-border/60 overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 z-10 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 z-10 bg-gradient-to-l from-background to-transparent" />
      <div className="marquee">
        <div className="marquee-track gap-3 md:gap-5">
          {loop.map((s: any, i: number) => (
            <div
              key={`${s.id}-${i}`}
              className="glass shrink-0 flex items-center gap-2 md:gap-3 rounded-xl md:rounded-2xl px-3 py-2 md:px-5 md:py-3 hover:border-primary/40 transition-colors"
            >
              <SkillIcon name={s.name} icon={s.icon} className="h-4 w-4 md:h-5 md:w-5 text-primary" />
              <span className="text-xs md:text-sm font-medium whitespace-nowrap">{s.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
