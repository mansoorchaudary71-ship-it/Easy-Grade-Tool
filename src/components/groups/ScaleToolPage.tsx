import React from 'react';
import { ToolPageShell } from '../ToolPageShell';
import { SCALE_GROUP_PAGES } from '../../data/groups/scalePages';
import { AverageGradeTool } from '../tools/AverageGradeTool';
import { GradingScaleIndexTool } from '../tools/GradingScaleIndexTool';
import { QuestionCountChartTool } from '../tools/QuestionCountChartTool';

/** Grading-scale index, per-size charts and average grade. Lazy route group. */
const TOOLS: Record<string, React.ComponentType> = {
  'average-grade-calculator': AverageGradeTool,
  'grading-scale': GradingScaleIndexTool,
};

export const ScaleToolPage: React.FC<{ slug: string }> = ({ slug }) => {
  const entry = SCALE_GROUP_PAGES[slug];
  const Tool = TOOLS[slug];
  return (
    <ToolPageShell
      entry={entry}
      slug={slug}
      tool={
        entry.questions ? (
          <QuestionCountChartTool questions={entry.questions} />
        ) : Tool ? (
          <Tool />
        ) : undefined
      }
    />
  );
};
