import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

function Header() {
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinkClass = (isActive) =>
    `px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/70'
    }`;

  const mobileNavLinkClass = (isActive) =>
    `block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
        : 'text-slate-700 hover:bg-slate-100/70 dark:text-slate-200 dark:hover:bg-slate-800/70'
    }`;

  return (
    <header className="bg-white/95 dark:bg-slate-950/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 min-w-0"
        >
          <img
            src="/logo/mrph-circle.png"
            alt="Mock Reviewer PH logo"
            className="w-8 h-8 rounded-full object-cover shrink-0"
          />
          <div className="leading-tight min-w-0">
            <span className="block text-sm font-semibold tracking-tight text-slate-900 dark:text-white truncate">
              Mock Reviewer PH
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden sm:flex items-center gap-1.5" aria-label="Main navigation">
          <Link to="/" className={navLinkClass(pathname === '/')}>
            Home
          </Link>
          <Link to="/tutorial" className={navLinkClass(pathname === '/tutorial')}>
            Tutorials
          </Link>
          <Link to="/results" className={navLinkClass(pathname === '/results')}>
            Results
          </Link>
          <div className="ml-1 pl-2 border-l border-slate-200 dark:border-slate-800">
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile Controls */}
        <div className="flex sm:hidden items-center gap-2 shrink-0">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="sm:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 space-y-1"
        >
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className={mobileNavLinkClass(pathname === '/')}
          >
            Home
          </Link>
          <Link
            to="/tutorial"
            onClick={() => setMobileMenuOpen(false)}
            className={mobileNavLinkClass(pathname === '/tutorial')}
          >
            Tutorials
          </Link>
          <Link
            to="/results"
            onClick={() => setMobileMenuOpen(false)}
            className={mobileNavLinkClass(pathname === '/results')}
          >
            Results
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Header;
