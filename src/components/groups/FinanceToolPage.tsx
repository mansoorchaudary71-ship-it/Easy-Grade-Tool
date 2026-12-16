import React from 'react';
import { ToolPageShell } from '../ToolPageShell';
import { FINANCE_GROUP_PAGES } from '../../data/groups/financePages';
import { HelocTool, TexasPaycheckTool, FutureValueTool } from '../tools/FinanceTools';
import { FinanceHero } from '../FinanceHero';
const TOOLS: Record<string, React.ComponentType> = {
  'heloc-calculator': HelocTool,
  'texas-paycheck-calculator': TexasPaycheckTool,
  'future-value-calculator': FutureValueTool,
};
export const FinanceToolPage: React.FC<{ slug: string }> = ({ slug }) => {
  const Tool = TOOLS[slug];
  const entry = FINANCE_GROUP_PAGES[slug];
  return (
    <ToolPageShell
      entry={entry}
      slug={slug}
      tool={Tool ? <Tool /> : undefined}
      hero={<FinanceHero slug={slug} badge={entry.badge ?? 'Finance tools'} title={entry.h1} description={entry.intro} />}
    />
  );
};
