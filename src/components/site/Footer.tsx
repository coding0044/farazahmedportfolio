import {
  ArrowUpRight,
  ChevronRight,
  ExternalLink,
  Github,
  Heart,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Twitter,
  Zap,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useState } from "react";
import { settingsQuery } from "@/lib/queries";

type FooterLink = { label?: string; url?: string };

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/services", label: "Services" },
  { to: "/certifications", label: "Certifications" },
  { to: "/contact", label: "Contact" },
] as const;

export function Footer() {
  const { data: settings } = useQuery(settingsQuery);
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);

  const links: FooterLink[] = Array.isArray(settings?.footer_links)
    ? (settings.footer_links as FooterLink[])
    : [];

  const year = new Date().getFullYear();
  const siteName = (settings?.site_name as string) ?? "Faraz Ahmed";
  const email = (settings?.contact_email as string) ?? "faraz.maju@gmail.com";
  const copyright =
    (settings?.copyright as string | null) ?? `© ${year} ${siteName}. All rights reserved.`;

  const socials = [
    { href: settings?.github_url as string | undefined, Icon: Github, label: "GitHub", color: "#181717" },
    { href: settings?.linkedin_url as string | undefined, Icon: Linkedin, label: "LinkedIn", color: "#0A66C2" },
    { href: settings?.twitter_url as string | undefined, Icon: Twitter, label: "Twitter", color: "#1DA1F2" },
    { href: `mailto:${email}`, Icon: Mail, label: "Email", color: "#EA4335" },
  ].filter((social) => !!social.href);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 20,
      },
    },
  };

  return (
    <footer className="relative mt-28 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-primary/10 via-primary/5 to-transparent" />
      <div className="absolute -left-20 top-12 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
        className="relative mx-auto max-w-7xl px-4 pb-12 pt-6"
      >
        <motion.div
          variants={itemVariants}
          className="relative overflow-hidden rounded-[28px] border border-border/60 bg-background/80 shadow-[0_24px_80px_-30px_rgba(0,0,0,0.65)] backdrop-blur-xl"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(110,117,255,0.15),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(35,188,255,0.12),transparent_32%)]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />

          <div className="relative p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-8 border-b border-border/50 pb-8 lg:flex-row lg:items-center lg:justify-between">
              <motion.div variants={itemVariants} className="max-w-xl space-y-5">
                <div className="flex items-center gap-3">
                  {settings?.logo_url ? (
                    <img
                      src={settings.logo_url as string}
                      alt={siteName}
                      loading="lazy"
                      className="h-11 w-auto rounded-lg object-contain"
                    />
                  ) : (
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-[0_0_30px_rgba(110,117,255,0.45)]">
                        <span className="text-base font-bold text-primary-foreground">F</span>
                      </div>
                      <span className="font-display text-2xl font-bold text-gradient">{siteName}</span>
                    </div>
                  )}

                  <div className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                    <Zap className="h-3.5 w-3.5 text-primary" />
                  </div>
                </div>

                <p className="max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
                  {(settings?.footer_text as string) ??
                    "Building thoughtful digital products and experiences that turn ideas into measurable impact."}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_18px_35px_-18px_rgba(110,117,255,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_42px_-16px_rgba(110,117,255,0.9)]"
                  >
                    <span>Let&apos;s work together</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>

                  <span className="inline-flex items-center gap-2 text-xs text-muted-foreground/80">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    </span>
                    Available for freelance work
                  </span>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
                {socials.map(({ href, Icon, label, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    aria-label={label}
                    target={href?.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    onHoverStart={() => setHoveredSocial(label)}
                    onHoverEnd={() => setHoveredSocial(null)}
                    whileHover={{ y: -3, scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="relative"
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 ${
                        hoveredSocial === label
                          ? "border-transparent shadow-lg"
                          : "border-border/60 bg-background/60 text-muted-foreground hover:border-primary/35 hover:text-foreground"
                      }`}
                      style={{
                        backgroundColor: hoveredSocial === label ? color : undefined,
                        color: hoveredSocial === label ? "white" : undefined,
                      }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>

                    {hoveredSocial === label && (
                      <motion.span
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-border/60 bg-background/90 px-2 py-1 text-[10px] font-medium text-foreground shadow-lg"
                      >
                        {label}
                      </motion.span>
                    )}
                  </motion.a>
                ))}
              </motion.div>
            </div>

            <motion.div
              variants={containerVariants}
              className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            >
              <motion.div variants={itemVariants}>
                <h3 className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground/70">
                  <span className="h-px w-8 bg-gradient-to-r from-primary to-transparent" />
                  Contact
                </h3>

                <div className="mt-5 space-y-4">
                  <a
                    href={`mailto:${email}`}
                    className="group flex items-start gap-3 rounded-2xl border border-transparent p-2.5 transition-all hover:border-primary/20 hover:bg-primary/5"
                  >
                    <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">Email</p>
                      <span className="mt-1 block text-sm text-foreground transition-transform group-hover:translate-x-0.5">
                        {email}
                      </span>
                    </div>
                  </a>

                  {settings?.contact_phone && (
                    <a
                      href={`tel:${settings.contact_phone}`}
                      className="group flex items-start gap-3 rounded-2xl border border-transparent p-2.5 transition-all hover:border-primary/20 hover:bg-primary/5"
                    >
                      <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Phone className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">Phone</p>
                        <span className="mt-1 block text-sm text-foreground transition-transform group-hover:translate-x-0.5">
                          {settings.contact_phone as string}
                        </span>
                      </div>
                    </a>
                  )}

                  {settings?.address && (
                    <div className="flex items-start gap-3 rounded-2xl border border-transparent p-2.5">
                      <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">Location</p>
                        <span className="mt-1 block text-sm text-foreground">{settings.address as string}</span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>

              <motion.div variants={itemVariants}>
                <h3 className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground/70">
                  <span className="h-px w-8 bg-gradient-to-r from-primary to-transparent" />
                  Explore
                </h3>

                <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2.5">
                  {NAV.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="group flex items-center gap-2 rounded-xl px-2 py-2 text-sm text-muted-foreground transition-all hover:bg-secondary/70 hover:text-foreground"
                      >
                        <ChevronRight className="h-3.5 w-3.5 text-primary opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5" />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {links.length > 0 && (
                <motion.div variants={itemVariants}>
                  <h3 className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground/70">
                    <span className="h-px w-8 bg-gradient-to-r from-primary to-transparent" />
                    Resources
                  </h3>

                  <ul className="mt-5 space-y-2.5">
                    {links.map((link, index) => (
                      <li key={`${link.label ?? link.url ?? index}`}>
                        <a
                          href={link.url ?? "#"}
                          className="group inline-flex items-center gap-2 rounded-xl px-2 py-1.5 text-sm text-muted-foreground transition-all hover:bg-secondary/70 hover:text-foreground"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-primary/70" />
                          <span>{link.label ?? link.url}</span>
                          <ExternalLink className="h-3.5 w-3.5 opacity-0 transition-all group-hover:opacity-100" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-6 flex flex-col items-center justify-between gap-3 text-sm text-muted-foreground/70 md:flex-row"
        >
          <div className="flex flex-col items-center gap-2 text-center md:flex-row md:text-left">
            <span className="text-xs">{copyright}</span>
            <span className="hidden text-border md:inline">|</span>
            <span className="inline-flex items-center gap-2 text-xs">
              <span>Made with</span>
              <Heart className="h-3.5 w-3.5 fill-red-400 text-red-400" />
              <span>by</span>
              <span className="font-medium text-foreground">{siteName}</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-3 w-3 text-primary/70" />
              Crafted with precision
            </span>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}