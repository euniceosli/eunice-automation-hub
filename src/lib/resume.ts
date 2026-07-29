import contractShot from "@/assets/contract-generator.png.asset.json";
import rssShot from "@/assets/rss-social-generator.png.asset.json";
import zapierShot from "@/assets/lead-capture-zapier.png.asset.json";

export const profile = {
  name: "Ida Eunice Lira",
  first: "Ida Eunice",
  last: "Lira",
  role: "Workflow Automation Specialist",
  location: "Taguig City, Philippines",
  phone: "+63 929 190 8897",
  email: "eunice4947@gmail.com",
  linkedin: "https://www.linkedin.com/in/ida-eunice-lira-4b83683b9",
  onlinejobs: "https://www.onlinejobs.ph/jobseekers/info/4203957",
  summary:
    "Self-motivated automation and digital operations specialist who has built 20+ automated workflows in Make.com, n8n, and Zapier — including lead-capture pipelines, an RSS-to-social content generator for X and LinkedIn, and a CRM-triggered contract generator — while also creating original short-form video content for Facebook, TikTok, and Shopee and running lead generation through direct written outreach. Comfortable moving between technical build work and people-facing conversation, a balance built from years leading a classroom and running language assessments in Bangkok. Certified in Make.com through AI Agent Builder and trained in n8n, with daily use of ChatGPT and Claude to design and debug automation logic, and looking for a team that's building its identity from the ground up to grow long-term.",
  languages: ["English (Fluent)", "Tagalog (Native)"],
};

export const coreSkills = [
  {
    title: "Automation Platforms",
    body: "Make.com (Certified — Foundations through AI Agent Builder), n8n (N8N101 & N8N102 training completed), Zapier (multi-step Zaps & webhooks)",
  },
  {
    title: "AI Agents & LLM Integration",
    body: "Building AI Agent nodes/scenarios (Groq/Llama models), multi-agent orchestration, confidence-gated routing, daily use of ChatGPT and Claude for workflow design and debugging",
  },
  {
    title: "APIs, Webhooks & Data",
    body: "REST API connections, webhook triggers, HTTP Request nodes, JSON structuring/parsing, OAuth-based app authentication",
  },
  {
    title: "Content Creation",
    body: "Filming and editing short-form video (TikTok, Facebook, Shopee), posting and scheduling, community engagement",
  },
  {
    title: "Client Communication & Lead Generation",
    body: "Direct-message outreach, lead research and qualification, verifying business details before outreach, pipeline tracking in Notion",
  },
  {
    title: "Apps & Integrations",
    body: "Telegram, Google Sheets, Google Drive, Gmail, Notion, Line, Slack",
  },
];

export const services = [
  {
    title: "Workflow Automation",
    body: "20+ automated workflows built in Make.com, n8n, and Zapier — multi-step scenarios, Zaps, and webhooks that move work without manual handoffs.",
  },
  {
    title: "AI Agents & LLM Integration",
    body: "AI Agent nodes and scenarios on Groq/Llama models, multi-agent orchestration, and confidence-gated routing designed and debugged with ChatGPT and Claude.",
  },
  {
    title: "APIs, Webhooks & Data",
    body: "REST API connections, webhook triggers, HTTP Request nodes, JSON structuring and parsing, and OAuth-based app authentication.",
  },
  {
    title: "Short-Form Content Creation",
    body: "Filming, editing, and posting original short-form video for TikTok, Facebook, and Shopee, with scheduling and community engagement.",
  },
  {
    title: "Lead Generation & Outreach",
    body: "Lead research and qualification against defined criteria, business detail verification, direct-message outreach, and pipeline tracking in Notion.",
  },
];

export const tools = [
  { group: "Automation Platforms", items: ["Make.com", "n8n", "Zapier"] },
  {
    group: "AI & LLM Tools",
    items: ["ChatGPT", "Claude", "Gemini", "Groq (Llama models)"],
  },
  {
    group: "Design & Content",
    items: ["Canva", "AI image generation tools"],
  },
  {
    group: "Apps & Integrations",
    items: [
      "Google Sheets",
      "Google Drive",
      "Gmail",
      "Telegram",
      "Notion",
      "HubSpot (CRM)",
      "Clay.com",
      "Line",
    ],
  },
  {
    group: "Technical / API Layer",
    items: ["REST APIs", "Webhooks", "JSON", "OAuth", "HTTP Request nodes"],
  },
  {
    group: "Social & Content Platforms",
    items: ["Facebook", "TikTok", "Shopee", "X (Twitter)", "LinkedIn"],
  },
];

export const experience = [
  {
    role: "Social Media Content Creator",
    company: "FREELANCE",
    period: "Oct 2024 – Jan 2026",
    place: "Remote",
    bullets: [
      "Filmed, edited, and posted short-form video content across Facebook, TikTok, and Shopee to support community engagement and promotion",
      "Individual TikTok videos reached 100–1,000 views",
    ],
  },
  {
    role: "Lead Generation",
    company: "BetterStoned",
    period: "May 2024 – Aug 2024",
    place: "Freelance · Remote",
    bullets: [
      "Researched and qualified leads against defined criteria, verifying business information before outreach",
      "Conducted outreach via Line app direct messages — no cold calling involved",
      "Tracked and maintained pipeline data in Notion, cross-referencing Google Drive and the BetterStoned website for accuracy",
    ],
  },
  {
    role: "Head Teacher & Language Assessment Specialist",
    company: "KidD Play and Learn Station",
    period: "Dec 2022 – May 2024",
    place: "Bangkok, Thailand · On-site",
    bullets: [
      "Led daily classroom instruction and evaluated student performance against standardized language assessment frameworks, building strong day-to-day communication and rapport skills",
    ],
  },
];

export const projects = [
  {
    title: "Automated Contract Generator",
    platform: "Make.com",
    body: 'Built a workflow that triggers off a HubSpot CRM deal moving to "Proposal Sent" and automatically generates the contract.',
    stack: ["Webhooks", "HubSpot CRM", "Google Docs", "Slack", "HTTP / LLM"],
    image: contractShot.url,
  },
  {
    title: "RSS-to-Social Content Generator",
    platform: "Make.com",
    body: "Built an automation that pulls new articles from TechCrunch's RSS feed and generates ready-to-post content for X and LinkedIn.",
    stack: ["RSS", "Google Sheets", "AI drafting", "Telegram"],
    image: rssShot.url,
  },
  {
    title: "Lead Capture Pipeline",
    platform: "Zapier",
    body: "Built and debugged a live workflow routing form submissions into Google Sheets with automatic Gmail notification.",
    stack: ["Google Forms", "HubSpot", "Gmail", "Google Sheets"],
    image: zapierShot.url,
  },
];
