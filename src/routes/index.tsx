import { createFileRoute, Link } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { coreSkills, profile, tools } from "@/lib/resume";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ida Eunice Lira — Workflow Automation Specialist" },
      {
        name: "description",
        content:
          "Ida Eunice Lira builds automated workflows in Make.com, n8n, and Zapier — AI agents, API integrations, and CRM-triggered document automation.",
      },
      {
        property: "og:title",
        content: "Ida Eunice Lira — Workflow Automation Specialist",
      },
      {
        property: "og:description",
        content:
          "20+ automated workflows in Make.com, n8n, and Zapier. AI agents, webhooks, and API integrations.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      <section className="contour-bg mx-auto max-w-6xl px-5 py-20">
        <SectionHeading eyebrow="About" title="Professional" accent="Summary" />
        <Reveal>
          <div className="rounded-3xl border border-border bg-card p-7 shadow-[var(--shadow-card)] sm:p-10">
            <p className="text-sm leading-loose text-muted-foreground">
              {profile.summary}
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {profile.languages.map((l) => (
                <span
                  key={l}
                  className="rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary-soft"
                >
                  {l}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-surface/40 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading eyebrow="Core" title="Skills" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreSkills.map((s, i) => (
              <Reveal key={s.title} delay={i * 70}>
                <article className="lift h-full rounded-2xl border border-border bg-card p-6">
                  <span className="font-display text-xs font-bold text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="contour-bg mx-auto max-w-6xl px-5 py-20">
        <SectionHeading eyebrow="Stack" title="Tools &" accent="Technology" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t, i) => (
            <Reveal key={t.group} delay={i * 60}>
              <div className="lift h-full rounded-2xl border border-border bg-card p-6">
                <h3 className="font-display text-sm uppercase tracking-[0.16em] text-primary">
                  {t.group}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {t.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg bg-surface-2 px-3 py-1.5 text-xs text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-card p-10 text-center">
            <div className="pointer-events-none absolute -inset-20 -z-10 bg-primary/15 blur-3xl" />
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Have a process that should <span className="text-gradient">run itself</span>?
            </h2>
            <Link
              to="/contact"
              className="pressable mt-7 inline-flex rounded-full bg-[image:var(--gradient-primary)] px-8 py-3 text-sm font-semibold text-primary-foreground hover:glow"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
