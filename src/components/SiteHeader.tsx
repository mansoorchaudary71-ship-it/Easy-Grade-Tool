import React, { useEffect, useState } from 'react';
import { Navbar } from './Navbar';
import { ToolKey } from '../types';

interface SiteHeaderProps {
  activeTool: ToolKey;
  onSelectTool: (tool: ToolKey) => void;
  onOpenCommandPalette: () => void;
}

/**
 * The single, global site chrome, mounted once in App.tsx above <Routes>.
 * ONE sticky header row, Dribbble-style layout (2026-12-15):
 *   logo | Grade tools | GPA and percentages | Planning tools | Math tools | Finance tools | Everyday tools |
 *   For Schools | visible working search pill at the end of the header.
 *   No Quick Grade button; mobile search icon expands a full-width row.
 * Surface (Lumen): a frosted-white floating bar; once the page scrolls it gains a soft shadow so it
 * floats over content.
 * NOTE 2026-10-26: the <MobileDock /> thumb rail (Home / Grade / GPA / Search) was removed here
 * at the owner's request — it was rendering as an unstyled vertical list above the banner on every
 * screen because its stylesheet (styles/lumen.css) is never imported. The header search pill and the
 * mobile hamburger drawer still carry navigation on small screens.
 */
export const SiteHeader: React.FC<SiteHeaderProps> = ({ activeTool, onSelectTool, onOpenCommandPalette }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    // Initial read is deferred until the browser is idle: reading scrollY during hydration forces a synchronous layout.
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const idle = w.requestIdleCallback ? w.requestIdleCallback(onScroll, { timeout: 1500 }) : window.setTimeout(onScroll, 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (w.requestIdleCallback && w.cancelIdleCallback) w.cancelIdleCallback(idle); else window.clearTimeout(idle);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
  return (
    <div className={`elev-chrome lm-chrome sticky top-0 z-50 isolate print:hidden${scrolled ? ' is-scrolled' : ''}`} data-site-chrome>
      <Navbar activeTool={activeTool} onSelectTool={onSelectTool} onOpenCommandPalette={onOpenCommandPalette} />
    </div>
  );
};

export default SiteHeader;
