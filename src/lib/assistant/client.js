import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { experience } from '../../data/experience';
import { skillCategories } from '../../data/skills';
import { openSourceAchievements } from '../../data/contributions';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

function buildLocalPortfolioDocs() {
  const docs = [
    {
      id: 'profile',
      title: 'Anushree R — Profile & Education',
      content: `${profile.name} is a ${profile.degree} student at ${profile.institution} (Class of ${profile.graduationYear}, CGPA ${profile.cgpa}). ${profile.recruiterIntro}`,
      tags: ['anushree', 'about', 'profile', 'nmit', 'education', 'sde', 'internship', 'suitable'],
      label: 'Recruiter Profile',
      url: '/recruiter',
    },
    {
      id: 'skills',
      title: 'Technical Skills',
      content: skillCategories.map((c) => `${c.title}: ${c.items.join(', ')}`).join(' | '),
      tags: ['skills', 'strongest', 'python', 'java', 'sql', 'react', 'typescript', 'fastapi', 'postgresql', 'rag', 'ai agents', 'ml'],
      label: 'Technical Skills',
      url: '/recruiter#recruiter-skills',
    },
    {
      id: 'opensource',
      title: 'Open-Source Contributions',
      content: openSourceAchievements.map((a) => `${a.organization} (${a.badge}): ${a.summary}`).join(' '),
      tags: ['open source', 'gssoc', 'prs', 'pull requests', 'contributions', 'github'],
      label: 'Open-Source Command Center',
      url: '/opensource',
    },
    {
      id: 'experience',
      title: 'Experience & Internships',
      content: experience.map((e) => `${e.role} at ${e.company} (${e.date}): ${e.description}`).join(' '),
      tags: ['experience', 'internship', 'infosys', 'jpmorgan', 'sde'],
      label: 'Experience Timeline',
      url: '/recruiter#recruiter-experience',
    },
    ...projects.map((p) => ({
      id: `proj-${p.slug}`,
      title: p.title,
      content: `${p.shortDescription} Stack: ${p.technologies.join(', ')}. ${p.overview}`,
      tags: [
        p.title.toLowerCase(),
        p.category.toLowerCase(),
        ...p.technologies.map((t) => t.toLowerCase()),
        'project',
        'backend',
        'ai agents',
      ],
      label: `Case Study: ${p.title}`,
      url: `/projects/${p.slug}`,
    })),
  ];
  return docs;
}

function localGroundedFallback(query) {
  const q = query.toLowerCase();
  const docs = buildLocalPortfolioDocs();

  const scored = docs
    .map((doc) => {
      let score = 0;
      if (q.includes(doc.title.toLowerCase())) score += 10;
      doc.tags.forEach((tag) => {
        if (q.includes(tag)) score += 3;
      });
      const words = q.split(/\s+/).filter((w) => w.length > 2);
      words.forEach((w) => {
        if (doc.content.toLowerCase().includes(w)) score += 1;
      });
      return { ...doc, score };
    })
    .filter((d) => d.score >= 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  if (scored.length === 0) {
    return {
      answer:
        "I don't have verified information about that in Anushree's portfolio. Please ask about her projects, skills, open-source contributions, or education.",
      sources: [],
      provider: 'client-grounded-refusal',
    };
  }

  return {
    answer:
      `Here is what is documented in Anushree's portfolio:\n\n` +
      scored.map((d) => `- **${d.title}**: ${d.content}`).join('\n\n'),
    sources: scored.map((d) => ({ id: d.id, title: d.title, label: d.label, url: d.url })),
    provider: 'client-grounded-fallback',
  };
}

export async function streamAssistantChat(message, { onDelta, onSources, signal } = {}) {
  const endpoint = `${API_BASE_URL}/api/assistant/chat`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, stream: true }),
      signal,
    });

    if (response.status === 429) {
      const errJson = await response.json().catch(() => ({}));
      throw new Error(errJson.error || 'Too many requests. Please wait a moment before asking again.');
    }

    if (!response.ok) {
      const errJson = await response.json().catch(() => ({}));
      throw new Error(errJson.error || `Assistant API error (${response.status})`);
    }

    if (!response.body) {
      throw new Error('Streaming response body unavailable');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const events = buffer.split('\n\n');
      buffer = events.pop() || '';

      for (const rawEvent of events) {
        const line = rawEvent.trim();
        if (!line.startsWith('data:')) continue;
        const jsonStr = line.slice(5).trim();
        if (!jsonStr) continue;

        try {
          const parsed = JSON.parse(jsonStr);
          if (parsed.type === 'delta' && parsed.text) {
            onDelta?.(parsed.text);
          } else if (parsed.type === 'sources') {
            onSources?.(parsed.sources || [], parsed.provider || 'backend');
          } else if (parsed.type === 'error') {
            throw new Error(parsed.error || 'Stream error');
          }
        } catch (parseErr) {
          if (parseErr.message === 'Stream error') throw parseErr;
        }
      }
    }
    return;
  } catch (err) {
    // Abort or rate-limit errors should surface directly
    if (err.name === 'AbortError' || err.message.includes('Too many')) {
      throw err;
    }

    // Graceful client-side grounded fallback when backend is not running locally
    const fallback = localGroundedFallback(message);
    const chunks = fallback.answer.split(/(\s+)/);
    for (let i = 0; i < chunks.length; i += 4) {
      if (signal?.aborted) return;
      onDelta?.(chunks.slice(i, i + 4).join(''));
      await new Promise((r) => setTimeout(r, 10));
    }
    onSources?.(fallback.sources, fallback.provider);
  }
}
