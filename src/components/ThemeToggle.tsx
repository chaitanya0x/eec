import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleProps {
  variant?: 'segmented' | 'compact';
  className?: string;
}

export default function ThemeToggle({ variant = 'segmented', className = '' }: ThemeToggleProps) {
  const { theme, setTheme, toggleTheme } = useTheme();

  if (variant === 'compact') {
    const isDark = theme === 'dark';
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700/80 bg-white/95 dark:bg-[#131C31]/95 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600 shadow-lg shadow-slate-900/10 dark:shadow-black/40 backdrop-blur-md transition-all duration-150 whitespace-nowrap ${className}`}
      >
        {isDark ? (
          <>
            <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
            <span>Light Theme</span>
          </>
        ) : (
          <>
            <Moon className="w-4 h-4 text-blue-600" aria-hidden="true" />
            <span>Dark Theme</span>
          </>
        )}
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label="Theme mode"
      className={`inline-flex items-center gap-1 p-1 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-100/90 dark:bg-[#131C31] ${className}`}
    >
      <button
        type="button"
        onClick={() => setTheme('light')}
        aria-pressed={theme === 'light'}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold transition-all duration-150 whitespace-nowrap ${
          theme === 'light'
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
        }`}
      >
        <Sun className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Light</span>
      </button>
      <button
        type="button"
        onClick={() => setTheme('dark')}
        aria-pressed={theme === 'dark'}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold transition-all duration-150 whitespace-nowrap ${
          theme === 'dark'
            ? 'bg-blue-600 text-white shadow-sm'
            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
        }`}
      >
        <Moon className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Dark</span>
      </button>
    </div>
  );
}
