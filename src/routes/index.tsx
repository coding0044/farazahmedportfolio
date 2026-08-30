import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Suspense, lazy, useEffect, useState } from "react";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { heroQuery } from "@/lib/queries";
import { SkillsMarquee } from "@/components/site/SkillsMarquee";
import { FeaturedProjects } from "@/components/site/FeaturedProjects";
import { ServicesSection } from "@/components/site/ServicesSection";
import { CTASection } from "@/components/site/CTASection";

const HeroScene = lazy(() =>
  import("@/components/site/HeroScene").then((m) => ({ default: m.HeroScene })),
);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Faraz Ahmed — Frontend & Full Stack Developer" },
      { name: "description", content: "React, Next.js, and full-stack developer from Karachi. I build fast, modern, scalable web experiences." },
      { property: "og:title", content: "Faraz Ahmed — Portfolio" },
      { property: "og:description", content: "React, Next.js, and full-stack developer from Karachi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(heroQuery),
  component: Home,
});

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

function Home() {
  const { data: hero } = useSuspenseQuery(heroQuery);
  const titles: string[] = (hero?.titles as string[]) ?? ["Frontend Developer"];
  const image = hero?.hero_image_url ?? hero?.avatar_url ?? null;

  // pointer parallax for the portrait card
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  return (
    <>
      <section className="relative min-h-[calc(100vh-6rem)] flex items-center overflow-hidden">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>

        {/* ambient glow blobs */}
        <div className="pointer-events-none absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 right-0 h-[26rem] w-[26rem] rounded-full bg-accent/20 blur-[120px]" />

        <div className="mx-auto w-full max-w-7xl 2xl:max-w-[88rem] px-4 sm:px-6 py-20 md:py-28 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center relative">
          <motion.div
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.09, delayChildren: 0.05 }}
          >
            <motion.span variants={fadeUp} transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
              Available for freelance
            </motion.span>

            <motion.h1 variants={fadeUp} transition={{ duration: 0.6 }}
              className="mt-6 text-[2.6rem] leading-[1.06] sm:text-6xl xl:text-7xl font-display font-bold tracking-tight">
              Hi, I'm <span className="text-gradient">{hero?.name ?? "Faraz Ahmed"}</span>
            </motion.h1>

            <motion.div variants={fadeUp} transition={{ duration: 0.6 }}
              className="mt-4 text-lg sm:text-2xl text-muted-foreground min-h-[2.5rem]">
              <TypedTitles titles={titles} />
            </motion.div>

            {hero?.subtitle && (
              <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="mt-3 text-sm sm:text-base font-medium text-primary/90">
                {hero.subtitle}
              </motion.p>
            )}

            <motion.p variants={fadeUp} transition={{ duration: 0.6 }}
              className="mt-5 text-base text-muted-foreground max-w-xl leading-relaxed">
              {hero?.description ?? hero?.tagline ?? "Building fast, beautiful, futuristic web experiences."}
            </motion.p>

            <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="mt-9 flex flex-wrap gap-3">
              <Link to="/projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-neon hover:opacity-95 transition-all">
                {hero?.cta_primary_label ?? "View Projects"}
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              {hero?.resume_url && (
                <a href={hero.resume_url} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3.5 text-sm font-semibold hover:bg-secondary transition-colors">
                  <Download className="h-4 w-4" /> Resume
                </a>
              )}
              <Link to="/contact"
                className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3.5 text-sm font-semibold hover:bg-secondary transition-colors">
                {hero?.cta_secondary_label ?? "Hire Me"}
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="mt-9 flex items-center gap-3">
              {hero?.github_url && (
                <a href={hero.github_url} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                  className="p-2.5 rounded-xl glass hover:text-primary hover:-translate-y-0.5 transition-all"><Github className="h-5 w-5" /></a>
              )}
              {hero?.linkedin_url && (
                <a href={hero.linkedin_url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                  className="p-2.5 rounded-xl glass hover:text-primary hover:-translate-y-0.5 transition-all"><Linkedin className="h-5 w-5" /></a>
              )}
              {hero?.email && (
                <a href={`mailto:${hero.email}`} aria-label="Email"
                  className="p-2.5 rounded-xl glass hover:text-primary hover:-translate-y-0.5 transition-all"><Mail className="h-5 w-5" /></a>
              )}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-square rounded-[2rem] glass-strong p-3 shadow-elevated">
              <div className="h-full w-full rounded-[1.6rem] overflow-hidden bg-gradient-to-br from-primary/20 via-transparent to-accent/15 grid place-items-center">
                {image ? (
                  <img src={image} alt={`${hero?.name ?? "Faraz Ahmed"} portrait`} className="h-full w-full object-cover" />
                ) : (
                  <div className="text-center px-6">
                    <div className="text-6xl">👨‍💻</div>
                    <div className="mt-4 text-sm text-muted-foreground">Add a hero image from the admin dashboard</div>
                  </div>
                )}
              </div>
              <div className="pointer-events-none absolute -bottom-5 -left-5 glass rounded-2xl px-4 py-3 animate-float">
                <div className="text-xs text-muted-foreground">Currently</div>
                <div className="text-sm font-semibold">Building web apps</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <SkillsMarquee />
      <FeaturedProjects />
      <ServicesSection />
      <CTASection />
    </>
  );
}

function TypedTitles({ titles }: { titles: string[] }) {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const cur = titles[i % titles.length];
    const t = setTimeout(() => {
      if (!del) {
        setTxt(cur.slice(0, txt.length + 1));
        if (txt.length + 1 === cur.length) setTimeout(() => setDel(true), 1400);
      } else {
        setTxt(cur.slice(0, txt.length - 1));
        if (txt.length - 1 === 0) { setDel(false); setI((v) => v + 1); }
      }
    }, del ? 40 : 80);
    return () => clearTimeout(t);
  }, [txt, del, i, titles]);
  return <span className="text-gradient font-semibold">{txt}<span className="animate-pulse">|</span></span>;
}
