import { useEffect, useState } from "react";
import * as Lucide from "lucide-react";
import type { LucideIcon } from "lucide-react";

type IconSet = Record<string, React.ComponentType<{ className?: string }>>;

let siCache: IconSet | null = null;

/** Resolves a skill icon by name: react-icons/si brand icon first, then lucide, then a letter chip. */
export function SkillIcon({ name, icon, className = "h-5 w-5" }: { name: string; icon?: string | null; className?: string }) {
  const [si, setSi] = useState<IconSet | null>(siCache);

  useEffect(() => {
    if (siCache) return;
    let alive = true;
    import("react-icons/si").then((m) => {
      siCache = m as unknown as IconSet;
      if (alive) setSi(siCache);
    });
    return () => {
      alive = false;
    };
  }, []);

  const key = icon?.trim();
  if (key) {
    const Brand = si?.[key];
    if (Brand) return <Brand className={className} />;
    const Lu = (Lucide as unknown as Record<string, LucideIcon>)[key];
    if (Lu) return <Lu className={className} />;
  }
  return (
    <span className={`grid place-items-center rounded-md bg-primary/15 text-primary text-[0.65em] font-bold ${className}`}>
      {name.slice(0, 2).toUpperCase()}
    </span>
  );
}
