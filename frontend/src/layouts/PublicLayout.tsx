import { Outlet, Link } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { useThemeContext } from '../contexts/ThemeContext';
import { Button } from '../components/ui';

export function PublicLayout() {
  const { theme, toggleTheme } = useThemeContext();

  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950">
      {/* Header */}
      <header className="border-b border-surface-200 dark:border-surface-800 bg-white/80 dark:bg-surface-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <span className="text-xl font-bold text-surface-900 dark:text-surface-50">
              Grammar Master
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-surface-700 dark:text-surface-300" />
              ) : (
                <Sun className="w-5 h-5 text-surface-700 dark:text-surface-300" />
              )}
            </button>

            <Link to="/login">
              <Button variant="ghost">Войти</Button>
            </Link>
            <Link to="/register">
              <Button variant="primary">Начать</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-surface-200 dark:border-surface-800 bg-white dark:bg-surface-900 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-surface-600 dark:text-surface-400">
            <p>&copy; 2026 Grammar Master. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
