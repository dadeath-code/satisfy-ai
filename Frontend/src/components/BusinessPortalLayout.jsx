import { useEffect, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  CircleHelp,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  Search,
  Settings,
  SlidersHorizontal,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';

const navItems = [
  { label: 'Dashboard', to: '/business-dashboard', icon: LayoutDashboard },
  { label: 'Insights', to: '/business/insights', icon: BarChart3 },
  { label: 'Feedback', to: '/business/feedback', icon: MessageSquareText },
  { label: 'Voice Services', to: '/business/voice-services', icon: SlidersHorizontal },
  { label: 'Bulk SMS', to: '/business/bulk-sms', icon: MessageSquareText },
  { label: 'SMS Pricing', to: '/business/sms-pricing', icon: CreditCard },
  { label: 'Profile', to: '/business/profile', icon: UserRound },
];

export default function BusinessPortalLayout({ title, subtitle, children }) {
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const closeOnOutsideClick = (event) => {
      if (!sidebarRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', closeOnOutsideClick);
    document.addEventListener('touchstart', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);

    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick);
      document.removeEventListener('touchstart', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const closeOnDesktop = (event) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    mediaQuery.addEventListener('change', closeOnDesktop);
    return () => mediaQuery.removeEventListener('change', closeOnDesktop);
  }, []);

  const logout = () => {
    window.localStorage.removeItem('auth');
    navigate('/login/business');
  };

  return (
    <div className="min-h-screen bg-soft transition-colors duration-300 ease-in-out dark:bg-slate-950 lg:pl-72">
      {isOpen && <div className="fixed inset-0 z-40 bg-slate-950/35 backdrop-blur-sm lg:hidden" />}
      <aside
        ref={sidebarRef}
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white px-4 py-7 transition duration-300 ease-in-out dark:border-slate-800 dark:bg-slate-950 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-start justify-between px-4">
          <div>
            <p className="text-2xl font-extrabold leading-none text-navy dark:text-slate-100">Grand Plaza</p>
            <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">Premium Management</p>
          </div>
          <button
            type="button"
            aria-label="Close business menu"
            onClick={() => setIsOpen(false)}
            className="rounded-full p-2 text-navy transition hover:bg-mist dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        <nav className="mt-10 space-y-2" aria-label="Business portal navigation">
          {navItems.map((item) => (
            <BusinessNavLink key={item.to} item={item} onClick={() => setIsOpen(false)} />
          ))}
        </nav>

        <div className="mt-auto space-y-4">
          <div className="rounded-3xl border border-gold/25 bg-gold/10 p-5 text-navy dark:border-gold/30 dark:bg-gold/10 dark:text-slate-100">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gold text-navy">
              <Sparkles size={22} />
            </div>
            <p className="font-extrabold">AI Optimization Active</p>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
              LuxeAI is monitoring operations and surfacing portfolio improvements.
            </p>
          </div>

          <a href="/business/insights" className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-slate-500 transition hover:bg-mist hover:text-navy dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100">
            <CircleHelp size={20} />
            Help Center
          </a>
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-slate-500 transition hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-950/30 dark:hover:text-red-300"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-xl transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950/90">
        <div className="flex min-h-20 flex-col gap-4 px-5 py-4 sm:px-8 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-start gap-4">
            <button
              type="button"
              aria-label="Open business menu"
              onClick={() => setIsOpen(true)}
              className="mt-1 rounded-full p-2 text-navy transition hover:bg-mist dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
            >
              <Menu size={22} />
            </button>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">SATISFY Business</p>
              <h1 className="mt-1 text-2xl font-extrabold text-navy dark:text-slate-100">{title}</h1>
              {subtitle && <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500 dark:text-slate-400">{subtitle}</p>}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex min-h-12 w-full items-center gap-3 rounded-full bg-slate-100 px-5 text-slate-500 transition-colors duration-300 dark:bg-slate-900 dark:text-slate-400 sm:w-80">
              <Search size={19} />
              <input placeholder="Search portal..." className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-slate-500 dark:text-slate-100" />
            </label>
            <ThemeToggle className="p-3" />
            <button type="button" aria-label="Notifications" className="rounded-full p-3 text-navy transition hover:bg-mist dark:text-slate-200 dark:hover:bg-slate-800">
              <Bell size={21} />
            </button>
            <button type="button" aria-label="Settings" className="rounded-full p-3 text-navy transition hover:bg-mist dark:text-slate-200 dark:hover:bg-slate-800">
              <Settings size={21} />
            </button>
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80"
              alt="Manager profile"
              className="h-11 w-11 rounded-full border-2 border-navy object-cover dark:border-skyblue"
            />
          </div>
        </div>
      </header>

      <main className="px-5 py-8 sm:px-8">{children}</main>
    </div>
  );
}

function BusinessNavLink({ item, onClick }) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.to}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-4 rounded-2xl px-4 py-3 text-sm font-bold transition ${
          isActive
            ? 'bg-slate-100 text-navy dark:bg-slate-900 dark:text-slate-100'
            : 'text-slate-500 hover:bg-mist hover:text-navy dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100'
        }`
      }
    >
      <Icon size={21} />
      {item.label}
    </NavLink>
  );
}
