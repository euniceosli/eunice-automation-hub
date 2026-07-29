import { Link } from "@tanstack/react-router";
import { Linkedin, Mail, Briefcase } from "lucide-react";
import portrait from "@/assets/eunice-portrait.png.asset.json";
import { profile } from "@/lib/resume";
import { Reveal } from "./Reveal";
import { Ripple } from "./Ripple";

export function Hero() {
  return (
    <section className="contour-bg relative overflow-hidden">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24">
        <Reveal className="min-w-0">
          <p className="text-sm text-muted-foreground">
            Hello, I&apos;m <span className="text-primary">based in {profile.location}</span>
          </p>

          <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.05] sm:text-6xl">
            Ida Eunice <span className="text-gradient">Lira</span>
          </h1>
          <p className="mt-4 text-lg font-semibold text-foreground/90">
            {profile.role}
          </p>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
            20+ automated workflows built in Make.com, n8n, and Zapier — lead-capture
            pipelines, AI content generators, and CRM-triggered document automation.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Ripple className="rounded-full">
              <Link
                to="/contact"
                className="pressable inline-flex rounded-full bg-[image:var(--gradient-primary)] px-7 py-3 text-sm font-semibold text-primary-foreground hover:glow"
              >
                Let&apos;s Talk
              </Link>
            </Ripple>
            <Ripple className="rounded-full">
              <Link
                to="/work"
                className="pressable inline-flex rounded-full border border-border bg-surface px-7 py-3 text-sm font-semibold hover:border-primary/60 hover:text-primary"
              >
                View Projects
              </Link>
            </Ripple>
          </div>

          <div className="mt-9 flex items-center gap-3">
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Find me
            </span>
            {[
              { href: profile.linkedin, Icon: Linkedin, label: "LinkedIn" },
              { href: profile.onlinejobs, Icon: Briefcase, label: "OnlineJobs.ph" },
              { href: `mailto:${profile.email}`, Icon: Mail, label: "Email" },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="pressable grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-muted-foreground hover:border-primary/60 hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="relative mx-auto w-full max-w-sm">
          <div className="relative aspect-4/5">
            <div className="hex-frame animate-drift absolute inset-0 bg-[image:var(--gradient-primary)] opacity-90" />
            <div className="hex-frame absolute inset-[6px] overflow-hidden bg-surface-2">
              <img
                src={portrait.url}
                alt={`${profile.name}, ${profile.role}`}
                className="h-full w-full object-cover object-top saturate-[0.9]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/35 via-transparent to-accent/15 mix-blend-soft-light" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
            </div>
          </div>
          <div className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-primary/20 blur-3xl" />
        </Reveal>
      </div>
    </section>
  );
}
