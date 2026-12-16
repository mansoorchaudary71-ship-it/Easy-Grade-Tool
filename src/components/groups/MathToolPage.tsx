import React from 'react';
import { ToolPageShell } from '../ToolPageShell';
import { MATH_GROUP_PAGES } from '../../data/groups/mathPages';
import { GcfTool, PythagoreanTool, MeanMedianModeTool } from '../tools/MathTools';
import { MathHero } from '../MathHero';
const TOOLS: Record<string, React.ComponentType> = {
  'gcf-calculator': GcfTool,
  'pythagorean-theorem-calculator': PythagoreanTool,
  'mean-median-mode-calculator': MeanMedianModeTool,
};
export const MathToolPage: React.FC<{ slug: string }> = ({ slug }) => {
  const Tool = TOOLS[slug];
  const entry = MATH_GROUP_PAGES[slug];
  return (
    <ToolPageShell
      entry={entry}
      slug={slug}
      tool={Tool ? <Tool /> : undefined}
      hero={<MathHero slug={slug} badge={entry.badge ?? 'Math tools'} title={entry.h1} description={entry.intro} />}
    />
  );
};
