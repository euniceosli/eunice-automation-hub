import { createFileRoute } from "@tanstack/react-router";
import {
  Workflow,
  Bot,
  Webhook,
  Clapperboard,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/lib/resume";

const icons = [Workflow, Bot, Webhook, Clapperboard, Users];

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Ida Eunice Lira" },
      {
        name: "description",
        content:
          "Workflow automation, AI agent integration, API and webhook work, short-form content creation, and lead generation.",
      },
      { property: "og:title", content: "Services — Ida Eunice Lira" },
      {
        property: "og:description",
        content:
          "Automation builds in Make.com, n8n, and Zapier, plus AI agents, APIs, content, and lead generation.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <section className="contour-bg mx-auto max-w-6xl px-5 py-20">
      <SectionHeading eyebrow="My services" title="What I" accent="Do">
        Automation build work and people-facing work, from the same desk.
      </SectionHeading>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal key={s.title} delay={i * 80}>
              <article className="lift h-full rounded-2xl border border-border bg-card p-7">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
