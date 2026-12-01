import { TrendingUp, Calendar, Award } from 'lucide-react';
import { Card } from '../../components/ui';
import { useAuthContext } from '../../contexts/AuthContext';
import { getUserProgress, getOverallProgress, getUserAttempts } from '../../services/progress';
import { grammarInventory, tenseCategories } from '../../data/grammarData';
import { UserProgress } from '../../types';

export function ProgressPage() {
  const { user } = useAuthContext();

  if (!user) return null;

  const overallProgress = getOverallProgress(user.id);
  const userProgress = getUserProgress(user.id);
  const allAttempts = getUserAttempts(user.id);

  // Calculate stats
  const totalTenses = Object.keys(grammarInventory).length;
  const startedTenses = new Set(userProgress.map(p => p.tenseId)).size;
  const averageScore = allAttempts.length > 0
    ? Math.round(allAttempts.reduce((sum, a) => sum + (a.score / a.total * 100), 0) / allAttempts.length)
    : 0;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-surface-900 dark:text-surface-50 mb-2">
          Прогресс Обучения
        </h1>
        <p className="text-surface-600 dark:text-surface-400">
          Отслеживайте свои достижения
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card padding="lg">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-brand-100 dark:bg-brand-950 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            </div>
            <span className="text-sm text-surface-600 dark:text-surface-400">Общий прогресс</span>
          </div>
          <p className="text-3xl font-bold text-surface-900 dark:text-surface-50">
            {overallProgress.percentage}%
          </p>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
            {overallProgress.completed} из {overallProgress.total}
          </p>
        </Card>

        <Card padding="lg">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center">
              <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <span className="text-sm text-surface-600 dark:text-surface-400">Средний балл</span>
          </div>
          <p className="text-3xl font-bold text-surface-900 dark:text-surface-50">
            {averageScore}%
          </p>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
            {allAttempts.length} попыток
          </p>
        </Card>

        <Card padding="lg">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <span className="text-sm text-surface-600 dark:text-surface-400">Начато тем</span>
          </div>
          <p className="text-3xl font-bold text-surface-900 dark:text-surface-50">
            {startedTenses}
          </p>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
            из {totalTenses}
          </p>
        </Card>

        <Card padding="lg">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-950 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <span className="text-sm text-surface-600 dark:text-surface-400">Активность</span>
          </div>
          <p className="text-3xl font-bold text-surface-900 dark:text-surface-50">
            {allAttempts.length}
          </p>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
            упражнений
          </p>
        </Card>
      </div>

      {/* Progress by Category */}
      <div className="space-y-8">
        {tenseCategories.map((category) => {
          const categoryTenses = category.tenses.map((tenseId: string) => {
            const tense = grammarInventory[tenseId];
            const progress = userProgress.filter((p: UserProgress) => p.tenseId === tenseId);
            const completed = progress.reduce((sum: number, p: UserProgress) => sum + p.completed, 0);
            const total = progress.reduce((sum: number, p: UserProgress) => sum + p.total, 0);
            const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

            return {
              tenseId,
              tense,
              completed,
              total,
              percentage,
            };
          });

          return (
            <div key={category.id}>
              <h2 className="text-xl font-semibold text-surface-900 dark:text-surface-50 mb-4">
                {category.title}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {categoryTenses.map(({ tenseId, tense, completed, total, percentage }) => (
                  <Card key={tenseId} padding="lg">
                    <div className="flex items-start gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${tense.accentColor}20` }}
                      >
                        <TrendingUp className="w-6 h-6" style={{ color: tense.accentColor }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-surface-900 dark:text-surface-50 mb-1">
                          {tense.tenseName}
                        </h3>
                        <p className="text-sm text-surface-600 dark:text-surface-400 mb-3">
                          {completed} из {total || tense.sections.reduce((sum, s) => sum + s.itemCount, 0)} упражнений
                        </p>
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
                          <span className="text-sm font-medium text-surface-600 dark:text-surface-400 w-12 text-right">
                            {percentage}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty state */}
      {userProgress.length === 0 && (
        <Card padding="lg" className="text-center">
          <TrendingUp className="w-12 h-12 text-surface-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-surface-900 dark:text-surface-50 mb-2">
            Нет данных о прогрессе
          </h3>
          <p className="text-surface-600 dark:text-surface-400">
            Начните выполнять упражнения, чтобы увидеть свой прогресс
          </p>
        </Card>
      )}
    </div>
  );
}
