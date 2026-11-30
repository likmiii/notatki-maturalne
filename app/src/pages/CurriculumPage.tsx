import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import curriculumRaw from '../content/curriculum-2027.json';
import type { CurriculumDataset, CurriculumStatus, ParetoPriority } from '../types/study';
import { useApp } from '../contexts/AppContext';

const curriculum = curriculumRaw as CurriculumDataset;

const STATUS_LABELS: Record<CurriculumStatus, string> = {
  todo: 'Do nauki',
  review: 'Do powtórki',
  done: 'Umiem',
};

const NEXT_STATUS: Record<CurriculumStatus, CurriculumStatus> = {
  todo: 'review',
  review: 'done',
  done: 'todo',
};

const PRIORITY_LABELS: Record<ParetoPriority, string> = {
  high: 'Wysoki zwrot pkt',
  medium: 'Średni zwrot pkt',
  compact: 'Kompaktowo',
};

export function CurriculumPage() {
  const { progress, setCurriculumStatus } = useApp();
  const [query, setQuery] = useState('');
  const [chapterFilter, setChapterFilter] = useState<'demo' | 'all'>('demo');
  const [statusFilter, setStatusFilter] = useState<'all' | CurriculumStatus>('all');

  const doneTotal = useMemo(
    () =>
      curriculum.chapters
        .flatMap((c) => c.items)
        .filter((i) => progress.curriculum[i.id] === 'done').length,
    [progress.curriculum]
  );

  const visibleChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return curriculum.chapters
      .filter((ch) => (chapterFilter === 'demo' ? ch.hasDemoContent : true))
      .map((ch) => {
        const items = ch.items.filter((item) => {
          const st: CurriculumStatus = progress.curriculum[item.id] ?? 'todo';
          if (statusFilter !== 'all' && st !== statusFilter) return false;
          if (!q) return true;
          return (
            item.text.toLowerCase().includes(q) ||
            item.id.toLowerCase().includes(q) ||
            item.section.toLowerCase().includes(q) ||
            ch.title.toLowerCase().includes(q)
          );
        });
        return { ...ch, items };
      })
      .filter((ch) => ch.items.length > 0);
  }, [chapterFilter, progress.curriculum, query, statusFilter]);

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-3xl md:text-4xl font-normal tracking-[-0.02em] text-ink-primary">
            Podstawa programowa 2027
          </h1>
          <p className="text-sm text-ink-secondary">
            Odznaczaj punkty, które już umiesz — lista obejmuje aktualne wymagania na maturę CKE.
          </p>
        </div>
        <div className="font-mono text-xs text-ink-secondary tabular-nums">
          Umiem: <span className="text-brand-green font-semibold">{doneTotal}</span> /{' '}
          {curriculum.totalItems}
        </div>
      </header>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2"
            strokeWidth={1.5}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Szukaj wymagania"
            className="w-full h-9 pl-9 pr-3 rounded-lg border border-border-hairline bg-surface text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-green"
          />
        </div>

        <div className="flex items-center gap-1 bg-sidebar border border-border-hairline rounded-lg p-1 shrink-0">
          <button
            type="button"
            onClick={() => setChapterFilter('demo')}
            className={`h-7 px-3 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              chapterFilter === 'demo'
                ? 'bg-brand-green text-white'
                : 'text-ink-secondary hover:text-ink-primary'
            }`}
          >
            Dział I
          </button>
          <button
            type="button"
            onClick={() => setChapterFilter('all')}
            className={`h-7 px-3 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              chapterFilter === 'all'
                ? 'bg-brand-green text-white'
                : 'text-ink-secondary hover:text-ink-primary'
            }`}
          >
            Wszystkie 18 działów
          </button>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | CurriculumStatus)}
          aria-label="Filtr statusu"
          className="h-9 px-3 rounded-lg border border-border-hairline bg-surface text-xs font-medium text-ink-primary cursor-pointer"
        >
          <option value="all">Każdy status</option>
          <option value="todo">Do nauki</option>
          <option value="review">Do powtórki</option>
          <option value="done">Opanowane</option>
        </select>
      </div>

      <div className="space-y-5">
        {visibleChapters.map((ch) => {
          const chDone = ch.items.filter((i) => progress.curriculum[i.id] === 'done').length;
          return (
            <section
              key={ch.id}
              className="bg-surface border border-border-hairline rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(24,25,23,0.03)]"
            >
              <div className="px-6 py-3.5 bg-sidebar/60 border-b border-border-hairline flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold text-brand-green">
                    {ch.roman}.
                  </span>
                  <h2 className="text-sm font-semibold text-ink-primary">{ch.title}</h2>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {PRIORITY_LABELS[ch.priority]}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-ink-secondary tabular-nums">
                    {chDone}/{ch.items.length}
                  </span>
                  {ch.hasDemoContent && (
                    <Link
                      to="/temat/01-sklad-chemiczny"
                      className="inline-flex items-center gap-1 text-xs font-medium text-brand-green hover:underline"
                    >
                      <span>Otwórz moduł</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </Link>
                  )}
                </div>
              </div>

              <div className="divide-y divide-border-hairline">
                {ch.items.map((item) => {
                  const status: CurriculumStatus = progress.curriculum[item.id] ?? 'todo';
                  return (
                    <div
                      key={item.id}
                      className="px-6 py-4 flex items-start justify-between gap-4 hover:bg-canvas transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted mb-1">
                          <span className="text-brand-green font-semibold">{item.id}</span>
                          <span>·</span>
                          <span className="font-sans">{item.section}</span>
                        </div>
                        <p className="text-sm text-ink-primary leading-relaxed">{item.text}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void setCurriculumStatus(item.id, NEXT_STATUS[status])}
                        className={`shrink-0 h-8 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                          status === 'done'
                            ? 'bg-brand-green-soft border-brand-green text-brand-green'
                            : status === 'review'
                              ? 'bg-warn-soft border-warn-border text-warn'
                              : 'bg-surface border-border-hairline text-ink-secondary hover:border-border-strong'
                        }`}
                      >
                        {STATUS_LABELS[status]}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}

        {visibleChapters.length === 0 && (
          <div className="bg-surface border border-border-hairline rounded-xl p-10 text-center text-sm text-ink-muted">
            Brak wymagań spełniających wybrane filtry.
          </div>
        )}
      </div>
    </div>
  );
}
