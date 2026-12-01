import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight } from 'lucide-react';
import { Card } from '../../components/ui';
import { grammarInventory, tenseCategories } from '../../data/grammarData';
import { useAuthContext } from '../../contexts/AuthContext';
import { getTenseCompletion } from '../../services/progress';

export function GrammarLibraryPage() {
  const { user } = useAuthContext();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-surface-900 dark:text-surface-50 mb-2">
          Библиотека Грамматики
        </h1>
        <p className="text-surface-600 dark:text-surface-400">
          Выберите тему для изучения
        </p>
      </div>

      <div className="space-y-12">
        {tenseCategories.map((category) => (
          <div key={category.id}>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-surface-900 dark:text-surface-50 mb-1">
                {category.title}
              </h2>
              <p className="text-surface-600 dark:text-surface-400">
                {category.description}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {category.tenses.map((tenseId: string) => {
                const tense = grammarInventory[tenseId];
                const completion = user ? getTenseCompletion(user.id, tenseId as any) : 0;

                return (
                  <Link key={tenseId} to={`/app/grammar/${tenseId}`}>
                    <Card padding="lg" hover>
                      <div className="flex items-start gap-4">
                        <div
                          className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${tense.accentColor}20` }}
                        >
                          <BookOpen className="w-7 h-7" style={{ color: tense.accentColor }} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h3 className="text-xl font-semibold text-surface-900 dark:text-surface-50">
                              {tense.tenseName}
                            </h3>
                            <ArrowRight className="w-5 h-5 text-surface-400 flex-shrink-0" />
                          </div>

                          {/* Formula */}
                          <div className="mb-3">
                            <div className="text-sm font-mono bg-surface-100 dark:bg-surface-800 rounded px-2 py-1 text-surface-700 dark:text-surface-300 inline-block">
                              {tense.formula.affirmative}
                            </div>
                          </div>

                          {/* Stats */}
                          <div className="flex flex-wrap gap-4 text-sm text-surface-600 dark:text-surface-400 mb-3">
                            <span>{tense.sections.length} разделов</span>
                            <span>•</span>
                            <span>{tense.speakingQuestions.length} устных вопросов</span>
                            <span>•</span>
                            <span>{tense.verbs.length} глаголов</span>
                          </div>

                          {/* Progress bar */}
                          {completion > 0 && (
                            <div className="flex items-center gap-2">
                              <div className="flex-1 h-2 bg-surface-200 dark:bg-surface-800 rounded-full overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all"
                                  style={{
                                    width: `${completion}%`,
                                    backgroundColor: tense.accentColor,
                                  }}
                                />
                              </div>
                              <span className="text-sm font-medium text-surface-600 dark:text-surface-400">
                                {completion}%
                              </span>
                            </div>
                          )}

                          {/* Time markers preview */}
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {tense.timeMarkers.slice(0, 4).map((marker: string, i: number) => (
                              <span
                                key={i}
                                className="text-xs px-2 py-1 rounded-md bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400"
                              >
                                {marker}
                              </span>
                            ))}
                            {tense.timeMarkers.length > 4 && (
                              <span className="text-xs px-2 py-1 text-surface-500 dark:text-surface-500">
                                +{tense.timeMarkers.length - 4}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
