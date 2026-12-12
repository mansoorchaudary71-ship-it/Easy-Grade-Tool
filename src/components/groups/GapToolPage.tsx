import React from 'react';
import { ToolPageShell } from '../ToolPageShell';
import { GAP_GROUP_PAGES } from '../../data/groups/gapPages';
import { QuizGradeTool } from '../tools/QuizGradeTool';
import { TargetGpaTool } from '../tools/TargetGpaTool';
import { GpaConverterTool } from '../tools/GpaConverterTool';
import { ForSchoolsEmbedTool } from '../tools/ForSchoolsEmbedTool';
import { TestGradeTool } from '../tools/TestGradeTool';
import { GradeCalculator } from '../GradeCalculator';
import type { AssessmentItem } from '../../types';

/** Competitor-gap calculators plus the for-schools embed page. Lazy route group. */
const CATEGORY_ROWS: AssessmentItem[] = [
  { id: 1, name: 'Homework', score: '85', max: '100', weight: '20' },
  { id: 2, name: 'Quizzes', score: '90', max: '100', weight: '30' },
  { id: 3, name: 'Midterm', score: '78', max: '100', weight: '20' },
  { id: 4, name: 'Final', score: '88', max: '100', weight: '30' },
];

const TOOLS: Record<string, React.ComponentType> = {
  'for-schools': ForSchoolsEmbedTool,
  // Competitor-gap pages (2026-10-28). Assignment and points reuse the
  // test-grade tool: both are points-based grading with different framing
  // copy, and the tool already carries bonus and penalty inputs.
  'quiz-grade-calculator': QuizGradeTool,
  'target-gpa-calculator': TargetGpaTool,
  'gpa-converter': GpaConverterTool,
  'assignment-grade-calculator': TestGradeTool,
  'points-grade-calculator': TestGradeTool,
  'category-grade-calculator': () => (
    <GradeCalculator
      setToast={() => {}}
      initialMode="weighted"
      initialItems={CATEGORY_ROWS}
      hideHeading
      hideSeo
    />
  ),
};

export const GapToolPage: React.FC<{ slug: string }> = ({ slug }) => {
  const entry = GAP_GROUP_PAGES[slug];
  const Tool = TOOLS[slug];
  return <ToolPageShell entry={entry} slug={slug} tool={Tool ? <Tool /> : undefined} />;
};
