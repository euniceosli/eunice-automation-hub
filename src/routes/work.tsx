import { createFileRoute } from "@tanstack/react-router";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/lib/resume";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Projects — Ida Eunice Lira" },
      {
        name: "description",
        content:
          "Automated Contract Generator, RSS-to-Social Content Generator, and a Zapier Lead Capture Pipeline.",
      },
      { property: "og:title", content: "Projects — Ida Eunice Lira" },
      {
        property: "og:description",
        content:
          "Live automation builds: CRM-triggered contracts, AI content drafting, and lead capture pipelines.",
      },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <section className="contour-bg mx-auto max-w-5xl px-5 py-20">
      <SectionHeading eyebrow="Project highlights" title="Recent" accent="Projects">
        Live workflows built and debugged end to end.
      </SectionHeading>

      <Reveal>
        <ProjectCarousel />
      </Reveal>

      <div className="mt-16 grid gap-5 sm:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 80}>
            <article className="lift h-full rounded-2xl border border-border bg-card p-6">
              <span className="font-display text-xs uppercase tracking-[0.18em] text-primary">
                {p.platform}
              </span>
              <h3 className="mt-2 font-display text-base font-bold">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
