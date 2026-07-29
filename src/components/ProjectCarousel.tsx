import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "@/lib/resume";
import { Ripple } from "./Ripple";

export function ProjectCarousel() {
  const [index, setIndex] = useState(0);
  const go = (dir: number) =>
    setIndex((i) => (i + dir + projects.length) % projects.length);
  const active = projects[index];

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-card)]">
        <div className="relative aspect-16/9 w-full overflow-hidden bg-surface-2 p-3 sm:p-5">
          <img
            key={active.image}
            src={active.image}
            alt={`${active.title} workflow built in ${active.platform}`}
            loading="lazy"
            className="animate-fade-in h-full w-full rounded-xl object-contain object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card/70 via-transparent to-transparent" />
        </div>


        <div className="grid gap-3 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-display text-xl font-extrabold sm:text-2xl">
              {active.title}
            </h3>
            <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-soft">
              {active.platform}
            </span>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {active.body}
          </p>
          <ul className="flex flex-wrap gap-2 pt-1">
            {active.stack.map((s) => (
              <li
                key={s}
                className="rounded-full bg-surface-2 px-3 py-1 text-xs text-muted-foreground"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex gap-2">
          {projects.map((p, i) => (
            <button
              key={p.title}
              type="button"
              aria-label={`Show ${p.title}`}
              onClick={() => setIndex(i)}
              className={`pressable h-2 rounded-full transition-all ${
                i === index ? "w-8 bg-primary" : "w-2 bg-border"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-3">
          <Ripple className="rounded-full">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous project"
              className="pressable grid h-11 w-11 place-items-center rounded-full border border-border bg-surface text-foreground hover:border-primary/60 hover:text-primary"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          </Ripple>
          <Ripple className="rounded-full">
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next project"
              className="pressable grid h-11 w-11 place-items-center rounded-full bg-[image:var(--gradient-primary)] text-primary-foreground hover:glow"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </Ripple>
        </div>
      </div>
    </div>
  );
}
