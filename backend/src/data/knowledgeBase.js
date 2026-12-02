export const KNOWLEDGE_BASE = [
  {
    id: 'profile-overview',
    type: 'profile',
    title: 'Anushree R — Profile & Education',
    content:
      'Anushree R is a B.E. Artificial Intelligence and Machine Learning student at Nitte Meenakshi Institute of Technology (NMIT), Bengaluru (Class of 2028, CGPA 8.98 / 10). She works across software engineering, AI/ML, retrieval systems, agentic systems, and full-stack development, and is open to Software Engineering, SDE, and AI/ML internships. Contact: anushreer695@gmail.com.',
    tags: ['anushree', 'nmit', 'bengaluru', 'education', 'cgpa', 'internship', 'sde', 'aiml', 'profile', 'about'],
    sourceLabel: 'Recruiter Profile',
    sourceUrl: '/recruiter',
  },
  {
    id: 'skills-summary',
    type: 'skill',
    title: 'Technical Skills & Engineering Stack',
    content:
      'Verified technical skills grouped by area: Programming (Python, Java, SQL), Frontend (React, TypeScript, JavaScript, Tailwind CSS), Backend (FastAPI, REST APIs, PostgreSQL), AI/ML (Machine Learning, RAG, AI Agents, Retrieval Systems, Vector Search), and Developer Tools (Git, GitHub, Linux). Additional project-evidenced tools include Node.js, Express.js, Prisma ORM, SQLAlchemy, PyTorch, Tree-sitter AST, Neo4j, and uAgents/ACP.',
    tags: ['skills', 'python', 'java', 'sql', 'react', 'typescript', 'javascript', 'tailwind', 'fastapi', 'postgresql', 'rag', 'ai agents', 'machine learning', 'vector search', 'git', 'github', 'linux'],
    sourceLabel: 'Technical Skills',
    sourceUrl: '/recruiter#recruiter-skills',
  },
  {
    id: 'exp-gssoc',
    type: 'contribution',
    title: 'GirlScript Summer of Code (GSSoC) 2026 & Open Source',
    content:
      'Anushree R is an Open Source Software Engineer in GirlScript Summer of Code 2026 (May 2026 – Aug 2026), achieving Top 1%, global rank #132, A Tier, with 191 reported merged pull requests across 11 projects (subject to latest verification) and Elite & Power Contributor badges. She has also contributed to Open Source India Connect and NSOC Winter Edition.',
    tags: ['open source', 'gssoc', 'girlscript', 'pull requests', 'prs', 'rank 132', 'top 1%', 'open source india connect', 'nsoc', 'github'],
    sourceLabel: 'Open-Source Command Center',
    sourceUrl: '/opensource',
  },
  {
    id: 'exp-infosys-jpmorgan',
    type: 'experience',
    title: 'Infosys Springboard AIML Internship & JPMorgan Virtual Experience',
    content:
      '1) Infosys Springboard Software Engineering Intern — AI/ML (Nov 2025 – Jan 2026, Remote): Built a 3-model agentic AI diagnostic pipeline in Python and a clinical document OCR extraction workflow in an Agile/Scrum team. 2) JPMorgan Chase & Co. Software Engineering Virtual Experience: Worked with Java, Spring, Kafka, SQL, and REST APIs modeling financial transaction processing and event streaming.',
    tags: ['experience', 'internship', 'infosys', 'springboard', 'aiml', 'ocr', 'jpmorgan', 'java', 'spring', 'kafka', 'sql', 'sde'],
    sourceLabel: 'Experience Timeline',
    sourceUrl: '/recruiter#recruiter-experience',
  },
  {
    id: 'proj-github-knowledge-assistant',
    type: 'project',
    title: 'GitHub Knowledge Assistant',
    content:
      'An evidence-grounded question answering and semantic code retrieval system for GitHub repositories. Built with Python, FastAPI, React, TypeScript, and Tailwind CSS. Uses Tree-sitter/AST syntactic chunking, a custom 4-layer PyTorch Transformer CodeEncoder, BM25 + dense retrieval merged via Reciprocal Rank Fusion (k=60), +10.0 exact symbol disambiguation boost, static symbol call graph, shallow git clone (--depth 1, no code execution), and 64/64 passing pytest tests.',
    tags: ['github knowledge assistant', 'rag', 'ast', 'tree-sitter', 'bm25', 'dense retrieval', 'rrf', 'reciprocal rank fusion', 'symbol matching', 'pytorch', 'fastapi', 'react', 'python', 'retrieval'],
    sourceLabel: 'Case Study: GitHub Knowledge Assistant',
    sourceUrl: '/projects/github-knowledge-assistant',
  },
  {
    id: 'proj-recallops-ai',
    type: 'project',
    title: 'RecallOps-AI',
    content:
      'Persistent Incident Memory & Autonomous Production Intelligence for SRE teams. Built with Python, FastAPI, React, TypeScript, PostgreSQL/SQLAlchemy, Hindsight, and Vectorize concepts. Features an RLock thread-safe TF-IDF cosine similarity k-NN episodic memory index that rehydrates verified resolutions on startup, a max-heap priority triage queue, DAG BFS/DFS blast-radius traversal, Prefix Trie log scanning, PagerDuty/Datadog/Alertmanager webhook deduplication, prompt-injection delimiters, and 125 passing automated tests (106 backend + 19 frontend).',
    tags: ['recallops', 'recallops-ai', 'memory', 'episodic memory', 'ai agents', 'sre', 'fastapi', 'postgresql', 'tfidf', 'dag', 'max-heap', 'trie', 'backend', 'python'],
    sourceLabel: 'Case Study: RecallOps-AI',
    sourceUrl: '/projects/recallops-ai',
  },
  {
    id: 'proj-community-scam-map',
    type: 'project',
    title: 'Community Scam Map',
    content:
      'A mobile-first community-driven scam reporting and trust analysis platform built with React, TypeScript, Tailwind CSS, FastAPI, SQLAlchemy 2, Pydantic, and PostgreSQL. Implements HMAC-protected reporter_id and ip_prefix deduplication to protect reporter privacy, correlation discounting, transparent trust heuristics, and Ed25519 (PyNaCl) license verification.',
    tags: ['community scam map', 'scam', 'trust', 'fastapi', 'postgresql', 'react', 'typescript', 'tailwind', 'backend', 'full stack', 'hmac', 'pynacl'],
    sourceLabel: 'Case Study: Community Scam Map',
    sourceUrl: '/projects/community-scam-map',
  },
  {
    id: 'proj-proofpay-ai',
    type: 'project',
    title: 'PROOFPAY-AI (RecoverPay)',
    content:
      'An evidence-driven multi-agent workflow for Indian MSME payment recovery under the MSMED Act, 2006. Built with Python, Fetch.ai uAgents, Agent Chat Protocol (ACP), and optional ASI:One (asi1-mini). Features 5 agents (Orchestrator, Verifier, Fallback, Drafter, Eligibility/Calculator) performing 3-way PO/Invoice/GRN reconciliation, Section 16 compound interest calculation (3x RBI rate), strict refusal/human-review guardrails, and 65 passing pytest tests.',
    tags: ['proofpay', 'proofpay-ai', 'recoverpay', 'uagents', 'acp', 'asi:one', 'ai agents', 'msme', 'multi-agent', 'python'],
    sourceLabel: 'Case Study: PROOFPAY-AI',
    sourceUrl: '/projects/proofpay-ai',
  },
  {
    id: 'proj-merchant-agent-os',
    type: 'project',
    title: 'Merchant Agent OS',
    content:
      'AI-to-AI commerce platform where buyer and merchant agents negotiate through a deterministic policy engine, human approval queue, Razorpay Test Mode webhooks (HMAC-SHA256 + idempotency), ReportLab PDF invoices, and a hash-chained tamper-evident audit ledger. Built with FastAPI (23 routers), PostgreSQL 16, SQLAlchemy 2.0, React 19, TypeScript, Tailwind CSS, and Recharts, with 160+ backend pytest tests. Repo: github.com/Anushreer22/merchant-agent-os.',
    tags: ['merchant agent os', 'ai agents', 'commerce', 'policy engine', 'fastapi', 'postgresql', 'razorpay', 'audit ledger', 'backend', 'react', 'typescript'],
    sourceLabel: 'Case Study: Merchant Agent OS',
    sourceUrl: '/projects/merchant-agent-os',
  },
  {
    id: 'proj-x402-research-agent',
    type: 'project',
    title: 'x402 Research Agent',
    content:
      'An autonomous research agent that pays for each step of its pipeline (Search, Summarize, Verify) with on-chain USDC micropayments (ASA 10458941) on Algorand testnet via HTTP 402 (@x402-avm). Built with strict TypeScript, Hono orchestrator (:3000) and microservices (:3001–3005), Zod, Pino, React 19 + Vite SSE dashboard, and Pera Wallet Connect. Enforces per-run USDC budgets and human-in-the-loop approval above $0.10. Repo: github.com/Anushreer22/x402-research-agent.',
    tags: ['x402', 'research agent', 'ai agents', 'typescript', 'hono', 'algorand', 'usdc', 'react', 'sse', 'pera wallet'],
    sourceLabel: 'Case Study: x402 Research Agent',
    sourceUrl: '/projects/x402-research-agent',
  },
  {
    id: 'proj-civicgraph',
    type: 'project',
    title: 'CivicGraph',
    content:
      'Graph-native municipal intelligence and root-cause tracing platform for Bangalore (BBMP) civic grievances using Neo4j Aura (2,773 nodes, 12,042 relationships) and Streamlit. Separates real BBMP open data (198 wards, 2,487 complaints) from modeled dependency chains via a split 95-point Evidence Scoring Engine.',
    tags: ['civicgraph', 'neo4j', 'graph', 'streamlit', 'python', 'bbmp', 'research'],
    sourceLabel: 'Case Study: CivicGraph',
    sourceUrl: '/projects/civicgraph',
  },
  {
    id: 'proj-all-india-villages-api',
    type: 'project',
    title: 'All India Villages API',
    content:
      'REST API & SaaS platform serving 457,054 normalized Indian village records with x-api-key authentication, hierarchical lookup (State -> District -> Sub-District -> Village), and debounced autocomplete. Built with Node.js, Express.js, PostgreSQL, Prisma ORM, React, and Tailwind CSS.',
    tags: ['all india villages api', 'node.js', 'express', 'postgresql', 'prisma', 'rest api', 'backend', 'full stack', 'react'],
    sourceLabel: 'Case Study: All India Villages API',
    sourceUrl: '/projects/all-india-villages-api',
  },
];
