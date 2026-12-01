import { Link } from 'react-router-dom';
import { BookOpen, Target, TrendingUp, Zap, ArrowRight } from 'lucide-react';
import { Button, Card } from '../components/ui';
import { grammarInventory, tenseCategories } from '../data/grammarData';

export function LandingPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-surface-50 dark:from-surface-900 dark:to-surface-950 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-surface-900 dark:text-surface-50 mb-6 leading-tight">
              Освойте английскую <br />
              <span className="bg-gradient-to-r from-brand-500 to-brand-600 bg-clip-text text-transparent">
                грамматику легко
              </span>
            </h1>
            <p className="text-xl text-surface-600 dark:text-surface-400 mb-8 max-w-2xl mx-auto">
              Интерактивная платформа для изучения 12 английских времён с практическими упражнениями и отслеживанием прогресса
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" className="gap-2">
                  Начать бесплатно
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline">
                  Войти
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-surface-900 dark:text-surface-50">
              Почему Grammar Master?
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card padding="lg" hover>
                <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-950 flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-brand-600 dark:text-brand-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-surface-900 dark:text-surface-50">
                  12 Времён
                </h3>
                <p className="text-surface-600 dark:text-surface-400">
                  Полное покрытие всех английских времён с формулами, примерами и маркерами времени
                </p>
              </Card>

              <Card padding="lg" hover>
                <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-surface-900 dark:text-surface-50">
                  Практические Упражнения
                </h3>
                <p className="text-surface-600 dark:text-surface-400">
                  Более 2000 интерактивных заданий: заполнение пропусков, выбор, порядок слов и перевод
                </p>
              </Card>

              <Card padding="lg" hover>
                <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-950 flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-surface-900 dark:text-surface-50">
                  Отслеживание Прогресса
                </h3>
                <p className="text-surface-600 dark:text-surface-400">
                  Следите за своими достижениями и анализируйте результаты в реальном времени
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Grammar Preview */}
      <section className="py-20 bg-surface-50 dark:bg-surface-900">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-surface-900 dark:text-surface-50">
              Изучайте Все Времена
            </h2>
            <div className="space-y-8">
              {tenseCategories.map((category) => (
                <div key={category.id}>
                  <h3 className="text-xl font-semibold mb-4 text-surface-800 dark:text-surface-200">
                    {category.title}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {category.tenses.map((tenseId: string) => {
                      const tense = grammarInventory[tenseId];
                      return (
                        <Card key={tenseId} padding="md" hover>
                          <div className="flex items-start gap-3">
                            <div
                              className="w-10 h-10 rounded-lg flex items-center justify-center"
                              style={{ backgroundColor: `${tense.accentColor}20` }}
                            >
                              <Zap
                                className="w-5 h-5"
                                style={{ color: tense.accentColor }}
                              />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-surface-900 dark:text-surface-50 mb-1">
                                {tense.tenseName}
                              </h4>
                              <p className="text-sm text-surface-600 dark:text-surface-400 mb-2">
                                {tense.sections.length} разделов • {tense.speakingQuestions.length} устных вопросов
                              </p>
                              <div className="text-xs font-mono text-surface-500 dark:text-surface-500">
                                {tense.formula.affirmative}
                              </div>
                            </div>
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-surface-900 dark:text-surface-50">
              Начните изучать грамматику сегодня
            </h2>
            <p className="text-xl text-surface-600 dark:text-surface-400 mb-8">
              Присоединяйтесь к тысячам студентов, улучшающих свой английский
            </p>
            <Link to="/register">
              <Button size="lg" className="gap-2">
                Начать бесплатно
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
