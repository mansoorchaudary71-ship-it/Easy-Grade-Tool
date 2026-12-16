import React from 'react';
import { ToolPageShell } from '../ToolPageShell';
import { MATH_GROUP_PAGES } from '../../data/groups/mathPages';
import { GcfTool, PythagoreanTool, MeanMedianModeTool } from '../tools/MathTools';
const TOOLS: Record<string, React.ComponentType> = {
  'gcf-calculator': GcfTool,
  'pythagorean-theorem-calculator': PythagoreanTool,
  'mean-median-mode-calculator': MeanMedianModeTool,
};
export const MathToolPage: React.FC<{ slug: string }> = ({ slug }) => {
  const Tool = TOOLS[slug];
  return <ToolPageShell entry={MATH_GROUP_PAGES[slug]} slug={slug} tool={Tool ? <Tool /> : undefined} />;
};
