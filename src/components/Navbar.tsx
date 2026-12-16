import React, { useEffect, useState } from 'react';
import { Link } from './SlashLink';
import { Search, Menu, X } from 'lucide-react';
import { ToolKey } from '../types';
import { useLocation } from 'react-router-dom';
import { preloadTool } from '../utils/toolPreloader';
import { Logo } from './Logo';
import { ToolNavBar, headerFocusRing } from './ToolNavBar';
import { MobileNavDrawer } from './MobileNavDrawer';
import { HeaderSearch } from './HeaderSearch';
import { PRIMARY_NAV_ITEM, TOOL_GROUPS } from '../data/navItems';
import { TOOL_PATHS } from '../data/constants';
import { isSamePath } from '../utils/paths';

interface NavbarProps {
  activeTool: ToolKey;
  onSelectTool: (tool: ToolKey) => void;
  onOpenCommandPalette: () => void;
}

/** One consistent stroke width for every toolbar / header icon. */
const ICON_STROKE = 2;

/** Round ghost buttons (hamburger, mobile search toggle): no border, wash chip on hover. */
const ghostControl =
  'inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#0d0c22] transition-colors duration-150 hover:bg-[#f3f3f4] active:scale-95 ';

/**
 * Header (user 2026-12-16): logo left, plain-text nav links, For Schools
 * text link, and ONLY a search icon button at the END of the header.
 * Pressing the icon opens a full-width search bar below the header
 * (live results dropdown; Ctrl/Cmd+K still opens the palette from App).
 */
export const Navbar: React.FC<NavbarProps> = ({
  onSelectTool,
  onOpenCommandPalette,
}) => {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const isMac =
    mounted &&
    typeof navigator !== 'undefined' &&
    /Mac|iPod|iPhone|iPad/i.test(navigator.userAgent || '');
  const shortcutLabel = isMac ? '⌘K' : 'Ctrl+K';

  // A route change collapses the search row.
  useEffect(() => {
    setSearchOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className="relative print:hidden">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-2 px-4 sm:px-6 lg:h-[72px] lg:gap-5 lg:px-8 xl:gap-6">
          {/* ------------------------------ Logo ------------------------------ */}
          <div className="flex min-w-0 shrink-0 items-center gap-1 sm:gap-3">
            {/* Hamburger: below xl only. Opens the grouped tools drawer. */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={drawerOpen}
              className={`-ml-2 ${ghostControl} xl:hidden ${headerFocusRing}`}
            >
              <Menu className="size-5" strokeWidth={ICON_STROKE} aria-hidden="true" />
            </button>
            <Link
              className={`brand rounded-xl ${headerFocusRing}`}
              to="/"
              onClick={() => {
                onSelectTool('quick');
              }}
              onMouseEnter={() => preloadTool('quick')}
              onPointerDown={() => preloadTool('quick')}
              onTouchStart={() => preloadTool('quick')}
              aria-label="Easy Grade Tool Home"
            >
              <Logo />
              {/* The logo is an SVG, so give the link real text for crawlers (invisible on screen). */}
              <span className="sr-only">Easy Grade Tool Home</span>
            </Link>
          </div>

          {/* ------------------------------ Plain-text group menus ------------------------------ */}
          <ToolNavBar onSelectTool={onSelectTool} />

          {/* ------------------------------ Right end: For Schools + search ------------------------------ */}
          <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2 lg:gap-4">
            {/* For Schools: plain text link. Visible from lg. */}
            <Link
              to="/for-schools/"
              title="Embed free grade calculators on your school website"
              className={`hidden h-11 shrink-0 items-center whitespace-nowrap px-2 text-[15px] font-semibold text-[#0d0c22] no-underline transition-colors duration-150 hover:text-[#2563eb] lg:inline-flex ${headerFocusRing} `}
            >
              For Schools
            </Link>

            {/* Search icon button only; opens the full-width bar below. */}
            <button
              type="button"
              onClick={() => setSearchOpen((o) => !o)}
              aria-label={searchOpen ? 'Close search' : 'Open search'}
              aria-expanded={searchOpen}
              aria-controls="header-search-row"
              className={`${ghostControl} ${headerFocusRing}`}
            >
              {searchOpen ? (
                <X className="size-5" strokeWidth={ICON_STROKE} aria-hidden="true" />
              ) : (
                <Search className="size-5" strokeWidth={ICON_STROKE} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Full-width search bar below the header */}
        {searchOpen && (
          <div
            id="header-search-row"
            className="border-t border-[#f3f3f4] px-4 py-3 sm:px-6 lg:px-8"
            onKeyDown={(e) => {
              if (e.key === 'Escape') setSearchOpen(false);
            }}
          >
            <div className="mx-auto w-full max-w-[1600px]">
              <HeaderSearch
                idSuffix="header-row"
                onSelectTool={onSelectTool}
                autoFocus
                onNavigate={() => setSearchOpen(false)}
                className="w-full"
              />
            </div>
          </div>
        )}
      </header>

      {drawerOpen && (
        <MobileNavDrawer
          primary={PRIMARY_NAV_ITEM}
          groups={TOOL_GROUPS}
          currentPath={location.pathname}
          shortcutLabel={shortcutLabel}
          onClose={() => setDrawerOpen(false)}
          onNavigate={(item) => {
            if (isSamePath(TOOL_PATHS[item.toolKey], item.path)) onSelectTool(item.toolKey);
          }}
          onOpenSearch={() => window.setTimeout(onOpenCommandPalette, 0)}
        />
      )}
    </>
  );
};
