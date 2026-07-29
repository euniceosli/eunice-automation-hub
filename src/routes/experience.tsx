import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { experience } from "@/lib/resume";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Work Experience — Ida Eunice Lira" },
      {
        name: "description",
        content:
          "Social media content creation, lead generation at BetterStoned, and head teaching plus language assessment in Bangkok.",
      },
      { property: "og:title", content: "Work Experience — Ida Eunice Lira" },
      {
        property: "og:description",
        content:
          "Content creation, lead generation, and language assessment roles behind the automation work.",
      },
    ],
  }),
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <section className="contour-bg mx-auto max-w-4xl px-5 py-20">
      <SectionHeading eyebrow="Background" title="Work" accent="Experience" />

      <div className="relative space-y-6 border-l border-border pl-6 sm:pl-10">
        {experience.map((job, i) => (
          <Reveal key={job.role} delay={i * 90}>
            <span className="absolute -left-[6px] mt-7 h-3 w-3 rounded-full bg-[image:var(--gradient-primary)]" />
            <article className="lift rounded-2xl border border-border bg-card p-6 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-bold">{job.role}</h3>
                <span className="text-xs font-semibold text-primary">
                  {job.period}
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-foreground/85">
                {job.company}
              </p>
              <p className="text-xs text-muted-foreground">{job.place}</p>
              <ul className="mt-4 space-y-2">
                {job.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
