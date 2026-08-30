import { useQuery } from "@tanstack/react-query";
import { servicesQuery } from "@/lib/queries";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";

export function ServicesSection() {
  const { data } = useQuery(servicesQuery);
  const services = (data ?? []).filter((s: any) => s.visible !== false);
  if (services.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <div className="text-xs uppercase tracking-widest text-primary font-semibold">Services</div>
        <h2 className="mt-2 text-3xl md:text-5xl font-display font-bold">What I Do</h2>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">Everything you need to take an idea from design to production.</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map((s: any, i: number) => {
          const Icon = (Icons as unknown as Record<string, LucideIcon>)[s.icon ?? "Sparkles"] ?? Icons.Sparkles;
          return (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-3xl p-[1px] bg-gradient-to-br from-primary/40 via-border to-accent/40"
            >
              <div className="h-full rounded-3xl glass-strong p-6 flex flex-col">
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary/25 to-accent/20 grid place-items-center text-primary group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
                {s.description && <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.description}</p>}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
