import { useMemo, useState } from 'react';
import { CHEMIZM_ZYCIA_TOPICS } from '../content/topics/chemizm-zycia';
import { CHEMIZM_ZYCIA_TASKS } from '../content/topics/chemizm-zycia-tasks';
import { TaskCard } from '../components/TaskCard';
import { useApp } from '../contexts/AppContext';

export function TasksPage() {
  const { progress } = useApp();
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'open' | 'closed'>('all');

  const filtered = useMemo(
    () =>
      CHEMIZM_ZYCIA_TASKS.filter((task) => {
        if (topicFilter !== 'all' && task.topicId !== topicFilter) return false;
        if (typeFilter !== 'all' && task.type !== typeFilter) return false;
        return true;
      }),
    [topicFilter, typeFilter]
  );

  const { earnedPoints, maxPoints } = useMemo(() => {
    const latestByTask = new Map<string, number>();
    for (const att of progress.taskAttempts) {
      if (!latestByTask.has(att.taskId)) {
        latestByTask.set(att.taskId, att.earnedPoints);
      }
    }
    const earned = CHEMIZM_ZYCIA_TASKS.reduce(
      (sum, task) => sum + (latestByTask.get(task.id) ?? 0),
      0
    );
    const max = CHEMIZM_ZYCIA_TASKS.reduce((sum, task) => sum + task.maxPoints, 0);
    return { earnedPoints: earned, maxPoints: max };
  }, [progress.taskAttempts]);

  return (
    <div className="space-y-6 max-w-4xl">
      <header className="space-y-1">
        <h1 className="font-display text-3xl md:text-4xl font-normal tracking-[-0.02em] text-ink-primary">
          Zadania maturalne
        </h1>
        <p className="text-sm text-ink-secondary max-w-2xl">
          Wpisz własną odpowiedź, odsłoń klucz CKE i sprawdź łańcuch przyczynowo-skutkowy, za
          który przyznawane są punkty.
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            aria-label="Filtr podtematu"
            className="h-9 px-3 rounded-lg border border-border-hairline bg-surface text-xs font-medium text-ink-primary cursor-pointer"
          >
            <option value="all">Wszystkie podtematy ({CHEMIZM_ZYCIA_TASKS.length})</option>
            {CHEMIZM_ZYCIA_TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                0{t.order} · {t.shortTitle}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 bg-sidebar border border-border-hairline rounded-lg p-1">
            {(
              [
                ['all', 'Wszystkie'],
                ['open', 'Otwarte'],
                ['closed', 'Zamknięte'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setTypeFilter(val)}
                className={`h-7 px-3 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  typeFilter === val
                    ? 'bg-brand-green text-white'
                    : 'text-ink-secondary hover:text-ink-primary'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 font-mono text-xs text-ink-secondary tabular-nums">
          <span>
            Wynik:{' '}
            <strong className="text-brand-green font-semibold">
              {earnedPoints} / {maxPoints} pkt
            </strong>
          </span>
          <span className="text-ink-muted">Wyświetlono: {filtered.length}</span>
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((task, idx) => (
          <TaskCard key={task.id} task={task} index={idx} />
        ))}
      </div>
    </div>
  );
}
