export type AwardCategory = 'all' | 'winners' | 'podium' | 'finalist';

export interface StatItem {
  value: string;
  label: string;
  monoBadge?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  metric: string;
  detail: string;
}

export interface HonorItem {
  id: string;
  award: string;
  event: string;
  institution: string;
  year: string;
  category: Exclude<AwardCategory, 'all'>;
  project?: string;
  domainTag: string;
}

export interface ResearchProject {
  id: string;
  title: string;
  subtitle: string;
  domain: string;
  year: string;
  summary: string;
  problem: string;
  architecture: {
    overview: string;
    layers: { name: string; detail: string }[];
  };
  techStack: string[];
  evaluation: string[];
  highlights: string[];
  pipeline: string[];
  competencyIds: string[];
}

export interface CompetencyDomain {
  id: string;
  label: string;
  shortDesc: string;
  skills: { name: string; focus: string }[];
  linkedProjectIds: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  deliverables: string[];
}

export const PROFILE = {
  name: 'Rishabh Bartwal',
  title: 'B.Tech CSE (2024–2028) • Autonomous AI Agents & Systems Researcher',
  location: 'Dehradun, Uttarakhand, India',
  email: 'rishabhbartwal182006@gmail.com',
  github: 'https://github.com/rishabhbartwal182006-hue',
  linkedin: 'https://linkedin.com/in/rishabh-bartwal-812423381',
  photo: '/rishabh-portrait.webp',
  cvPath: '/Rishabh_Bartwal_CV.pdf',
  cvFilename: 'Rishabh_Bartwal_CV.pdf',
  researchFocus:
    'Specializing in Autonomous AI Agents, On-Device Document Intelligence, Offline Voice RAG, and Multi-Agent Security & Policy Enforcement.',
  statStrip: [
    { value: '9.75 / 10.0', label: 'CGPA (Top 1%)', monoBadge: 'RANK #1%' },
    { value: '7x', label: 'Hackathon Honors', monoBadge: 'MLH + NATIONAL' },
    { value: '95.6%', label: 'Class XII', monoBadge: 'SCI & MATH' },
    { value: '98.8%', label: 'Class X', monoBadge: 'SECONDARY' },
  ] as StatItem[],
};

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech-cse',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Uttaranchal Institute of Technology (UIT), Dehradun',
    period: '2024–2028 • 3rd Year',
    metric: 'CGPA: 9.75 / 10.0 (Top 1%)',
    detail:
      'Focused on distributed systems, autonomous agent architectures, cryptographic auditability, and edge-native inference pipelines.',
  },
  {
    id: 'class-xii',
    degree: 'Senior Secondary (Class XII)',
    institution: 'Science & Mathematics Track',
    period: '2024',
    metric: '95.6%',
    detail: 'Core concentration in Physics, Chemistry, Mathematics, and Computer Science.',
  },
  {
    id: 'class-x',
    degree: 'Secondary School (Class X)',
    institution: 'Secondary Education',
    period: '2022',
    metric: '98.8%',
    detail: 'Top-decile academic distinction across mathematics and foundational sciences.',
  },
];

export const HONORS: HonorItem[] = [
  {
    id: 'gamma-4-mlh',
    award: 'Winner — Best Use Award',
    event: 'Gamma 4 Hackathon (Major League Hacking - MLH)',
    institution: 'Major League Hacking (MLH)',
    year: '2025',
    category: 'winners',
    domainTag: 'MLH Winner',
  },
  {
    id: 'watch-the-code-2026',
    award: '1st Place Winner — Best Innovation Award',
    event: 'Watch The Code 2026 (GEHU) — MockDock',
    institution: 'Graphic Era Hill University (GEHU)',
    year: '2026',
    category: 'winners',
    project: 'MockDock',
    domainTag: 'Autonomous API Synthesis',
  },
  {
    id: 'uscs-annual-tech',
    award: '1st Place Winner',
    event: 'Annual Tech & Coding Competition, USCS (1st Year)',
    institution: 'Uttaranchal School of Computing Sciences (USCS)',
    year: '2024',
    category: 'winners',
    domainTag: 'Algorithms & Systems',
  },
  {
    id: 'bfit-hackathon',
    award: '1st Runner-Up',
    event: 'BFIT Hackathon',
    institution: 'BFIT Group of Institutions',
    year: '2025',
    category: 'podium',
    domainTag: 'Applied AI',
  },
  {
    id: 'byteverse-2026',
    award: 'Podium Finish',
    event: 'ByteVerse: Hackathon 1.0 (The ICFAI University, 2026)',
    institution: 'The ICFAI University',
    year: '2026',
    category: 'podium',
    domainTag: 'Full-Stack & AI',
  },
  {
    id: 'edm-hackathon-2026',
    award: '2nd Runner-Up',
    event: 'EDM Hackathon (Uttaranchal University, 2026)',
    institution: 'Uttaranchal University',
    year: '2026',
    category: 'podium',
    domainTag: 'Systems Engineering',
  },
  {
    id: 'hack-the-glaciers',
    award: 'Finalist',
    event: 'Hack The Glaciers (HIAL Ladakh — Ice Stupa Automation & Sub-Zero Telemetry)',
    institution: 'Himalayan Institute of Alternatives, Ladakh (HIAL)',
    year: '2025',
    category: 'finalist',
    domainTag: 'Sub-Zero Telemetry',
  },
];

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'privora',
    title: 'Privora',
    subtitle: 'On-Device AI Document Intelligence & Zero-Leakage Redaction Platform',
    domain: 'Document Intelligence',
    year: '2026',
    summary:
      'On-device AI document intelligence platform featuring OCR with spatial bounding boxes, multi-page PDF redaction, local small LLMs, AES-256-GCM encryption, and Vitest test suites.',
    problem:
      'Enterprise and legal document workflows routinely leak sensitive PII when uploaded to cloud OCR and LLM APIs. Existing client-side tools lack spatial bounding-box alignment for irreversible multi-page redaction paired with local semantic reasoning.',
    architecture: {
      overview:
        'Zero-egress browser and local-runtime pipeline combining deterministic spatial OCR indexing, irreversible canvas/PDF-stream redaction, local small LLM inference, and authenticated symmetric encryption at rest.',
      layers: [
        {
          name: 'Spatial OCR & Coordinate Indexer',
          detail:
            'Extracts token-level bounding boxes across multi-page PDFs to map entity detections directly to normalized PDF coordinate spaces.',
        },
        {
          name: 'Irreversible Redaction Engine',
          detail:
            'Flattens and scrubs underlying text operators and raster regions across multi-page documents rather than overlaying reversible visual masks.',
        },
        {
          name: 'Local Small LLM Reasoning',
          detail:
            'Runs quantized local small language models on-device for clause classification, PII entity verification, and structured extraction without network calls.',
        },
        {
          name: 'Cryptographic Vault (AES-256-GCM)',
          detail:
            'Encrypts persisted workspace artifacts and redaction manifests using WebCrypto AES-256-GCM with per-artifact initialization vectors.',
        },
      ],
    },
    techStack: [
      'TypeScript',
      'Local Small LLMs',
      'Spatial OCR',
      'Multi-Page PDF Pipeline',
      'WebCrypto AES-256-GCM',
      'Vitest',
    ],
    evaluation: [
      'Automated Vitest unit and integration test suites covering bounding-box coordinate transforms, redaction irreversibility, and AES-256-GCM round-trip integrity.',
      'Verified zero outbound network telemetry during document ingestion, OCR, and LLM inference phases.',
    ],
    highlights: [
      'OCR with spatial bounding boxes',
      'Multi-page PDF redaction',
      'Local small LLMs',
      'AES-256-GCM encryption',
      'Vitest test suites',
    ],
    pipeline: ['Spatial OCR', 'PDF Scrub', 'Local LLM', 'AES-256-GCM'],
    competencyIds: ['document-intelligence', 'security-systems', 'autonomous-ai'],
  },
  {
    id: 'mockdock',
    title: 'MockDock',
    subtitle: 'Autonomous Mock API Synthesis & Runtime Network Interception Engine',
    domain: 'Autonomous AI & Agents',
    year: '2026',
    summary:
      'Autonomous mock API synthesis engine combining window.fetch() monkey-patching, Groq LLM schema inference, Flask/SQLite persistence, and a Three.js interactive UI.',
    problem:
      'Frontend and distributed systems teams stall when backend endpoints are unimplemented or unstable. Hand-authored mock fixtures drift from evolving client contracts and fail to simulate stateful CRUD semantics.',
    architecture: {
      overview:
        'Intercepts live browser network calls at runtime, infers relational JSON schemas from request/payload context via Groq LLM inference, and persists synthesized stateful endpoints in Flask/SQLite.',
      layers: [
        {
          name: 'Runtime Fetch Interceptor',
          detail:
            'Non-invasive window.fetch() monkey-patching captures outgoing routes, HTTP methods, headers, and request bodies in real time.',
        },
        {
          name: 'Groq LLM Schema Inference',
          detail:
            'Synthesizes realistic, type-consistent JSON response schemas and seed records from endpoint semantics and client payload shapes.',
        },
        {
          name: 'Stateful Flask / SQLite Backend',
          detail:
            'Persists synthesized schemas and records in SQLite via Flask so subsequent GET/POST/PUT/DELETE calls behave deterministically.',
        },
        {
          name: 'Three.js Telemetry Interface',
          detail:
            'Interactive 3D spatial topology view visualizing intercepted routes, latency, and synthesized schema relationships.',
        },
      ],
    },
    techStack: ['window.fetch() Hook', 'Groq LLM', 'Flask', 'SQLite', 'Three.js', 'TypeScript'],
    evaluation: [
      'Awarded 1st Place Winner — Best Innovation Award at Watch The Code 2026 (GEHU).',
      'Benchmarked sub-second schema synthesis turnaround and deterministic CRUD state persistence across page reloads.',
    ],
    highlights: [
      'window.fetch() monkey-patching',
      'Groq LLM schema inference',
      'Flask / SQLite persistence',
      'Three.js UI',
    ],
    pipeline: ['fetch() Hook', 'Groq Schema', 'Flask / SQLite', 'Three.js UI'],
    competencyIds: ['autonomous-ai', 'fullstack-dbs'],
  },
  {
    id: 'edge-voice-rag',
    title: 'Edge Voice RAG',
    subtitle: '100% Offline Linux Knowledge Agent with Citation-Backed Voice Q&A',
    domain: 'Voice AI',
    year: '2026',
    summary:
      '100% offline Linux knowledge agent built with Ollama, ChromaDB, faster-whisper, local chunk reranking, and citation-backed voice Q&A.',
    problem:
      'Air-gapped Linux environments, field robotics, and privacy-sensitive engineering teams cannot rely on cloud speech-to-text or hosted vector APIs for technical documentation retrieval.',
    architecture: {
      overview:
        'End-to-end air-gapped voice-to-knowledge pipeline executing acoustic transcription, dense vector retrieval, cross-encoder/local chunk reranking, and grounded local LLM generation.',
      layers: [
        {
          name: 'Offline Acoustic Pipeline (faster-whisper)',
          detail:
            'Performs low-latency local speech-to-text transcription using CTranslate2-accelerated Whisper models on CPU/GPU.',
        },
        {
          name: 'Local Vector Store (ChromaDB)',
          detail:
            'Indexes chunked Linux man pages, kernel docs, and technical runbooks with local embeddings in ChromaDB.',
        },
        {
          name: 'Local Chunk Reranking',
          detail:
            'Applies a second-stage local reranker over top-k candidates to maximize precision before context injection.',
        },
        {
          name: 'Citation-Backed Ollama Generation',
          detail:
            'Synthesizes concise spoken/text answers via Ollama with explicit source chunk citations and zero external API dependencies.',
        },
      ],
    },
    techStack: ['Ollama', 'ChromaDB', 'faster-whisper', 'Local Reranker', 'Python', 'Linux'],
    evaluation: [
      'Validated 100% offline execution with network interfaces disabled.',
      'Measured retrieval precision gains from local chunk reranking and verified strict citation grounding against source chunks.',
    ],
    highlights: [
      '100% offline Linux execution',
      'Ollama + ChromaDB',
      'faster-whisper ASR',
      'Local chunk reranking',
      'Citation-backed voice Q&A',
    ],
    pipeline: ['faster-whisper', 'ChromaDB', 'Reranker', 'Ollama RAG'],
    competencyIds: ['voice-ai', 'autonomous-ai', 'document-intelligence'],
  },
  {
    id: 'quorum-sentinel',
    title: 'Quorum (Pramaan) & Sentinel',
    subtitle: 'Multi-Agent Trust, Identity & Cryptographic Policy Enforcement Layer',
    domain: 'Security & Systems',
    year: '2026',
    summary:
      'Multi-agent trust & policy layer featuring Decentralized Identifiers / Verifiable Credentials, an Open Policy Agent gateway, and hash-chained tamper-proof audit logs.',
    problem:
      'Autonomous multi-agent systems lack verifiable agent identity, fine-grained runtime authorization, and non-repudiable execution logs—creating privilege escalation and auditability gaps.',
    architecture: {
      overview:
        'Zero-trust control plane for multi-agent workflows combining cryptographic agent identity, declarative policy gating, and immutable hash-chained audit trails.',
      layers: [
        {
          name: 'Quorum (Pramaan) Identity Layer',
          detail:
            'Issues and verifies Decentralized Identifiers (DIDs) and Verifiable Credentials (VCs) to establish cryptographic provenance for each agent.',
        },
        {
          name: 'Sentinel OPA Policy Gateway',
          detail:
            'Intercepts inter-agent tool calls and resource requests through an Open Policy Agent (OPA) Rego evaluation gateway before execution.',
        },
        {
          name: 'Hash-Chained Audit Ledger',
          detail:
            'Records every policy decision, credential presentation, and tool invocation into a tamper-evident SHA-256 hash-chained log.',
        },
      ],
    },
    techStack: [
      'DIDs / Verifiable Credentials',
      'Open Policy Agent (OPA)',
      'Hash-Chained Audit Logs',
      'Multi-Agent Systems',
      'Python / TypeScript',
    ],
    evaluation: [
      'Tested policy denial/allow invariants across simulated compromised-agent delegation chains.',
      'Verified hash-chain tamper detection against retrospective log mutation attempts.',
    ],
    highlights: [
      'Decentralized Identifiers / VCs',
      'Open Policy Agent gateway',
      'Hash-chained tamper-proof audit logs',
    ],
    pipeline: ['DID / VC Auth', 'OPA Gateway', 'Rego Policy', 'SHA-256 Log'],
    competencyIds: ['security-systems', 'autonomous-ai'],
  },
];

export const COMPETENCIES: CompetencyDomain[] = [
  {
    id: 'autonomous-ai',
    label: 'Autonomous AI & Agents',
    shortDesc: 'Tool-using agents, schema synthesis, local LLM orchestration, and multi-agent coordination.',
    skills: [
      { name: 'Local & Cloud LLM Orchestration', focus: 'Ollama, Groq, small quantized models' },
      { name: 'Autonomous Schema & Tool Synthesis', focus: 'Runtime API inference & agentic loops' },
      { name: 'Multi-Agent Control Planes', focus: 'Delegation, provenance, and policy boundaries' },
      { name: 'Retrieval-Augmented Generation', focus: 'Dense retrieval + local chunk reranking' },
    ],
    linkedProjectIds: ['mockdock', 'privora', 'edge-voice-rag', 'quorum-sentinel'],
  },
  {
    id: 'document-intelligence',
    label: 'Document Intelligence',
    shortDesc: 'Spatial OCR, multi-page PDF manipulation, redaction, and grounded document Q&A.',
    skills: [
      { name: 'Spatial OCR & Bounding Boxes', focus: 'Token-level coordinate mapping' },
      { name: 'Multi-Page PDF Redaction', focus: 'Irreversible text & region scrubbing' },
      { name: 'On-Device Document Parsing', focus: 'Zero-egress PII & clause analysis' },
      { name: 'Citation-Backed Chunking', focus: 'ChromaDB indexing & reranked retrieval' },
    ],
    linkedProjectIds: ['privora', 'edge-voice-rag'],
  },
  {
    id: 'voice-ai',
    label: 'Voice AI',
    shortDesc: 'Low-latency offline ASR, conversational voice agents, and air-gapped audio-to-RAG.',
    skills: [
      { name: 'Offline Speech Recognition', focus: 'faster-whisper / CTranslate2 pipelines' },
      { name: 'Conversational Voice Agents', focus: 'Real-time turn-taking & intent routing' },
      { name: 'Air-Gapped Voice Q&A', focus: 'Linux-native audio capture & grounded synthesis' },
    ],
    linkedProjectIds: ['edge-voice-rag'],
  },
  {
    id: 'security-systems',
    label: 'Security & Systems',
    shortDesc: 'Cryptographic identity, policy-as-code gateways, client-side encryption, and auditability.',
    skills: [
      { name: 'DIDs & Verifiable Credentials', focus: 'Agent identity & cryptographic trust' },
      { name: 'Open Policy Agent (OPA)', focus: 'Declarative Rego authorization gateways' },
      { name: 'Hash-Chained Audit Logs', focus: 'Tamper-evident execution ledgers' },
      { name: 'AES-256-GCM Encryption', focus: 'Zero-trust on-device artifact protection' },
    ],
    linkedProjectIds: ['quorum-sentinel', 'privora'],
  },
  {
    id: 'fullstack-dbs',
    label: 'Full-Stack & DBs',
    shortDesc: 'Production web platforms, API backends, real-time tooling, and automated test suites.',
    skills: [
      { name: 'TypeScript, React & Three.js', focus: 'Interactive research & 3D telemetry UIs' },
      { name: 'FastAPI, Flask & Node.js', focus: 'High-throughput REST & agentic backends' },
      { name: 'SQLite & ChromaDB', focus: 'Relational persistence & vector storage' },
      { name: 'Vitest & Systems Verification', focus: 'Automated unit & integration suites' },
    ],
    linkedProjectIds: ['mockdock', 'privora'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'freelance-ai-builder',
    role: 'Freelance Full-Stack & AI Systems Builder',
    organization: 'Independent',
    period: '2023–Present',
    summary:
      'Designed and shipped production web applications, conversational voice AI agents, and resilient backend services.',
    deliverables: [
      'Production web apps with TypeScript, React, and modern state architectures',
      'Conversational voice AI agents with low-latency ASR/LLM pipelines',
      'FastAPI, Flask, and Node.js APIs with relational and vector data stores',
    ],
  },
  {
    id: 'kinetixworld-educator',
    role: 'Technical Educator & Platform Builder',
    organization: 'KinetixWorld',
    period: 'Cohort & Platform Engineering',
    summary:
      'Architected custom instructional infrastructure and led live coding & AI engineering cohorts.',
    deliverables: [
      'Built in-house Online Coder for real-time browser-based programming exercises',
      'Built Exam Platform for proctored technical assessments and automated grading',
      'Built Digital Board for live architecture walkthroughs in coding & AI cohorts',
    ],
  },
];
