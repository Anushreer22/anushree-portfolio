export const EXPERIMENT_CATEGORIES = [
  'AI EXPERIMENTS',
  'RETRIEVAL SYSTEMS',
  'AI AGENTS',
  'BACKEND ENGINEERING',
  'MACHINE LEARNING',
];

export const experiments = [
  {
    id: 'bm25-vs-dense-retrieval',
    title: 'BM25 vs Dense Retrieval',
    category: 'RETRIEVAL SYSTEMS',
    status: 'planned',
    objective:
      'Compare lexical BM25 matching against dense embedding retrieval on source code queries containing exact identifiers vs natural-language intent.',
    hypothesis:
      'BM25 will outperform dense retrieval on exact symbol/function-name lookups, while dense embeddings will perform better on conceptual natural-language queries.',
    methodology:
      'Evaluate both retrievers independently over AST-parsed function chunks from GitHub Knowledge Assistant using Recall@5, Recall@10, and MRR.',
    tools: ['Python', 'BM25', 'PyTorch CodeEncoder', 'Tree-sitter AST'],
    dataset: 'Curated code-QA benchmark across indexed Python/TypeScript repositories (Pending benchmark run).',
    results: 'Planned Experiment — benchmark metrics will be published here after controlled evaluation.',
    metrics: ['Recall@5 (Pending)', 'Recall@10 (Pending)', 'MRR (Pending)'],
    conclusion: 'Pending formal benchmark execution.',
    githubUrl: 'https://github.com/Anushreer22/GitHub-Knowledge-Assistant',
  },
  {
    id: 'hybrid-retrieval-evaluation',
    title: 'Hybrid Retrieval Evaluation',
    category: 'RETRIEVAL SYSTEMS',
    status: 'planned',
    objective:
      'Measure retrieval quality gains from combining BM25 and dense retrieval via Reciprocal Rank Fusion (RRF, k=60) plus exact symbol disambiguation.',
    hypothesis:
      'RRF fusion with a deterministic +10.0 exact-definition boost will improve top-1 definition precision and reduce test-mock false positives.',
    methodology:
      'Run ablation comparisons across BM25-only, Dense-only, RRF(k=60), and RRF + Symbol Disambiguation on identical query sets.',
    tools: ['Python', 'Reciprocal Rank Fusion', 'AST Symbol Graph', 'pytest'],
    dataset: 'Repository query evaluation suite (Pending benchmark run).',
    results: 'Planned Experiment — ablation numbers will be added once logged.',
    metrics: ['Top-1 Definition Accuracy (Pending)', 'MRR (Pending)'],
    conclusion: 'Pending ablation run.',
    githubUrl: 'https://github.com/Anushreer22/GitHub-Knowledge-Assistant',
  },
  {
    id: 'persistent-vs-stateless-ai-memory',
    title: 'Persistent vs Stateless AI Memory',
    category: 'AI AGENTS',
    status: 'planned',
    objective:
      'Evaluate root-cause triage consistency when an SRE agent uses persistent episodic memory (SQLAlchemy + TF-IDF k-NN rehydration) vs stateless single-turn prompting.',
    hypothesis:
      'Persistent verified episodic memory will improve recurring-incident resolution recall without introducing unverified hallucinated steps.',
    methodology:
      'Replay recurring simulated incident scenarios across server restarts and compare resolution citation accuracy with and without episodic rehydration.',
    tools: ['Python', 'FastAPI', 'SQLAlchemy', 'TF-IDF k-NN', 'RecallOps-AI'],
    dataset: 'Simulated PagerDuty / Alertmanager incident scenarios (Pending evaluation).',
    results: 'Planned Experiment — functional persistence is verified by 125 automated tests; comparative accuracy metrics pending.',
    metrics: ['Citation Grounding Rate (Pending)', 'Rehydration Latency (Pending)'],
    conclusion: 'Pending controlled evaluation.',
    githubUrl: 'https://github.com/Anushreer22/RecallOps-AI',
  },
  {
    id: 'ai-agent-tool-calling',
    title: 'AI Agent Tool Calling',
    category: 'AI AGENTS',
    status: 'planned',
    objective:
      'Test reliability, timeout recovery, and guardrail enforcement in multi-agent tool calling and Agent Chat Protocol (ACP) message passing.',
    hypothesis:
      'Pairing ACP agent timeouts with a deterministic Fallback Agent and output guardrail filter prevents silent verification skips.',
    methodology:
      'Inject simulated worker timeouts and malformed outputs into the PROOFPAY-AI Orchestrator -> Verifier/Fallback -> Drafter pipeline.',
    tools: ['Python', 'uAgents', 'ACP', 'ASI:One', 'pytest'],
    dataset: 'MSME dispute case fixtures (case1_clean, case2_po_mismatch).',
    results: 'Planned Experiment — 65 functional pytest cases pass; formal latency/reliability benchmark table pending.',
    metrics: ['Fallback Recovery Rate (Pending)', 'Guardrail Filter Pass Rate (Pending)'],
    conclusion: 'Pending quantitative benchmark.',
    githubUrl: 'https://github.com/Anushreer22/recoverpay',
  },
  {
    id: 'api-performance-benchmarking',
    title: 'API Performance Benchmarking',
    category: 'BACKEND ENGINEERING',
    status: 'planned',
    objective:
      'Benchmark p50/p95/p99 latency and throughput of hierarchical lookup and autocomplete queries over 457,054 normalized PostgreSQL village records.',
    hypothesis:
      'Composite PostgreSQL indexes with Prisma ORM and debounced client requests will keep autocomplete queries predictable under concurrent load.',
    methodology:
      'Run reproducible load tests against /v1/search and /v1/autocomplete with varying concurrency and query prefix lengths.',
    tools: ['Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM'],
    dataset: '457,054 normalized Indian village records.',
    results: 'Planned Experiment — formal load-test histograms will be published after k6/autocannon run.',
    metrics: ['p95 Latency (Pending)', 'Requests/sec (Pending)'],
    conclusion: 'Pending load-test execution.',
    githubUrl: 'https://github.com/Anushreer22/all-india-villages-api1',
  },
  {
    id: 'ml-model-comparison',
    title: 'Machine Learning Model Comparison',
    category: 'MACHINE LEARNING',
    status: 'planned',
    objective:
      'Compare baseline classical ML models against custom neural encoders on structured classification and domain retrieval tasks.',
    hypothesis:
      'Task-specific feature engineering and lightweight neural architectures will offer strong accuracy-to-latency tradeoffs over heavy general models.',
    methodology:
      'Train and evaluate candidate models under identical train/validation splits, tracking macro-F1, ROC-AUC, and inference time.',
    tools: ['Python', 'PyTorch', 'scikit-learn'],
    dataset: 'Structured experimental datasets (Pending formal split publication).',
    results: 'Planned Experiment — reproducible evaluation tables will be added upon completion.',
    metrics: ['Macro-F1 (Pending)', 'Inference Latency (Pending)'],
    conclusion: 'Pending experiment completion.',
    githubUrl: null,
  },
];
