import { useQuery } from "@tanstack/react-query";
import { projectsQuery } from "@/lib/queries";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, Github } from "lucide-react";

export function FeaturedProjects() {
  const { data } = useQuery(projectsQuery);
  const projects = (data ?? []).filter((p: any) => p.featured && p.published !== false).slice(0, 6);
  if (projects.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <div className="text-xs uppercase tracking-widest text-primary font-semibold">Portfolio</div>
        <h2 className="mt-2 text-3xl md:text-5xl font-display font-bold">Featured Projects</h2>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">A selection of products I've designed, built and shipped.</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-6">
        {projects.map((p: any, i: number) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-3xl glass-strong"
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />
            <div className="relative">
              <div className="aspect-[16/9] overflow-hidden bg-gradient-to-br from-primary/15 to-accent/10">
                {p.cover_image ? (
                  <img
                    src={p.cover_image}
                    alt={`${p.title} project screenshot`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="h-full w-full grid place-items-center text-5xl font-display font-bold text-primary/40">
                    {p.title?.slice(0, 2)}
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                  {p.status && <span className="text-[10px] uppercase tracking-widest rounded-full glass px-2 py-1 text-muted-foreground">{p.status}</span>}
                </div>
                {p.description && <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{p.description}</p>}
                <div className="mt-4 flex flex-wrap gap-2">
                  {((p.tech_stack as string[]) ?? []).map((t) => (
                    <span key={t} className="rounded-full bg-primary/10 text-primary px-2.5 py-1 text-[11px] font-medium">{t}</span>
                  ))}
                </div>
                <div className="mt-5 flex gap-3">
                  {p.live_url && (
                    <a href={p.live_url} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-4 py-2 text-xs font-semibold text-primary-foreground">
                      <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                    </a>
                  )}
                  {p.github_url && (
                    <a href={p.github_url} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl glass px-4 py-2 text-xs font-semibold hover:bg-secondary transition-colors">
                      <Github className="h-3.5 w-3.5" /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link to="/projects" className="group inline-flex items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-semibold hover:bg-secondary transition-colors">
          View All Projects
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
