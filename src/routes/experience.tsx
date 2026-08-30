import { createFileRoute } from "@tanstack/react-router";
import { CTASection } from "@/components/site/CTASection";
import { useSuspenseQuery } from "@tanstack/react-query";
import { experienceQuery } from "@/lib/queries";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience — Faraz Ahmed" },
      { name: "description", content: "Roles, companies and projects Faraz has worked on." },
      { property: "og:title", content: "Experience — Faraz Ahmed" },
      { property: "og:description", content: "Roles and projects timeline." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(experienceQuery),
  component: Experience,
});

function Experience() {
  const { data } = useSuspenseQuery(experienceQuery);
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <div className="text-center mb-12">
        <div className="text-xs uppercase tracking-widest text-primary font-semibold">Experience</div>
        <h1 className="mt-2 text-4xl md:text-5xl font-display font-bold">Where I've worked</h1>
      </div>
      <div className="relative pl-8 border-l-2 border-border space-y-8">
        {data.map((exp, i) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -left-[42px] top-4 h-4 w-4 rounded-full bg-gradient-to-br from-primary to-accent glow" />
            <div className="glass rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-xl glass grid place-items-center">
                    {exp.logo_url ? <img src={exp.logo_url} alt={exp.company} className="h-full w-full object-cover rounded-xl" /> : <Briefcase className="h-5 w-5 text-primary" />}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg">{exp.position}</h3>
                    <div className="text-primary text-sm">{exp.company}</div>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  {exp.start_date} — {exp.currently_working ? "Present" : exp.end_date}
                </div>
              </div>
              {exp.description && <p className="mt-4 text-sm text-muted-foreground">{exp.description}</p>}
              {Array.isArray(exp.technologies) && exp.technologies.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.technologies.map((t: string) => (
                    <span key={t} className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground">{t}</span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-12 md:mt-16">
        <CTASection />
      </div>
    </div>
  );
}
