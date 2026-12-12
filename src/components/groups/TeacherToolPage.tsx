import React from 'react';
import { ToolPageShell } from '../ToolPageShell';
import { TEACHER_GROUP_PAGES } from '../../data/groups/teacherPages';
import { RubricTool } from '../tools/RubricTool';
import { StandardsBasedTool } from '../tools/StandardsBasedTool';
import { LatePenaltyTool } from '../tools/LatePenaltyTool';
import { ClassAverageTool } from '../tools/ClassAverageTool';

/** Teacher-cluster calculators. Lazy route group. */
const TOOLS: Record<string, React.ComponentType> = {
  'rubric-calculator': RubricTool,
  'standards-based-grading-calculator': StandardsBasedTool,
  'late-penalty-calculator': LatePenaltyTool,
  'class-average-calculator': ClassAverageTool,
};

export const TeacherToolPage: React.FC<{ slug: string }> = ({ slug }) => {
  const entry = TEACHER_GROUP_PAGES[slug];
  const Tool = TOOLS[slug];
  return <ToolPageShell entry={entry} slug={slug} tool={Tool ? <Tool /> : undefined} />;
};
