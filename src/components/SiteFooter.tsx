import { Link } from "@tanstack/react-router";
import { profile } from "@/lib/resume";
import { Wordmark } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-surface/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <Wordmark />
          <p className="max-w-xs text-sm text-muted-foreground">
            {profile.role} · {profile.location}
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <p className="font-display text-xs uppercase tracking-[0.2em] text-primary">
            Navigate
          </p>
          <Link to="/services" className="block text-muted-foreground hover:text-foreground">
            Services
          </Link>
          <Link to="/work" className="block text-muted-foreground hover:text-foreground">
            Projects
          </Link>
          <Link to="/experience" className="block text-muted-foreground hover:text-foreground">
            Experience
          </Link>
          <Link to="/contact" className="block text-muted-foreground hover:text-foreground">
            Contact
          </Link>
        </div>

        <div className="space-y-2 text-sm">
          <p className="font-display text-xs uppercase tracking-[0.2em] text-primary">
            Reach me
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="block break-all text-muted-foreground hover:text-foreground"
          >
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="block text-muted-foreground hover:text-foreground"
          >
            {profile.phone}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="block text-muted-foreground hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href={profile.onlinejobs}
            target="_blank"
            rel="noreferrer"
            className="block text-muted-foreground hover:text-foreground"
          >
            OnlineJobs.ph
          </a>
        </div>
      </div>
      <div className="border-t border-border/60 px-5 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {profile.name}. Built on automation.
      </div>
    </footer>
  );
}
