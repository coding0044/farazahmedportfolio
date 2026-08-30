import { createFileRoute } from "@tanstack/react-router";
import { CTASection } from "@/components/site/CTASection";
import { useSuspenseQuery } from "@tanstack/react-query";
import { certificationsQuery } from "@/lib/queries";
import { Award, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/certifications")({
  head: () => ({
    meta: [
      { title: "Certifications — Faraz Ahmed" },
      { name: "description", content: "Credentials and certifications." },
      { property: "og:title", content: "Certifications — Faraz Ahmed" },
      { property: "og:description", content: "Credentials and certifications." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(certificationsQuery),
  component: Certs,
});

function Certs() {
  const { data } = useSuspenseQuery(certificationsQuery);
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <div className="text-center mb-12">
        <div className="text-xs uppercase tracking-widest text-primary font-semibold">Certifications</div>
        <h1 className="mt-2 text-4xl md:text-5xl font-display font-bold">Credentials</h1>
      </div>
      {data.length === 0 ? (
        <div className="glass rounded-2xl p-10 text-center text-muted-foreground">No certifications added yet. Admin can add them from the dashboard.</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              viewport={{ once: true }}
              className="glass rounded-2xl overflow-hidden hover:shadow-neon transition-all"
            >
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/10">
                {c.image_url ? <img src={c.image_url} alt={c.name} className="w-full h-full object-cover" /> : <div className="grid place-items-center h-full"><Award className="h-10 w-10 text-primary" /></div>}
              </div>
              <div className="p-5">
                <h3 className="font-display font-semibold">{c.name}</h3>
                <div className="text-sm text-primary">{c.issuer}</div>
                {c.description && <p className="mt-2 text-sm text-muted-foreground">{c.description}</p>}
                {c.credential_url && (
                  <a href={c.credential_url} className="mt-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
                    View credential <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
      <CTASection />
    </div>
  );
}
