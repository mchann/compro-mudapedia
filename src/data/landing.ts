export const WA_URL =
  "https://wa.me/6281234567890?text=" +
  encodeURIComponent(
    "Hello Mudapedia, I would like to consult about building a website."
  );

export interface StatementSlide {
  eyebrow: string;
  headline: string;
  subtitle: string;
}

export const STATEMENT_SLIDES: StatementSlide[] = [
  {
    eyebrow: "Who we are",
    headline: "Mudapedia Digital Indonesia.",
    subtitle:
      "A digital development studio building fast, reliable systems for modern teams.",
  },
  {
    eyebrow: "Our approach",
    headline: "Built for speed, clarity, and scale.",
    subtitle:
      "From Web3 interfaces to custom enterprise dashboards, engineered end-to-end.",
  },
];

export interface TrackRecordItem {
  label: string;
  sublabel: string;
  value: number;
}

export const TRACK_RECORDS: TrackRecordItem[] = [
  { label: "Completed projects", sublabel: "since 2021", value: 48 },
  { label: "Active clients", sublabel: "SMEs, startups, institutions", value: 32 },
  {
    label: "Years of experience",
    sublabel: "Web, apps, custom systems",
    value: 5,
  },
];

export interface ServiceItem {
  title: string;
  items: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    title: "Website development",
    items: [
      "Company profile",
      "Landing page",
      "Online store",
      "Responsive design",
    ],
  },
  {
    title: "UI/UX design",
    items: ["User research", "Wireframe", "Interactive prototype"],
  },
  {
    title: "Custom systems",
    items: [
      "Dashboard",
      "Internal applications",
      "Workflow integrations",
    ],
  },
  {
    title: "Maintenance & SEO",
    items: [
      "Regular updates",
      "Data backups",
      "Search engine optimization",
    ],
  },
];

export type ProjectLayoutKind = "shop" | "book" | "prof" | "app" | "dash";

export type ProjectCategory =
  | "E-Commerce"
  | "Healthcare"
  | "Creative"
  | "EdTech"
  | "Logistics";

export interface ProjectItem {
  slug: string;
  year: string;
  name: string;
  type: string;
  category: ProjectCategory;
  stack: string[];
  hue: number;
  kind: ProjectLayoutKind;
  headline: string;
  description: string;
  challenge: string;
  approach: string;
  services: string[];
  features: string[];
  url: string;
  img?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "lumbung-kopi",
    year: "2025",
    name: "Lumbung Kopi",
    type: "Online store",
    category: "E-Commerce",
    stack: ["Vite", "Node.js"],
    hue: 28,
    kind: "shop",
    headline: "Online store for a local coffee roaster with seamless checkout.",
    description:
      "Online store for a local coffee roaster with a catalog, cart, and integrated payments.",
    challenge:
      "Lumbung Kopi relied on manual WhatsApp orders that slowed down fulfillment and caused frequent stock mismatches during seasonal roast drops.",
    approach:
      "We designed a fast, mobile-first storefront with real-time inventory, grind-size variants, and automated payment & shipping calculations.",
    services: ["UI/UX Design", "Web Development", "Payment Integration"],
    features: [
      "Product catalog & filters",
      "Cart & checkout",
      "Payment integration",
      "Order dashboard",
    ],
    url: "lumbung-kopi.example",
  },
  {
    slug: "sigap-klinik",
    year: "2025",
    name: "Sigap Klinik",
    type: "Booking system",
    category: "Healthcare",
    stack: ["Vue", "Laravel"],
    hue: 170,
    kind: "book",
    headline: "Online doctor appointment booking with automated patient reminders.",
    description:
      "Online doctor appointment booking with automated reminders for patients.",
    challenge:
      "Patients experienced long waiting times due to phone-only scheduling and high no-show rates without automated follow-ups.",
    approach:
      "We built a real-time doctor schedule calendar paired with WhatsApp appointment reminders and an intuitive clinic admin panel.",
    services: ["Product Design", "Full-Stack Web", "WhatsApp Automation"],
    features: [
      "Doctor schedule calendar",
      "WhatsApp reminders",
      "Visit records",
      "Clinic admin panel",
    ],
    url: "sigap-klinik.example",
  },
  {
    slug: "arunika-studio",
    year: "2024",
    name: "Arunika Studio",
    type: "Company profile",
    category: "Creative",
    stack: ["Vanilla JS", "GSAP"],
    hue: 260,
    kind: "prof",
    headline: "Creative studio profile with fluid scroll choreography and gallery.",
    description:
      "Creative studio profile website featuring scroll animations and a work gallery.",
    challenge:
      "Arunika Studio needed a flagship digital presence that reflected their motion-driven brand identity without sacrificing load speed.",
    approach:
      "We crafted custom GSAP scroll transitions and lightweight interactive case-study previews, achieving a 95+ Lighthouse performance score.",
    services: ["Art Direction", "Motion Design", "Frontend Engineering"],
    features: [
      "Section entrance animations",
      "Interactive work gallery",
      "Contact form",
      "95+ performance score",
    ],
    url: "arunika-studio.example",
  },
  {
    slug: "taman-baca-digital",
    year: "2024",
    name: "Taman Baca Digital",
    type: "Web application",
    category: "EdTech",
    stack: ["React", "Firebase"],
    hue: 195,
    kind: "app",
    headline: "Community digital library for catalog browsing and book lending.",
    description:
      "Community digital library: book catalog, borrowing system, and personal reading lists.",
    challenge:
      "Community volunteers tracked hundreds of borrowed books in spreadsheets, making availability checks and due-date reminders difficult.",
    approach:
      "We developed a searchable web app with instant availability status, personal reading lists, and automated due-date notifications.",
    services: ["UX Research", "Web Application", "Cloud Sync"],
    features: [
      "Book catalog & search",
      "Borrowing & returns",
      "Personal reading lists",
      "Due-date notifications",
    ],
    url: "taman-baca.example",
  },
  {
    slug: "nusa-logistik",
    year: "2023",
    name: "Nusa Logistik",
    type: "Internal dashboard",
    category: "Logistics",
    stack: ["Svelte", "PostgreSQL"],
    hue: 235,
    kind: "dash",
    headline: "Real-time fleet, shipment, and warehouse performance dashboard.",
    description:
      "Internal dashboard to monitor deliveries, fleet status, and warehouse performance in real time.",
    challenge:
      "Operations managers had to consolidate daily CSV exports from multiple warehouses to track fleet utilization and delivery SLAs.",
    approach:
      "We unified their telemetry into a responsive PostgreSQL-backed dashboard with live shipment tracking and one-click report exports.",
    services: ["System Architecture", "Dashboard UI", "API & Database"],
    features: [
      "Shipment tracking",
      "Fleet reports",
      "Warehouse performance charts",
      "Report exports",
    ],
    url: "nusa-logistik.example",
  },
];

export type TokenNetwork = "SOLANA" | "SUI" | "ETH" | "BNB" | "TRON";

export interface PackageTier {
  id: "basic" | "standard" | "advanced";
  name: string;
  tagline: string;
  price: string;
  unit: string;
  featured?: boolean;
  badge?: string;
  features: string[];
}

export const TOKEN_NETWORKS: TokenNetwork[] = [
  "SOLANA",
  "SUI",
  "ETH",
  "BNB",
  "TRON",
];

export const TOKEN_PACKAGES: Record<TokenNetwork, PackageTier[]> = {
  SOLANA: [
    {
      id: "basic",
      name: "Basic",
      tagline: "Essential features for launching a basic token on Solana.",
      price: "Rp 35.500.000",
      unit: "/project",
      features: [
        "Token creation on SOLANA network",
        "1M coin supply",
        "Add liquidity Rp 900.000",
        "Social media (X/Twitter)",
        "Telegram (5 members)",
        "Website + 1-year free domain",
        "Whitepaper & roadmap",
        "Listed on Garuda Exchanger & other exchanges",
      ],
    },
    {
      id: "standard",
      name: "Standard",
      tagline: "Complete setup for a standard token launch with community growth.",
      price: "Rp 70.000.000",
      unit: "/project",
      featured: true,
      badge: "Recommended",
      features: [
        "Token creation on SOLANA network",
        "5M coin supply",
        "Add liquidity Rp 1.500.000",
        "Social media (X/Twitter)",
        "Telegram (50 members)",
        "Website + 1-year free domain",
        "Whitepaper & roadmap",
        "Listed on Garuda Exchanger & other exchanges",
        "First 2 promotional posts",
      ],
    },
    {
      id: "advanced",
      name: "Advanced",
      tagline: "Full-scale suite for an advanced token launch and exchange listing.",
      price: "Rp 120.000.000",
      unit: "/project",
      features: [
        "Token creation on SOLANA network",
        "10M coin supply",
        "Add liquidity Rp 5.000.000",
        "Social media (X/Twitter, Telegram 100 members)",
        "Website + 1-year free domain",
        "Whitepaper & roadmap",
        "Listed on Garuda Exchanger & other exchanges",
        "First 10 promotional posts",
        "Exclusive listing on Garuda Exchanger & other exchanges",
      ],
    },
  ],
  SUI: [
    {
      id: "basic",
      name: "Basic",
      tagline: "Essential features for launching a basic token on Sui.",
      price: "Rp 26.000.000",
      unit: "/project",
      features: [
        "Token creation on SUI network",
        "1M coin supply",
        "Add liquidity Rp 500.000",
        "Social media (X/Twitter, Telegram & Instagram)",
        "Website + 1-year free domain",
        "Manual book",
        "Whitepaper & roadmap",
        "Listed on Garuda Exchanger & other exchanges",
      ],
    },
    {
      id: "standard",
      name: "Standard",
      tagline: "Complete setup for a standard token launch on Sui.",
      price: "Rp 35.000.000",
      unit: "/project",
      featured: true,
      badge: "Recommended",
      features: [
        "Token creation on SUI network",
        "5M coin supply",
        "Add liquidity Rp 1.500.000",
        "Social media (X/Twitter, Telegram & Instagram)",
        "Website + 1-year free domain",
        "Manual book",
        "Whitepaper & roadmap",
        "Listed on Garuda Exchanger & other exchanges",
        "First 3 promotional posts",
      ],
    },
    {
      id: "advanced",
      name: "Advanced",
      tagline: "Full-scale suite with NusaDex listing, verified X, and 50 holders.",
      price: "Rp 80.000.000",
      unit: "/project",
      features: [
        "Token creation on SUI network",
        "10M coin supply",
        "Add liquidity Rp 2.000.000",
        "Social media (X/Twitter, Telegram & Instagram)",
        "Website + 1-year free domain",
        "Manual book",
        "Whitepaper & roadmap",
        "Listed on Garuda Exchanger & other exchanges",
        "First 10 promotional posts",
        "Exclusive listing on NusaDex & other exchanges",
        "Verified X social media",
        "Custom supply request",
        "50 wallet holders",
      ],
    },
  ],
  ETH: [
    {
      id: "basic",
      name: "Basic",
      tagline: "Essential features for launching a basic token on Ethereum.",
      price: "Rp 222.000.000",
      unit: "/project",
      features: [
        "Token creation on ETHEREUM network",
        "1M coin supply",
        "Add liquidity Rp 3.000.000",
        "Social media (X/Twitter, Telegram & Instagram)",
        "Website + 1-year free domain",
        "Manual book",
        "Whitepaper & roadmap",
        "Listed on Garuda Exchanger & other exchanges",
      ],
    },
    {
      id: "standard",
      name: "Standard",
      tagline: "Complete setup for a standard token launch on Ethereum.",
      price: "Rp 650.000.000",
      unit: "/project",
      featured: true,
      badge: "Recommended",
      features: [
        "Token creation on ETHEREUM network",
        "5M coin supply",
        "Add liquidity Rp 10.000.000",
        "Social media (X/Twitter, Telegram & Instagram)",
        "Website + 1-year free domain",
        "Manual book",
        "Whitepaper & roadmap",
        "Listed on Garuda Exchanger & other exchanges",
        "First 3 promotional posts",
      ],
    },
    {
      id: "advanced",
      name: "Advanced",
      tagline: "Full-scale suite with NusaDex listing, verified X, and 50 holders.",
      price: "Rp 1.300.000.000",
      unit: "/project",
      features: [
        "Token creation on ETHEREUM network",
        "10M coin supply",
        "Add liquidity Rp 15.000.000",
        "Social media (X/Twitter, Telegram & Instagram)",
        "Website + 1-year free domain",
        "Manual book",
        "Whitepaper & roadmap",
        "Listed on Garuda Exchanger & other exchanges",
        "First 10 promotional posts",
        "Exclusive listing on NusaDex & other exchanges",
        "Verified X social media",
        "Custom supply request",
        "50 wallet holders",
      ],
    },
  ],
  BNB: [
    {
      id: "basic",
      name: "Basic",
      tagline: "Essential features for launching a basic token on BNB Chain.",
      price: "Rp 80.000.000",
      unit: "/project",
      features: [
        "Token creation on BNB network",
        "1M coin supply",
        "Add liquidity Rp 2.000.000",
        "Social media (X/Twitter, Telegram & Instagram)",
        "Website + 1-year free domain",
        "Manual book",
        "Whitepaper & roadmap",
        "Listed on Garuda Exchanger & other exchanges",
      ],
    },
    {
      id: "standard",
      name: "Standard",
      tagline: "Complete setup for a standard token launch on BNB Chain.",
      price: "Rp 160.000.000",
      unit: "/project",
      featured: true,
      badge: "Recommended",
      features: [
        "Token creation on BNB network",
        "5M coin supply",
        "Add liquidity Rp 5.000.000",
        "Social media (X/Twitter, Telegram & Instagram)",
        "Website + 1-year free domain",
        "Manual book",
        "Whitepaper & roadmap",
        "Listed on Garuda Exchanger & other exchanges",
        "First 3 promotional posts",
      ],
    },
    {
      id: "advanced",
      name: "Advanced",
      tagline: "Full-scale suite with NusaDex listing, verified X, and 50 holders.",
      price: "Rp 222.000.000",
      unit: "/project",
      features: [
        "Token creation on BNB network",
        "10M coin supply",
        "Add liquidity Rp 100.000.000",
        "Social media (X/Twitter, Telegram & Instagram)",
        "Website + 1-year free domain",
        "Manual book",
        "Whitepaper & roadmap",
        "Listed on Garuda Exchanger & other exchanges",
        "First 10 promotional posts",
        "Exclusive listing on NusaDex & other exchanges",
        "Verified X social media",
        "Custom supply request",
        "50 wallet holders",
      ],
    },
  ],
  TRON: [
    {
      id: "basic",
      name: "Basic",
      tagline: "Essential features for launching a basic token on TRON.",
      price: "Rp 71.000.000",
      unit: "/project",
      features: [
        "Token creation on TRON network",
        "1M coin supply",
        "Add liquidity Rp 3.000.000",
        "Social media (X/Twitter, Telegram & Instagram)",
        "Website + 1-year free domain",
        "Manual book",
        "Whitepaper & roadmap",
        "Listed on Garuda Exchanger & other exchanges",
      ],
    },
    {
      id: "standard",
      name: "Standard",
      tagline: "Complete setup for a standard token launch on TRON.",
      price: "Rp 125.000.000",
      unit: "/project",
      featured: true,
      badge: "Recommended",
      features: [
        "Token creation on TRON network",
        "5M coin supply",
        "Add liquidity Rp 5.000.000",
        "Social media (X/Twitter, Telegram & Instagram)",
        "Website + 1-year free domain",
        "Manual book",
        "Whitepaper & roadmap",
        "Listed on Garuda Exchanger & other exchanges",
        "First 3 promotional posts",
      ],
    },
    {
      id: "advanced",
      name: "Advanced",
      tagline: "Full-scale suite with NusaDex listing and verified X.",
      price: "Rp 169.000.000",
      unit: "/project",
      features: [
        "Token creation on TRON network",
        "10M coin supply",
        "Add liquidity Rp 11.000.000",
        "Social media (X/Twitter, Telegram & Instagram)",
        "Website + 1-year free domain",
        "Manual book",
        "Whitepaper & roadmap",
        "Listed on Garuda Exchanger & other exchanges",
        "First 10 promotional posts",
        "Exclusive listing on NusaDex & other exchanges",
        "Verified X social media",
      ],
    },
  ],
};

export type TeamCategory = "core" | "intern" | "alumni";

export interface TeamMember {
  category: TeamCategory;
  name: string;
  role: string;
  hue: number;
  initials: string;
  photo?: string;
  photoPosition?: string;
  period: string;
  email: string;
  meta: [string, string];
  bio: string;
  skills: string[];
  works: string[];
  links: string[];
}

export const TEAM_TABS: { key: TeamCategory; label: string }[] = [
  { key: "core", label: "Core team" },
  { key: "intern", label: "Intern" },
  { key: "alumni", label: "Alumni" },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    category: "core",
    name: "Iqbal",
    role: "CEO & Founder",
    hue: 215,
    initials: "IQ",
    photo: "/team/iqbal.png",
    period: "Since 2021",
    email: "iqbal@mudapedia.example",
    meta: ["Focus", "Company vision, Web3 strategy & architecture"],
    bio: "Leads Mudapedia's overall direction, client partnerships, and product architecture across Web3 and custom digital systems.",
    skills: ["Product Strategy", "Web3", "System Architecture", "Leadership"],
    works: ["lumbung-kopi.example", "arunika-studio.example"],
    links: ["LinkedIn", "GitHub", "Instagram"],
  },
  {
    category: "core",
    name: "Theo",
    role: "Co-Founder",
    hue: 240,
    initials: "TH",
    photo: "/team/theo.png",
    period: "Since 2021",
    email: "theo@mudapedia.example",
    meta: ["Focus", "Engineering operations & technical delivery"],
    bio: "Co-leads engineering standards, technical execution, and cross-functional delivery across web, blockchain, and enterprise projects.",
    skills: ["Full-Stack", "Blockchain", "TypeScript", "System Design"],
    works: ["sigap-klinik.example", "nusa-logistik.example"],
    links: ["LinkedIn", "GitHub", "Instagram"],
  },
  {
    category: "intern",
    name: "Echa",
    role: "Frontend Intern",
    hue: 200,
    initials: "EC",
    photo: "/team/echa.jpg",
    photoPosition: "center 65%",
    period: "Intern, 2026",
    email: "echa@mudapedia.example",
    meta: ["Mentor", "Theo"],
    bio: "Builds responsive UI components, interactive layouts, and smooth motion transitions for web projects.",
    skills: ["Next.js", "TypeScript", "GSAP", "CSS"],
    works: ["arunika-studio.example"],
    links: ["LinkedIn", "GitHub", "Instagram"],
  },
  {
    category: "intern",
    name: "Jasmine",
    role: "UI/UX Design Intern",
    hue: 280,
    initials: "JA",
    period: "Intern, 2026",
    email: "jasmine@mudapedia.example",
    meta: ["Mentor", "Iqbal"],
    bio: "Assists with user flows, wireframes, and visual component systems for client interfaces.",
    skills: ["Figma", "Design System", "Prototyping", "User Research"],
    works: ["taman-baca.example"],
    links: ["LinkedIn", "GitHub", "Instagram"],
  },
  {
    category: "intern",
    name: "Fauzan",
    role: "Full-Stack Intern",
    hue: 185,
    initials: "FA",
    period: "Intern, 2026",
    email: "fauzan@mudapedia.example",
    meta: ["Mentor", "Theo"],
    bio: "Contributes to API endpoints, database queries, and frontend integrations for internal dashboards.",
    skills: ["React", "Node.js", "PostgreSQL", "REST API"],
    works: ["nusa-logistik.example"],
    links: ["LinkedIn", "GitHub", "Instagram"],
  },
  {
    category: "intern",
    name: "Virda",
    role: "Product Design Intern",
    hue: 320,
    initials: "VI",
    period: "Intern, 2026",
    email: "virda@mudapedia.example",
    meta: ["Mentor", "Iqbal"],
    bio: "Supports interface exploration, interactive prototypes, and usability reviews across landing pages.",
    skills: ["Figma", "Wireframe", "Motion", "UI Design"],
    works: ["lumbung-kopi.example"],
    links: ["LinkedIn", "GitHub", "Instagram"],
  },
  {
    category: "intern",
    name: "Dina",
    role: "Backend Intern",
    hue: 225,
    initials: "DI",
    period: "Intern, 2026",
    email: "dina@mudapedia.example",
    meta: ["Mentor", "Theo"],
    bio: "Helps build reliable backend services, authentication flows, and automated testing.",
    skills: ["Node.js", "SQL", "Docker", "Testing"],
    works: ["sigap-klinik.example"],
    links: ["LinkedIn", "GitHub", "Instagram"],
  },
  {
    category: "intern",
    name: "Deisya",
    role: "Frontend Intern",
    hue: 165,
    initials: "DE",
    period: "Intern, 2026",
    email: "deisya@mudapedia.example",
    meta: ["Mentor", "Theo"],
    bio: "Implements accessible, mobile-first components and clean styling for client web applications.",
    skills: ["HTML", "CSS", "React", "Tailwind"],
    works: ["taman-baca.example"],
    links: ["LinkedIn", "GitHub", "Instagram"],
  },
  {
    category: "intern",
    name: "Bintang",
    role: "Web3 & Blockchain Intern",
    hue: 255,
    initials: "BI",
    period: "Intern, 2026",
    email: "bintang@mudapedia.example",
    meta: ["Mentor", "Iqbal"],
    bio: "Explores smart contract integrations, wallet connectivity, and token launch workflows.",
    skills: ["Solidity", "Web3.js", "TypeScript", "EVM"],
    works: ["arunika-studio.example"],
    links: ["LinkedIn", "GitHub", "Instagram"],
  },
  {
    category: "intern",
    name: "Deco",
    role: "Software Engineering Intern",
    hue: 205,
    initials: "DC",
    period: "Intern, 2026",
    email: "deco@mudapedia.example",
    meta: ["Mentor", "Theo"],
    bio: "Supports feature development, bug fixes, and performance optimization across web projects.",
    skills: ["JavaScript", "Next.js", "Git", "APIs"],
    works: ["nusa-logistik.example"],
    links: ["LinkedIn", "GitHub", "Instagram"],
  },
  {
    category: "alumni",
    name: "Joko",
    role: "Frontend Developer",
    hue: 270,
    initials: "JK",
    period: "2022 – 2024",
    email: "joko@alumni.example",
    meta: ["Alumni", "Mudapedia Engineering"],
    bio: "Helped craft Mudapedia's early component architecture and responsive storefronts.",
    skills: ["React", "CSS", "Vite", "JavaScript"],
    works: ["lumbung-kopi.example"],
    links: ["LinkedIn", "GitHub", "Instagram"],
  },
  {
    category: "alumni",
    name: "Izaa",
    role: "UI/UX Designer",
    hue: 335,
    initials: "IZ",
    period: "2022 – 2024",
    email: "izaa@alumni.example",
    meta: ["Alumni", "Mudapedia Design"],
    bio: "Contributed to design systems, booking flows, and visual identity across client products.",
    skills: ["Figma", "Prototyping", "Design System"],
    works: ["sigap-klinik.example"],
    links: ["LinkedIn", "GitHub", "Instagram"],
  },
  {
    category: "alumni",
    name: "Zulfa",
    role: "Full-Stack Developer",
    hue: 190,
    initials: "ZU",
    period: "2021 – 2024",
    email: "zulfa@alumni.example",
    meta: ["Alumni", "Mudapedia Engineering"],
    bio: "Built web applications, authentication flows, and community library features.",
    skills: ["React", "Node.js", "Firebase"],
    works: ["taman-baca.example"],
    links: ["LinkedIn", "GitHub", "Instagram"],
  },
  {
    category: "alumni",
    name: "Gita",
    role: "Backend Developer",
    hue: 145,
    initials: "GT",
    period: "2022 – 2024",
    email: "gita@alumni.example",
    meta: ["Alumni", "Mudapedia Engineering"],
    bio: "Engineered API services and database integrations for logistics and clinic platforms.",
    skills: ["Node.js", "PostgreSQL", "Docker"],
    works: ["nusa-logistik.example"],
    links: ["LinkedIn", "GitHub", "Instagram"],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How long does it take to build a website or custom system?",
    answer:
      "A single-page landing page typically ships in 1–2 weeks. Multi-page company profiles take 3–4 weeks, while custom web applications, dashboards, and Web3 integrations take 4–8 weeks depending on scope.",
  },
  {
    question: "Do you handle Web3, blockchain, and crypto interfaces?",
    answer:
      "Yes. We build high-speed Web3 frontends, wallet-connect flows, token/NFT dashboards, and custom backend integrations alongside traditional business websites and internal tools.",
  },
  {
    question: "What is included in your project packages?",
    answer:
      "Every package includes responsive design across desktop and mobile, clean production code, basic performance optimization, and dedicated revision rounds. Company and Custom packages can also include domain, hosting setup, and ongoing maintenance.",
  },
  {
    question: "How does the revision and feedback process work?",
    answer:
      "We share live staging links at each milestone—wireframe, visual design, and development—so you can review and request adjustments early with transparent communication.",
  },
  {
    question: "Can we request custom features or third-party integrations later?",
    answer:
      "Definitely. We architect every codebase modularly so new pages, payment gateways, CRM/WhatsApp automations, or analytics dashboards can be added cleanly as your business grows.",
  },
  {
    question: "How do we start a project with Mudapedia?",
    answer:
      "Reach out via WhatsApp or email with a brief overview of your goals. We will schedule a short discovery call, align on scope and timeline, and send a clear proposal.",
  },
];

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#packages", label: "Packages" },
  { href: "#team", label: "Team" },
  { href: "#contact", label: "Contact" },
];
