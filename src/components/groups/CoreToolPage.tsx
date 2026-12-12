import React from 'react';
import { ToolPageShell } from '../ToolPageShell';
import { CORE_GROUP_PAGES } from '../../data/groups/corePages';
import { TestGradeTool } from '../tools/TestGradeTool';
import { GradeCurveTool } from '../tools/GradeCurveTool';
import { LetterGradeTool } from '../tools/LetterGradeTool';
import { ToolContentGuide } from '../ToolContentGuide';
import type { ToolGuideKey } from '../../data/toolGuideContent';

/** Core calculator pages with their long-form guides. Lazy route group. */
const TOOLS: Record<string, React.ComponentType> = {
  'test-grade-calculator': TestGradeTool,
  'grade-curve-calculator': GradeCurveTool,
  'letter-grade-calculator': LetterGradeTool,
};

/** Pages that have a long-form guide. Generated pages carry their own sections instead. */
const GUIDES: Record<string, ToolGuideKey> = {
  'test-grade-calculator': 'test-grade',
  'grade-curve-calculator': 'grade-curve',
  'letter-grade-calculator': 'letter-grade',
};

export const CoreToolPage: React.FC<{ slug: string }> = ({ slug }) => {
  const entry = CORE_GROUP_PAGES[slug];
  const Tool = TOOLS[slug];
  const guideKey = GUIDES[slug];
  return (
    <ToolPageShell
      entry={entry}
      slug={slug}
      tool={Tool ? <Tool /> : undefined}
      guide={guideKey ? <ToolContentGuide guide={guideKey} /> : undefined}
    />
  );
};
