import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { settingsQuery } from "@/lib/queries";

function Spinner({ style }: { style: string }) {
  if (style === "bars") {
    return (
      <div className="flex items-end gap-1.5 h-12">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.span
            key={i}
            className="w-2 rounded-full bg-gradient-to-t from-primary to-accent"
            animate={{ height: ["14px", "48px", "14px"] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.1, ease: "easeInOut" }}
          />
        ))}
      </div>
    );
  }
  if (style === "dots") {
    return (
      <div className="flex items-center gap-2.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-3.5 w-3.5 rounded-full bg-gradient-to-br from-primary to-accent"
            animate={{ y: [0, -12, 0], opacity: [0.35, 1, 0.35], scale: [0.85, 1.15, 0.85] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.14, ease: "easeInOut" }}
          />
        ))}
      </div>
    );
  }
  if (style === "pulse") {
    return (
      <div className="relative grid place-items-center h-24 w-24">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border border-primary/40"
            style={{ height: 48, width: 48 }}
            animate={{ scale: [1, 2.1], opacity: [0.7, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
          />
        ))}
        <motion.div
          className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary to-accent shadow-neon"
          animate={{ scale: [0.9, 1.06, 0.9], rotate: [0, 90, 180] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    );
  }
  // orbit (default) — layered rings + orbiting dot
  return (
    <div className="relative h-24 w-24">
      <span className="absolute inset-0 rounded-full border border-border/60" />
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary border-r-accent"
        animate={{ rotate: 360 }}
        transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
      />
      <motion.span
        className="absolute inset-3 rounded-full border-2 border-transparent border-b-accent border-l-primary-glow"
        animate={{ rotate: -360 }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute left-1/2 -top-1 h-2 w-2 -translate-x-1/2 rounded-full bg-primary shadow-neon" />
      </motion.div>
      <motion.div
        className="absolute inset-0 grid place-items-center"
        animate={{ scale: [0.9, 1.08, 0.9], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="h-6 w-6 rounded-full bg-gradient-to-br from-primary to-accent blur-[2px]" />
      </motion.div>
    </div>
  );
}

/** Full-screen intro loader, configurable from admin Website Settings. */
export function SiteLoader() {
  const { data: settings } = useQuery(settingsQuery);
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const enabled = settings?.loader_enabled ?? true;
    if (!enabled) {
      setDone(true);
      return;
    }

    let rafId = 0;
    let timeoutId: number | undefined;
    const start = performance.now();
    const total = 2600;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / total);
      setProgress(1 - Math.pow(1 - t, 3));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        timeoutId = window.setTimeout(() => setDone(true), 220);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [settings?.loader_enabled]);

  const enabled = settings?.loader_enabled ?? true;
  if (!enabled || done) return null;

  const label = (settings?.loader_text as string) ?? "Loading…";
  const pct = Math.round(progress * 100);

  return (
    <AnimatePresence>
      <motion.div
        key="site-loader"
        className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-background/95 backdrop-blur-md"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, filter: "blur(12px)", scale: 1.04 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="pointer-events-none absolute -top-32 -left-24 h-[26rem] w-[26rem] rounded-full bg-primary/20 blur-[120px]"
          animate={{ opacity: [0.38, 0.9, 0.38], scale: [0.9, 1.15, 0.9] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="pointer-events-none absolute -bottom-32 -right-24 h-[24rem] w-[24rem] rounded-full bg-accent/20 blur-[120px]"
          animate={{ opacity: [0.9, 0.38, 0.9], scale: [1.1, 0.9, 1.1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {Array.from({ length: 14 }).map((_, i) => (
          <motion.span
            key={i}
            className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-primary/80"
            style={{ left: `${(i * 37) % 100}%`, top: `${(i * 61) % 100}%` }}
            animate={{ y: [0, -60, 0], opacity: [0, 0.9, 0], scale: [0.6, 1.3, 0.6] }}
            transition={{ duration: 3.2 + (i % 5) * 0.4, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" }}
          />
        ))}

        <motion.div
          className="pointer-events-none absolute inset-0 bg-[conic-gradient(from_0deg,transparent,hsl(var(--primary)/0.10),transparent_45%)]"
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        />

        <div className="relative flex flex-col items-center gap-7 px-6 text-center">
          <Spinner style={(settings?.loader_style as string) ?? "orbit"} />

          <div className="flex items-center gap-[0.12em] text-2xl font-display font-bold tracking-tight sm:text-3xl">
            {"FARAZ".split("").map((c, i) => (
              <motion.span
                key={i}
                className="text-gradient"
                initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                {c}
              </motion.span>
            ))}
          </div>

          <div className="w-56 sm:w-72">
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-border/60">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-primary-glow"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
              <motion.span
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                {label}
              </motion.span>
              <span className="tabular-nums">{pct}%</span>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
