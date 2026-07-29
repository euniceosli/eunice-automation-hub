## Portfolio website — Ida Eunice Lira

### Structure (separate routes, shared header/footer)
- `/` — hero (name as wordmark logo, "Workflow Automation Specialist", Taguig City PH, "Let's Talk" CTA, social icons), professional summary, core skills, tools & technology grid
- `/services` — "What I Do" cards: Workflow Automation (Make.com, n8n, Zapier), AI Agents & LLM Integration, APIs/Webhooks & Data, Short-Form Content Creation, Lead Generation & Outreach
- `/experience` — the three roles with dates, locations, and bullets exactly as written
- `/work` — "Recent Projects" with the three uploaded workflow screenshots as portfolio items:
  1. Automated Contract Generator (HubSpot "Proposal Sent" → contract generated) — screenshot 1
  2. RSS-to-Social Content Generator (TechCrunch RSS → X + LinkedIn drafts) — screenshot 2
  3. Lead Capture Pipeline, Zapier (Google Forms → Google Sheets → Gmail notification) — screenshot 3
- `/contact` — email, phone, LinkedIn, OnlineJobs.ph as links (no form/backend)

Testimonials section skipped per your earlier answer. Resume content used verbatim, with the updated Lead Capture Pipeline wording (Zapier + Gmail notification).

### Design
Composition follows the reference portfolio layout you attached — dark charcoal/near-black surfaces, angled hero portrait area, "My services / What I Do" card row, "Recent Projects" carousel with prev/next, compact footer — but with **magenta** as the accent instead of green, and a feminine AI/tech treatment: soft magenta glow, gradient hairlines, flowing contour-line background texture, glass cards.

- Motion: scroll-reveal on sections, glow/lift on card hover, ripple press feedback on buttons, animated gradient in the hero, smooth carousel transitions on the projects slider
- All colors as semantic tokens in `src/styles.css`; no hardcoded color utilities

### Technical details
- TanStack Start file routes under `src/routes/`, each with its own `head()` title/description/og tags
- The three workflow screenshots registered as CDN assets via `lovable-assets` and imported as pointers; the two design mockups are reference only and won't ship
- Reusable components: `SiteHeader`, `Hero`, `ServiceCard`, `TimelineItem`, `ProjectCarousel`, `SiteFooter`, plus a scroll-reveal hook
- No backend, no database
