import { createFileRoute } from "@tanstack/react-router";
import { CTASection } from "@/components/site/CTASection";
import { useSuspenseQuery } from "@tanstack/react-query";
import { servicesQuery } from "@/lib/queries";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Faraz Ahmed" },
      { name: "description", content: "Frontend, full-stack, and performance services." },
      { property: "og:title", content: "Services — Faraz Ahmed" },
      { property: "og:description", content: "What I can build for you." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(servicesQuery),
  component: Services,
});

function Services() {
  const { data } = useSuspenseQuery(servicesQuery);
  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <div className="text-center mb-12">
        <div className="text-xs uppercase tracking-widest text-primary font-semibold">Services</div>
        <h1 className="mt-2 text-4xl md:text-5xl font-display font-bold">What I do</h1>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Pick a card. Every service is battle-tested on shipped products.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {data.map((s, i) => {
          const Icon = ((Icons as unknown as Record<string, LucideIcon>)[s.icon ?? "Sparkles"] ?? Icons.Sparkles);
          return (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-6 hover:shadow-neon hover:border-primary/40 transition-all"
            >
              <div className="h-11 w-11 grid place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 mb-4">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display font-semibold">{s.title}</h3>
              {s.description && <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>}
            </motion.div>
          );
        })}
      </div>
      <CTASection />
    </div>
  );
}
