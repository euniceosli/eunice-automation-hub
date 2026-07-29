import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, Linkedin, Briefcase, MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/lib/resume";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Ida Eunice Lira" },
      {
        name: "description",
        content:
          "Reach Ida Eunice Lira by email, phone, LinkedIn, or OnlineJobs.ph for workflow automation work.",
      },
      { property: "og:title", content: "Contact — Ida Eunice Lira" },
      {
        property: "og:description",
        content:
          "Email, phone, LinkedIn, and OnlineJobs.ph links for automation project inquiries.",
      },
    ],
  }),
  component: ContactPage,
});

const links = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: Mail,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
    Icon: Phone,
  },
  {
    label: "LinkedIn",
    value: "ida-eunice-lira",
    href: profile.linkedin,
    Icon: Linkedin,
  },
  {
    label: "OnlineJobs.ph",
    value: "View profile",
    href: profile.onlinejobs,
    Icon: Briefcase,
  },
];

function ContactPage() {
  return (
    <section className="contour-bg mx-auto max-w-4xl px-5 py-20">
      <SectionHeading eyebrow="Contact" title="Let's" accent="Talk">
        Open to long-term work with a team building its identity from the ground up.
      </SectionHeading>

      <div className="grid gap-5 sm:grid-cols-2">
        {links.map(({ label, value, href, Icon }, i) => (
          <Reveal key={label} delay={i * 80}>
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="lift pressable flex h-full items-center gap-4 rounded-2xl border border-border bg-card p-6"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {label}
                </span>
                <span className="block truncate font-semibold">{value}</span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal delay={200}>
        <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 text-primary" />
          {profile.location}
        </p>
      </Reveal>
    </section>
  );
}
