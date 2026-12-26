import React from 'react';
import { ToolPageShell } from '../ToolPageShell';
import { BLOG_GROUP_PAGES } from '../../data/groups/blogPages';
import { SchoologySimulator } from '../tools/SchoologySimulator';

/** Blog index and guide articles. The Schoology guide carries an interactive simulator. Lazy route group. */
export const BlogToolPage: React.FC<{ slug: string }> = ({ slug }) => {
  const entry = BLOG_GROUP_PAGES[slug];
  const tool = slug === 'blog/how-to-calculate-grades-in-schoology' ? <SchoologySimulator /> : undefined;
  return <ToolPageShell entry={entry} slug={slug} tool={tool} />;
};
