import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, MessageSquare } from 'lucide-react';
import { Card, Button } from '../../components/ui';
import { grammarInventory } from '../../data/grammarData';
import { TenseId, Section } from '../../types';

export function TensePage() {
  const { tenseId } = useParams<{ tenseId: string }>();
  
  if (!tenseId || !(tenseId in grammarInventory)) {
    return (
      <div className="text-center py-12">
        <p className="text-surface-600 dark:text-surface-400">Тема не найдена</p>
        <Link to="/app/grammar">
          <Button variant="outline" className="mt-4">Вернуться к библиотеке</Button>
        </Link>
      </div>
    );
  }

  const tense = grammarInventory[tenseId as TenseId];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <Link
          to="/app/grammar"
          className="inline-flex items-center gap-2 text-surface-600 dark:text-surface-400 hover:text-surface-900 dark:hover:text-surface-100 mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Назад к библиотеке</span>
        </Link>
        <div className="flex items-start gap-4">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: `${tense.accentColor}20` }}
          >
            <BookOpen className="w-8 h-8" style={{ color: tense.accentColor }} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-surface-900 dark:text-surface-50 mb-2">
              {tense.tenseName}
            </h1>
            <p className="text-surface-600 dark:text-surface-400">
              {tense.sections.length} разделов • {tense.speakingQuestions.length} устных вопросов
            </p>
          </div>
        </div>
      </div>

      {/* Formula Card */}
      <Card padding="lg" className="mb-8">
        <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-50 mb-4">
          Формулы
        </h2>
        <div className="space-y-3">
          <div>
            <span className="text-sm font-medium text-surface-600 dark:text-surface-400 block mb-1">
              Утверждение:
            </span>
            <div className="formula-block">{tense.formula.affirmative}</div>
          </div>
          <div>
            <span className="text-sm font-medium text-surface-600 dark:text-surface-400 block mb-1">
              Отрицание:
            </span>
            <div className="formula-block">{tense.formula.negative}</div>
          </div>
          <div>
            <span className="text-sm font-medium text-surface-600 dark:text-surface-400 block mb-1">
              Вопрос:
            </span>
            <div className="formula-block">{tense.formula.question}</div>
          </div>
        </div>
      </Card>

      {/* Time Markers */}
      <Card padding="lg" className="mb-8">
        <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-50 mb-4">
          Маркеры времени
        </h2>
        <div className="flex flex-wrap gap-2">
          {tense.timeMarkers.map((marker: string, i: number) => (
            <span
              key={i}
              className="px-3 py-1.5 rounded-lg bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300 text-sm font-medium"
            >
              {marker}
            </span>
          ))}
        </div>
      </Card>

      {/* Examples */}
      <Card padding="lg" className="mb-8">
        <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-50 mb-4">
          Примеры
        </h2>
        <div className="space-y-2">
          {tense.examples.map((example: string, i: number) => (
            <div
              key={i}
              className="p-3 bg-surface-50 dark:bg-surface-800 rounded-lg text-surface-700 dark:text-surface-300"
            >
              {example}
            </div>
          ))}
        </div>
      </Card>

      {/* Verb Table */}
      <Card padding="lg" className="mb-8">
        <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-50 mb-4">
          Таблица глаголов
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-surface-200 dark:border-surface-800">
                {tense.verbTableColumns.map((col: string, i: number) => (
                  <th key={i} className="pb-3 font-semibold text-surface-700 dark:text-surface-300">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-100 dark:divide-surface-800">
              {tense.verbs.map((verb: any, i: number) => (
                <tr key={i}>
                  <td className="py-2 text-surface-900 dark:text-surface-100">{verb.base}</td>
                  {verb.v1s && <td className="py-2 text-surface-700 dark:text-surface-300">{verb.v1s}</td>}
                  {verb.v2 && <td className="py-2 text-surface-700 dark:text-surface-300">{verb.v2}</td>}
                  {verb.v3 && <td className="py-2 text-surface-700 dark:text-surface-300">{verb.v3}</td>}
                  {verb.ing && <td className="py-2 text-surface-700 dark:text-surface-300">{verb.ing}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Sections */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-surface-900 dark:text-surface-50 mb-4">
          Упражнения
        </h2>
        <div className="space-y-3">
          {tense.sections.map((section: Section) => (
            <Card key={section.id} padding="md" hover>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-medium text-surface-900 dark:text-surface-50 mb-1">
                    {section.title}
                  </h3>
                  <div className="flex items-center gap-3 text-sm text-surface-600 dark:text-surface-400">
                    <span>{section.itemCount} заданий</span>
                    <span>•</span>
                    <span className="capitalize">{getTypeLabel(section.type)}</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" disabled>
                  Скоро
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Speaking Questions */}
      <Card padding="lg">
        <div className="flex items-center gap-2 mb-4">
          <MessageSquare className="w-5 h-5 text-brand-600 dark:text-brand-400" />
          <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-50">
            Вопросы для разговорной практики
          </h2>
        </div>
        <div className="space-y-3">
          {tense.speakingQuestions.map((question: string, i: number) => (
            <div
              key={i}
              className="p-3 bg-surface-50 dark:bg-surface-800 rounded-lg text-surface-700 dark:text-surface-300"
            >
              <span className="font-medium mr-2">{i + 1}.</span>
              {question}
            </div>
          ))}
        </div>
      </Card>

      {/* Note about exercises */}
      <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg">
        <p className="text-sm text-blue-800 dark:text-blue-200">
          <strong>Примечание:</strong> Интерактивные упражнения находятся в разработке. 
          Вы можете использовать оригинальные HTML файлы из папки grammers/ для практики.
        </p>
      </div>
    </div>
  );
}

function getTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    'inline': 'Выбор',
    'typed': 'Ввод текста',
    'choice': 'Множественный выбор',
    'word-order': 'Порядок слов',
  };
  return labels[type] || type;
}
