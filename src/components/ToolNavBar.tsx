import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { Link } from './SlashLink';
import { NavGroup, TOOL_GROUPS } from '../data/navItems';
import { TOOL_PATHS } from '../data/constants';
import { isSamePath } from '../utils/paths';
import { preloadForPath } from '../utils/lazyRoutes';
import { ToolKey } from '../types';

export interface ToolNavBarProps {
  onSelectTool: (tool: ToolKey) => void;
}

/** One consistent stroke width for every toolbar / header icon. */
export const ICON_STROKE = 2;

/** Focus ring shared by the header controls (Coursera blue, offset follows the theme). */
export const headerFocusRing =
  'outline-none focus-visible:ring-2 focus-visible:ring-[#2457F5] focus-visible:ring-offset-2 focus-visible:ring-offset-white ';

/** Header text link style: 16px semibold, near-black ink, pale-blue chip on hover. */
export const headerTextBase =
  'relative inline-flex h-11 shrink-0 cursor-pointer select-none items-center gap-1 whitespace-nowrap rounded-full px-4 text-base font-semibold no-underline touch-manipulation transition-colors duration-150 [-webkit-tap-highlight-color:transparent]';
export const headerTextIdle = 'text-[#0F1114] hover:bg-[#EEF2FF] ';

const STATIC_PREFIXES = ['/about', '/privacy', '/terms', '/methodology'];

/**
 * One header button that opens the dropdown for a single tool group.
 *
 * The menu panel is ALWAYS in the DOM with real <a href> links (mass audit
 * 2026-12-12): previously the links were injected by JS on open, so the
 * prerendered HTML had button-only nav and no money page was in the
 * crawlable global nav. Closed state is visibility:hidden, which also
 * keeps the links out of the tab order until the menu opens. Escape and
 * outside click close it; opening moves focus to the first link, matching
 * the previous portal menu's keyboard behaviour.
 */
const GroupButton: React.FC<{ group: NavGroup; onSelectTool: (tool: ToolKey) => void }> = ({ group, onSelectTool }) => {
  const location = useLocation();
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);

  const isStaticPage = STATIC_PREFIXES.some((p) => location.pathname.startsWith(p));
  const hasActive = !isStaticPage && group.items.some((t) => isSamePath(location.pathname, t.path));
  const panelId = `nav-menu-${group.id}`;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    wrapRef.current?.querySelector<HTMLElement>('a[href]')?.focus();
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  // A route change closes any open menu.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={panelId}
        data-active={hasActive}
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={() => group.items.slice(0, 2).forEach((t) => void preloadForPath(t.path))}
        className={`cs-explore ${headerFocusRing}`}
      >
        <span>{group.heading}</span>
        <ChevronDown
          className={`size-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
          strokeWidth={ICON_STROKE}
          aria-hidden="true"
        />
      </button>

      <div
        id={panelId}
        role="group"
        aria-label={group.heading}
        className={`absolute left-0 top-full z-50 mt-2 w-[300px] max-h-[calc(100vh-96px)] origin-top-left overflow-y-auto overscroll-contain rounded-xl border border-[#0F1114]/10 bg-white p-2 shadow-[0_12px_32px_rgba(13,12,34,0.10)] transition duration-150 ease-out motion-reduce:transition-none ${
          open ? 'visible translate-y-0 scale-100 opacity-100' : 'invisible pointer-events-none -translate-y-1 scale-[0.98] opacity-0'
        }`}
      >
        <ul className="m-0 list-none space-y-0.5 p-0">
          {group.items.map((item) => {
            const Icon = item.icon;
            const active = isSamePath(location.pathname, item.path);
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={() => {
                    if (isSamePath(TOOL_PATHS[item.toolKey], item.path)) onSelectTool(item.toolKey);
                    setOpen(false);
                  }}
                  onMouseEnter={() => void preloadForPath(item.path)}
                  onFocus={() => void preloadForPath(item.path)}
                  aria-current={active ? 'page' : undefined}
                  title={item.title}
                  className={`group flex min-h-11 items-center gap-3 rounded-full px-4 text-[15px] font-semibold no-underline outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[#2457F5] ${
                    active ? 'bg-[#EEF2FF] text-[#0F1114] ' : 'text-[#0F1114] hover:bg-[#EEF2FF] '
                  }`}
                >
                  <span
                    className={`inline-flex size-8 shrink-0 items-center justify-center rounded-lg ${
                      active ? 'bg-[#E4EDFB] text-[#2457F5] ' : 'bg-[#EEF2FF] text-[#3A3546] '
                    }`}
                  >
                    <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="flex-1">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

/**
 * Desktop primary navigation (xl and up): THREE buttons (Grade tools, GPA and percentages, Everyday tools),
 * each opening a dropdown with only its own tools. Rendered inside the single header row by <Navbar />.
 * Below xl the same groups live in <MobileNavDrawer /> behind the hamburger button.
 */
export const ToolNavBar: React.FC<ToolNavBarProps> = ({ onSelectTool }) => (
  <nav className="hidden items-center gap-2 xl:flex" aria-label="Main">
    {TOOL_GROUPS.map((group) => (
      <GroupButton key={group.id} group={group} onSelectTool={onSelectTool} />
    ))}
  </nav>
);

export default ToolNavBar;
