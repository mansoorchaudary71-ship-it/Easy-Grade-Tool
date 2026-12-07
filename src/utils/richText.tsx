import React from 'react';
import { Link } from '../components/SlashLink';

/**
 * Minimal inline-link renderer for data-file prose.
 *
 * Section paragraphs are plain strings, so a link written as
 * `[anchor text](/path/)` renders literally unless something parses it.
 * This splits on that one pattern only: an internal path becomes the
 * site's <Link> (trailing-slash canonical URL), an absolute URL becomes
 * a plain <a>. Text without the pattern passes through unchanged, so
 * existing content renders exactly as before.
 */
export function renderRichText(text: string): React.ReactNode {
  const parts = text.split(/\[([^\]]+)\]\(([^)]+)\)/g);
  return parts.map((part, i) => {
    if (i % 3 === 1) {
      const url = parts[i + 1];
      const key = `rt-${i}`;
      if (url.startsWith('/')) {
        return (
          <Link key={key} to={url} className="underline">
            {part}
          </Link>
        );
      }
      return (
        <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="underline">
          {part}
        </a>
      );
    }
    if (i % 3 === 2) return null; // URL part, consumed by the link above
    return part;
  });
}
