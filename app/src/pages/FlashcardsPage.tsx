import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Plus, RotateCw } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { CHEMIZM_ZYCIA_TOPICS } from '../content/topics/chemizm-zycia';
import { isFlashcardDue, previewIntervals, type ReviewGrade } from '../lib/fsrs';
import { HedgehogMascot, MASCOT_NAME } from '../components/HedgehogMascot';

const GRADES: { grade: ReviewGrade; label: string; style: string }[] = [
  {
    grade: 'again',
    label: 'Powtórz',
    style: 'border-warn-border bg-warn-soft text-warn hover:bg-warn-border/40',
  },
  {
    grade: 'hard',
    label: 'Trudne',
    style: 'border-border-hairline bg-canvas text-ink-primary hover:bg-sidebar',
  },
  {
    grade: 'good',
    label: 'Dobrze',
    style: 'border-brand-green-border bg-brand-green-soft text-brand-green hover:bg-brand-green hover:text-white',
  },
  {
    grade: 'easy',
    label: 'Łatwe',
    style: 'border-brand-green bg-brand-green text-white hover:bg-brand-green-hover',
  },
];

export function FlashcardsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const topicFromUrl = searchParams.get('topic') ?? 'all';
  const { allFlashcards, progress, reviewFlashcard, addCustomFlashcard } = useApp();

  const [topicFilter, setTopicFilter] = useState<string>(topicFromUrl);
  const [showBack, setShowBack] = useState<boolean>(false);
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [newTopic, setNewTopic] = useState<string>(CHEMIZM_ZYCIA_TOPICS[0].id);
  const [newFront, setNewFront] = useState<string>('');
  const [newBack, setNewBack] = useState<string>('');

  useEffect(() => {
    setTopicFilter(topicFromUrl);
    setShowBack(false);
  }, [topicFromUrl]);

  const filteredCards = useMemo(
    () =>
      topicFilter === 'all'
        ? allFlashcards
        : allFlashcards.filter((card) => card.topicId === topicFilter),
    [allFlashcards, topicFilter]
  );

  const dueCards = useMemo(
    () => filteredCards.filter((card) => isFlashcardDue(progress.flashcards[card.id]?.fsrsState)),
    [filteredCards, progress.flashcards]
  );

  const currentCard = dueCards[0] ?? null;
  const currentState = currentCard ? progress.flashcards[currentCard.id]?.fsrsState : undefined;
  const intervals = useMemo(() => previewIntervals(currentState), [currentState]);

  const progressPct = useMemo(() => {
    if (filteredCards.length === 0) return 100;
    const completed = filteredCards.length - dueCards.length;
    return Math.max(4, Math.round((completed / filteredCards.length) * 100));
  }, [dueCards.length, filteredCards.length]);

  const handleRate = useCallback(
    async (grade: ReviewGrade) => {
      if (!currentCard) return;
      await reviewFlashcard(currentCard.id, currentCard.topicId, grade);
      setShowBack(false);
    },
    [currentCard, reviewFlashcard]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showAddForm) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.code === 'Space' && currentCard && !showBack) {
        e.preventDefault();
        setShowBack(true);
      } else if (showBack && currentCard) {
        if (e.key === '1') void handleRate('again');
        if (e.key === '2') void handleRate('hard');
        if (e.key === '3') void handleRate('good');
        if (e.key === '4') void handleRate('easy');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentCard, handleRate, showAddForm, showBack]);

  const handleAddCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFront.trim() || !newBack.trim()) return;
    await addCustomFlashcard(newTopic, newFront, newBack);
    setNewFront('');
    setNewBack('');
    setShowAddForm(false);
  };

  const topicName = (id: string) => {
    const found = CHEMIZM_ZYCIA_TOPICS.find((t) => t.id === id);
    return found ? `0${found.order} · ${found.shortTitle}` : id;
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-3xl md:text-4xl font-normal tracking-[-0.02em] text-ink-primary">
            Fiszki FSRS
          </h1>
          <p className="text-sm text-ink-secondary">
            Algorytm FSRS dopasowuje termin kolejnej powtórki do tego, jak dobrze pamiętasz kartę.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddForm((v) => !v)}
          className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg bg-surface border border-border-hairline text-xs font-medium text-ink-primary hover:border-brand-green transition-colors cursor-pointer self-start"
        >
          <Plus className="w-4 h-4 text-brand-green" strokeWidth={1.5} />
          <span>Dodaj własną fiszkę</span>
        </button>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <select
          value={topicFilter}
          onChange={(e) => {
            const val = e.target.value;
            setTopicFilter(val);
            setShowBack(false);
            const next = new URLSearchParams(searchParams);
            if (val === 'all') {
              next.delete('topic');
            } else {
              next.set('topic', val);
            }
            setSearchParams(next, { replace: true });
          }}
          aria-label="Filtr tematu fiszek"
          className="h-9 px-3 rounded-lg border border-border-hairline bg-surface text-xs font-medium text-ink-primary cursor-pointer"
        >
          <option value="all">Wszystkie tematy ({allFlashcards.length} kart)</option>
          {CHEMIZM_ZYCIA_TOPICS.map((t) => (
            <option key={t.id} value={t.id}>
              0{t.order} · {t.shortTitle}
            </option>
          ))}
        </select>

        <span className="font-mono text-xs text-ink-secondary tabular-nums">
          Do powtórki teraz: <span className="text-brand-green font-semibold">{dueCards.length}</span>
        </span>
      </div>

      {showAddForm && (
        <form
          onSubmit={(e) => void handleAddCard(e)}
          className="bg-surface border border-brand-green-border rounded-xl p-5 space-y-3 shadow-[0_1px_2px_rgba(24,25,23,0.04)]"
        >
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-ink-primary">Nowa karta w talii FSRS</div>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="text-xs text-ink-secondary hover:text-ink-primary cursor-pointer"
            >
              Anuluj
            </button>
          </div>
          <select
            value={newTopic}
            onChange={(e) => setNewTopic(e.target.value)}
            className="h-9 px-3 rounded-lg border border-border-hairline bg-canvas text-xs text-ink-primary"
          >
            {CHEMIZM_ZYCIA_TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                0{t.order} · {t.shortTitle}
              </option>
            ))}
          </select>
          <input
            type="text"
            required
            value={newFront}
            onChange={(e) => setNewFront(e.target.value)}
            placeholder="Pytanie lub pułapka maturalna"
            className="w-full h-10 px-3.5 rounded-lg border border-border-hairline bg-canvas text-sm text-ink-primary focus:border-brand-green focus:bg-surface"
          />
          <textarea
            rows={3}
            required
            value={newBack}
            onChange={(e) => setNewBack(e.target.value)}
            placeholder="Precyzyjna odpowiedź pod klucz CKE"
            className="w-full px-3.5 py-2.5 rounded-lg border border-border-hairline bg-canvas text-sm text-ink-primary focus:border-brand-green focus:bg-surface"
          />
          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="submit"
              className="h-9 px-4 rounded-lg bg-brand-green text-white text-xs font-medium hover:bg-brand-green-hover transition-colors cursor-pointer"
            >
              Zapisz fiszkę
            </button>
          </div>
        </form>
      )}

      {/* Tactile Index Card Stack */}
      {currentCard ? (
        <div className="relative pb-4">
          {dueCards.length > 2 && (
            <div
              aria-hidden="true"
              className="absolute inset-x-6 bottom-0 h-10 rounded-xl bg-surface/80 border border-border-hairline"
            />
          )}
          {dueCards.length > 1 && (
            <div
              aria-hidden="true"
              className="absolute inset-x-3 bottom-2 h-12 rounded-xl bg-surface border border-border-hairline shadow-[0_2px_8px_rgba(24,25,23,0.04)]"
            />
          )}

          <div className="relative bg-surface border border-border-hairline rounded-xl shadow-[0_8px_24px_rgba(24,25,23,0.06)] overflow-hidden">
            <div className="h-1 bg-sidebar">
              <div
                className="h-full bg-brand-green transition-[width] duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="px-6 py-3.5 border-b border-border-hairline bg-canvas flex items-center justify-between font-mono text-xs">
              <span className="text-brand-green font-semibold">{topicName(currentCard.topicId)}</span>
              <span className="text-ink-muted tabular-nums">Pozostało: {dueCards.length}</span>
            </div>

            <div className="p-6 sm:p-10 space-y-8">
              <div className="min-h-32 flex items-center">
                <p className="font-display text-2xl sm:text-[26px] font-normal text-ink-primary leading-snug tracking-[-0.01em]">
                  {currentCard.front}
                </p>
              </div>

              {showBack ? (
                <div className="space-y-6 pt-6 border-t border-border-hairline">
                  <div className="rounded-lg bg-brand-green-soft/75 border border-brand-green-border p-5 space-y-1.5">
                    <div className="font-mono text-xs font-medium text-brand-green">
                      Odpowiedź wzorcowa
                    </div>
                    <p className="text-sm text-ink-primary leading-relaxed whitespace-pre-line">
                      {currentCard.back}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs text-ink-muted text-center">
                      Oceń stopień opanowania (klawisze{' '}
                      <kbd className="font-mono px-1 py-0.5 rounded bg-sidebar border border-border-hairline text-ink-secondary">
                        1–4
                      </kbd>
                      )
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {GRADES.map(({ grade, label, style }, idx) => (
                        <button
                          key={grade}
                          type="button"
                          onClick={() => void handleRate(grade)}
                          className={`px-3 py-2.5 rounded-lg border text-center active:scale-[0.98] transition-[background-color,color,transform] duration-150 cursor-pointer ${style}`}
                        >
                          <div className="flex items-center justify-center gap-1.5 text-sm font-medium">
                            <kbd className="font-mono text-[11px] opacity-75">{idx + 1}</kbd>
                            <span>{label}</span>
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] opacity-80 tabular-nums">
                            {intervals[grade]}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowBack(true)}
                  className="w-full h-11 inline-flex items-center justify-center gap-2.5 rounded-lg bg-brand-green text-white text-sm font-medium hover:bg-brand-green-hover active:scale-[0.99] transition-[background-color,transform] duration-150 cursor-pointer"
                >
                  <RotateCw className="w-4 h-4" strokeWidth={1.5} />
                  <span>Pokaż odpowiedź</span>
                  <kbd className="ml-1 px-1.5 py-0.5 rounded bg-white/15 font-mono text-[11px]">
                    Spacja
                  </kbd>
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-surface border border-border-hairline rounded-xl p-10 text-center space-y-4 shadow-[0_1px_2px_rgba(24,25,23,0.04)]">
          <div className="flex justify-center">
            <HedgehogMascot mood="cheer" size="lg" />
          </div>
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl font-normal text-ink-primary">
              Kolejka powtórek na dziś pusta
            </h2>
            <p className="text-sm text-ink-secondary max-w-md mx-auto">
              {MASCOT_NAME} zaplanował kolejne powtórki w algorytmie FSRS. Wróć jutro albo sprawdź
              się teraz na zadaniach maturalnych CKE.
            </p>
          </div>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/zadania"
              className="h-9 px-4 rounded-lg bg-brand-green hover:bg-brand-green-hover text-white text-xs font-medium inline-flex items-center"
            >
              Przejdź do zadań CKE
            </Link>
            <button
              type="button"
              onClick={() => setShowAddForm(true)}
              className="h-9 px-4 rounded-lg bg-surface border border-border-hairline hover:bg-sidebar text-xs font-medium text-ink-primary cursor-pointer"
            >
              Dodaj nową fiszkę
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
