export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface ProjectArchitecture {
  heading: string;
  body: string;
  points: string[];
  stack: string[];
}

export interface ProjectDeployment {
  heading: string;
  body: string;
  points: string[];
  deployed: string;
  stack: string[];
}

export interface Project {
  id: string;
  title: string;
  status: string;
  shortDesc: string;
  description: string;
  problem: string;
  aiArchitecture: ProjectArchitecture;
  uiDeployment: ProjectDeployment;
  technologies: string[];
  year: string;
  github: string | null;
  liveLink: string | null;
  features: string[];
  screenshots: ProjectScreenshot[];
}

export const projects: Project[] = [
  {
    id: 'copper-ai-assistant',
    title: 'C.O.P.P.E.R. - Local-First Personal AI OS',
    status: 'Completed',
    shortDesc:
      'A personal desktop project running local open-source LLMs through Ollama, with fast intent routing, terminal command safety checks, and SQLite memory.',
    description:
      'I built C.O.P.P.E.R. (Centralized Omnifunctional Personal Productivity and Execution Routine) to see if I could create a practical personal assistant that runs completely offline on my own laptop. It connects to local models (Qwen 2.5, DeepSeek-R1, phi-4) through Ollama, checks terminal commands for dangerous mistakes before running them, and remembers notes and preferences using local SQLite and ChromaDB vector search. No paid APIs, no telemetry, and everything stays on the local disk.',
    problem:
      'Most AI tools send all your prompts, notes, and code snippets to cloud servers. As a student working on personal projects, I wanted an assistant I could run offline without subscription costs, API limits, or leaking personal data.',
    aiArchitecture: {
      heading: 'Local Model Routing and Fast Intent Classification',
      body: 'Routes prompts to specialized local models depending on the task: code generation, general queries, or reasoning. A lightweight classification step checks intent in under a millisecond so that responses start quickly on consumer hardware.',
      points: [
        'Fast intent router directing queries to specialized local models based on task type',
        'Sub-millisecond routing latency with cached patterns and priority queues',
        'Runs open-source models locally via Ollama including Qwen 2.5, DeepSeek-R1, and phi-4',
        'Persistent memory combining SQLite tables with ChromaDB vector embeddings',
      ],
      stack: ['FastAPI', 'Python', 'Ollama', 'ChromaDB', 'SQLite', 'DeepSeek-R1', 'Whisper'],
    },
    uiDeployment: {
      heading: 'Electron Desktop App with Terminal Guardrails',
      body: 'Built the desktop interface with Electron, React, and Tailwind CSS, keeping memory footprint low. Added a safety engine that parses shell commands for destructive patterns (such as recursive deletes or disk formatting) and pauses for confirmation before running them.',
      points: [
        'Four-tier safety check that inspects terminal commands for accidental destructive actions',
        'Local execution sandbox providing process isolation for generated code',
        'Thorough test suite with over 680 automated unit and integration tests across backend and UI',
        'In-line data filter stripping exposed API keys, personal credentials, and sensitive paths',
      ],
      deployed: 'Native desktop application built with Electron and React',
      stack: ['Electron', 'React', 'FastAPI', 'TypeScript', 'Tailwind CSS', 'Vitest'],
    },
    technologies: [
      'Electron',
      'React',
      'FastAPI',
      'TypeScript',
      'Python',
      'Ollama',
      'ChromaDB',
      'SQLite',
      'Redis',
      'Pytest',
      'Vitest',
    ],
    year: '2026',
    github: 'https://github.com/AkashKundu114/COPPER',
    liveLink: null,
    features: [
      'Runs 100% offline with zero cloud telemetry using Ollama models and Whisper transcription.',
      'Routes user requests across specialized local models with sub-millisecond dispatch.',
      'Catches dangerous terminal commands before execution through a multi-tier safety parser.',
      'Maintains persistent facts, user preferences, and history with SQLite and ChromaDB.',
      'Provides a clean Electron desktop interface with real-time CPU and GPU memory telemetry.',
    ],
    screenshots: [
      {
        src: '/projects/copper-ai-os.svg',
        caption:
          'C.O.P.P.E.R. Architecture: Local model routing, safety guardrails, SQLite memory, and Electron UI',
      },
    ],
  },

  {
    id: 'eye-disease-predictor',
    title: 'OphthalmoAI - Retinal Disease Screening Platform',
    status: 'Completed',
    shortDesc:
      'A student research project combining three vision models with confidence calibration, input image checks, and in-browser screening via ONNX.',
    description:
      'I built OphthalmoAI as an academic research prototype to explore automated screening for retinal conditions like Diabetic Retinopathy, Glaucoma, and Age-Related Macular Degeneration. It averages predictions across three vision models (DenseNet-201, ConvNeXt-Small, EfficientNet-V2) using temperature scaling so the model does not output false overconfident guesses. It also checks image quality before running, creates Grad-CAM heatmaps to show what the model is looking at, and includes a small in-browser screening demo using ONNX Runtime Web.',
    problem:
      'In many rural clinics, ophthalmologists are not available on site, making early detection difficult. Many machine learning tutorials show models with high accuracy that completely fail in practice because they are overconfident on blurry images or try to classify non-eye pictures without warning.',
    aiArchitecture: {
      heading: 'Calibrated Tri-Backbone Vision Ensemble',
      body: 'Runs three vision architectures in parallel and averages their predictions after applying Platt temperature scaling. This calibration step aligns raw confidence scores with true probabilities, bringing expected calibration error down to 0.038 across six retinal disease classes on 938 held-out clinical images.',
      points: [
        '85.18% test accuracy and 0.9818 Macro AUROC across 938 held-out clinical fundus images',
        'Temperature scaling bringing expected calibration error down to 0.038',
        'Optical input guardrail rejecting 97.8% of non-fundus test images before running models',
        'Grad-CAM heatmaps highlighting visual regions around the macula and optic disc',
      ],
      stack: ['PyTorch', 'ONNX Runtime', 'DenseNet-201', 'ConvNeXt', 'EfficientNet-V2', 'OpenCV'],
    },
    uiDeployment: {
      heading: 'Fast ONNX Serving and In-Browser Web Edge Screening',
      body: 'Exported and optimized model graphs to FP16 ONNX for 84ms server inference. Also built a client-side web screening pipeline using ONNX Runtime Web and a lightweight quantized model, letting clinics run preliminary checks right in the browser with zero patient image uploads.',
      points: [
        '84ms median server inference latency with FP16 ONNX Runtime compilation',
        'In-browser edge screening with ONNX Runtime Web WASM and a quantized model under 2MB',
        'Over 330 automated unit and integration tests covering guardrails, calibration, and edge execution',
        'External validation on the IDRiD clinical cohort reaching 91.3% diabetic retinopathy sensitivity',
      ],
      deployed: 'FastAPI backend in Docker and React frontend hosted on Vercel',
      stack: ['FastAPI', 'React', 'PostgreSQL', 'Docker', 'ONNX Runtime Web', 'Vercel'],
    },
    technologies: [
      'Python',
      'FastAPI',
      'PyTorch',
      'ONNX Runtime',
      'React',
      'PostgreSQL',
      'Docker',
      'OpenCV',
      'Pytest',
    ],
    year: '2026',
    github: 'https://github.com/AkashKundu114/OphthalmoAI',
    liveLink: 'https://ophthalmo-ai-mu.vercel.app/',
    features: [
      'Evaluated across 6 retinal disease classes on 938 clinical images with 0.9818 Macro AUROC.',
      'Calibrated prediction confidence using Platt temperature scaling to avoid deceptive overconfidence.',
      'Filtered out non-eye and low-quality photos before spending GPU compute.',
      'Provided in-browser screening via ONNX Runtime Web so patient data never leaves the clinic laptop.',
      'Generated Grad-CAM attention heatmaps showing the key anatomical regions behind each prediction.',
    ],
    screenshots: [
      {
        src: '/projects/ophthalmoai-pipeline.svg',
        caption:
          'OphthalmoAI Architecture: Multi-model vision ensemble, input guardrail, Grad-CAM attention, and ONNX serving',
      },
    ],
  },

  {
    id: 'icc-clustering',
    title: 'Inductive Consensus Clustering (ICC-v2)',
    status: 'Research / Completed',
    shortDesc:
      'My final year college research software: consensus clustering for high-dimensional datasets with feature gating and out-of-sample projection.',
    description:
      'For my final year project, I worked on Inductive Consensus Clustering (ICC-v2) to address problems with consensus clustering on noisy, high-dimensional datasets like cancer gene expression assays where features outnumber samples. The software filters unimodal noise using bimodality screening, replaces heavy NxN similarity matrices with a compact bipartite graph to reduce memory usage by 74%, and lets you assign new points without re-running the entire cluster ensemble. Tested across 13 public datasets and submitted as research software to Data Mining and Knowledge Discovery (DMKD).',
    problem:
      'Traditional consensus clustering creates a massive NxN matrix that runs out of memory quickly. On high-dimensional data, background noise often causes standard algorithms to find false cluster patterns, and there is no simple way to classify a new data point without re-clustering everything from scratch.',
    aiArchitecture: {
      heading: 'Bimodality Feature Gating and Bipartite Anchor Consensus',
      body: 'Uses a linear-time feature screening filter based on Sarle bimodality coefficient to identify multimodal coordinates while dropping unimodal distractor noise before base clustering runs. Replaces the dense NxN similarity matrix with a compact bipartite graph connecting samples to cluster anchors, cutting auxiliary memory from quadratic to linear.',
      points: [
        'Linear feature filter separating multimodal signal from unimodal noise with high precision',
        'Compact bipartite anchor graph cutting peak memory by 74.2% on 5,000-dimensional data',
        'Closed-form inductive formula projecting new queries into clusters in milliseconds',
        'Stability profiler measuring sensitivity to random feature and sample perturbations',
      ],
      stack: ['Python', 'NumPy', 'SciPy', 'Scikit-learn', 'PyTorch', 'Pytest', 'Ruff'],
    },
    uiDeployment: {
      heading: '13-Dataset Benchmark Suite and Open Source Python Library',
      body: 'Tested across 13 benchmark datasets including cancer genomics cohorts (Leukemia, Colon, SRBCT, CNS) and high-dimensional image sets. Verified linear scaling up to 1,000,000 samples and packaged as a PEP 517 Python library with full reproducibility scripts, test suites, and manuscript materials.',
      points: [
        'Top cluster recovery on cancer microarrays including Leukemia (ARI 0.680 vs DEC 0.148)',
        'Evaluated across 1,430 benchmark runs against 11 baseline clustering algorithms',
        'Empirical linear scaling tested up to 1,000,000 samples and 100,000 dimensions',
        '113 passing automated pytest tests with complete reproducibility notebooks',
      ],
      deployed: 'Open source Python package with CLI benchmark suite and journal manuscript',
      stack: ['Python 3.11', 'Scikit-learn', 'SciPy', 'Pytest', 'Sphinx', 'LaTeX'],
    },
    technologies: [
      'Python',
      'Scikit-learn',
      'PyTorch',
      'NumPy',
      'SciPy',
      'Machine Learning',
      'Pytest',
    ],
    year: '2026',
    github: 'https://github.com/AkashKundu114/icc-clustering',
    liveLink: null,
    features: [
      'Filtered high-dimensional noise coordinates before base clustering using bimodality coefficient screening.',
      'Cut peak consensus memory by 74.2% on 5,000 dimensions using a bipartite anchor graph representation.',
      'Projected new out-of-sample data points instantly without having to re-cluster the entire dataset.',
      'Ranked highest in cluster recovery on high-dimensional biomedical cancer datasets.',
      'Backed by 113 automated pytest tests and reproducible benchmark pipelines.',
    ],
    screenshots: [
      {
        src: '/projects/icc-clustering-architecture.svg',
        caption:
          'ICC-v2 Architecture: Bimodality feature screening, bipartite anchor consensus graph, and inductive projection',
      },
    ],
  },

  {
    id: 'ai-sathi',
    title: 'AI-SATHI: Voice-First Financial Assistant',
    status: 'Completed',
    shortDesc:
      'A voice-first assistant and ledger built during my internship at Purposive AI, helping rural Self-Help Groups in West Bengal track accounts in Bengali.',
    description:
      'During my AI research internship at Purposive AI, I built AI-SATHI, a voice-first assistant designed for rural Self-Help Group (SHG) women in West Bengal. Because many members prefer speaking over typing in English, the app lets users record transactions in conversational Bengali. It turns spoken entries into structured ledger records, creates simple PDF summaries for bank visits, and answers questions about government schemes using grounded document retrieval. We tested the prototype with 8 local self-help groups during field research.',
    problem:
      'Rural micro-entrepreneurs often track sales and group savings in paper notebooks, which makes math errors common and complicates getting bank loans. Voice interfaces in regional languages like Bengali help, but the system must be dependable and cannot invent made-up policy rules when people ask about money.',
    aiArchitecture: {
      heading: 'Spoken Bengali Voice Pipeline and Grounded RAG',
      body: 'Processes audio inputs through Sarvam AI speech models with fallback to local Ollama instances to reduce API reliance. Queries official government scheme documents with two-stage verification on every retrieved text chunk, preventing the model from inventing non-existent rules or grant amounts.',
      points: [
        'FastAPI voice ledger pipeline converting Bengali audio notes into structured ledger records',
        'Grounded RAG retrieval checking facts against official scheme documents before replying',
        'Fallback cascade routing from Sarvam AI to Ollama to minimize external API downtime',
        'Full test suite with 389 unit and integration tests covering extraction logic and edge cases',
      ],
      stack: ['Python', 'FastAPI', 'LangGraph', 'Ollama', 'Sarvam AI'],
    },
    uiDeployment: {
      heading: 'LangGraph State Machines and Azure Deployment',
      body: 'Managed conversation flow and multi-step tasks using LangGraph state machines backed by PostgreSQL with pgvector for fast semantic search and history lookups. Used in-process async background tasks to deliver WhatsApp responses quickly on Azure Container Apps.',
      points: [
        'LangGraph state machines managing conversation steps and ledger confirmations',
        'PostgreSQL with pgvector for conversation context and document similarity search',
        'Single Azure Container App deployment paired with Azure Blob Storage for receipts and PDFs',
        'Field-tested across 8 Self-Help Groups in West Bengal during internship research',
      ],
      deployed: 'Azure Container App with Azure Blob Storage',
      stack: ['LangGraph', 'PostgreSQL', 'FastAPI', 'Azure Blob', 'Docker'],
    },
    technologies: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'Sarvam AI', 'Ollama', 'Azure'],
    year: '2026',
    github: 'https://github.com/AkashKundu114/AI-SATHI',
    liveLink: 'https://purposiveai.com',
    features: [
      'Transcribed and processed conversational Bengali voice notes for everyday shopkeeping transactions.',
      'Extracted structured receipts and compiled bank-ready monthly PDF financial statements.',
      'Verified government scheme answers against official text chunks to avoid hallucinated information.',
      'Coordinated conversation states using LangGraph workflows backed by PostgreSQL.',
      'Handled low-latency voice message replies over WhatsApp using asynchronous background workers.',
    ],
    screenshots: [
      {
        src: '/projects/ai-sathi-architecture.svg',
        caption:
          'AI-SATHI Architecture: Sarvam AI speech ingestion, LangGraph state management, pgvector retrieval, and Azure deployment',
      },
    ],
  },

  {
    id: 'tenant-api',
    title: 'TenantAPI - Multi-Tenant Medical Screening REST API',
    status: 'Completed',
    shortDesc:
      'A multi-tenant backend built with ASP.NET Core 8, EF Core, and JWT authentication to practice real-world SaaS architecture patterns.',
    description:
      'I built TenantAPI to learn how production SaaS backends handle multi-tenancy in C# and .NET 8. Modeling the same domain as my OphthalmoAI project, this API serves screening records to multiple clinics from a single service. I wrote custom middleware that reads the clinic tenant ID from JWT claims, automatically scopes every LINQ query to that tenant to prevent data leaks, and sets up role-based access for staff and admins. Includes Swagger docs and integration tests with xUnit.',
    problem:
      'When multiple clinics use the same backend, tenant isolation cannot rely on manual where-clauses in every controller. One forgotten check could expose sensitive patient records to another clinic.',
    aiArchitecture: {
      heading: 'Tenant Isolation and LINQ Query Filters',
      body: 'Custom middleware parses incoming JWT bearer tokens on every request to extract tenant ID and user role. The scoped EF Core DbContext applies global query filters and explicit LINQ conditions to ensure all screening records, patient references, and analytics queries remain strictly isolated to the authenticated clinic.',
      points: [
        'JWT bearer authentication with custom claims parsing tenant ID on every API request',
        'Strict tenant isolation ensuring zero cross-clinic data leakage across all queries',
        'Role-based access control with admin privileges separated from staff screening roles',
        'LINQ queries computing aggregations, disease prevalence, and confidence statistics',
      ],
      stack: ['C#', '.NET 8', 'ASP.NET Core', 'Entity Framework Core', 'LINQ', 'JWT'],
    },
    uiDeployment: {
      heading: 'Enterprise SaaS Patterns and xUnit Testing',
      body: 'Built using idiomatic .NET 8 conventions including scoped service dependency injection, asynchronous database operations, nullable reference types project-wide, ProblemDetails standard error formatting, and OpenAPI/Swagger documentation. Backed by automated xUnit integration test suites using in-memory SQLite.',
      points: [
        'Scoped dependency injection for service layers, keeping business logic clean and testable',
        'Fully asynchronous database operations across SQLite in development and SQL Server in production',
        'Automated xUnit integration tests validating tenant isolation and auth policies',
        'Auto-generated OpenAPI and Swagger documentation at /swagger for easy client integration',
      ],
      deployed: 'REST API service deployable to Azure App Service, Docker, or Windows Server',
      stack: ['C#', 'ASP.NET Core', 'EF Core', 'xUnit', 'Swagger', 'Docker'],
    },
    technologies: [
      'C#',
      'ASP.NET Core',
      'Entity Framework Core',
      'SQL Server',
      'REST APIs',
      'Docker',
      'JWT',
    ],
    year: '2026',
    github: 'https://github.com/AkashKundu114/TenantAPI',
    liveLink: null,
    features: [
      'Enforced strict tenant data isolation at the middleware and query level across all endpoints.',
      'Implemented JWT bearer authentication with role-based access control for clinic staff and admins.',
      'Structured screening models mirroring real diagnostic categories from ophthalmology workflows.',
      'Wrote clean asynchronous repository patterns with scoped dependency injection.',
      'Verified security and isolation boundaries using automated xUnit integration tests.',
    ],
    screenshots: [],
  },

  {
    id: 'resumepilot',
    title: 'ResumePilot - AI Resume Builder and ATS Scanner',
    status: 'Completed',
    shortDesc:
      'A side project built with Next.js 15, Supabase, and Gemini to parse resumes against job descriptions and highlight missing skills.',
    description:
      'As a student applying for jobs, I built ResumePilot to help tailor my own resume to different job descriptions. You upload a PDF resume and paste a job posting to get an ATS keyword match score, a breakdown of missing skills, and suggestions on how to rephrase bullet points to highlight relevant projects. Built with Next.js 15 App Router, React 19, Supabase PostgreSQL, Clerk authentication, and Stripe payments for test subscriptions.',
    problem:
      'Entry-level job applicants often send identical resumes to dozens of listings without realizing their resumes lack the specific technical keywords that automated screening systems search for.',
    aiArchitecture: {
      heading: 'ATS Match Scoring and Gemini Feedback Engine',
      body: 'Extracts text and structure from uploaded resume PDFs, extracts hard and soft requirements from job descriptions, and computes keyword coverage. Sends parsed sections to the Gemini API with structured prompts to suggest concrete, impact-oriented bullet point improvements without fabricating experience.',
      points: [
        'Automated text extraction from PDF resumes with section and bullet classification',
        'Keyword gap analysis comparing candidate skills against requirements in the job description',
        'Structured prompt workflows with Gemini to suggest measurable bullet improvements',
        'ATS compatibility score based on formatting, keyword density, and experience alignment',
      ],
      stack: ['Next.js 15', 'React 19', 'Gemini API', 'TypeScript', 'Tailwind CSS'],
    },
    uiDeployment: {
      heading: 'Next.js App Router, Supabase Postgres, and Stripe Billing',
      body: 'Built with the Next.js 15 App Router and React 19 server components. Enforced usage limits through an atomic PostgreSQL database function in Supabase to prevent concurrent race conditions, paired with Clerk webhooks for user management and Stripe webhooks for recurring subscriptions.',
      points: [
        'Atomic PostgreSQL function enforcing monthly scan allowances without race conditions',
        'Clerk user authentication with secure webhook synchronization to Supabase',
        'Stripe customer billing for monthly subscription plans with automated invoice webhooks',
        'Responsive UI built with Tailwind CSS, showing visual match score dials and side-by-side edits',
      ],
      deployed: 'Deployed to Vercel with managed Supabase database',
      stack: ['Next.js', 'React', 'Supabase', 'PostgreSQL', 'Clerk', 'Stripe', 'Vercel'],
    },
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'Tailwind CSS',
      'Stripe',
    ],
    year: '2026',
    github: 'https://github.com/AkashKundu114/ResumePilot',
    liveLink: null,
    features: [
      'Parsed resume PDFs to evaluate structure, formatting, and keyword relevance against job descriptions.',
      'Generated ATS compatibility scores and highlighted missing technical skills.',
      'Provided AI-assisted bullet rewrites focused on measurable accomplishments.',
      'Protected usage tiers using an atomic Postgres counter function to avoid race conditions.',
      'Integrated Clerk user authentication, Stripe payment subscriptions, and webhooks.',
    ],
    screenshots: [],
  },

  {
    id: 'e2ee-chat',
    title: 'E2EE Multi-User Chat Application',
    status: 'Completed',
    shortDesc:
      'A real-time chat application built with Node.js WebSockets and React, featuring client-side AES encryption and JWT authentication.',
    description:
      'An early project I built to learn WebSockets and browser cryptography. It supports real-time group conversations across named rooms with sub-100ms message delivery. Messages are encrypted client-side in the browser using 256-bit AES before being sent over the WebSocket connection, so the Node.js server only routes encrypted text and cannot read messages in plaintext.',
    problem:
      'Learning how real-time communication and encryption work under the hood is much more effective when you build it from scratch instead of relying on third-party chat widgets.',
    aiArchitecture: {
      heading: 'WebSocket Engine and Client-Side AES Encryption',
      body: 'The backend uses a Node.js WebSocket engine structured around a publish-subscribe pattern for fast message routing across named rooms. Messages are encrypted in the browser with 256-bit AES before transmission, meaning the server only handles ciphertext routing and never stores unencrypted conversations.',
      points: [
        'Node.js WebSocket server routing messages across multiple concurrent rooms',
        '256-bit AES encryption handled client-side in the browser before transmission',
        'JWT authentication verifying tokens on connection handshakes with quick expiry windows',
        'Publish-subscribe room architecture with active user tracking and message queues',
        'Sub-100ms message delivery under concurrent multi-user testing',
      ],
      stack: ['Node.js', 'WebSockets', 'JWT', 'AES-256', 'JavaScript'],
    },
    uiDeployment: {
      heading: 'React Frontend with Instant Message Updates',
      body: 'Built a clean React interface that updates conversation feeds instantly via WebSocket listeners without page reloads. Includes automatic reconnection logic that recovers connection state smoothly if the network drops, plus presence indicators showing who is online in each room.',
      points: [
        'React interface with instant message updates and smooth room switching',
        'Unread message counters and visual typing indicators for active participants',
        'Responsive sidebar layout that adapts cleanly to mobile and desktop screens',
        'Automatic WebSocket reconnection logic that re-establishes dropped connections gracefully',
      ],
      deployed: 'Self-hosted Node.js service deployable on any VPS or local server',
      stack: ['React', 'JavaScript', 'Tailwind CSS', 'WebSockets'],
    },
    technologies: ['React', 'Node.js', 'WebSockets', 'JWT', 'Tailwind CSS'],
    year: '2025',
    github: null,
    liveLink: null,
    features: [
      'Encrypted all messages client-side with 256-bit AES before sending them across the wire.',
      'Routed real-time messages across named chat rooms with sub-100ms latency.',
      'Protected WebSocket connections using JWT token verification on handshake.',
      'Built a responsive React interface with unread indicators and active participant lists.',
      'Handled network disconnects gracefully with automatic background reconnects.',
    ],
    screenshots: [],
  },

  {
    id: 'portfolio-cms',
    title: 'AkashKundu114.github.io (Portfolio)',
    status: 'Completed',
    shortDesc:
      'My personal portfolio website built with React, TypeScript, Tailwind CSS, Vite PWA, Fuse.js search, and GitHub Actions CI/CD.',
    description:
      'I built this portfolio website to document the projects, research, and skills I have developed during my computer science degree. It is built as a single-page React app with TypeScript and Vite, featuring fuzzy project search with Fuse.js, offline caching with a Workbox service worker, and an automated GitHub Actions pipeline that runs linting, type checks, and tests on every push.',
    problem:
      'I wanted a clean, fast personal website that I could easily update as I build new projects, without having to re-deploy or mess with heavy CMS software.',
    aiArchitecture: {
      heading: 'DataContext State Layer and Fuse.js Indexing',
      body: 'Uses a clean DataContext provider that manages portfolio projects, skills, and certifications with persistent storage. Includes a Fuse.js fuzzy search index that handles partial keyword matches and typos across titles, technologies, and descriptions, paired with multi-tag filtering.',
      points: [
        'DataContext layer centralizing state with clean fallback to local persistence',
        'Fuse.js fuzzy search index allowing quick multi-attribute filtering across projects',
        'Multi-tag filtering to isolate projects by language, framework, or architecture',
        'JSON data export for straightforward backups and local configuration',
      ],
      stack: ['React', 'TypeScript', 'Fuse.js', 'Tailwind CSS', 'Vite'],
    },
    uiDeployment: {
      heading: 'Vite PWA, GitHub Actions CI/CD, and Three.js 3D Graphics',
      body: 'Converted into a progressive web app with Workbox caching so the site remains accessible offline. Animated route transitions are handled by Framer Motion, and a lightweight Three.js simulation provides an interactive visual showcase. Every git push triggers an automated GitHub Actions workflow that runs linting, type checks, tests, and static builds before deploying.',
      points: [
        'Protected admin panel at /#/admin with password authentication and project management',
        'Workbox service worker caching assets and fonts for reliable offline viewing',
        'Automated GitHub Actions CI/CD pipeline running typecheck, tests, and builds on push',
        'Accessible design with high-contrast themes, keyboard navigation, and semantic markup',
      ],
      deployed: 'GitHub Pages via automated GitHub Actions workflow',
      stack: ['Vite', 'React', 'TypeScript', 'Tailwind CSS', 'GitHub Actions', 'Workbox'],
    },
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GitHub Actions', 'Three.js'],
    year: '2025',
    github: 'https://github.com/AkashKundu114/AkashKundu114.github.io',
    liveLink: 'https://akashkundu.me',
    features: [
      'Designed a clean React and TypeScript architecture with unified state management.',
      'Added Fuse.js fuzzy search and multi-tag filtering for exploring projects and tools.',
      'Built offline support through a Workbox PWA service worker configuration.',
      'Integrated an interactive Three.js procedural visualizer running smoothly in WebGL.',
      'Automated test validation, lint checks, and deployment to GitHub Pages via GitHub Actions.',
    ],
    screenshots: [
      {
        src: '/projects/portfolio-cms.svg',
        caption:
          'Portfolio Architecture: React state management, Workbox offline caching, Fuse.js search, and GitHub Actions CI/CD',
      },
    ],
  },
];

export function getProjectById(id: string): Project | undefined {
  if (!id || typeof id !== 'string' || !id.trim()) return undefined;
  return projects.find((proj) => proj.id === id.trim());
}

export function getProjectsByTechnology(tech: string): Project[] {
  if (!tech || typeof tech !== 'string' || !tech.trim()) return [];
  const target = tech.trim().toLowerCase();
  return projects.filter(
    (proj) =>
      Array.isArray(proj.technologies) && proj.technologies.some((t) => t.toLowerCase() === target)
  );
}

export function searchProjects(query: string): Project[] {
  if (!query || typeof query !== 'string' || !query.trim()) return [];
  const q = query.trim().toLowerCase();
  return projects.filter(
    (proj) =>
      proj.title.toLowerCase().includes(q) ||
      proj.shortDesc.toLowerCase().includes(q) ||
      proj.description.toLowerCase().includes(q) ||
      proj.problem.toLowerCase().includes(q) ||
      (Array.isArray(proj.technologies) &&
        proj.technologies.some((t) => t.toLowerCase().includes(q)))
  );
}

export function getAllTechnologies(): string[] {
  const techSet = new Set<string>();
  projects.forEach((proj) => {
    if (Array.isArray(proj.technologies)) {
      proj.technologies.forEach((tech) => {
        if (tech && typeof tech === 'string' && tech.trim()) {
          techSet.add(tech.trim());
        }
      });
    }
  });
  return Array.from(techSet).sort();
}
