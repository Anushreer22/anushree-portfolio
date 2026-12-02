import { KNOWLEDGE_BASE } from '../data/knowledgeBase.js';

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'as',
  'and', 'or', 'but', 'if', 'about', 'what', 'which', 'who', 'how',
  'tell', 'me', 'her', 'she', 'does', 'do', 'has', 'have', 'can', 'you',
]);

export function tokenize(text) {
  if (!text) return [];
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9_+.#/-]+/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function buildCharNgrams(tokens, n = 3) {
  const grams = [];
  for (const tok of tokens) {
    grams.push(tok);
    if (tok.length >= n) {
      for (let i = 0; i <= tok.length - n; i++) {
        grams.push(tok.slice(i, i + n));
      }
    }
  }
  return grams;
}

// Precompute corpus statistics for BM25 and TF-IDF cosine similarity
const docs = KNOWLEDGE_BASE.map((doc) => {
  const fullText = `${doc.title} ${doc.tags.join(' ')} ${doc.content}`;
  const tokens = tokenize(fullText);
  const ngrams = buildCharNgrams(tokens);

  const tf = new Map();
  tokens.forEach((t) => tf.set(t, (tf.get(t) || 0) + 1));

  const ngramTf = new Map();
  ngrams.forEach((g) => ngramTf.set(g, (ngramTf.get(g) || 0) + 1));

  return {
    ...doc,
    tokens,
    length: tokens.length,
    tf,
    ngramTf,
  };
});

const avgDocLen = docs.reduce((acc, d) => acc + d.length, 0) / Math.max(1, docs.length);
const dfMap = new Map();
docs.forEach((d) => {
  const unique = new Set(d.tokens);
  unique.forEach((t) => dfMap.set(t, (dfMap.get(t) || 0) + 1));
});

const ngramDfMap = new Map();
docs.forEach((d) => {
  const unique = new Set(d.ngramTf.keys());
  unique.forEach((g) => ngramDfMap.set(g, (ngramDfMap.get(g) || 0) + 1));
});

function bm25Score(queryTokens, doc, k1 = 1.5, b = 0.75) {
  let score = 0;
  const N = docs.length;
  for (const q of queryTokens) {
    const tf = doc.tf.get(q) || 0;
    if (tf === 0) continue;
    const df = dfMap.get(q) || 0;
    const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
    const denom = tf + k1 * (1 - b + b * (doc.length / avgDocLen));
    score += idf * ((tf * (k1 + 1)) / denom);
  }
  return score;
}

function vectorCosineScore(queryTokens, doc) {
  const queryNgrams = buildCharNgrams(queryTokens);
  if (queryNgrams.length === 0) return 0;

  const qTf = new Map();
  queryNgrams.forEach((g) => qTf.set(g, (qTf.get(g) || 0) + 1));

  const N = docs.length;
  let dot = 0;
  let qNormSq = 0;
  let dNormSq = 0;

  qTf.forEach((count, g) => {
    const idf = Math.log(1 + N / (1 + (ngramDfMap.get(g) || 0)));
    const qWeight = count * idf;
    qNormSq += qWeight * qWeight;
    const dCount = doc.ngramTf.get(g) || 0;
    if (dCount > 0) {
      const dWeight = dCount * idf;
      dot += qWeight * dWeight;
    }
  });

  doc.ngramTf.forEach((count, g) => {
    const idf = Math.log(1 + N / (1 + (ngramDfMap.get(g) || 0)));
    const dWeight = count * idf;
    dNormSq += dWeight * dWeight;
  });

  if (qNormSq === 0 || dNormSq === 0) return 0;
  return dot / (Math.sqrt(qNormSq) * Math.sqrt(dNormSq));
}

/**
 * Hybrid retrieval combining BM25 lexical matching + TF-IDF n-gram cosine similarity
 * via Reciprocal Rank Fusion (RRF, k=60) + exact tag/title boost.
 */
export function retrievePortfolioContext(query, { topK = 4 } = {}) {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) {
    return [];
  }

  const queryLower = query.toLowerCase();

  const bm25Ranked = docs
    .map((doc) => ({ id: doc.id, score: bm25Score(queryTokens, doc) }))
    .sort((a, b) => b.score - a.score);

  const vecRanked = docs
    .map((doc) => ({ id: doc.id, score: vectorCosineScore(queryTokens, doc) }))
    .sort((a, b) => b.score - a.score);

  // Check if there is any meaningful lexical or semantic overlap
  const maxBm25 = bm25Ranked[0]?.score || 0;
  const maxVec = vecRanked[0]?.score || 0;

  // Reject completely off-topic queries (no meaningful overlap)
  if (maxBm25 < 0.45 && maxVec < 0.08) {
    return [];
  }

  const rrfScores = new Map();
  const k = 60;

  bm25Ranked.forEach((item, idx) => {
    if (item.score > 0) {
      rrfScores.set(item.id, (rrfScores.get(item.id) || 0) + 1 / (k + idx + 1));
    }
  });

  vecRanked.forEach((item, idx) => {
    if (item.score > 0.03) {
      rrfScores.set(item.id, (rrfScores.get(item.id) || 0) + 1 / (k + idx + 1));
    }
  });

  // Exact entity/title/tag boost
  const results = docs
    .map((doc) => {
      let score = rrfScores.get(doc.id) || 0;
      if (queryLower.includes(doc.title.toLowerCase())) {
        score += 0.15;
      }
      const tagMatches = doc.tags.filter((t) => queryLower.includes(t)).length;
      score += tagMatches * 0.025;

      return {
        ...doc,
        score,
        bm25: bm25Ranked.find((b) => b.id === doc.id)?.score || 0,
        cosine: vecRanked.find((v) => v.id === doc.id)?.score || 0,
      };
    })
    .filter((d) => d.score > 0 && (d.bm25 > 0.25 || d.cosine > 0.06))
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  return results;
}
