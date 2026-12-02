import { Fragment } from 'react';
import { Link } from 'react-router-dom';

function isSafeUrl(url) {
  if (!url || typeof url !== 'string') return false;
  if (url.startsWith('/')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function renderInline(text) {
  // Split by **bold**, `code`, and [label](url)
  const parts = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={match.index} className="font-semibold text-[#F2F5F4]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={match.index}
          className="font-mono text-[12px] px-1.5 py-0.5 rounded bg-[#090D12] border border-[#26332F] text-[#5CE0AD]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('[')) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch && isSafeUrl(linkMatch[2])) {
        const [, label, href] = linkMatch;
        if (href.startsWith('/')) {
          parts.push(
            <Link key={match.index} to={href} className="text-[#5CE0AD] underline hover:text-[#F2F5F4]">
              {label}
            </Link>
          );
        } else {
          parts.push(
            <a
              key={match.index}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="text-[#5CE0AD] underline hover:text-[#F2F5F4]"
            >
              {label}
            </a>
          );
        }
      } else {
        parts.push(token);
      }
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.map((part, idx) => <Fragment key={idx}>{part}</Fragment>);
}

export default function SafeMarkdown({ content }) {
  if (!content) return null;

  const blocks = String(content).split(/\n\n+/);

  return (
    <div className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-[#A6B6B0]">
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n').filter((l) => l.trim().length > 0);
        const isBulletList = lines.length > 0 && lines.every((l) => /^[-*•]\s+/.test(l.trim()));

        if (isBulletList) {
          return (
            <ul key={bIdx} className="space-y-1.5 pl-1">
              {lines.map((line, lIdx) => (
                <li key={lIdx} className="flex items-start gap-2">
                  <span className="text-[#5CE0AD] mt-0.5">›</span>
                  <span>{renderInline(line.trim().replace(/^[-*•]\s+/, ''))}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={bIdx} className="whitespace-pre-line">
            {renderInline(block)}
          </p>
        );
      })}
    </div>
  );
}
