import { createFileRoute } from "@tanstack/react-router";
import { CTASection } from "@/components/site/CTASection";
import { useSuspenseQuery } from "@tanstack/react-query";
import { aboutQuery, educationQuery, resumeQuery, experienceQuery, skillsQuery, heroQuery, projectsQuery } from "@/lib/queries";
import { Download, GraduationCap, MapPin, Printer, Sparkles, Briefcase, Route as RouteIcon } from "lucide-react";
import { motion } from "framer-motion";
import { SkillIcon } from "@/components/site/SkillIcon";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Faraz Ahmed" },
      { name: "description", content: "Faraz Ahmed's story, experience, education, and resume." },
      { property: "og:title", content: "About Faraz Ahmed" },
      { property: "og:description", content: "Faraz Ahmed's story, experience, education, and resume." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => Promise.all([
    context.queryClient.ensureQueryData(aboutQuery),
    context.queryClient.ensureQueryData(educationQuery),
    context.queryClient.ensureQueryData(resumeQuery),
    context.queryClient.ensureQueryData(heroQuery),
    context.queryClient.ensureQueryData(experienceQuery),
    context.queryClient.ensureQueryData(skillsQuery),
    context.queryClient.ensureQueryData(projectsQuery),
  ]),
  component: About,
});

const reveal = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0 },
};

function About() {
  const { data: about } = useSuspenseQuery(aboutQuery);
  const { data: edu } = useSuspenseQuery(educationQuery);
  const { data: resume } = useSuspenseQuery(resumeQuery);
  const { data: hero } = useSuspenseQuery(heroQuery);
  const { data: experience = [] } = useSuspenseQuery(experienceQuery);
  const { data: skills = [] } = useSuspenseQuery(skillsQuery);
  const { data: projects = [] } = useSuspenseQuery(projectsQuery);

  const rawStats: { label: string; value: string }[] = Array.isArray(about?.stats) ? (about!.stats as any) : [];
  const visibleSkills = (skills as any[]).filter((s) => s.visible !== false).slice(0, 12);
  const stats = rawStats.length
    ? rawStats
    : [
        { label: "Projects", value: `${(projects as any[]).length}+` },
        { label: "Technologies", value: `${(skills as any[]).filter((s) => s.visible !== false).length}+` },
        { label: "Roles", value: `${(experience as any[]).length}` },
        { label: "Based in", value: (about?.location ?? "Karachi").split(",")[0] },
      ];
  const timeline: { year?: string; title?: string; description?: string }[] = Array.isArray(about?.timeline)
    ? (about!.timeline as any)
    : [];
  const avatar = about?.avatar_url || hero?.avatar_url || hero?.hero_image_url || null;


  return (
    <div className="mx-auto max-w-6xl 2xl:max-w-7xl px-4 sm:px-6 py-16 md:py-24 space-y-24">
      {/* Intro — two column */}
      <section className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-14 items-start">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative rounded-[2rem] glass-strong p-3 shadow-elevated">
            <div className="aspect-[4/5] rounded-[1.6rem] overflow-hidden bg-gradient-to-br from-primary/20 to-accent/15 grid place-items-center">
              {avatar ? (
                <img src={avatar} alt="Faraz Ahmed profile photo" loading="lazy" className="h-full w-full object-cover" />
              ) : (
                <span className="font-display text-6xl font-bold text-gradient">FA</span>
              )}
            </div>
          </div>
          {about?.location && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" /> {about.location}
            </div>
          )}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.08 }}
        >
          <motion.div variants={reveal} transition={{ duration: 0.5 }} className="text-xs uppercase tracking-widest text-primary font-semibold">Who I am</motion.div>
          <motion.h1 variants={reveal} transition={{ duration: 0.55 }} className="mt-2 text-4xl md:text-5xl font-display font-bold tracking-tight">About Me</motion.h1>

          {about?.intro && (
            <motion.p variants={reveal} transition={{ duration: 0.55 }} className="mt-6 text-lg leading-relaxed">{about.intro}</motion.p>
          )}

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {about?.journey && <InfoCard variant={reveal} icon={<RouteIcon className="h-4 w-4" />} title="Journey" body={about.journey} />}
            {about?.passion && <InfoCard variant={reveal} icon={<Sparkles className="h-4 w-4" />} title="Passion" body={about.passion} />}
            {about?.vision && <InfoCard variant={reveal} icon={<Sparkles className="h-4 w-4" />} title="Vision" body={about.vision} />}
            {about?.experience_summary && <InfoCard variant={reveal} icon={<Briefcase className="h-4 w-4" />} title="Experience" body={about.experience_summary} />}
            {about?.skills_summary && <InfoCard variant={reveal} icon={<Sparkles className="h-4 w-4" />} title="Skills Summary" body={about.skills_summary} />}
            {about?.personal_story && <InfoCard variant={reveal} icon={<Sparkles className="h-4 w-4" />} title="Personal Story" body={about.personal_story} />}
          </div>

          {stats.length > 0 && (
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stats.map((s, i) => (
                <motion.div key={i} variants={reveal} transition={{ duration: 0.5 }} className="glass rounded-2xl p-4 text-center">
                  <div className="text-2xl font-display font-bold text-gradient">{s.value}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">{s.label}</div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </section>

      {/* Development journey timeline */}
      {(timeline.length > 0 || experience.length > 0) && (
        <Section kicker="How I got here" title="Development Journey">
          <div className="relative pl-8 border-l-2 border-border">
            {(timeline.length > 0
              ? timeline.map((t) => ({ head: t.year ?? "", title: t.title ?? "", body: t.description ?? "" }))
              : (experience as any[]).map((e) => ({
                  head: `${e.start_date ?? ""}${e.currently_working ? " — Present" : e.end_date ? ` — ${e.end_date}` : ""}`,
                  title: `${e.position} · ${e.company}`,
                  body: e.description ?? "",
                }))
            ).map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="mb-8 relative"
              >
                <div className="absolute -left-[42px] top-2 h-4 w-4 rounded-full bg-gradient-to-br from-primary to-accent glow" />
                <div className="glass rounded-2xl p-6">
                  {item.head && <div className="text-xs uppercase tracking-widest text-primary">{item.head}</div>}
                  <h3 className="mt-1 font-display font-semibold text-lg">{item.title}</h3>
                  {item.body && <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.body}</p>}
                </div>
              </motion.div>
            ))}
          </div>
        </Section>
      )}

      {/* Skills summary chips */}
      {visibleSkills.length > 0 && (
        <Section kicker="Toolbox" title="Skills Summary">
          <div className="flex flex-wrap gap-3">
            {visibleSkills.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                className="glass rounded-xl px-4 py-2.5 flex items-center gap-2"
              >
                <SkillIcon name={s.name} icon={s.icon} className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">{s.name}</span>
              </motion.div>
            ))}
          </div>
        </Section>
      )}

      <Section kicker="Where I studied" title="Education" icon={<GraduationCap />}>
        <div className="relative pl-8 border-l-2 border-border">
          {edu.map((e, i) => (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="mb-8 relative"
            >
              <div className="absolute -left-[42px] top-2 h-4 w-4 rounded-full bg-gradient-to-br from-primary to-accent glow" />
              <div className="glass rounded-2xl p-6">
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-display font-semibold text-lg">{e.degree}</h3>
                  <span className="text-sm text-muted-foreground">{e.start_year} — {e.end_year}</span>
                </div>
                <div className="text-primary text-sm mt-1">{e.institution}</div>
                {e.grade && <div className="text-sm mt-2">Grade: {e.grade}</div>}
                {e.description && <p className="mt-3 text-sm text-muted-foreground">{e.description}</p>}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section kicker="Download my CV" title="Resume">
        <div className="glass-strong rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl">Faraz Ahmed — CV</h3>
            <p className="mt-2 text-muted-foreground max-w-lg">{resume?.summary}</p>
          </div>
          <div className="flex gap-3">
            {resume?.pdf_url ? (
              <>
                <a href={resume.pdf_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-5 py-3 text-sm font-semibold text-primary-foreground">
                  <Download className="h-4 w-4" /> Download
                </a>
                <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl glass px-5 py-3 text-sm font-semibold">
                  <Printer className="h-4 w-4" /> Print
                </button>
              </>
            ) : (
              <span className="text-sm text-muted-foreground">Resume PDF pending upload from admin.</span>
            )}
          </div>
        </div>
      </Section>
      <CTASection />
    </div>
  );
}

function InfoCard({ icon, title, body, variant }: { icon: React.ReactNode; title: string; body: string; variant: any }) {
  return (
    <motion.div variants={variant} transition={{ duration: 0.5 }} whileHover={{ y: -4 }}
      className="glass rounded-2xl p-5 hover:border-primary/40 transition-colors">
      <div className="flex items-center gap-2 text-primary text-xs uppercase tracking-widest font-semibold">
        {icon} {title}
      </div>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{body}</p>
    </motion.div>
  );
}

function Section({ title, kicker, icon, children }: { title: string; kicker?: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section>
      <div className="mb-8">
        {kicker && <div className="text-xs uppercase tracking-widest text-primary font-semibold">{kicker}</div>}
        <h2 className="mt-2 text-3xl md:text-4xl font-display font-bold flex items-center gap-3">
          {icon && <span className="text-primary">{icon}</span>}
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
