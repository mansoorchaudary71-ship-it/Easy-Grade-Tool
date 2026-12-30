import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { Link } from './SlashLink';
import { NAV_ITEMS } from '../data/navItems';
import { TOOL_PATHS } from '../data/constants';
import { isSamePath } from '../utils/paths';
import { preloadForPath } from '../utils/lazyRoutes';
import { ToolKey } from '../types';

/**
 * Dribbble-style header search (user 2026-12-15): a visible soft-wash pill
 * at the END of the header with a circular pink search button and a live
 * results dropdown. Typing filters real tool/guide pages immediately —
 * no palette hand-off. Keyboard: ArrowUp/ArrowDown move, Enter opens the
 * highlighted result, Escape closes.
 */

interface SearchEntry {
  label: string;
  title: string;
  path: string;
  kind: 'Tool' | 'Guide' | 'Page';
  toolKey?: ToolKey;
  keywords: string;
}

/** Guide/page routes beyond NAV_ITEMS — every path verified against the sitemap. */
const EXTRA_PAGES: Array<[string, string, SearchEntry['kind']]> = [
  ['Grading scale charts', '/grading-scale/', 'Tool'],
  ['Weighted vs unweighted GPA', '/weighted-vs-unweighted-gpa/', 'Guide'],
  ['How many questions can I miss?', '/how-many-questions-can-i-miss/', 'Tool'],
  ['Target GPA calculator', '/target-gpa-calculator/', 'Tool'],
  ['Quiz grade calculator', '/quiz-grade-calculator/', 'Tool'],
  ['Assignment grade calculator', '/assignment-grade-calculator/', 'Tool'],
  ['Points grade calculator', '/points-grade-calculator/', 'Tool'],
  ['Category grade calculator', '/category-grade-calculator/', 'Tool'],
  ['GPA converter', '/gpa-converter/', 'Tool'],
  ['Rubric calculator', '/rubric-calculator/', 'Tool'],
  ['Standards-based grading calculator', '/standards-based-grading-calculator/', 'Tool'],
  ['Late penalty calculator', '/late-penalty-calculator/', 'Tool'],
  ['Class average calculator', '/class-average-calculator/', 'Tool'],
  ['IB score to GPA converter', '/ib-score-to-gpa-converter/', 'Tool'],
  ['Guides and blog', '/blog/', 'Guide'],
  ['How to grade 30 tests in 15 minutes', '/blog/how-to-grade-30-tests-in-15-minutes/', 'Guide'],
  ['When to curve grades', '/blog/when-to-curve-grades/', 'Guide'],
  ['Grading systems explained', '/blog/grading-systems-explained/', 'Guide'],
  ['High school vs college GPA', '/blog/high-school-vs-college-gpa/', 'Guide'],
  ['Easy grade calculator guide', '/blog/easy-grade-calculator-guide/', 'Guide'],
  ['GPA scale explained', '/blog/gpa-scale-explained/', 'Guide'],
  ['What is a good GPA?', '/blog/what-is-a-good-gpa/', 'Guide'],
  ['How to raise your GPA', '/blog/how-to-raise-your-gpa/', 'Guide'],
  ['Percentage to letter grade guide', '/blog/percentage-to-letter-grade-guide/', 'Guide'],
  ['How final exams affect your grade', '/blog/how-final-exams-affect-your-grade/', 'Guide'],
  ['How grade curving works', '/blog/how-grade-curving-works/', 'Guide'],
  ['How to calculate grades in Canvas', '/blog/how-to-calculate-grades-in-canvas/', 'Guide'],
  ['How to calculate grades in Google Classroom', '/blog/how-to-calculate-grades-in-google-classroom/', 'Guide'],
  ['How to calculate grades in Blackboard', '/blog/how-to-calculate-grades-in-blackboard/', 'Guide'],
  ['How to calculate grades in Moodle', '/blog/how-to-calculate-grades-in-moodle/', 'Guide'],
  ['How to calculate grades in Schoology', '/blog/how-to-calculate-grades-in-schoology/', 'Guide'],
  ['Late work policies explained', '/blog/late-work-policies-explained/', 'Guide'],
  ['For Schools', '/for-schools/', 'Page'],
  ['About Easy Grade Tool', '/about/', 'Page'],
  ['Contact', '/contact/', 'Page'],
  ['How we verify calculations', '/how-we-verify-calculations/', 'Page'],
];

const SEARCH_INDEX: SearchEntry[] = [
  ...NAV_ITEMS.map((n) => ({
    label: n.label,
    title: n.title,
    path: n.path,
    kind: 'Tool' as const,
    toolKey: n.toolKey,
    keywords: `${n.label} ${n.title} ${n.path.replace(/[/-]/g, ' ')}`.toLowerCase(),
  })),
  ...EXTRA_PAGES.map(([title, path, kind]) => ({
    label: title,
    title,
    path,
    kind,
    keywords: `${title} ${path.replace(/[/-]/g, ' ')}`.toLowerCase(),
  })),
];

const POPULAR_PATHS = [
  '/grade-calculator/',
  '/gpa-calculator/',
  '/final-exam-grade-calculator/',
  '/test-grade-calculator/',
  '/grading-scale/',
  '/cgpa-to-percentage-calculator/',
];

function searchEntries(query: string): SearchEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return POPULAR_PATHS.map((p) => SEARCH_INDEX.find((e) => e.path === p)).filter(
      (e): e is SearchEntry => !!e
    );
  }
  const tokens = q.split(/\s+/);
  const scored: Array<{ entry: SearchEntry; score: number }> = [];
  for (const entry of SEARCH_INDEX) {
    if (!tokens.every((t) => entry.keywords.includes(t))) continue;
    const label = entry.label.toLowerCase();
    const title = entry.title.toLowerCase();
    let score = 0;
    if (label === q || title === q) score += 100;
    if (label.startsWith(q) || title.startsWith(q)) score += 50;
    if (label.includes(q)) score += 30;
    if (title.includes(q)) score += 20;
    if (entry.kind === 'Tool') score += 5;
    scored.push({ entry, score });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, 8).map((s) => s.entry);
}

export interface HeaderSearchProps {
  onSelectTool: (tool: ToolKey) => void;
  /** Unique suffix so desktop + mobile instances never share element ids. */
  idSuffix: string;
  className?: string;
  autoFocus?: boolean;
  /** Called after a result is chosen (e.g. to collapse the mobile row). */
  onNavigate?: () => void;
}

export const HeaderSearch: React.FC<HeaderSearchProps> = ({
  onSelectTool,
  idSuffix,
  className = '',
  autoFocus = false,
  onNavigate,
}) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const deferredQuery = useDeferredValue(query);
  const results = useMemo(() => searchEntries(deferredQuery), [deferredQuery]);
  const listId = `header-search-list-${idSuffix}`;
  const optionId = (i: number) => `header-search-option-${idSuffix}-${i}`;

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  // Close on outside pointer down.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const choose = (entry: SearchEntry) => {
    setOpen(false);
    setQuery('');
    if (entry.toolKey && isSamePath(TOOL_PATHS[entry.toolKey], entry.path)) {
      onSelectTool(entry.toolKey);
    }
    onNavigate?.();
  };

  const goTo = (entry: SearchEntry) => {
    choose(entry);
    navigate(entry.path);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActive((a) => (results.length ? (a + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => (results.length ? (a - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const entry = results[active] ?? results[0];
      if (entry) goTo(entry);
    } else if (e.key === 'Escape') {
      setOpen(false);
      inputRef.current?.blur();
    }
  };

  return (
    <div ref={rootRef} className={`egt-header-search relative ${className}`}>
      <form
        role="search"
        className="egt-header-search-pill"
        onSubmit={(e) => {
          e.preventDefault();
          const entry = results[active] ?? results[0];
          if (entry) goTo(entry);
          else setOpen(true);
        }}
      >
        <input
          ref={inputRef}
          type="search"
          value={query}
          autoComplete="off"
          spellCheck={false}
          placeholder="Search calculators…"
          aria-label="Search calculators and guides"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && results[active] ? optionId(active) : undefined}
          aria-autocomplete="list"
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          className="egt-header-search-input"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            className="egt-header-search-clear"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
          >
            <X className="size-4" strokeWidth={2} aria-hidden="true" />
          </button>
        )}
        <button type="submit" aria-label="Search" className="egt-header-search-btn">
          <Search className="size-[18px]" strokeWidth={2.4} aria-hidden="true" />
        </button>
      </form>

      {open && (
        <div className="egt-header-search-menu">
          {results.length === 0 ? (
            <p className="egt-header-search-empty">
              No matches for “{deferredQuery}”. Try “GPA”, “final exam” or “grading scale”.
            </p>
          ) : (
            <>
              {!deferredQuery.trim() && <p className="egt-header-search-heading">Popular</p>}
              <ul id={listId} role="listbox" aria-label="Search results" className="m-0 list-none p-0">
                {results.map((entry, i) => (
                  <li key={entry.path} role="presentation">
                    <Link
                      id={optionId(i)}
                      role="option"
                      aria-selected={i === active}
                      to={entry.path}
                      title={entry.title}
                      onClick={() => choose(entry)}
                      onMouseEnter={() => {
                        setActive(i);
                        void preloadForPath(entry.path);
                      }}
                      onFocus={() => void preloadForPath(entry.path)}
                      className={`egt-header-search-item${i === active ? ' is-active' : ''}`}
                    >
                      <span className="egt-header-search-item-label">{entry.title}</span>
                      <span className="egt-header-search-item-kind">{entry.kind}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default HeaderSearch;
