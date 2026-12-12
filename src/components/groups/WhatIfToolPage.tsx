import React from 'react';
import { ToolPageShell } from '../ToolPageShell';
import { WHAT_IF_GROUP_PAGES } from '../../data/groups/whatIfPages';
import { WhatIfTool } from '../tools/WhatIfTool';
import { ExtraCreditTool } from '../tools/ExtraCreditTool';
import { DropLowestTool } from '../tools/DropLowestTool';
import { ZeroImpactTool } from '../tools/ZeroImpactTool';
import { PointsNeededTool } from '../tools/PointsNeededTool';
import { SemesterGradeTool } from '../tools/SemesterGradeTool';

/** What-if planning calculators. Lazy route group. */
const TOOLS: Record<string, React.ComponentType> = {
  'what-if-grade-calculator': WhatIfTool,
  'extra-credit-calculator': ExtraCreditTool,
  'drop-lowest-score-calculator': DropLowestTool,
  'zero-impact-calculator': ZeroImpactTool,
  'points-needed-for-an-a-calculator': PointsNeededTool,
  'semester-grade-calculator': SemesterGradeTool,
};

export const WhatIfToolPage: React.FC<{ slug: string }> = ({ slug }) => {
  const entry = WHAT_IF_GROUP_PAGES[slug];
  const Tool = TOOLS[slug];
  return <ToolPageShell entry={entry} slug={slug} tool={Tool ? <Tool /> : undefined} />;
};
