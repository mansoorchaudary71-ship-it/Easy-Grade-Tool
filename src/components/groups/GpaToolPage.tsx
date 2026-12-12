import React from 'react';
import { ToolPageShell } from '../ToolPageShell';
import { GPA_GROUP_PAGES } from '../../data/groups/gpaPages';
import { WeightedGpaTool } from '../tools/WeightedGpaTool';
import { SemesterGpaTool } from '../tools/SemesterGpaTool';
import { CumulativeGpaTool } from '../tools/CumulativeGpaTool';
import { GpaLetterTool } from '../tools/GpaLetterTool';
import { FinalPlannerTool } from '../tools/FinalPlannerTool';
import { MissCalculatorTool } from '../tools/MissCalculatorTool';
import type { SemesterGpaRow } from '../tools/SemesterGpaTool';
import type { WeightedGpaRow } from '../tools/WeightedGpaTool';

/** GPA calculator and conversion pages. Lazy route group. */
const HIGH_SCHOOL_ROWS: WeightedGpaRow[] = [
  { id: 1, name: 'AP Calculus', letter: 'A', credits: '1', level: 'ap' },
  { id: 2, name: 'Honors English', letter: 'B+', credits: '1', level: 'honors' },
  { id: 3, name: 'US History', letter: 'A', credits: '1', level: 'regular' },
  { id: 4, name: 'AP Biology', letter: 'B', credits: '1', level: 'ap' },
  { id: 5, name: 'Spanish II', letter: 'A', credits: '1', level: 'regular' },
];

const COLLEGE_ROWS: SemesterGpaRow[] = [
  { id: 1, name: 'Biology', letter: 'A', credits: '4' },
  { id: 2, name: 'English Composition', letter: 'A-', credits: '3' },
  { id: 3, name: 'College Algebra', letter: 'B+', credits: '3' },
  { id: 4, name: 'History', letter: 'B', credits: '3' },
  { id: 5, name: 'Art', letter: 'A', credits: '2' },
];

const TOOLS: Record<string, React.ComponentType> = {
  'weighted-gpa-calculator': WeightedGpaTool,
  'semester-gpa-calculator': SemesterGpaTool,
  'cumulative-gpa-calculator': CumulativeGpaTool,
  'gpa-to-letter-grade': GpaLetterTool,
  'letter-grade-to-gpa': () => <GpaLetterTool defaultDirection="letterToGpa" />,
  // Wrappers with their own default rows and storage keys, so these pages
  // never render the same tool defaults — or read the same saved rows — as
  // the weighted / semester pages they complement.
  'high-school-gpa-calculator': () => (
    <WeightedGpaTool
      startRows={HIGH_SCHOOL_ROWS}
      storageKey="egt-high-school-gpa-v1"
      inputsLabel="High school GPA inputs"
    />
  ),
  'college-gpa-calculator': () => (
    <SemesterGpaTool
      startRows={COLLEGE_ROWS}
      storageKey="egt-college-gpa-v1"
      inputsLabel="College GPA inputs"
    />
  ),
  'final-grade-planner': FinalPlannerTool,
  'how-many-questions-can-i-miss': MissCalculatorTool,
};

export const GpaToolPage: React.FC<{ slug: string }> = ({ slug }) => {
  const entry = GPA_GROUP_PAGES[slug];
  const Tool = TOOLS[slug];
  return <ToolPageShell entry={entry} slug={slug} tool={Tool ? <Tool /> : undefined} />;
};
