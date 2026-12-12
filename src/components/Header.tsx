import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface HeaderProps {
  onBookTable: () => void;
}

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Our Kitchen', href: '#kitchen' },
  { label: 'Hours', href: '#hours' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ onBookTable }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileBook = () => {
    setMobileOpen(false);
    onBookTable();
  };

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-sm border-b border-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element display wordmark */}
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine rounded-sm"
        >
          {RESTAURANT_INFO.name}
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-ink-muted"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 whitespace-nowrap shrink-0 hover:text-ink transition-colors duration-150 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookTable}
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-5 py-2 text-sm font-medium text-white bg-pine hover:bg-pine-dark rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          >
            Book a Table
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-ink hover:bg-surface rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-pine"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden border-t border-line bg-canvas px-5 py-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center text-base font-medium text-ink hover:text-pine transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleMobileBook}
              className="mt-3 min-h-[44px] w-full px-5 py-2.5 text-sm font-medium text-white bg-pine hover:bg-pine-dark rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              Book a Table
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
