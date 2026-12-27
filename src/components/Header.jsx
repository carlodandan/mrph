import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

function Header() {
  const { pathname } = useLocation();

  const navLinkClass = (isActive) =>
    `px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/70'
    }`;

  return (
    <header className="bg-white/95 dark:bg-slate-950/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <img
            src="/logo/mrph-circle.png"
            alt="Mock Reviewer PH logo"
            className="w-8 h-8 rounded-full object-cover"
          />
          <div className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
              Mock Reviewer PH
            </span>
            <span className="block text-xs text-slate-500 dark:text-slate-400">
              Civil Service Exam Reviewer
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Main navigation">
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
      </div>
    </header>
  );
}

export default Header;
