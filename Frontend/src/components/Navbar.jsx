import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navItems } from '../data/content.js';
import Button from './Button.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const desktopBreakpoint = '(min-width: 768px)';

function getLinkHref(item) {
  if (typeof item === 'string') {
    return `/#${item.toLowerCase()}`;
  }

  return item.href;
}

function getLinkLabel(item) {
  if (typeof item === 'string') {
    return item;
  }

  return item.label;
}

export default function Navbar({
  links = navItems,
  actionLabel = 'Get Started',
  onAction,
  showAction = true,
  rightSlot = null,
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const closeMenu = () => setIsMenuOpen(false);

  const goToChoice = () => {
    closeMenu();

    if (onAction) {
      onAction();
      return;
    }

    if (window.location.pathname === '/') {
      document.getElementById('choice-preview')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    navigate('/choice');
  };

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        closeMenu();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(desktopBreakpoint);
    const handleResize = (event) => {
      if (event.matches) {
        closeMenu();
      }
    };

    mediaQuery.addEventListener('change', handleResize);
    if (mediaQuery.matches) {
      closeMenu();
    }

    return () => mediaQuery.removeEventListener('change', handleResize);
  }, []);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/82 backdrop-blur-xl transition-colors duration-300 ease-in-out dark:border-slate-800 dark:bg-slate-950/82">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" onClick={closeMenu} className="text-xl font-extrabold tracking-tight text-navy transition-colors duration-300 dark:text-slate-100">
          SATISFY
        </Link>
        <nav className="hidden items-center gap-10 text-sm font-medium text-slate-600 transition-colors duration-300 dark:text-slate-400 md:flex" aria-label="Primary navigation">
          {links.map((item) => (
            <a key={getLinkLabel(item)} href={getLinkHref(item)} className="transition-colors hover:text-navy dark:hover:text-slate-100">
              {getLinkLabel(item)}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {showAction && (
            <Button onClick={goToChoice} className="hidden min-h-10 px-5 md:inline-flex" icon={false}>
              {actionLabel}
            </Button>
          )}
          <ThemeToggle />
          {rightSlot}
          <button
            type="button"
            aria-label={isMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="rounded-full p-2 text-navy transition duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue dark:text-slate-200 dark:hover:bg-slate-800 md:hidden"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`md:hidden overflow-hidden px-5 transition-all duration-300 ease-in-out sm:px-8 ${
          isMenuOpen ? 'max-h-96 pb-5 opacity-100 translate-y-0' : 'max-h-0 pb-0 opacity-0 -translate-y-2 pointer-events-none'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="rounded-3xl border border-[#C5C5D3] bg-soft p-3 shadow-card transition-colors duration-300 ease-in-out dark:border-slate-800 dark:bg-slate-900 dark:shadow-none"
        >
          <div className="space-y-1">
            {links.map((item) => (
              <a
                key={getLinkLabel(item)}
                href={getLinkHref(item)}
                onClick={closeMenu}
                className="block rounded-2xl px-4 py-3 text-sm font-semibold text-ink transition duration-300 ease-in-out hover:bg-periwinkle hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-slate-100"
              >
                {getLinkLabel(item)}
              </a>
            ))}
          </div>
          {showAction && (
            <button
              type="button"
              onClick={goToChoice}
              className="mt-3 flex min-h-12 w-full items-center justify-center rounded-2xl bg-royal px-5 text-sm font-bold text-white transition duration-300 ease-in-out hover:bg-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue dark:bg-skyblue dark:text-slate-950 dark:hover:bg-blue"
            >
              {actionLabel}
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
