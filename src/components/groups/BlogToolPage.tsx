import React from 'react';
import { ToolPageShell } from '../ToolPageShell';
import { BLOG_GROUP_PAGES } from '../../data/groups/blogPages';

/** Blog index and guide articles (no interactive tool). Lazy route group. */
export const BlogToolPage: React.FC<{ slug: string }> = ({ slug }) => {
  const entry = BLOG_GROUP_PAGES[slug];
  return <ToolPageShell entry={entry} slug={slug} />;
};
