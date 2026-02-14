export type DonenessLevel =
  | "Napkin Sketch"
  | "Wireframes"
  | "Prototype"
  | "MVP"
  | "Almost There"
  | "Just Needs Polish";

export const DONENESS_LEVELS: DonenessLevel[] = [
  "Napkin Sketch",
  "Wireframes",
  "Prototype",
  "MVP",
  "Almost There",
  "Just Needs Polish",
];

export type Category =
  | "SaaS"
  | "Mobile App"
  | "Chrome Extension"
  | "API"
  | "Tool"
  | "Website"
  | "Game"
  | "Library";

export const CATEGORIES: Category[] = [
  "SaaS",
  "Mobile App",
  "Chrome Extension",
  "API",
  "Tool",
  "Website",
  "Game",
  "Library",
];

export const TECH_STACKS = [
  "React",
  "Next.js",
  "Vue",
  "Svelte",
  "TypeScript",
  "Python",
  "Django",
  "Flask",
  "Node.js",
  "Go",
  "Rust",
  "Swift",
  "Kotlin",
  "Flutter",
  "React Native",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Firebase",
  "Supabase",
  "Tailwind",
  "OpenAI",
  "Stripe",
  "Docker",
];

export interface Listing {
  id: string;
  name: string;
  tagline: string;
  description: string;
  doneness: DonenessLevel;
  category: Category;
  techStack: string[];
  price: number;
  works: string[];
  doesntWork: string[];
  whyStopped: string;
  assetsIncluded: string[];
  seller: {
    name: string;
    initials: string;
  };
  createdAt: string;
  stars?: number;
}

export const listings: Listing[] = [
  {
    id: "splitwise-roommates",
    name: "Splitwise for Roommates",
    tagline: "Expense splitting app built specifically for people who live together",
    description:
      "Built this over a month because my roommates and I were tired of Venmo-requesting each other for every little thing. The core expense tracking and splitting logic is solid. You can create a house, invite roommates, log shared expenses, and it calculates who owes who. Auth is done with Supabase. I got stuck on the Venmo/payment integration and lost momentum after moving to a solo apartment.",
    doneness: "MVP",
    category: "Mobile App",
    techStack: ["React Native", "TypeScript", "Supabase", "Node.js"],
    price: 800,
    works: [
      "User auth (Supabase)",
      "Create/join a house",
      "Log expenses with splits",
      "Balance calculation engine",
      "Push notifications",
      "Basic UI with dark mode",
    ],
    doesntWork: [
      "Venmo/payment integration",
      "Receipt scanning (started, not finished)",
      "Monthly summary emails",
      "App Store deployment",
    ],
    whyStopped:
      "Moved to a solo apartment. Suddenly didn't have the problem anymore and lost all motivation to keep building.",
    assetsIncluded: [
      "Full source code (GitHub)",
      "Supabase project (transferable)",
      "Figma designs",
      "App icon and assets",
    ],
    seller: { name: "Marcus Chen", initials: "MC" },
    createdAt: "2025-12-15",
    stars: 34,
  },
  {
    id: "ai-recipe-generator",
    name: "Chefbot",
    tagline: "AI recipe generator that works with whatever's in your fridge",
    description:
      "Vibe-coded this in a weekend with GPT-4. You type in what ingredients you have, and it generates recipes with step-by-step instructions. The API layer is clean — rate limiting, caching, the works. But the frontend is literally a single input box and a text dump. Someone with actual design skills could make this really nice. The prompt engineering is dialed in though, recipes are genuinely good.",
    doneness: "Prototype",
    category: "SaaS",
    techStack: ["Next.js", "TypeScript", "OpenAI", "Redis", "Tailwind"],
    price: 350,
    works: [
      "OpenAI integration with tuned prompts",
      "Recipe generation from ingredients list",
      "Response caching with Redis",
      "Rate limiting per user",
      "Basic API endpoints",
    ],
    doesntWork: [
      "Frontend is bare minimum",
      "No user accounts",
      "No saved recipes",
      "No dietary preference filters",
      "No image generation for dishes",
    ],
    whyStopped:
      "Built it for a hackathon. Won second place. Never touched it again because I started a new job the following Monday.",
    assetsIncluded: [
      "Full source code (GitHub)",
      "Prompt library",
      "Redis config",
      "Deployment scripts (Vercel)",
    ],
    seller: { name: "Priya Sharma", initials: "PS" },
    createdAt: "2026-01-03",
  },
  {
    id: "indie-podcast-analytics",
    name: "PodPulse",
    tagline: "Analytics dashboard for indie podcasters who don't need enterprise bloat",
    description:
      "I was frustrated that podcast analytics tools are either terrible (Apple Podcasts) or enterprise-priced (Chartable). Built a self-hosted dashboard that pulls from multiple podcast platforms and gives you a unified view. Downloads, listener geography, episode performance, growth trends. It works. The UI is clean. I even wrote docs. But I realized I was the only user and couldn't justify the time to market it.",
    doneness: "Almost There",
    category: "SaaS",
    techStack: ["Python", "Django", "PostgreSQL", "React", "Docker", "Tailwind"],
    price: 2500,
    works: [
      "Multi-platform data ingestion (Apple, Spotify, RSS)",
      "Analytics dashboard with charts",
      "Episode-level performance tracking",
      "Listener geography heatmap",
      "Growth trend analysis",
      "Docker compose setup",
      "API documentation",
    ],
    doesntWork: [
      "Stripe billing (started, not wired up)",
      "Team/multi-user access",
      "Email reports",
      "Mobile responsive (desktop only)",
    ],
    whyStopped:
      "Realized I was building a product for a market of one (me). Didn't have the energy to do the marketing and sales work to find out if anyone else wanted it.",
    assetsIncluded: [
      "Full source code (GitHub)",
      "Docker config",
      "API docs",
      "Database migrations",
      "Landing page (live)",
      "Domain: podpulse.dev",
    ],
    seller: { name: "Jordan Torres", initials: "JT" },
    createdAt: "2026-01-20",
    stars: 89,
  },
  {
    id: "tab-grouper-extension",
    name: "TabFlock",
    tagline: "Chrome extension that auto-groups tabs by project using AI",
    description:
      "Uses a lightweight ML model to analyze your open tabs and automatically group them by what you're working on. It watches your browsing patterns and creates smart tab groups. The core classification logic works surprisingly well. But the Chrome extension UI is rough — I'm a backend person and it shows. The options page is basically unstyled HTML. Someone with extension UI experience could ship this in a weekend.",
    doneness: "Prototype",
    category: "Chrome Extension",
    techStack: ["TypeScript", "React"],
    price: 200,
    works: [
      "Tab classification algorithm",
      "Auto-grouping by project context",
      "Background monitoring",
      "Basic Chrome extension shell",
      "Local storage for preferences",
    ],
    doesntWork: [
      "Options page is unstyled",
      "Popup UI is bare minimum",
      "No sync across devices",
      "No Chrome Web Store listing",
      "Onboarding flow missing",
    ],
    whyStopped:
      "I'm a backend engineer. Realized I was spending all my time fighting CSS instead of working on the interesting ML stuff. Lost interest.",
    assetsIncluded: [
      "Full source code (GitHub)",
      "Trained classification model",
      "Extension manifest and icons",
    ],
    seller: { name: "Alex Kim", initials: "AK" },
    createdAt: "2026-02-01",
  },
  {
    id: "fitness-tracker-api",
    name: "FitLog API",
    tagline: "Clean REST API for workout tracking with zero frontend opinions",
    description:
      "Built this as a backend-only project because I wanted a workout tracker API that wasn't tied to any specific app. Full CRUD for exercises, workouts, programs, and progress tracking. Proper auth with JWT. Comprehensive test suite. API docs generated from code. It's a solid foundation — just needs someone to build a frontend on top, or sell it as an API product.",
    doneness: "MVP",
    category: "API",
    techStack: ["Go", "PostgreSQL", "Docker", "Redis"],
    price: 600,
    works: [
      "Full REST API (exercises, workouts, programs)",
      "JWT authentication",
      "Rate limiting",
      "Database migrations",
      "95% test coverage",
      "Auto-generated API docs",
      "Docker deployment",
    ],
    doesntWork: [
      "No frontend whatsoever",
      "No social/sharing features",
      "No workout recommendations",
      "No mobile SDK",
    ],
    whyStopped:
      "Got obsessed with making the API perfect and never built the thing people would actually use (the app). Classic backend engineer trap. Moving on to other projects.",
    assetsIncluded: [
      "Full source code (GitHub)",
      "Docker config",
      "API documentation",
      "Database schema + migrations",
      "Test suite",
      "Postman collection",
    ],
    seller: { name: "Sam Okafor", initials: "SO" },
    createdAt: "2025-11-28",
    stars: 156,
  },
  {
    id: "local-events-aggregator",
    name: "NearbyNow",
    tagline: "Aggregates local events from multiple sources into one clean feed",
    description:
      "The idea was to pull events from Eventbrite, Meetup, Facebook, and local venue websites into a single, filterable feed for any city. I spent three weeks on the designs and data modeling. The Figma file is thorough — every screen, every state. But I only got as far as the scraper for Eventbrite before realizing the scope was massive. The Vue project has the component structure and routing set up, but most pages are placeholder.",
    doneness: "Wireframes",
    category: "Website",
    techStack: ["Vue", "Node.js", "MongoDB", "Tailwind"],
    price: 150,
    works: [
      "Complete Figma designs (40+ screens)",
      "Vue project scaffold with routing",
      "Eventbrite scraper/API integration",
      "MongoDB schema design",
      "Component library started",
    ],
    doesntWork: [
      "Most pages are placeholder components",
      "Only Eventbrite integration works",
      "No user accounts",
      "No search/filter logic",
      "No deployment setup",
    ],
    whyStopped:
      "Scope creep killed me. Every platform has a different API (or no API). Realized this was a 6-month project, not a 6-week one. Still think the idea is solid.",
    assetsIncluded: [
      "Figma designs (complete)",
      "Source code (GitHub)",
      "Data model documentation",
      "Competitive analysis doc",
    ],
    seller: { name: "Lisa Park", initials: "LP" },
    createdAt: "2026-01-10",
  },
  {
    id: "markdown-blog-engine",
    name: "inkwell",
    tagline: "Blazing-fast markdown blog engine compiled to WebAssembly",
    description:
      "Wrote a markdown-to-HTML rendering engine in Rust that compiles to WASM and runs in the browser. Supports custom syntax extensions, code highlighting, math rendering, and diagrams. The rendering is genuinely fast — benchmarks against marked.js and it wins by 3x. But it's a library, not a product. Needs someone to wrap it in a blog platform or CMS, or package it as an npm module properly.",
    doneness: "Prototype",
    category: "Library",
    techStack: ["Rust"],
    price: 500,
    works: [
      "Full markdown spec parsing",
      "WASM compilation pipeline",
      "Custom syntax extensions API",
      "Code syntax highlighting",
      "Math rendering (KaTeX-compatible)",
      "Mermaid-style diagrams",
      "Benchmark suite",
    ],
    doesntWork: [
      "No npm package / distribution",
      "No blog platform wrapper",
      "No admin UI",
      "No themes or templates",
      "Documentation is just code comments",
    ],
    whyStopped:
      "Realized I was having fun with Rust and WASM but had zero interest in building the boring parts (themes, admin panel, hosting). The hard part is done, the boring part is left.",
    assetsIncluded: [
      "Full source code (GitHub)",
      "Benchmark suite",
      "WASM build scripts",
      "Example markdown files",
    ],
    seller: { name: "Dave Muller", initials: "DM" },
    createdAt: "2026-01-25",
    stars: 212,
  },
  {
    id: "dog-walker-marketplace",
    name: "WalkBuddy",
    tagline: "Uber-style marketplace connecting dog owners with local walkers",
    description:
      "Both the owner app and the walker app are functional. You can sign up as either, browse/post walks, see real-time location during walks, rate and review. Built it because my neighborhood Facebook group was always full of people asking for dog walkers. The missing piece is payments — I started Stripe Connect integration but the multi-party payment flow is complex and I ran out of patience.",
    doneness: "MVP",
    category: "Mobile App",
    techStack: ["Flutter", "Firebase", "Node.js", "Stripe"],
    price: 1800,
    works: [
      "Owner app (browse walkers, book walks, track live)",
      "Walker app (set availability, accept walks, navigate)",
      "Real-time GPS tracking during walks",
      "Rating and review system",
      "Push notifications",
      "Firebase auth and database",
      "Photo proof of walk completion",
    ],
    doesntWork: [
      "Stripe Connect payments (partially wired)",
      "Background location on iOS (permissions issue)",
      "Walker verification/background checks",
      "Admin dashboard",
    ],
    whyStopped:
      "Co-founder got a job at Google and checked out. Tried to solo it for a month but building a two-sided marketplace alone is brutal. Still think the idea works for small/mid-size cities.",
    assetsIncluded: [
      "Full source code — both apps (GitHub)",
      "Firebase project (transferable)",
      "Figma designs",
      "App icons and marketing assets",
      "Domain: walkbuddy.app",
    ],
    seller: { name: "Nina Kowalski", initials: "NK" },
    createdAt: "2025-12-22",
  },
  {
    id: "pixel-art-editor",
    name: "Pixelette",
    tagline: "Browser-based pixel art editor with layers, animation, and export",
    description:
      "This one's basically done. Full-featured pixel art editor that runs in the browser. Layers, onion skinning, animation timeline, palette management, export to PNG/GIF/sprite sheet. It's fast because it's all Canvas API, no framework overhead. I built it to scratch my own itch and used it for a game jam. It needs a landing page, some polish on the UX, and someone to actually market it.",
    doneness: "Just Needs Polish",
    category: "Tool",
    techStack: ["TypeScript"],
    price: 1200,
    works: [
      "Full drawing toolset (pen, fill, line, shape, eraser)",
      "Layer system with blend modes",
      "Animation timeline with onion skinning",
      "Palette management and custom palettes",
      "Export to PNG, GIF, sprite sheet",
      "Keyboard shortcuts for everything",
      "Undo/redo (50 steps)",
      "Zoom and pan",
    ],
    doesntWork: [
      "No landing page or marketing site",
      "UX needs polish (some rough edges)",
      "No cloud save (local storage only)",
      "No collaboration features",
    ],
    whyStopped:
      "Built exactly what I needed for the game jam. After that, the motivation to polish it for public release just wasn't there. I'm a tools builder, not a marketer.",
    assetsIncluded: [
      "Full source code (GitHub)",
      "Demo site (deployed on Vercel)",
      "Icon and logo assets",
    ],
    seller: { name: "Theo Andersson", initials: "TA" },
    createdAt: "2026-02-05",
    stars: 47,
  },
  {
    id: "job-application-tracker",
    name: "AppTrack",
    tagline: "Track job applications, follow-ups, and interviews in one place",
    description:
      "Built this during my own job search. CRUD for job applications with status tracking (applied, phone screen, interview, offer, rejected), notes, contact info, follow-up reminders. Has a kanban board view and a table view. The core app works great. I planned to add email integration (auto-detect application confirmations) and a Chrome extension (one-click save from job boards) but got the job offer before building those.",
    doneness: "MVP",
    category: "SaaS",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
    price: 400,
    works: [
      "Full CRUD for applications",
      "Kanban board view",
      "Table view with sorting/filtering",
      "Status tracking pipeline",
      "Notes and contact management",
      "Follow-up reminder system",
      "Responsive design",
    ],
    doesntWork: [
      "Email integration (planned, not started)",
      "Chrome extension (planned, not started)",
      "Analytics/insights dashboard",
      "Multi-user / team features",
      "No deployment (runs locally)",
    ],
    whyStopped:
      "Got the job. The irony is not lost on me. The tool worked — I just don't need it anymore.",
    assetsIncluded: [
      "Full source code (GitHub)",
      "Database schema + seed data",
      "Figma mockups for planned features",
    ],
    seller: { name: "Riley Chen", initials: "RC" },
    createdAt: "2026-02-10",
  },
];
