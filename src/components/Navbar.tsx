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
 * Dribbble-style header (user 2026-12-15): logo left, plain-text nav links,
 * For Schools text link, and a VISIBLE working search pill at the END of
 * the header (soft wash, circular pink button, live results dropdown).
 * The old Quick Grade CTA button is removed; the search pill no longer
 * hides until scroll and no longer hands off to the command palette
 * (Ctrl/Cmd+K still opens the palette from App).
 * Below lg the search collapses to an icon at the header's end that expands
 * a full-width search row under the header.
 */
export const Navbar: React.FC<NavbarProps> = ({
  onSelectTool,
  onOpenCommandPalette,
}) => {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const isMac =
    mounted &&
    typeof navigator !== 'undefined' &&
    /Mac|iPod|iPhone|iPad/i.test(navigator.userAgent || '');
  const shortcutLabel = isMac ? '⌘K' : 'Ctrl+K';

  // A route change collapses the mobile search row.
  useEffect(() => {
    setMobileSearchOpen(false);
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
              className={`hidden h-11 shrink-0 items-center whitespace-nowrap px-2 text-[15px] font-semibold text-[#0d0c22] no-underline transition-colors duration-150 hover:text-[#2563eb] lg:inline-flex xl:hidden min-[1400px]:inline-flex ${headerFocusRing} `}
            >
              For Schools
            </Link>

            {/* Visible working search pill at the end of the header (lg and up). */}
            <HeaderSearch
              idSuffix="desktop"
              onSelectTool={onSelectTool}
              className="hidden lg:block lg:w-[340px] xl:w-[250px] 2xl:w-[340px]"
            />

            {/* Mobile: search icon at the header end, expands the row below. */}
            <button
              type="button"
              onClick={() => setMobileSearchOpen((o) => !o)}
              aria-label={mobileSearchOpen ? 'Close search' : 'Open search'}
              aria-expanded={mobileSearchOpen}
              aria-controls="mobile-header-search"
              className={`${ghostControl} lg:hidden ${headerFocusRing}`}
            >
              {mobileSearchOpen ? (
                <X className="size-5" strokeWidth={ICON_STROKE} aria-hidden="true" />
              ) : (
                <Search className="size-5" strokeWidth={ICON_STROKE} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile full-width search row */}
        {mobileSearchOpen && (
          <div id="mobile-header-search" className="px-4 pb-3 lg:hidden">
            <HeaderSearch
              idSuffix="mobile"
              onSelectTool={onSelectTool}
              autoFocus
              onNavigate={() => setMobileSearchOpen(false)}
              className="w-full"
            />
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
