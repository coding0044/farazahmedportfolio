import { createFileRoute } from "@tanstack/react-router";
import { CTASection } from "@/components/site/CTASection";
import { useSuspenseQuery } from "@tanstack/react-query";
import { skillsQuery } from "@/lib/queries";
import { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/Reveal";

const SkillsGlobe = lazy(() =>
  import("@/components/site/SkillsGlobe").then((m) => ({ default: m.SkillsGlobe })),
);

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills — Faraz Ahmed" },
      { name: "description", content: "Technologies and tools Faraz works with, visualized as a 3D rotating skills globe." },
      { property: "og:title", content: "Skills — Faraz Ahmed" },
      { property: "og:description", content: "3D interactive skills showcase." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(skillsQuery),
  component: Skills,
});

function Skills() {
  const { data: skills } = useSuspenseQuery(skillsQuery);
  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <Reveal className="text-center mb-12">
        <div className="text-xs uppercase tracking-widest text-primary font-semibold">Skills</div>
        <h1 className="mt-2 text-4xl md:text-5xl font-display font-bold">The stack I build with</h1>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Rotate the globe. Every label is a technology I use in production or side projects.</p>
      </Reveal>

      <div className="grid lg:grid-cols-[1fr_1fr] gap-8">
        <Reveal delay={0.1}>
          <Suspense fallback={<div className="h-[520px] rounded-2xl glass grid place-items-center">Loading 3D globe…</div>}>
            <SkillsGlobe skills={skills.map((s) => ({ name: s.name }))} />
          </Suspense>
        </Reveal>
        <RevealGroup className="space-y-3 max-h-[520px] overflow-y-auto pr-2" stagger={0.05}>
          {skills.map((s) => (
            <RevealItem key={s.id} className="glass rounded-xl p-4 hover:border-primary/40 transition-colors">
              <div className="flex items-center justify-between">
                <div className="font-medium">{s.name}</div>
                <div className="text-xs text-muted-foreground">{s.category}</div>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-secondary overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.proficiency}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-gradient-to-r from-primary to-accent animate-gradient"
                />
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{s.proficiency}%</div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
      <CTASection />
    </div>
  );
}
