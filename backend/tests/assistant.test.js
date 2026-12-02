import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { retrievePortfolioContext } from '../src/services/retrieval.service.js';

describe('ASK ANUSHREE Retrieval & Grounded Assistant (/api/assistant/chat)', () => {
  it('retrieves relevant docs for project, skill, and open-source queries', () => {
    const projDocs = retrievePortfolioContext('Explain the GitHub Knowledge Assistant project');
    expect(projDocs.length).toBeGreaterThan(0);
    expect(projDocs[0].id).toBe('proj-github-knowledge-assistant');

    const osDocs = retrievePortfolioContext('What has she contributed to open source?');
    expect(osDocs.some((d) => d.id === 'exp-gssoc')).toBe(true);

    const skillDocs = retrievePortfolioContext('What are her strongest technical skills?');
    expect(skillDocs.some((d) => d.id === 'skills-summary')).toBe(true);
  });

  it('returns empty retrieval for unrelated or non-existent topics without hallucinating', () => {
    const emptyDocs = retrievePortfolioContext('What quantum computing patents did she file at NASA in 1995?');
    expect(emptyDocs).toEqual([]);
  });

  it('POST /api/assistant/chat (non-streaming) returns grounded answer and real sources', async () => {
    const res = await request(app)
      .post('/api/assistant/chat')
      .send({
        message: 'What AI agent projects has she built?',
        stream: false,
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.sources.length).toBeGreaterThan(0);
    expect(res.body.data.answer).toMatch(/RecallOps-AI|PROOFPAY-AI|Merchant Agent OS/i);
  });

  it('POST /api/assistant/chat refuses to invent achievements for missing information', async () => {
    const res = await request(app)
      .post('/api/assistant/chat')
      .send({
        message: 'Tell me about her PhD thesis on Mars rover nuclear propulsion.',
        stream: false,
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.sources).toEqual([]);
    expect(res.body.data.provider).toBe('grounded-refusal');
    expect(res.body.data.answer).toContain("don't have verified information");
  });

  it('POST /api/assistant/chat streams SSE delta, sources, and done events', async () => {
    const res = await request(app)
      .post('/api/assistant/chat')
      .send({
        message: 'Tell me about Anushree',
        stream: true,
      });

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toContain('text/event-stream');
    expect(res.text).toContain('"type":"delta"');
    expect(res.text).toContain('"type":"sources"');
    expect(res.text).toContain('"type":"done"');
  });

  it('POST /api/assistant/chat rejects invalid empty input with 400', async () => {
    const res = await request(app)
      .post('/api/assistant/chat')
      .send({ message: 'a' });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });
});
