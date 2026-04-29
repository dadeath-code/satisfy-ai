import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme.jsx';

export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();
  const Icon = isDark ? Sun : Moon;

  return (
    <button
      type="button"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      onClick={toggleTheme}
      className={`rounded-full p-2 text-navy transition duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-mist hover:text-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-skyblue ${className}`}
    >
      <Icon size={20} />
    </button>
  );
}
