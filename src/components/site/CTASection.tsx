import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="mx-auto mt-12 max-w-7xl px-4 pb-10 md:mt-16 md:pb-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-gradient-to-br from-[rgba(15,27,43,0.95)] via-[rgba(10,20,34,0.9)] to-[rgba(8,15,24,0.95)] px-5 py-10 text-center shadow-[0_24px_60px_-28px_rgba(0,0,0,0.7)] md:px-8 md:py-12"
      >
        <div className="pointer-events-none absolute -top-20 -left-20 h-52 w-52 rounded-full bg-primary/20 blur-3xl animate-float" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-52 w-52 rounded-full bg-accent/20 blur-3xl animate-float" style={{ animationDelay: "1.2s" }} />

        <div className="relative">
          <h2 className="text-3xl font-display font-black leading-[1.08] tracking-[-0.04em] text-white md:text-5xl">
            Need a Website or <span className="text-gradient">Software Project?</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-200/90 md:text-lg">
            Let&apos;s work together to build modern, fast, scalable, and user-friendly digital experiences.
          </p>

          <Link
            to="/contact"
            className="group mt-6 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#38bdf8] to-[#2d9bf0] px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_18px_32px_-18px_rgba(56,189,248,0.8)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_18px_36px_-14px_rgba(56,189,248,0.9)] md:px-7 md:py-3.5 md:text-base"
          >
            Contact Me
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
