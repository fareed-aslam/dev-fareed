export type ProjectCategory = 'AI & SaaS' | 'Web Platforms' | 'Commerce';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  year: string;
  domain: string;
  liveUrl: string;
  summary: string;
  stack: string[];
  featured?: boolean;
  bentoSize: 'wide' | 'standard' | 'editorial';
  image?: string;
  imageAlt?: string;
  schematicVariant?: 'resumigo' | 'alfatah' | 'grocria';
  caseStudy: {
    overview: string;
    challenge: string;
    architecture: string[];
    outcomes: string[];
    role: string;
  };
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface CapabilityPillar {
  index: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface EngineeringNote {
  id: string;
  topic: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  takeaway: string;
}

export const PROFILE = {
  name: 'Muhammad Fareed',
  shortName: 'Fareed',
  role: 'Full Stack Developer',
  location: 'Karachi, Pakistan',
  education: 'BS Computer Science, FAST NUCES (2023 — Present)',
  headline: 'Thoughtful interfaces, engineered to last.',
  lead: 'I design and build full-stack digital products that feel composed on the surface and dependable underneath—from React and Next.js interfaces to Node.js, ASP.NET Core, and cloud infrastructure.',
  email: 'mfareedmughalinfo@gmail.com',
  phoneDisplay: '+92-304-3010264',
  whatsappUrl: 'https://wa.me/923043010264',
  githubUrl: 'https://github.com/fareed-aslam',
  linkedinUrl: 'https://www.linkedin.com/in/fareed-m/',
  heroImage: '/images/fareed-portrait.jpg',
  heroImageAlt: 'Minimalist architectural software engineering desk in natural morning daylight',
};

export const IMPACT_METRICS = [
  {
    value: '08',
    label: 'Production web & AI products shipped',
  },
  {
    value: '60%',
    label: 'Faster recruiter evaluation at SKKILLO',
  },
  {
    value: '35%',
    label: 'Page load gain via SSR & query tuning',
  },
  {
    value: 'BS CS',
    label: 'FAST NUCES, Karachi · 2023 — Ongoing',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dziner-ai',
    index: '01',
    title: 'Dziner.ai',
    category: 'AI & SaaS',
    year: '2026',
    domain: 'dzinerai.vercel.app',
    liveUrl: 'https://dzinerai.vercel.app/',
    summary:
      'An AI mobile UI studio that turns a plain-English product concept into interconnected mobile screens, complete with a shared canvas, live theme tokens, and exportable code.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'AI Design Engine'],
    featured: true,
    bentoSize: 'wide',
    image: '/assets/projects/dzinerai-live.webp',
    imageAlt: 'Dziner.ai AI mobile UI design studio live interface screenshot',
    caseStudy: {
      overview:
        'Dziner.ai bridges the gap between early product ideation and developer-ready mobile layouts. Instead of generating static mockups, it synthesizes structured, multi-screen flows onto an interactive canvas.',
      challenge:
        'Design tools often produce disconnected visual screens that lack consistent spacing tokens or clean code output, forcing teams to rebuild prototypes from scratch.',
      architecture: [
        'Built an interactive multi-screen canvas with pan/zoom navigation and synchronized design tokens across generated views.',
        'Engineered structured prompt-to-UI generation pipelines producing deterministic Tailwind layouts with instant theme switching.',
        'Added one-click export of clean, componentized interface markup ready for production handoff.',
      ],
      outcomes: [
        'Compressed early mobile flow exploration from days to minutes on a single shared workspace.',
        'Maintained consistent visual hierarchy and responsive rules across multi-screen app journeys.',
      ],
      role: 'Full Stack Product Engineering & UI Architecture',
    },
  },
  {
    id: 'ai-voicer',
    index: '02',
    title: 'AI Voicer',
    category: 'AI & SaaS',
    year: '2026',
    domain: 'ai-voicer.vercel.app',
    liveUrl: 'https://ai-voicer.vercel.app/',
    summary:
      'A multilingual AI speech platform for generating natural voiceovers, auditioning curated voice libraries, and training custom voice clones with serverless GPU inference.',
    stack: ['Next.js', 'Python', 'Modal', 'Audio Streaming'],
    featured: true,
    bentoSize: 'standard',
    image: '/assets/projects/ai-voicer-live.webp',
    imageAlt: 'AI Voicer multilingual speech synthesis studio live interface screenshot',
    caseStudy: {
      overview:
        'AI Voicer gives creators and product teams a crisp studio workflow for text-to-speech synthesis and custom voice cloning across multiple languages.',
      challenge:
        'Neural voice synthesis models demand heavy GPU compute while users expect immediate, responsive audio playback and clean studio controls in the browser.',
      architecture: [
        'Paired a Next.js studio frontend with serverless Python GPU workers deployed on Modal for elastic cold-start scaling.',
        'Designed low-friction audio preview cards, waveform playback controls, and voice preset management.',
        'Structured clean request queuing and secure media handling for custom reference voice uploads.',
      ],
      outcomes: [
        'Enabled on-demand multilingual speech synthesis without idle GPU server overhead.',
        'Delivered a calm, accessible audio creation interface tailored for repeat production workflows.',
      ],
      role: 'Full Stack Architecture & Serverless ML Integration',
    },
  },
  {
    id: 'meet-bot-ai',
    index: '03',
    title: 'Meet Bot AI',
    category: 'AI & SaaS',
    year: '2026',
    domain: 'meet-bot-ai.vercel.app',
    liveUrl: 'https://meet-bot-ai.vercel.app/',
    summary:
      'An AI meeting intelligence workspace connecting full transcripts, structured summaries, action items, and RAG-powered search with the collaboration tools teams rely on daily.',
    stack: ['Next.js', 'RAG', 'AI Summaries', 'PostgreSQL'],
    bentoSize: 'standard',
    image: '/assets/projects/meet-bot-ai-live.webp',
    imageAlt: 'Meet Bot AI meeting assistant and searchable transcript platform screenshot',
    caseStudy: {
      overview:
        'Meet Bot AI turns long engineering and client calls into a searchable team memory—automatically surfacing decisions, owners, and follow-up actions.',
      challenge:
        'Raw transcripts are tedious to read and rarely get revisited. Teams need fast semantic retrieval across past conversations rather than another archive of text files.',
      architecture: [
        'Implemented retrieval-augmented generation (RAG) indexing over timestamped meeting transcripts for grounded Q&A.',
        'Built structured extraction pipelines separating executive summaries, key decisions, and assignable action items.',
        'Designed clean workspace navigation linking searchable knowledge back to source moments.',
      ],
      outcomes: [
        'Eliminated manual post-meeting note cleanup across recurring sprint and stakeholder syncs.',
        'Made historical product decisions queryable in seconds with citation-backed context.',
      ],
      role: 'Full Stack & RAG Pipeline Engineering',
    },
  },
  {
    id: 'financer',
    index: '04',
    title: 'Financer',
    category: 'AI & SaaS',
    year: '2026',
    domain: 'financer-khaki.vercel.app',
    liveUrl: 'https://financer-khaki.vercel.app/',
    summary:
      'An AI-assisted personal finance workspace for tracking cash flow, planning monthly budgets, scanning receipts automatically, and reviewing clear spending insights.',
    stack: ['React', 'Next.js', 'AI Insights', 'Receipt OCR'],
    bentoSize: 'standard',
    image: '/assets/projects/financer-live.webp',
    imageAlt: 'Financer AI personal finance dashboard live interface screenshot',
    caseStudy: {
      overview:
        'Financer replaces spreadsheet fatigue with a calm personal finance workspace where receipts, recurring budgets, and spending trends live in one structured view.',
      challenge:
        'Most budgeting apps fail because manual expense entry creates friction within the first week of use.',
      architecture: [
        'Integrated AI receipt scanning to parse merchant, date, category, and line totals directly into categorized ledgers.',
        'Built tabular financial summaries and budget variance tracking for clear month-over-month clarity.',
        'Added automated insight highlights surfacing category drift before monthly limits are crossed.',
      ],
      outcomes: [
        'Reduced expense logging to a single receipt capture and confirmation step.',
        'Presented complex monthly cash-flow breakdowns with crisp tabular readability.',
      ],
      role: 'End-to-End Full Stack Development',
    },
  },
  {
    id: 'royal-eshtate',
    index: '05',
    title: 'Royal Eshtate',
    category: 'Web Platforms',
    year: '2026',
    domain: 'royal-eshtate.vercel.app',
    liveUrl: 'https://royal-eshtate.vercel.app/',
    summary:
      'A high-clarity property discovery platform featuring buy and rent search, multi-dimensional location and price filtering, and streamlined listing exploration.',
    stack: ['Next.js', 'TypeScript', 'Property Search', 'Responsive UI'],
    featured: true,
    bentoSize: 'wide',
    image: '/assets/projects/royal-estate-live.webp',
    imageAlt: 'Royal Eshtate property discovery web platform live screenshot',
    caseStudy: {
      overview:
        'Royal Eshtate elevates real estate browsing from cluttered listing boards into a calm, architectural discovery experience for buyers and renters.',
      challenge:
        'Property portals routinely overwhelm house hunters with dense sidebars, slow filter reloads, and inconsistent listing layouts.',
      architecture: [
        'Engineered responsive buy/rent discovery flows with instant filtering across location, budget bands, and property specifications.',
        'Prioritized photography-first listing cards paired with clean typographic specifications for effortless comparison.',
        'Built structured inquiry paths guiding prospective buyers cleanly from discovery to agent contact.',
      ],
      outcomes: [
        'Delivered fast, predictable search refinement across desktop and mobile viewports.',
        'Created a cohesive brand presence aligned with residential property presentation.',
      ],
      role: 'Frontend Architecture & Product Design',
    },
  },
  {
    id: 'resumigo',
    index: '06',
    title: 'ResumiGo',
    category: 'Web Platforms',
    year: '2025',
    domain: 'resumigo-frontend.onrender.com',
    liveUrl: 'https://resumigo-frontend.onrender.com/',
    summary:
      'A guided résumé builder with recruiter-tested typographic templates, live structural editing, and crisp print-ready PDF exports.',
    stack: ['React', 'TypeScript', 'PDF Export', 'Template System'],
    bentoSize: 'editorial',
    image: '/assets/projects/resumigo-live.webp',
    imageAlt: 'ResumiGo guided resume builder live interface screenshot',
    schematicVariant: 'resumigo',
    caseStudy: {
      overview:
        'ResumiGo helps job seekers turn scattered career notes into cleanly structured, ATS-friendly résumés without wrestling word-processor margins.',
      challenge:
        'General document editors break spacing whenever a bullet point changes, while rigid templates restrict how engineers and designers present real achievements.',
      architecture: [
        'Built a guided step-by-step form engine synchronized with a real-time split document preview.',
        'Engineered deterministic print/PDF export layouts preserving exact typographic hierarchy and page breaks.',
        'Modularized template skins so users can switch visual styles without re-entering content.',
      ],
      outcomes: [
        'Enabled users to draft, preview, and export clean PDF résumés in a single focused session.',
        'Maintained reliable typography and alignment across multiple professional templates.',
      ],
      role: 'Full Stack Developer',
    },
  },
  {
    id: 'al-fatah-dental',
    index: '07',
    title: 'Al Fatah Dental',
    category: 'Web Platforms',
    year: '2025',
    domain: 'alfatahdentalcare.com',
    liveUrl: 'https://www.alfatahdentalcare.com/',
    summary:
      'A live clinical web platform for a Karachi dental practice, uniting treatments, patient guidance, and appointment enquiries in an approachable experience.',
    stack: ['React', 'TanStack Query', 'ShadCN UI', 'Clinical UX'],
    bentoSize: 'editorial',
    image: '/assets/projects/al-fatah-dental-live.webp',
    imageAlt: 'Al Fatah Dental Karachi clinic live website screenshot',
    schematicVariant: 'alfatah',
    caseStudy: {
      overview:
        'Built for a real Karachi dental clinic, Al Fatah Dental gives patients clear treatment information, practitioner credibility, and friction-free appointment requests.',
      challenge:
        'Local healthcare sites often suffer from confusing navigation and poor mobile usability, making urgent appointment booking unnecessarily stressful.',
      architecture: [
        'Structured service catalogs and patient FAQs around clear clinical categories and accessible contrast ratios.',
        'Used TanStack Query and modular ShadCN UI primitives for responsive, dependable interaction states.',
        'Optimized mobile performance and direct booking pathways for patients browsing on phones.',
      ],
      outcomes: [
        'Shipped to production on a custom clinic domain serving active local patients in Karachi.',
        'Simplified treatment discovery and appointment enquiries into two intuitive steps.',
      ],
      role: 'Client Web Development & UI Implementation',
    },
  },
  {
    id: 'grocria',
    index: '08',
    title: 'Grocria',
    category: 'Commerce',
    year: '2025',
    domain: 'frontend-grocria.vercel.app',
    liveUrl: 'https://frontend-grocria.vercel.app/',
    summary:
      'A full-stack grocery commerce platform (deployed as GreenCart) featuring browsable aisle categories, live search, persistent cart state, Stripe checkout, and seller management.',
    stack: ['MongoDB', 'Express.js', 'React', 'Stripe'],
    bentoSize: 'editorial',
    image: '/assets/projects/grocria-live.webp',
    imageAlt: 'Grocria full-stack grocery storefront live website screenshot',
    schematicVariant: 'grocria',
    caseStudy: {
      overview:
        'Grocria is a complete MERN e-commerce storefront designed for everyday grocery shopping alongside a dedicated seller dashboard for catalog and order operations.',
      challenge:
        'Grocery storefronts require rapid multi-item cart updates, instant category browsing, and reliable payment confirmation without breaking stock consistency.',
      architecture: [
        'Built RESTful catalog, cart, and order management APIs backed by Express.js and MongoDB.',
        'Integrated Stripe checkout flows with clean order confirmation and inventory state updates.',
        'Separated customer storefront browsing from authenticated seller inventory management views.',
      ],
      outcomes: [
        'Delivered an end-to-end buyer and seller commerce loop from product search to payment.',
        'Kept cart interactions snappy and predictable across desktop and mobile screens.',
      ],
      role: 'Full Stack MERN Engineer',
    },
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'aksiq',
    company: 'AKSiQ Pvt. Ltd.',
    role: 'Full Stack Developer',
    period: 'Jun 2026 — Aug 2026',
    location: 'On-site · Karachi',
    summary:
      'Built enterprise modules with ASP.NET Core and ABP Framework across RESTful APIs, domain-driven design layers, and SQL Server schemas within structured agile sprints.',
    highlights: [
      'Designed and implemented modular RESTful APIs and maintained relational SQL Server schemas.',
      'Contributed across the full software development lifecycle from domain modeling to QA handoff.',
      'Commended by engineering supervisors for clean code quality, rapid onboarding, and proactive ownership.',
    ],
    stack: ['ASP.NET Core', 'ABP Framework', 'SQL Server', 'DDD'],
  },
  {
    id: 'developershub',
    company: 'DevelopersHub Corporation',
    role: 'Full Stack Developer Intern',
    period: 'Apr 2026 — Jun 2026',
    location: 'Remote',
    summary:
      'Shipped production features on a live MERN and Next.js codebase alongside senior engineers through code reviews, Git workflows, and weekly sprint deliveries.',
    highlights: [
      'Improved page load performance by 35% through server-side rendering (SSR) and MongoDB query optimization.',
      'Developed and shipped 3+ end-to-end full-stack features across frontend UI and REST API endpoints.',
      'Collaborated daily with senior developers via pull request reviews and structured agile planning.',
    ],
    stack: ['Next.js', 'Node.js', 'MongoDB', 'REST APIs'],
  },
  {
    id: 'skkillo',
    company: 'SKKILLO',
    role: 'Full Stack Developer',
    period: 'Jan 2026 — Apr 2026',
    location: 'Hong Kong · Remote',
    summary:
      'Engineered a recruiter-facing technical hiring platform featuring skill-based discovery, live timed challenges, real-time point tracking, and candidate ranking dashboards across 10+ domains.',
    highlights: [
      'Built candidate proficiency dashboards that cut average recruiter evaluation time by 60%.',
      'Implemented live skill challenges and leaderboard-style real-time scoring backed by Redis.',
      'Developed personalized candidate recommendations powered by weighted multi-criteria scoring logic.',
    ],
    stack: ['React', 'Node.js', 'Redis', 'Real-time Ranking'],
  },
  {
    id: 'fast-nuces',
    company: 'FAST NUCES, Karachi',
    role: 'BS Computer Science',
    period: '2023 — Ongoing',
    location: 'Karachi, Pakistan',
    summary:
      'Pursuing an undergraduate degree in Computer Science with a strong grounding in data structures, algorithms, object-oriented systems, database internals, and software engineering.',
    highlights: [
      'Core coursework in Data Structures & Algorithms, System Design, Operating Systems, and Database Systems.',
      'Translating theoretical computer science rigor directly into production web and AI engineering.',
    ],
    stack: ['System Design', 'DSA', 'OOP', 'Software Engineering'],
  },
];

export const CAPABILITIES: CapabilityPillar[] = [
  {
    index: '01.',
    title: 'Frontend Architecture',
    subtitle: 'Interfaces that feel composed, accessible, and fast.',
    skills: [
      'React.js',
      'Next.js',
      'TypeScript',
      'Redux Toolkit',
      'TanStack Query',
      'Tailwind CSS',
      'ShadCN UI',
    ],
  },
  {
    index: '02.',
    title: 'Backend & API Engineering',
    subtitle: 'Clear contracts and maintainable business logic.',
    skills: [
      'Node.js',
      'Express.js',
      'ASP.NET Core',
      'Entity Framework',
      'ABP Framework',
      'REST APIs',
      'GraphQL',
    ],
  },
  {
    index: '03.',
    title: 'Data & Persistence',
    subtitle: 'Schemas modeled cleanly for growth and query speed.',
    skills: [
      'PostgreSQL',
      'Neon',
      'MongoDB',
      'SQL Server',
      'MySQL',
      'Prisma',
      'Redis',
    ],
  },
  {
    index: '04.',
    title: 'Cloud, Security & Foundations',
    subtitle: 'Production deployment, auth, and engineering discipline.',
    skills: [
      'AWS',
      'Docker',
      'Kubernetes',
      'CI/CD',
      'Terraform',
      'OAuth · Clerk · Better Auth',
      'JavaScript · Python · C# · Java',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01.',
    title: 'Understand first',
    description:
      'Clarify the goal, the people using the product, and the real technical constraints before writing the first line of code.',
  },
  {
    index: '02.',
    title: 'Connect the pieces',
    description:
      'Map the user journey, shape the data model, and make key architectural decisions while they are still inexpensive to change.',
  },
  {
    index: '03.',
    title: 'Build, refine, ship',
    description:
      'Deliver in working increments, measure bottlenecks instead of guessing, and polish every interaction until the system feels cohesive.',
  },
];

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    id: 'before-first-line',
    topic: 'Engineering Process',
    readTime: '3 min read',
    date: 'August 2026',
    title: 'Before the first line of code.',
    excerpt:
      'On asking sharper architectural questions before picking a framework, database, or folder structure.',
    paragraphs: [
      'Most software complexity enters a codebase before a single component is rendered. It sneaks in when we reach for familiar abstractions without first understanding how the product will actually be queried, updated, and maintained six months from now.',
      'Whenever I start a new build—whether it is an enterprise ASP.NET Core module or a Next.js AI studio—I spend the first stretch mapping three concrete realities: who touches the interface under pressure, where data consistency actually matters, and which parts of the system are likely to change fastest.',
      'Answering those three questions early almost always leads to a simpler architecture. You stop over-engineering throwaway UI wrappers and start investing real rigor into API boundaries, relational integrity, and readable state transitions.',
    ],
    takeaway:
      'Good architecture rarely feels clever on day one—it simply stays calm and predictable on day ninety.',
  },
  {
    id: 'make-it-work-then-fast',
    topic: 'Performance',
    readTime: '4 min read',
    date: 'June 2026',
    title: 'Make it work. Then make it fast.',
    excerpt:
      'Why measuring the real bottleneck beats premature micro-optimization every time.',
    paragraphs: [
      'It is tempting to tune bundle chunks or memoize every React leaf before profiling what is actually slowing a page down. In production, the true culprit is rarely where intuition first points.',
      'During my work optimizing a MERN and Next.js application, our biggest 35% load-time improvement did not come from exotic frontend tricks—it came from moving key views to server-side rendering and removing redundant unindexed MongoDB queries that blocked initial hydration.',
      'The discipline is straightforward: establish a clean, working baseline, profile end-to-end latency from database query to first contentful paint, fix the single largest bottleneck, and verify the delta with numbers.',
    ],
    takeaway:
      'Measure the bottleneck, not the assumption. Clarity makes optimization effortless.',
  },
];
