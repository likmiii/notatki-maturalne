import { useMemo, useState } from 'react';
import { AlertTriangle, BookmarkPlus, Check, RotateCcw } from 'lucide-react';
import type { CkeTask } from '../types/study';
import { useApp } from '../contexts/AppContext';

export function TaskCard({ task, index }: { task: CkeTask; index: number }) {
  const { progress, recordTaskAttempt, addCustomFlashcard } = useApp();
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [openAnswer, setOpenAnswer] = useState<string>('');
  const [revealed, setRevealed] = useState<boolean>(false);
  const [checkedCriteria, setCheckedCriteria] = useState<boolean[]>(() =>
    task.scoringCriteria.map(() => false)
  );
  const [savedScore, setSavedScore] = useState<number | null>(null);
  const [addedToAnki, setAddedToAnki] = useState<boolean>(false);

  const latestAttempt = useMemo(
    () => progress.taskAttempts.find((a) => a.taskId === task.id) ?? null,
    [progress.taskAttempts, task.id]
  );

  const handleCheckClosed = () => {
    if (!selectedOption) return;
    const isCorrect = selectedOption === task.correctOptionId;
    const score = isCorrect ? task.maxPoints : 0;
    setRevealed(true);
    setSavedScore(score);
    void recordTaskAttempt(task.id, task.topicId, selectedOption, score, task.maxPoints);
  };

  const handleSaveOpenScore = () => {
    const metCount = checkedCriteria.filter(Boolean).length;
    const score =
      task.maxPoints === 1
        ? metCount === task.scoringCriteria.length
          ? 1
          : 0
        : Math.min(task.maxPoints, metCount);
    setSavedScore(score);
    void recordTaskAttempt(
      task.id,
      task.topicId,
      openAnswer.trim() || '(odpowiedź w pamięci)',
      score,
      task.maxPoints
    );
  };

  const handleAddErrorCard = async () => {
    await addCustomFlashcard(
      task.topicId,
      `[CKE • ${task.verb}] ${task.prompt}`,
      task.sampleAnswer
    );
    setAddedToAnki(true);
  };

  const handleReset = () => {
    setSelectedOption('');
    setOpenAnswer('');
    setRevealed(false);
    setCheckedCriteria(task.scoringCriteria.map(() => false));
    setSavedScore(null);
    setAddedToAnki(false);
  };

  const displayedAttemptScore = savedScore ?? latestAttempt?.earnedPoints ?? null;

  return (
    <article className="bg-surface border border-border-hairline rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(24,25,23,0.03)]">
      <div className="px-5 py-3 border-b border-border-hairline bg-canvas flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
          <span className="text-ink-primary font-semibold tabular-nums">Zadanie {index + 1}</span>
          <span
            className={`px-2 py-0.5 rounded font-medium ${
              task.type === 'closed'
                ? 'bg-brand-green-soft text-brand-green'
                : 'bg-warn-soft text-warn border border-warn-border'
            }`}
          >
            {task.verb}
          </span>
          <span className="text-ink-muted">{task.curriculumId}</span>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
          {displayedAttemptScore !== null && (
            <span
              className={`px-2 py-0.5 rounded font-medium ${
                displayedAttemptScore === task.maxPoints
                  ? 'bg-brand-green-soft text-brand-green'
                  : 'bg-warn-soft text-warn'
              }`}
            >
              Ostatni wynik: {displayedAttemptScore}/{task.maxPoints} pkt
            </span>
          )}
          <span className="text-ink-secondary">0–{task.maxPoints} pkt</span>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <p className="text-sm text-ink-secondary leading-relaxed border-l-2 border-border-strong pl-4">
          {task.context}
        </p>

        <p className="text-[15px] font-semibold text-ink-primary leading-snug">{task.prompt}</p>

        {task.type === 'closed' && task.options ? (
          <div className="space-y-2">
            {task.options.map((opt) => {
              const isSelected = selectedOption === opt.id;
              const isCorrect = revealed && opt.id === task.correctOptionId;
              const isWrongSelected = revealed && isSelected && opt.id !== task.correctOptionId;

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={revealed}
                  onClick={() => setSelectedOption(opt.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm flex items-center justify-between gap-3 transition-colors duration-150 cursor-pointer disabled:cursor-default ${
                    isCorrect
                      ? 'bg-brand-green-soft border-brand-green text-brand-green font-medium'
                      : isWrongSelected
                        ? 'bg-danger-soft border-danger text-danger'
                        : isSelected
                          ? 'bg-brand-green-soft/60 border-brand-green text-ink-primary font-medium'
                          : 'bg-canvas border-border-hairline hover:border-border-strong text-ink-primary'
                  }`}
                >
                  <span>{opt.text}</span>
                  {isCorrect && <Check className="w-4 h-4 text-brand-green shrink-0" strokeWidth={2} />}
                </button>
              );
            })}

            {!revealed && (
              <button
                type="button"
                disabled={!selectedOption}
                onClick={handleCheckClosed}
                className="mt-2 h-9 px-4 rounded-lg bg-brand-green text-white text-xs font-medium hover:bg-brand-green-hover active:scale-[0.98] disabled:opacity-40 transition-[background-color,transform] duration-150 cursor-pointer"
              >
                Sprawdź odpowiedź
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <textarea
              rows={3}
              value={openAnswer}
              onChange={(e) => setOpenAnswer(e.target.value)}
              disabled={savedScore !== null}
              placeholder={`Wpisz odpowiedź zgodnie z czasownikiem „${task.verb}”`}
              className="w-full rounded-lg border border-border-hairline bg-canvas px-4 py-3 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-green focus:bg-surface transition-colors"
            />
            {!revealed && (
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="h-9 px-4 rounded-lg bg-brand-green text-white text-xs font-medium hover:bg-brand-green-hover active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer"
              >
                Pokaż klucz CKE i oceń
              </button>
            )}
          </div>
        )}

        {revealed && (
          <div className="pt-4 border-t border-border-hairline space-y-4">
            <div className="rounded-lg bg-brand-green-soft/75 border border-brand-green-border p-4 space-y-1">
              <div className="font-mono text-xs font-medium text-brand-green">
                Przykładowe rozwiązanie CKE
              </div>
              <p className="text-sm text-ink-primary leading-relaxed">{task.sampleAnswer}</p>
            </div>

            {task.examinerWarning && (
              <div className="px-3.5 py-2.5 rounded-lg bg-warn-soft border border-warn-border text-xs text-warn leading-relaxed flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>{task.examinerWarning}</span>
              </div>
            )}

            {task.type === 'open' && savedScore === null && (
              <div className="space-y-2.5">
                <div className="text-xs font-medium text-ink-secondary">
                  Zaznacz spełnione kryteria z zasad oceniania CKE:
                </div>
                {task.scoringCriteria.map((criterion, idx) => (
                  <label
                    key={criterion}
                    className="flex items-start gap-2.5 text-sm text-ink-primary cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={checkedCriteria[idx]}
                      onChange={() =>
                        setCheckedCriteria((prev) => prev.map((v, i) => (i === idx ? !v : v)))
                      }
                      className="mt-1 accent-brand-green"
                    />
                    <span>{criterion}</span>
                  </label>
                ))}
                <button
                  type="button"
                  onClick={handleSaveOpenScore}
                  className="h-9 px-4 rounded-lg bg-brand-green text-white text-xs font-medium hover:bg-brand-green-hover active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer"
                >
                  Zapisz wynik samooceny
                </button>
              </div>
            )}

            {savedScore !== null && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-2 font-mono text-sm tabular-nums">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      savedScore === task.maxPoints ? 'bg-brand-green' : 'bg-warn'
                    }`}
                  />
                  <span>
                    Wynik: {savedScore} / {task.maxPoints} pkt
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {savedScore < task.maxPoints && (
                    <button
                      type="button"
                      disabled={addedToAnki}
                      onClick={() => void handleAddErrorCard()}
                      className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium bg-brand-green-soft text-brand-green hover:bg-brand-green hover:text-white disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {addedToAnki ? (
                        <>
                          <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                          <span>Dodano do fiszek</span>
                        </>
                      ) : (
                        <>
                          <BookmarkPlus className="w-3.5 h-3.5" strokeWidth={1.5} />
                          <span>Dodaj błąd do fiszek</span>
                        </>
                      )}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs text-ink-secondary hover:bg-sidebar transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Powtórz</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
