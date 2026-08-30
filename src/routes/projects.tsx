import { createFileRoute } from "@tanstack/react-router";
import { CTASection } from "@/components/site/CTASection";
import { useSuspenseQuery } from "@tanstack/react-query";
import { projectsQuery } from "@/lib/queries";
import { motion } from "framer-motion";
import { ExternalLink, Github, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Faraz Ahmed" },
      { name: "description", content: "Selected projects: frontend, full-stack, and creative work." },
      { property: "og:title", content: "Projects — Faraz Ahmed" },
      { property: "og:description", content: "Selected work by Faraz Ahmed." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(projectsQuery),
  component: Projects,
});

function Projects() {
  const { data } = useSuspenseQuery(projectsQuery);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const cats = useMemo(() => ["All", ...Array.from(new Set(data.map((p) => p.category).filter(Boolean)))], [data]);
  const filtered = data.filter((p) =>
    (cat === "All" || p.category === cat) &&
    (!q || p.title.toLowerCase().includes(q.toLowerCase()) || (p.description ?? "").toLowerCase().includes(q.toLowerCase())),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <div className="text-center mb-10">
        <div className="text-xs uppercase tracking-widest text-primary font-semibold">Projects</div>
        <h1 className="mt-2 text-4xl md:text-5xl font-display font-bold">Selected Work</h1>
      </div>

      <div className="flex flex-col md:flex-row gap-3 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search projects…"
            className="w-full glass rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                cat === c ? "bg-gradient-to-r from-primary to-accent text-primary-foreground" : "glass hover:bg-secondary",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p, i) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            viewport={{ once: true }}
            className="group glass rounded-2xl overflow-hidden hover:border-primary/40 transition-all hover:-translate-y-1 hover:shadow-neon"
          >
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/10 relative overflow-hidden">
              {p.cover_image ? <img src={p.cover_image} alt={p.title} className="w-full h-full object-cover" /> : <div className="grid place-items-center h-full text-4xl">✨</div>}
              {p.featured && <span className="absolute top-3 left-3 text-xs px-2 py-1 rounded-md bg-primary text-primary-foreground font-semibold">Featured</span>}
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-semibold">{p.title}</h3>
                <span className="text-xs text-muted-foreground">{p.category}</span>
              </div>
              {p.description && <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.description}</p>}
              {Array.isArray(p.tech_stack) && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tech_stack.slice(0, 4).map((t: string) => (
                    <span key={t} className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-secondary">{t}</span>
                  ))}
                </div>
              )}
              <div className="mt-4 flex gap-3 text-sm">
                {p.github_url && <a href={p.github_url} className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary"><Github className="h-4 w-4" /> Code</a>}
                {p.live_url && <a href={p.live_url} className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary"><ExternalLink className="h-4 w-4" /> Live</a>}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      {filtered.length === 0 && <p className="text-center text-muted-foreground mt-10">No projects match your filters.</p>}
      <CTASection />
    </div>
  );
}
