import { projects } from './projects';
import { openSourcePrograms } from './experience';
import { profile } from './profile';

const GRAPH_TECH_LIST = [
  { id: 'tech-python', name: 'Python', desc: 'Primary language for FastAPI backends, AST parsing, ML, and AI agents.' },
  { id: 'tech-java', name: 'Java', desc: 'Used in JPMorgan virtual experience (Spring, Kafka, REST APIs) and DSA.' },
  { id: 'tech-javascript', name: 'JavaScript', desc: 'Core web runtime powering React, Vite, and Express.js services.' },
  { id: 'tech-typescript', name: 'TypeScript', desc: 'Type-safe React frontends across Community Scam Map, RecallOps-AI, and Merchant Agent OS.' },
  { id: 'tech-react', name: 'React', desc: 'Component architecture for ANUSHREE.OS and full-stack project interfaces.' },
  { id: 'tech-fastapi', name: 'FastAPI', desc: 'High-performance Python REST APIs with Pydantic validation and OpenAPI docs.' },
  { id: 'tech-postgresql', name: 'PostgreSQL', desc: 'Relational persistence with SQLAlchemy and Prisma ORM across full-stack systems.' },
  { id: 'tech-ml', name: 'Machine Learning', desc: 'Custom PyTorch Transformer encoders, TF-IDF vectorization, and applied ML pipelines.' },
  { id: 'tech-rag', name: 'RAG', desc: 'Evidence-grounded code & incident retrieval pipelines with anti-hallucination gates.' },
  { id: 'tech-agents', name: 'AI Agents', desc: 'Multi-agent workflows using uAgents, ACP, ASI:One, and deterministic policy engines.' },
  { id: 'tech-vector', name: 'Vector Search', desc: 'Dense embeddings, cosine similarity k-NN, and hybrid BM25 + RRF ranking.' },
];

function buildEngineeringGraph() {
  const nodes = [];
  const links = [];

  // 1. Central Node
  const centerNode = {
    id: 'anushree',
    name: 'ANUSHREE',
    category: 'core',
    description: `${profile.role} · ${profile.institution} (${profile.cgpa})`,
    relatedIds: [],
    destinationUrl: '/recruiter',
  };
  nodes.push(centerNode);

  // 2. Technology Nodes
  GRAPH_TECH_LIST.forEach((tech) => {
    nodes.push({
      id: tech.id,
      name: tech.name,
      category: 'technology',
      description: tech.desc,
      relatedIds: ['anushree'],
      destinationUrl: null,
    });
    centerNode.relatedIds.push(tech.id);
    links.push({ source: 'anushree', target: tech.id, type: 'core-tech' });
  });

  // 3. Project Nodes (reusing Phase 2 structured projects)
  projects.forEach((proj) => {
    const projNodeId = `proj-${proj.slug}`;
    const relatedTechIds = [];

    GRAPH_TECH_LIST.forEach((tech) => {
      const techLower = tech.name.toLowerCase();
      const matched = proj.technologies.some((pt) => {
        const ptl = pt.toLowerCase();
        return ptl === techLower || ptl.includes(techLower) || techLower.includes(ptl);
      });
      if (matched) {
        relatedTechIds.push(tech.id);
        links.push({ source: tech.id, target: projNodeId, type: 'tech-project' });
        const techNode = nodes.find((n) => n.id === tech.id);
        if (techNode) techNode.relatedIds.push(projNodeId);
      }
    });

    nodes.push({
      id: projNodeId,
      name: proj.title,
      category: 'project',
      description: proj.shortDescription,
      relatedIds: relatedTechIds.length > 0 ? relatedTechIds : ['anushree'],
      destinationUrl: `/projects/${proj.slug}`,
      status: proj.status,
    });

    if (relatedTechIds.length === 0) {
      links.push({ source: 'anushree', target: projNodeId, type: 'core-project' });
    }
  });

  // 4. Open-Source Contribution Nodes (reusing experience.js)
  openSourcePrograms.forEach((prog, idx) => {
    const contribId = `contrib-${idx}`;
    nodes.push({
      id: contribId,
      name: prog.name,
      category: 'contribution',
      description: `${prog.status} — ${prog.detail}`,
      relatedIds: ['anushree', 'tech-python', 'tech-react', 'tech-typescript'],
      destinationUrl: '/opensource',
    });
    centerNode.relatedIds.push(contribId);
    links.push({ source: 'anushree', target: contribId, type: 'core-contrib' });
    links.push({ source: 'tech-react', target: contribId, type: 'tech-contrib' });
    links.push({ source: 'tech-python', target: contribId, type: 'tech-contrib' });
  });

  return { nodes, links };
}

export const engineeringGraphData = buildEngineeringGraph();
