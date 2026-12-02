export const PROJECT_CATEGORIES = [
  'Software Engineering',
  'Artificial Intelligence',
  'Machine Learning',
  'Agentic AI',
  'Full Stack Development',
  'Research and Experiments',
];

export const projects = [
  {
    id: 'github-knowledge-assistant',
    number: '01',
    slug: 'github-knowledge-assistant',
    title: 'GitHub Knowledge Assistant',
    category: 'Artificial Intelligence',
    categories: ['Artificial Intelligence', 'Machine Learning', 'Full Stack Development', 'Research and Experiments'],
    status: 'Verified Local Repo',
    featured: true,
    shortDescription:
      'AI-powered repository exploration using AST analysis, BM25, dense retrieval, reciprocal rank fusion and symbol matching.',
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'RAG',
      'AST Analysis',
      'BM25',
      'Dense Retrieval',
      'Reciprocal Rank Fusion',
      'Symbol Matching',
    ],
    githubUrl: 'https://github.com/Anushreer22/GitHub-Knowledge-Assistant',
    verificationRequired: ['Project screenshots'],
    overview:
      'An evidence-grounded question answering and semantic code retrieval system for GitHub repositories. It bridges natural language questions and verifiable source code evidence using custom Transformer code embeddings, hybrid lexical-dense retrieval, exact symbol disambiguation, and a static symbol call graph.',
    problem:
      'Traditional RAG tools treat source code like generic prose. Blind character-count chunking cuts functions in half, semantic vector search confuses unit tests with production code, and LLMs frequently hallucinate function signatures or file locations.',
    motivation:
      'Developers onboarding onto unfamiliar repositories spend hours tracing definitions, callers, and data flows manually. I wanted a system that retrieves exact syntactic units and refuses to guess when evidence is missing.',
    solution:
      'Built a code-aware ingestion and retrieval pipeline that parses source files via ASTs/Tree-sitter, builds dual BM25 and dense vector indices, merges rankings with Reciprocal Rank Fusion (k=60), applies a +10.0 exact symbol disambiguation boost, and grounds every answer with file and line citations.',
    architecture: {
      subtitle: 'Static AST Ingestion -> Dual Retrieval -> RRF Fusion -> Grounded Answer Engine',
      steps: [
        { id: 'ui', label: 'React + TypeScript UI', role: 'Repo Explorer, Code Search & Evidence Inspector' },
        { id: 'api', label: 'FastAPI Backend', role: 'Sliding-Window Rate Limiting, CORS & Path Security' },
        { id: 'ingest', label: 'Git Ingestion & AST Parser', role: 'Shallow clone (--depth 1), git diff sync, Tree-sitter AST' },
        { id: 'index', label: 'BM25 + Dense Vector Store', role: 'Sub-token BM25 + 4-layer PyTorch Transformer CodeEncoder' },
        { id: 'rrf', label: 'RRF + Symbol Disambiguator', role: 'RRF(d) = Σ 1/(60 + rank_i) with +10.0 exact symbol boost' },
      ],
    },
    individualContribution:
      'Designed and implemented the end-to-end ingestion, AST syntactic chunking, custom PyTorch Transformer encoder, hybrid BM25 + dense RRF retrieval pipeline, static symbol graph, FastAPI endpoints, and React + TypeScript interface.',
    implementationDetails: [
      'Controlled shallow clone (--depth 1) with a 250 MB disk boundary and zero code execution to prevent RCE.',
      'Incremental Git diff sync (git diff --name-status) to update Added/Modified/Deleted AST chunks without re-indexing the full corpus.',
      'Exact symbol disambiguation boosting true definitions over test mocks and caller sites.',
      'Strict evidence grounding returning explicit insufficient_evidence when requested symbols are absent.',
    ],
    codeSnippet: {
      filename: 'retrieval_rrf.py',
      language: 'python',
      code: `# Reciprocal Rank Fusion (k=60) + Exact Symbol Disambiguation
def fuse_rankings(bm25_ranks, dense_ranks, query_symbols, k=60):
    scores = {}
    for rank, doc_id in enumerate(bm25_ranks, start=1):
        scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    for rank, doc_id in enumerate(dense_ranks, start=1):
        scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    for doc_id in scores:
        if has_exact_definition(doc_id, query_symbols):
            scores[doc_id] += 10.0
    return sorted(scores.items(), key=lambda x: x[1], reverse=True)`,
    },
    challenges: [
      'Preventing remote code execution while analyzing arbitrary public GitHub repositories.',
      'Avoiding chunk fragmentation across multi-line function signatures and class methods.',
    ],
    decisions: [
      'Chose static AST/Tree-sitter parsing over runtime reflection so untrusted code is never executed.',
      'Combined sub-token camelCase/snake_case BM25 with dense embeddings via RRF instead of relying on embeddings alone.',
    ],
    testingAndResults: [
      '64 / 64 automated tests passing (pytest) as documented in the repository README.',
      'Verified incremental git diff sync and insufficient_evidence fallback behavior.',
    ],
    screenshots: [],
  },
  {
    id: 'recallops-ai',
    number: '02',
    slug: 'recallops-ai',
    title: 'RecallOps-AI',
    category: 'Agentic AI',
    categories: ['Agentic AI', 'Artificial Intelligence', 'Software Engineering', 'Full Stack Development'],
    status: 'Verified Local Repo',
    featured: true,
    shortDescription:
      'Persistent AI memory system exploring long-term context and retrieval workflows for autonomous SRE incident intelligence.',
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'PostgreSQL',
      'AI Agents',
      'Retrieval Systems',
      'Vector Search',
      'REST APIs',
      'Hindsight',
      'Vectorize',
    ],
    githubUrl: 'https://github.com/Anushreer22/RecallOps-AI',
    verificationRequired: ['Project screenshots'],
    overview:
      'Persistent Incident Memory & Autonomous Production Intelligence for SRE Teams. RecallOps-AI maintains persistent episodic memory backed by a durable relational database, applies DAG-based blast-radius traversal, and prioritizes incoming telemetry via a multi-factor max-heap triage queue.',
    problem:
      'Stateless AI triage systems analyze outages in isolation, losing historical resolution context across process restarts and failing to separate unverified LLM hypotheses from engineer-approved fixes.',
    motivation:
      'Production incidents often recur with subtle variations. Engineers need an AI investigation workflow that remembers verified past resolutions while enforcing strict anti-hallucination and human-in-the-loop guardrails.',
    solution:
      'Separated durable relational persistence (SQLAlchemy + PostgreSQL/SQLite) from an ephemeral thread-safe TF-IDF cosine similarity k-NN memory index that rehydrates verified resolutions on startup.',
    architecture: {
      subtitle: 'Webhook Ingestion -> Triage Max-Heap & DAG -> Grounded LLM Investigation -> Episodic Memory',
      steps: [
        { id: 'webhooks', label: 'Webhook Adapters', role: 'PagerDuty (HMAC-SHA256), Datadog & Alertmanager v4' },
        { id: 'triage', label: 'Max-Heap & Prefix Trie', role: 'Severity/tier triage queue + O(L) log tokenization' },
        { id: 'dag', label: 'Service Topology DAG', role: 'Downstream BFS blast-radius + DFS cycle detection' },
        { id: 'ai', label: 'Investigation Engine', role: 'Prompt-injection delimiters + citation gatekeeper' },
        { id: 'memory', label: 'Durable DB + Memory Index', role: 'SQLAlchemy persistence + startup rehydration' },
      ],
    },
    individualContribution:
      'Engineered the FastAPI backend, custom DSA modules (Max-Heap, DAG BFS/DFS, Prefix Trie, RLock TF-IDF k-NN index), webhook deduplication, JWT/Argon2id RBAC, and Vitest-tested React + TypeScript frontend.',
    implementationDetails: [
      'Thread-safe in-memory sparse TF-IDF k-NN index synchronized with threading.RLock.',
      'Idempotent webhook ingestion via unique constraint on (provider, provider_event_id).',
      'Human-in-the-loop feedback gate: speculative AI notes never enter episodic memory until engineer approval.',
      'OpenTelemetry OTLP trace ingestion and Prometheus PromQL correlation.',
    ],
    codeSnippet: {
      filename: 'episodic_memory.py',
      language: 'python',
      code: `# Startup rehydration from verified database records only
def rehydrate_from_db(db_session, memory_index):
    verified_resolutions = (
        db_session.query(IncidentResolution)
        .filter(IncidentResolution.verified_by.isnot(None))
        .all()
    )
    with memory_index.lock:
        memory_index.clear()
        for res in verified_resolutions:
            memory_index.add_document(res.incident_id, res.root_cause, res.action_taken)`,
    },
    challenges: [
      'Preventing prompt injection from raw untrusted telemetry logs.',
      'Ensuring ephemeral vector indices stay consistent with transactional database rollbacks across restarts.',
    ],
    decisions: [
      'Wrapped raw telemetry in strict <untrusted_*> delimiters and validated every cited evidence ID.',
      'Made PostgreSQL/SQLite the sole source of truth and rebuilt the RAM memory index on startup.',
    ],
    testingAndResults: [
      '125 total automated tests passing (106 backend pytest + 19 frontend Vitest/RTL tests) as documented in the repository README.',
    ],
    screenshots: [],
  },
  {
    id: 'community-scam-map',
    number: '03',
    slug: 'community-scam-map',
    title: 'Community Scam Map',
    category: 'Full Stack Development',
    categories: ['Full Stack Development', 'Software Engineering'],
    status: 'Verified Local Repo',
    featured: true,
    shortDescription:
      'Community-driven scam reporting and trust analysis platform with privacy-preserving reporter deduplication.',
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'FastAPI',
      'PostgreSQL',
      'SQL',
      'REST APIs',
    ],
    githubUrl: 'https://github.com/Anushreer22/Community-Scam-Map',
    verificationRequired: ['Project screenshots'],
    overview:
      'A mobile-first community scam reporting and lookup application that lets users report suspicious identifiers, look up risk context by phone/identifier, and explore pincode-level alerts without exposing reporter identities.',
    problem:
      'Scam reports are fragmented across informal channels, while naive crowdsourced reporting is vulnerable to brigading, duplicate submissions, and privacy leaks.',
    motivation:
      'Built from a civic-tech brief to provide transparent, heuristic-based trust signals while protecting reporter privacy via HMAC hashing.',
    solution:
      'Implemented a FastAPI + SQLAlchemy 2 + PostgreSQL backend with HMAC-protected reporter_id and ip_prefix deduplication, configurable trust weighting, and Ed25519 (PyNaCl) license verification.',
    architecture: {
      subtitle: 'React TypeScript Client -> FastAPI REST API -> Trust Engine & PostgreSQL',
      steps: [
        { id: 'client', label: 'React + TypeScript + Tailwind', role: 'Mobile-first reporting, lookup & map alerts' },
        { id: 'fastapi', label: 'FastAPI + Pydantic', role: 'Validated /reports, /lookup, /map, /alerts endpoints' },
        { id: 'trust', label: 'Trust Heuristic Engine', role: 'Deduplication, correlation discounting & weight scoring' },
        { id: 'db', label: 'PostgreSQL / SQLAlchemy 2', role: 'HMAC-hashed reporter references & report persistence' },
      ],
    },
    individualContribution:
      'Built the FastAPI endpoints, trust scoring heuristics, HMAC privacy protection, Ed25519 license verification flow, and React + TypeScript frontend.',
    implementationDetails: [
      'HMAC-protected reporter_id and ip_prefix before storage for deduplication without storing raw PII.',
      'Correlation discounting when multiple accounts share a network prefix in a short window.',
      'Ed25519 (PyNaCl) signed license verification endpoints (/license).',
    ],
    codeSnippet: {
      filename: 'trust_service.py',
      language: 'python',
      code: `# Transparent heuristic: deduplicate repeated reports per reporter
def compute_distinct_reporters(reports):
    seen_hmacs = set()
    weighted_score = 0.0
    for report in reports:
        if report.reporter_hmac in seen_hmacs:
            continue
        seen_hmacs.add(report.reporter_hmac)
        weighted_score += report.trust_weight
    return len(seen_hmacs), weighted_score`,
    },
    challenges: [
      'Preventing brigading or duplicate-report inflation without collecting sensitive personal data.',
    ],
    decisions: [
      'Used HMAC-protected identifiers and correlation discounting, and framed UI outputs neutrally as "reported" rather than accusatory verdicts.',
    ],
    testingAndResults: [
      'Validated with pytest test suite and FastAPI OpenAPI smoke checks (exact test count pending verification).',
    ],
    screenshots: [],
  },
  {
    id: 'proofpay-ai',
    number: '04',
    slug: 'proofpay-ai',
    title: 'PROOFPAY-AI',
    category: 'Agentic AI',
    categories: ['Agentic AI', 'Artificial Intelligence', 'Software Engineering'],
    status: 'Verified Local Repo',
    featured: true,
    shortDescription:
      'Evidence-driven multi-agent workflow for Indian MSME payment recovery under the MSMED Act, 2006.',
    technologies: [
      'Python',
      'AI Agents',
      'ASI:One',
      'uAgents',
      'ACP',
    ],
    githubUrl: 'https://github.com/Anushreer22/recoverpay',
    verificationRequired: ['Project screenshots'],
    overview:
      'RecoverPay (ProofPay AI) is an AI-powered dispute reconciliation and statutory overdue recovery engine for Indian MSMEs. It audits overdue receivables, verifies 3-way evidentiary documents (PO, GRN/delivery proof, tax invoice), computes Section 16 statutory compound interest, and drafts factual follow-up notices for human review.',
    problem:
      'Micro and Small enterprises lose significant time reconciling mismatched POs, invoices, and delivery proofs and calculating statutory compound interest under the MSMED Act, 2006.',
    motivation:
      'Automate structured 3-way reconciliation and statutory math while enforcing strict legal and safety guardrails (drafts for human review only, never auto-sent).',
    solution:
      'Built a 5-agent Fetch.ai / uAgents system communicating over Agent Chat Protocol (ACP): Orchestrator, Verifier, Fallback, Drafter, and Eligibility/Calculator agents.',
    architecture: {
      subtitle: 'Orchestrator (8000) <-> Verifier (8001) / Fallback (8002) -> Drafter (8003) & Eligibility',
      steps: [
        { id: 'orch', label: 'Orchestrator Agent (:8000)', role: 'Workflow state machine, timeouts & audit trail' },
        { id: 'verif', label: 'Verifier Agent (:8001)', role: '3-way PO / Tax Invoice / GRN reconciliation' },
        { id: 'fall', label: 'Fallback Agent (:8002)', role: 'Lite rule-based reconciliation on timeout' },
        { id: 'elig', label: 'Eligibility & Calculator', role: 'Udyam check + Section 16 3x RBI compound interest' },
        { id: 'draft', label: 'Drafter Agent (:8003)', role: 'Non-extortionate notice drafts with review banner' },
      ],
    },
    individualContribution:
      'Implemented the multi-agent ACP orchestration, 3-way document mismatch detection, Section 16 compound interest calculator, guardrail refusal/sanitization rules, and pytest suite.',
    implementationDetails: [
      'Strict refusal guarantee: routes cases to human review if required statutory rules are unverified.',
      'Drafter guardrail strips threatening language and prepends "DRAFT FOR REVIEW. Not legal advice."',
      'Works completely offline using verified statutory templates, with optional ASI:One (asi1-mini) LLM enhancement.',
    ],
    codeSnippet: {
      filename: 'msmed_calculator.py',
      language: 'python',
      code: `# MSMED Act Section 16 compound interest (3x RBI bank rate, monthly rests)
def calculate_section16_interest(principal, annual_rbi_rate, overdue_days):
    statutory_rate = 3.0 * annual_rbi_rate
    monthly_rate = statutory_rate / 12.0
    months = overdue_days / 30.0
    amount = principal * ((1.0 + monthly_rate) ** months)
    return round(amount - principal, 2)`,
    },
    challenges: [
      'Handling agent timeouts gracefully without silently skipping verification checks.',
      'Preventing LLM-generated drafts from including coercive or legally improper phrasing.',
    ],
    decisions: [
      'Added an explicit Fallback Agent that annotates reports when lite checks are used, plus deterministic regex/guardrail filtering on all drafts.',
    ],
    testingAndResults: [
      '65 automated pytest tests passing across rules, calculation, document matching, failure recovery, and agent integration.',
    ],
    screenshots: [],
  },
  {
    id: 'merchant-agent-os',
    number: '05',
    slug: 'merchant-agent-os',
    title: 'Merchant Agent OS',
    category: 'Agentic AI',
    categories: ['Agentic AI', 'Full Stack Development', 'Software Engineering'],
    status: 'Verified Local Repo',
    featured: false,
    shortDescription:
      'AI-to-AI commerce platform where buyer and merchant agents negotiate through a deterministic policy engine, human approval queue, and hash-chained audit ledger.',
    technologies: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQL',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'AI Agents',
      'REST APIs',
    ],
    githubUrl: 'https://github.com/Anushreer22/merchant-agent-os',
    liveDemoUrl: null,
    verificationRequired: ['Project screenshots'],
    overview:
      'Merchant Agent OS + AI Buyer Simulator treats AI agents as first-class commerce participants. Every discount request, negotiation outcome, and Razorpay test-mode payment passes through a deterministic policy engine, with high-value deals routed to a human approval queue and recorded in a hash-chained audit ledger.',
    problem:
      'Traditional e-commerce APIs lack budget firewalls, deterministic policy enforcement, human escalation paths, and tamper-evident audit logs for autonomous AI-to-AI transactions.',
    motivation:
      'Ensure that when AI buyers and sellers negotiate, the LLM never holds unchecked authority over financial state transitions.',
    solution:
      'Built a FastAPI + SQLAlchemy 2.0 + PostgreSQL 16 backend with 23 API routers, deterministic policy rules, Razorpay Test Mode + HMAC-SHA256 webhook verification, ReportLab PDF invoices, and a React 19 + TypeScript + Recharts dashboard.',
    architecture: {
      subtitle: 'AI Buyer Agent -> Catalog & Negotiation -> Deterministic Policy Engine -> Razorpay / Approval Queue -> Audit Ledger',
      steps: [
        { id: 'buyer', label: 'AI Buyer Agent', role: 'Catalog discovery + budget firewall' },
        { id: 'policy', label: 'Deterministic Policy Engine', role: 'Enforces discount & value rules in code' },
        { id: 'approval', label: 'Human Approval Queue', role: 'Escalates high-value / high-discount deals' },
        { id: 'pay', label: 'Razorpay + Webhooks', role: 'Test-mode orders, HMAC-SHA256 & idempotency' },
        { id: 'ledger', label: 'Hash-Chained Audit Ledger', role: 'Tamper-evident state log + PDF invoices' },
      ],
    },
    individualContribution:
      'Developed the FastAPI backend routers, deterministic policy layer, hash-chained audit ledger, Razorpay webhook idempotency processor, and React + TypeScript analytics dashboard.',
    implementationDetails: [
      '23 modular FastAPI routers with JWT HS256 + bcrypt RBAC (buyer, merchant, admin) and slowapi rate limiting.',
      'Hash-chained audit ledger linking every negotiation and payment state transition.',
      'Automatic ReportLab PDF invoice generation upon captured webhook events.',
    ],
    codeSnippet: {
      filename: 'policy_engine.py',
      language: 'python',
      code: `# Deterministic policy check: LLM never decides financial approval
def evaluate_offer(offer_discount_pct, order_total, max_auto_discount=15.0):
    if offer_discount_pct <= max_auto_discount:
        return PolicyDecision(status="AUTO_APPROVED", requires_human=False)
    return PolicyDecision(status="PENDING_HUMAN_APPROVAL", requires_human=True)`,
    },
    challenges: [
      'Guaranteeing webhook idempotency and preventing duplicate order/invoice creation on retries.',
    ],
    decisions: [
      'Verified HMAC-SHA256 Razorpay webhook signatures and enforced idempotency keys before updating order state and buyer trust scores.',
    ],
    testingAndResults: [
      '12 pytest modules (160+ tests) documented in the repository README.',
    ],
    screenshots: [],
  },
  {
    id: 'x402-research-agent',
    number: '06',
    slug: 'x402-research-agent',
    title: 'x402 Research Agent',
    category: 'Agentic AI',
    categories: ['Agentic AI', 'Full Stack Development', 'Software Engineering', 'Research and Experiments'],
    status: 'Verified GitHub Repo',
    featured: true,
    shortDescription:
      'Autonomous research agent paying per-step for Search, Summarize, and Verify microservices with on-chain USDC micropayments over HTTP 402 on Algorand testnet.',
    technologies: [
      'TypeScript',
      'React',
      'Hono',
      'AI Agents',
      'Algorand',
      'x402',
      'Zod',
      'SSE',
      'REST APIs',
    ],
    githubUrl: 'https://github.com/Anushreer22/x402-research-agent',
    verificationRequired: ['Project screenshots'],
    overview:
      'An autonomous research agent that pays for each step of its pipeline (Search, Summarize, Verify) using on-chain USDC micropayments (ASA 10458941) on Algorand testnet. Every service call is an x402-gated HTTP request negotiated, paid, and settled via the @x402-avm SDK and GoPlausible facilitator.',
    problem:
      'Autonomous agents consuming paid APIs typically rely on static pre-funded API keys without per-request budget ceilings, marketplace price discovery, or human-in-the-loop spend approval.',
    motivation:
      'Demonstrate governed agent-to-service micropayments where each reasoning step negotiates HTTP 402 payment terms, enforces a strict budget firewall, and streams live audit decisions.',
    solution:
      'Built a strict TypeScript Hono orchestrator (:3000) coordinating x402-gated Search (:3001/:3004/:3005), Summarize (:3002), and Verify (:3003) microservices, paired with a React + Vite SSE dashboard and Pera Wallet Connect integration.',
    architecture: {
      subtitle: 'React SSE Dashboard (:5173) <-> Hono Agent (:3000) <-> x402 Services (:3001-3005) -> Algorand USDC',
      steps: [
        { id: 'dash', label: 'React + Vite Dashboard', role: 'SSE live stream, Pera Wallet & approve/reject UI' },
        { id: 'agent', label: 'Hono Agent (:3000)', role: '3-step planner, budgetTracker & marketplace' },
        { id: 'x402', label: 'x402 Client (@x402-avm)', role: 'Handles HTTP 402 terms & USDC signing' },
        { id: 'services', label: 'Paid Microservices', role: 'Search A/B/C, Summarize & Verify (:3001–3005)' },
        { id: 'chain', label: 'Algorand Testnet', role: 'USDC (ASA 10458941) settlement via GoPlausible' },
      ],
    },
    individualContribution:
      'Built the Hono orchestrator (planner, executor, budgetTracker, decisionLog, marketplace, runRegistry), x402-gated Hono microservices, @x402-avm payment flow, and React + TypeScript SSE dashboard with Pera Wallet integration.',
    implementationDetails: [
      'Deterministic 3-step research pipeline (Search $0.01–$0.05 -> Summarize $0.01 -> Verify $0.03/$0.15).',
      'Human-in-the-loop approval gate for steps above $0.10 with a hard ceiling at $1.00.',
      'SSE streaming (/run/stream) emitting run_started, step, decision, pending_approval, and done events.',
      'Zod-validated environment config and Pino structured logging.',
    ],
    codeSnippet: {
      filename: 'x402_pipeline.ts',
      language: 'typescript',
      code: `// Budget & human-approval gate before executing an x402-paid step
if (stepCost > remainingBudget) {
  decisionLog.record(step.name, 'SKIP', 'Insufficient remaining USDC budget');
  return null;
}
if (stepCost > HUMAN_APPROVAL_THRESHOLD) {
  await runRegistry.waitForHumanApproval(runId, step);
}`,
    },
    challenges: [
      'Coordinating asynchronous human approval pauses mid-stream without dropping SSE connections or overspending.',
    ],
    decisions: [
      'Used a dedicated runRegistry state machine with /run/:runId/approve and /reject endpoints and an explicit decisionLog audit trail.',
    ],
    testingAndResults: [
      'Includes a standalone test-client verifying single x402-paid search calls and on-chain Algorand testnet settlement proofs (txId + explorer link).',
    ],
    screenshots: [],
  },
  {
    id: 'civicgraph',
    number: '07',
    slug: 'civicgraph',
    title: 'CivicGraph',
    category: 'Research and Experiments',
    categories: ['Research and Experiments', 'Artificial Intelligence', 'Software Engineering'],
    status: 'Live & Verified',
    featured: true,
    shortDescription:
      'Graph-native municipal intelligence and root-cause tracing platform for Bangalore (BBMP) civic grievances using Neo4j and split real/modeled evidence scoring.',
    technologies: [
      'Python',
      'Neo4j',
      'Streamlit',
      'Graph Modeling',
    ],
    githubUrl: 'https://github.com/Anushreer22/CivicGraph',
    verificationRequired: ['Project screenshots'],
    overview:
      'CivicGraph is a graph-native municipal intelligence and root-cause tracing platform for Bangalore (BBMP) civic grievances. It integrates real BBMP open grievance data (198 canonical wards, 12 issue categories, 2,487 loaded complaints) with a synthetic municipal dependency graph to investigate breakdowns and compute split evidence scores.',
    problem:
      'Municipal complaint dashboards count raw tickets in isolation without tracing downstream infrastructure dependencies (transfer stations, collection routes, delayed work orders) or separating real observations from modeled links.',
    motivation:
      'Built to provide transparent, provenance-labeled civic analytics that explicitly distinguish real BBMP open data from synthetic infrastructure modeling.',
    solution:
      'Designed a Neo4j Aura graph schema (2,773 nodes, 12,042 relationships) paired with a 95-point split Evidence Scoring Engine (up to 40 pts real-data evidence + up to 55 pts modeled-link evidence) deployed on Streamlit.',
    architecture: {
      subtitle: 'BBMP Open Data Layer + Modeled Dependency Layer -> Neo4j Graph -> Split Evidence Engine -> Streamlit',
      steps: [
        { id: 'real', label: 'Real BBMP Data Layer', role: '198 Wards, 12 IssueTypes, 2,487 Complaints, 57 Incidents' },
        { id: 'synth', label: 'Modeled Dependency Chain', role: 'Processing Plant -> Transfer Station -> Route -> WorkOrder' },
        { id: 'neo4j', label: 'Neo4j Aura Graph', role: '2,773 nodes & 12,042 typed relationships' },
        { id: 'score', label: 'Split Evidence Engine', role: '40 pts real-data + 55 pts modeled-link scoring' },
        { id: 'ui', label: 'Streamlit App', role: 'Interactive ward/incident explorer & cascading simulation' },
      ],
    },
    individualContribution:
      'Designed the dual-layer Neo4j graph schema, wrote the Cypher queries and split evidence scoring logic, enforced strict data-provenance labeling, and deployed the interactive Streamlit application.',
    implementationDetails: [
      'Like-for-like comparative analytics (H1 2024 vs H1 2025, Jan 1 – Jun 19) avoiding seasonal bias.',
      'Strict provenance wording: modeled links use "is associated with" or "may contribute to" rather than causal claims.',
      'Stable deterministic Incident IDs (INC-<WardName>-<IssueSlug>).',
    ],
    codeSnippet: null,
    challenges: [
      'Operating within Neo4j Aura Free tier limits while loading 2,487 complaints across top 8 wards without sampling caps.',
    ],
    decisions: [
      'Split the evidence score into Real-Data Evidence (40 pts) and Modeled-Link Evidence (55 pts) so reviewers can inspect real vs synthetic signals independently.',
    ],
    testingAndResults: [
      'Deployed on Streamlit with 2,773 graph nodes and 12,042 relationships.',
    ],
    screenshots: [],
  },
  {
    id: 'all-india-villages-api',
    number: '08',
    slug: 'all-india-villages-api',
    title: 'All India Villages API',
    category: 'Full Stack Development',
    categories: ['Full Stack Development', 'Software Engineering'],
    status: 'Verified Local Repo',
    featured: false,
    shortDescription:
      'REST API & SaaS platform serving 457,054 normalized Indian village records with API-key authentication, hierarchical lookup, and autocomplete.',
    technologies: [
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Prisma',
      'React',
      'Tailwind CSS',
      'REST APIs',
      'SQL',
    ],
    githubUrl: 'https://github.com/Anushreer22/all-india-villages-api1',
    verificationRequired: ['Project screenshots'],
    overview:
      'A full-stack REST API platform providing standardized geographical data for 457,054 villages across all Indian states and union territories, built for fast dropdowns, hierarchical location lookup, and autocomplete.',
    problem:
      'Applications needing Indian rural address hierarchies often rely on fragmented CSVs or unstandardized datasets without indexed search or API-key access control.',
    motivation:
      'Provide a clean, normalized PostgreSQL + Prisma backend with hierarchical endpoints (State -> District -> Sub-District -> Village) and debounced React search.',
    solution:
      'Normalized 457,054 village records into PostgreSQL via Prisma ORM, exposed x-api-key protected Express.js endpoints (/v1/states, /v1/search, /v1/autocomplete), and built a React + Tailwind CSS explorer.',
    architecture: {
      subtitle: 'React + Tailwind Client -> Express.js API (x-api-key) -> Prisma ORM -> PostgreSQL (NeonDB)',
      steps: [
        { id: 'client', label: 'React + Tailwind UI', role: 'Debounced search, autocomplete & client dashboard' },
        { id: 'auth', label: 'Express API Key Gate', role: 'x-api-key validation & tiered route protection' },
        { id: 'routes', label: 'Hierarchical REST API', role: '/v1/states, /districts, /subdistricts, /search' },
        { id: 'db', label: 'Prisma + PostgreSQL', role: '457,054 normalized village records' },
      ],
    },
    individualContribution:
      'Normalized the 457,054-record dataset into PostgreSQL with Prisma, implemented Express.js REST endpoints with x-api-key authentication, and built the React + Tailwind CSS frontend.',
    implementationDetails: [
      'Hierarchical lookup endpoints from State -> District -> Sub-District -> paginated Villages.',
      'Debounced type-ahead /v1/autocomplete and /v1/search endpoints (minimum 2 characters).',
      'Public /ping health endpoint alongside x-api-key protected /v1/* routes.',
    ],
    codeSnippet: null,
    challenges: [
      'Indexing and querying 457,054 geographical records with low latency for interactive autocomplete.',
    ],
    decisions: [
      'Normalized geographical tiers in PostgreSQL using Prisma ORM and added debounced queries on the React client.',
    ],
    testingAndResults: [
      'Verified 457,054 normalized village records imported across Indian states and union territories (as documented in README).',
    ],
    screenshots: [],
  },
];
