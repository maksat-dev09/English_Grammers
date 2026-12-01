import { Users, BookOpen, TrendingUp, Activity } from 'lucide-react';
import { Card } from '../../components/ui';

export function AdminDashboard() {
  // In a real app, this would fetch data from an API
  const stats = {
    totalUsers: 1,
    totalTenses: 12,
    totalExercises: 2000,
    activeToday: 1,
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-surface-900 dark:text-surface-50 mb-2">
          Панель Администратора
        </h1>
        <p className="text-surface-600 dark:text-surface-400">
          Управление платформой Grammar Master
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card padding="lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-950 flex items-center justify-center">
              <Users className="w-6 h-6 text-brand-600 dark:text-brand-400" />
            </div>
            <div>
              <p className="text-sm text-surface-600 dark:text-surface-400 mb-1">Пользователей</p>
              <p className="text-2xl font-bold text-surface-900 dark:text-surface-50">
                {stats.totalUsers}
              </p>
            </div>
          </div>
        </Card>

        <Card padding="lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <p className="text-sm text-surface-600 dark:text-surface-400 mb-1">Тем грамматики</p>
              <p className="text-2xl font-bold text-surface-900 dark:text-surface-50">
                {stats.totalTenses}
              </p>
            </div>
          </div>
        </Card>

        <Card padding="lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-surface-600 dark:text-surface-400 mb-1">Упражнений</p>
              <p className="text-2xl font-bold text-surface-900 dark:text-surface-50">
                {stats.totalExercises}+
              </p>
            </div>
          </div>
        </Card>

        <Card padding="lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-950 flex items-center justify-center">
              <Activity className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-surface-600 dark:text-surface-400 mb-1">Активных сегодня</p>
              <p className="text-2xl font-bold text-surface-900 dark:text-surface-50">
                {stats.activeToday}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Info Card */}
      <Card padding="lg">
        <h2 className="text-xl font-semibold text-surface-900 dark:text-surface-50 mb-4">
          О платформе
        </h2>
        <div className="space-y-3 text-surface-600 dark:text-surface-400">
          <p>
            <strong>Grammar Master</strong> — это интерактивная платформа для изучения английской грамматики.
          </p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>12 английских времён</li>
            <li>2000+ интерактивных упражнений</li>
            <li>Отслеживание прогресса в реальном времени</li>
            <li>Светлая и тёмная темы</li>
            <li>Аутентификация и защита данных</li>
            <li>Адаптивный дизайн</li>
          </ul>
          <p className="text-sm pt-2">
            Данные хранятся локально в localStorage браузера.
          </p>
        </div>
      </Card>
    </div>
  );
}
