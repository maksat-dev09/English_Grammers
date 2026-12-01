import { Link } from 'react-router-dom';
import { BookOpen, TrendingUp, Clock, ArrowRight } from 'lucide-react';
import { Card, Button } from '../../components/ui';
import { useAuthContext } from '../../contexts/AuthContext';
import { getUserProgress, getOverallProgress, getRecentActivity } from '../../services/progress';
import { grammarInventory } from '../../data/grammarData';
import { UserProgress, ExerciseAttempt, Section } from '../../types';

export function DashboardPage() {
  const { user } = useAuthContext();
  
  if (!user) return null;

  const overallProgress = getOverallProgress(user.id);
  const recentActivity = getRecentActivity(user.id, 5);
  const userProgress = getUserProgress(user.id);

  // Get recently studied tenses
  const recentTenses = [...new Set(
    recentActivity.map((a: ExerciseAttempt) => a.tenseId)
  )].slice(0, 3);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-surface-900 dark:text-surface-50 mb-2">
          Привет! 👋
        </h1>
        <p className="text-surface-600 dark:text-surface-400">
          Продолжайте изучать английскую грамматику
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card padding="lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-950 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-brand-600 dark:text-brand-400" />
            </div>
            <div>
              <p className="text-sm text-surface-600 dark:text-surface-400 mb-1">Общий прогресс</p>
              <p className="text-2xl font-bold text-surface-900 dark:text-surface-50">
                {overallProgress.percentage}%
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
              <p className="text-sm text-surface-600 dark:text-surface-400 mb-1">Упражнений выполнено</p>
              <p className="text-2xl font-bold text-surface-900 dark:text-surface-50">
                {overallProgress.completed}
              </p>
            </div>
          </div>
        </Card>

        <Card padding="lg">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
              <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-surface-600 dark:text-surface-400 mb-1">Активность</p>
              <p className="text-2xl font-bold text-surface-900 dark:text-surface-50">
                {recentActivity.length > 0 ? 'Сегодня' : 'Нет данных'}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Continue Learning */}
      {recentTenses.length > 0 ? (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-surface-900 dark:text-surface-50">
              Продолжить обучение
            </h2>
            <Link to="/app/grammar">
              <Button variant="ghost" size="sm" className="gap-1">
                Все темы
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {recentTenses.map((tenseId: string) => {
              const tense = grammarInventory[tenseId];
              const progress = userProgress.filter((p: UserProgress) => p.tenseId === tenseId);
              const completed = progress.reduce((sum: number, p: UserProgress) => sum + p.completed, 0);
              const total = progress.reduce((sum: number, p: UserProgress) => sum + p.total, 0);
              const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

              return (
                <Link key={tenseId} to={`/app/grammar/${tenseId}`}>
                  <Card padding="md" hover>
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                      style={{ backgroundColor: `${tense.accentColor}20` }}
                    >
                      <BookOpen className="w-5 h-5" style={{ color: tense.accentColor }} />
                    </div>
                    <h3 className="font-semibold text-surface-900 dark:text-surface-50 mb-2">
                      {tense.tenseName}
                    </h3>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-surface-200 dark:bg-surface-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${percentage}%`,
                            backgroundColor: tense.accentColor,
                          }}
                        />
                      </div>
                      <span className="text-sm font-medium text-surface-600 dark:text-surface-400">
                        {percentage}%
                      </span>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      ) : (
        <Card padding="lg" className="mb-8 text-center">
          <BookOpen className="w-12 h-12 text-surface-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-surface-900 dark:text-surface-50 mb-2">
            Начните изучение
          </h3>
          <p className="text-surface-600 dark:text-surface-400 mb-4">
            Выберите тему из библиотеки грамматики
          </p>
          <Link to="/app/grammar">
            <Button>Перейти к грамматике</Button>
          </Link>
        </Card>
      )}

      {/* Recent Activity */}
      {recentActivity.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-surface-900 dark:text-surface-50">
              Последняя активность
            </h2>
            <Link to="/app/progress">
              <Button variant="ghost" size="sm" className="gap-1">
                Весь прогресс
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <Card padding="none">
            <div className="divide-y divide-surface-200 dark:divide-surface-800">
              {recentActivity.map((attempt) => {
                const tense = grammarInventory[attempt.tenseId];
                const section = tense.sections.find((s: Section) => s.id === attempt.sectionId);
                const percentage = Math.round((attempt.score / attempt.total) * 100);
                const date = new Date(attempt.timestamp);
                const timeAgo = getTimeAgo(date);

                return (
                  <div key={attempt.id} className="p-4 hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${tense.accentColor}20` }}
                        >
                          <BookOpen className="w-5 h-5" style={{ color: tense.accentColor }} />
                        </div>
                        <div>
                          <p className="font-medium text-surface-900 dark:text-surface-50">
                            {tense.tenseName}
                          </p>
                          <p className="text-sm text-surface-600 dark:text-surface-400">
                            {section?.title}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-surface-900 dark:text-surface-50">
                          {percentage}%
                        </p>
                        <p className="text-sm text-surface-500 dark:text-surface-400">
                          {timeAgo}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

function getTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Только что';
  if (diffMins < 60) return `${diffMins} мин назад`;
  if (diffHours < 24) return `${diffHours} ч назад`;
  if (diffDays < 7) return `${diffDays} дн назад`;
  
  return date.toLocaleDateString('ru-RU');
}
