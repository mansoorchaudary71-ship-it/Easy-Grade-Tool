import React from 'react';
import { ToolPageShell } from '../ToolPageShell';
import { CGPA_GROUP_PAGES } from '../../data/groups/cgpaPages';
import { CGPA_UNIVERSITY_PAGES } from '../../data/cgpaUniversityPages';
import { UniversityCgpaTool } from '../tools/UniversityCgpaTool';
import { HecCgpaTool } from '../tools/HecCgpaTool';
import { IbScoreTool } from '../tools/IbScoreTool';

/**
 * CGPA converter pages: one converter per verified university with that
 * university's formula baked in, plus HEC Pakistan and the IB converter.
 * Lazy route group.
 */
export const CgpaToolPage: React.FC<{ slug: string }> = ({ slug }) => {
  const entry = CGPA_GROUP_PAGES[slug];
  let tool: React.ReactNode;
  if (slug === 'cgpa-to-percentage/hec-pakistan') {
    tool = <HecCgpaTool />;
  } else if (slug === 'ib-score-to-gpa-converter') {
    tool = <IbScoreTool />;
  } else {
    const uni = CGPA_UNIVERSITY_PAGES.find((u) => `cgpa-to-percentage/${u.id}` === slug);
    tool = uni ? <UniversityCgpaTool university={uni} /> : undefined;
  }
  return <ToolPageShell entry={entry} slug={slug} tool={tool} />;
};
