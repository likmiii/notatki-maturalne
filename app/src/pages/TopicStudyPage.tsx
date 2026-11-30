import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  FlaskConical,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { CHEMIZM_ZYCIA_TOPICS } from '../content/topics/chemizm-zycia';
import { CHEMIZM_ZYCIA_TASKS } from '../content/topics/chemizm-zycia-tasks';
import { BiologyDiagram } from '../components/BiologyDiagrams';
import { TaskCard } from '../components/TaskCard';
import { useApp } from '../contexts/AppContext';

type StudyStep = 'learn' | 'recall' | 'practice';
const STEP_ORDER: StudyStep[] = ['learn', 'recall', 'practice'];

export function TopicStudyPage() {
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();
  const { progress, setCurriculumStatus } = useApp();

  const topicIndex = Math.max(
    0,
    CHEMIZM_ZYCIA_TOPICS.findIndex((t) => t.id === topicId)
  );
  const topic = CHEMIZM_ZYCIA_TOPICS[topicIndex];

  const [step, setStep] = useState<StudyStep>('learn');
  const [clozeMode, setClozeMode] = useState(false);
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
  const [recallText, setRecallText] = useState('');
  const [showCompare, setShowCompare] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(5 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setStep('learn');
    setClozeMode(false);
    setRevealedKeys({});
    setRecallText('');
    setShowCompare(false);
    setSecondsLeft(5 * 60);
    setTimerRunning(false);
  }, [topic.id]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const topicTasks = useMemo(
    () => CHEMIZM_ZYCIA_TASKS.filter((t) => t.topicId === topic.id),
    [topic.id]
  );

  const isTopicDone = topic.curriculumIds.every((id) => progress.curriculum[id] === 'done');

  const handleToggleTopicDone = async () => {
    const nextStatus = isTopicDone ? 'review' : 'done';
    await Promise.all(topic.curriculumIds.map((id) => setCurriculumStatus(id, nextStatus)));
  };

  const toggleDiagramKey = (key: string) => {
    setRevealedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const prevTopic = topicIndex > 0 ? CHEMIZM_ZYCIA_TOPICS[topicIndex - 1] : null;
  const nextTopic =
    topicIndex < CHEMIZM_ZYCIA_TOPICS.length - 1 ? CHEMIZM_ZYCIA_TOPICS[topicIndex + 1] : null;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const currentStepIdx = STEP_ORDER.indexOf(step);

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Compact Breadcrumb + Topic Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-ink-primary transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Wszystkie tematy</span>
        </Link>

        <select
          value={topic.id}
          onChange={(e) => navigate(`/temat/${e.target.value}`)}
          aria-label="Zmień temat"
          className="h-9 px-3 rounded-lg border border-border-hairline bg-surface text-xs font-medium text-ink-primary cursor-pointer"
        >
          {CHEMIZM_ZYCIA_TOPICS.map((item) => (
            <option key={item.id} value={item.id}>
              0{item.order} · {item.shortTitle}
            </option>
          ))}
        </select>
      </div>

      {/* Editorial Borderless Topic Header */}
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="font-mono text-xs text-ink-secondary tabular-nums flex flex-wrap items-center gap-2">
            <span>
              Temat 0{topic.order} / 0{CHEMIZM_ZYCIA_TOPICS.length} · ok. {topic.estimatedMinutes} min
            </span>
            <span className="text-ink-muted">·</span>
            <span className="text-brand-green font-medium">
              Wymagania {topic.curriculumIds.join(', ')}
            </span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-normal tracking-[-0.02em] text-ink-primary leading-tight">
            {topic.shortTitle}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => void handleToggleTopicDone()}
          className={`inline-flex items-center gap-2 h-9 px-3.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer self-start sm:self-auto ${
            isTopicDone
              ? 'bg-brand-green-soft border-brand-green text-brand-green'
              : 'bg-surface border-border-hairline text-ink-primary hover:border-brand-green'
          }`}
        >
          <Check className="w-3.5 h-3.5" strokeWidth={1.8} />
          <span>{isTopicDone ? 'Temat opanowany' : 'Oznacz jako opanowany'}</span>
        </button>
      </header>

      {/* Architectural Underlined Stepper */}
      <nav
        aria-label="Kroki nauki tematu"
        className="border-b border-border-hairline flex items-center gap-6 overflow-x-auto"
      >
        {(
          [
            ['learn', '01', 'Zrozum ze schematu'],
            ['recall', '02', 'Sprawdź z pamięci'],
            ['practice', '03', `Zadania CKE (${topicTasks.length})`],
          ] as [StudyStep, string, string][]
        ).map(([key, num, label], idx) => {
          const active = step === key;
          const passed = idx < currentStepIdx;

          return (
            <button
              key={key}
              type="button"
              onClick={() => setStep(key)}
              aria-current={active ? 'step' : undefined}
              className={`relative pb-3 pt-1 inline-flex items-center gap-2 text-sm whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? 'text-brand-green font-semibold'
                  : 'text-ink-secondary hover:text-ink-primary font-medium'
              }`}
            >
              <span
                className={`font-mono text-xs tabular-nums ${
                  active || passed ? 'text-brand-green' : 'text-ink-muted'
                }`}
              >
                {passed ? <Check className="w-3.5 h-3.5 inline" strokeWidth={2} /> : num}
              </span>
              <span>{label}</span>
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-green"
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* STEP 1: Learn with Diagrams */}
      {step === 'learn' && (
        <div className="space-y-6">
          {topic.diagrams.map((diagram, idx) => (
            <figure
              key={diagram.id}
              className="bg-surface border border-border-hairline rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(24,25,23,0.04)]"
            >
              <figcaption className="px-5 py-3.5 border-b border-border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-ink-primary">{diagram.title}</div>
                  <div className="text-xs text-ink-secondary mt-0.5">{diagram.caption}</div>
                </div>

                {idx === 0 && (
                  <div className="flex items-center gap-2 shrink-0">
                    {clozeMode && Object.keys(revealedKeys).length > 0 && (
                      <button
                        type="button"
                        onClick={() => setRevealedKeys({})}
                        className="h-8 px-2.5 rounded-lg border border-border-hairline text-xs font-medium text-ink-secondary hover:text-ink-primary inline-flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>Zakryj ponownie</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setClozeMode((m) => !m);
                        setRevealedKeys({});
                      }}
                      className={`h-8 px-3 rounded-lg text-xs font-medium border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                        clozeMode
                          ? 'bg-warn-soft border-warn-border text-warn'
                          : 'bg-sidebar border-border-hairline hover:border-brand-green text-ink-primary'
                      }`}
                    >
                      {clozeMode ? (
                        <EyeOff className="w-3.5 h-3.5" strokeWidth={1.5} />
                      ) : (
                        <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />
                      )}
                      <span>
                        {clozeMode ? 'Tryb zakrywania: włączony' : 'Tryb zakrywania etykiet'}
                      </span>
                    </button>
                  </div>
                )}
              </figcaption>
              <div className="p-4 md:p-6 atlas-plate-bg">
                <BiologyDiagram
                  id={diagram.id}
                  clozeMode={clozeMode}
                  revealedKeys={revealedKeys}
                  onToggleKey={toggleDiagramKey}
                />
                {clozeMode && idx === 0 && (
                  <p className="mt-3 text-center text-xs text-warn">
                    Kliknij dowolny zakryty kafelek na schemacie, aby sprawdzić swoją pamięć.
                  </p>
                )}
              </div>
            </figure>
          ))}

          {/* Key takeaways — ruled scientific notes */}
          <section className="bg-surface border border-border-hairline rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(24,25,23,0.04)]">
            <div className="px-5 py-3.5 border-b border-border-hairline bg-sidebar/60">
              <h2 className="text-sm font-semibold text-ink-primary">
                Najważniejsze do zapamiętania
              </h2>
            </div>
            <div className="divide-y divide-border-hairline">
              {topic.keyRules.map((rule, idx) => (
                <div
                  key={rule.title}
                  className="px-5 py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-start"
                >
                  <div className="md:col-span-4 flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="text-sm font-semibold text-ink-primary">{rule.title}</h3>
                  </div>
                  <div className="md:col-span-8 space-y-1.5">
                    <p className="text-sm text-ink-secondary leading-relaxed">{rule.mechanism}</p>
                    {rule.example && (
                      <p className="text-xs text-brand-green font-medium leading-relaxed">
                        {rule.example}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Experiment (if required for this topic) */}
          {topic.experiment && (
            <section className="bg-surface border border-border-hairline rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(24,25,23,0.04)]">
              <div className="px-5 py-3.5 border-b border-border-hairline bg-sidebar/60 flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-brand-green shrink-0" strokeWidth={1.5} />
                <h2 className="text-sm font-semibold text-ink-primary">Doświadczenie na maturę</h2>
              </div>
              <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-1">
                  <div className="text-xs text-ink-muted">Problem badawczy</div>
                  <p className="text-ink-primary">{topic.experiment.researchProblem}</p>
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-ink-muted">Próba kontrolna i badawcza</div>
                  <p className="text-ink-secondary text-xs leading-relaxed">
                    <strong className="text-ink-primary font-medium">Kontrolna:</strong>{' '}
                    {topic.experiment.controlTrial}{' '}
                    <strong className="text-ink-primary font-medium">Badawcza:</strong>{' '}
                    {topic.experiment.testTrial}
                  </p>
                </div>
                <div className="md:col-span-2 pt-3 border-t border-border-hairline space-y-1">
                  <div className="text-xs font-medium text-brand-green">Obserwacja i wniosek</div>
                  <p className="text-ink-primary text-sm leading-relaxed">
                    {topic.experiment.observation} {topic.experiment.conclusion}
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Collapsible CKE extras */}
          <details className="bg-surface border border-border-hairline rounded-xl group">
            <summary className="px-5 py-3.5 flex items-center justify-between cursor-pointer list-none text-sm font-medium text-ink-primary">
              <span>Wskazówki maturalne (tablice CKE i częste błędy)</span>
              <ChevronDown
                className="w-4 h-4 text-ink-muted group-open:rotate-180 transition-transform"
                strokeWidth={1.5}
              />
            </summary>
            <div className="px-5 pb-4 pt-3 space-y-3 border-t border-border-hairline text-sm text-ink-secondary">
              <p>
                <strong className="text-brand-green font-medium">Tablice CKE: </strong>
                {topic.ckeFormulaCardHint}
              </p>
              <div className="space-y-2">
                {topic.commonTraps.map((trap) => (
                  <div
                    key={trap}
                    className="px-3.5 py-2.5 rounded-lg bg-warn-soft border border-warn-border text-xs text-warn leading-relaxed flex items-start gap-2"
                  >
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span>{trap}</span>
                  </div>
                ))}
              </div>
            </div>
          </details>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep('recall')}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-brand-green text-white text-sm font-medium hover:bg-brand-green-hover active:scale-[0.98] transition-[background-color,transform] cursor-pointer"
            >
              <span>Dalej: Sprawdź z pamięci</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Active Recall */}
      {step === 'recall' && (
        <section className="bg-surface border border-border-hairline rounded-xl p-6 shadow-[0_1px_2px_rgba(24,25,23,0.04)] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-ink-primary">
                Sprawdź, ile pamiętasz (5 minut)
              </h2>
              <p className="text-sm text-ink-secondary mt-0.5">
                Wypisz z głowy najważniejsze hasła, a potem porównaj z notatką.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm text-ink-primary tabular-nums px-3 h-9 inline-flex items-center rounded-lg bg-canvas border border-border-hairline">
                {mins}:{secs}
              </span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-brand-green text-white hover:bg-brand-green-hover cursor-pointer"
                aria-label={timerRunning ? 'Wstrzymaj stoper' : 'Uruchom stoper'}
              >
                {timerRunning ? (
                  <Pause className="w-4 h-4" strokeWidth={1.5} />
                ) : (
                  <Play className="w-4 h-4" strokeWidth={1.5} />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(5 * 60);
                }}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-surface border border-border-hairline text-ink-secondary hover:text-ink-primary cursor-pointer"
                aria-label="Resetuj stoper"
              >
                <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <ul className="rounded-lg bg-canvas border border-border-hairline p-4 list-disc pl-8 text-xs text-ink-secondary space-y-1.5">
            {topic.blurtingPrompts.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          <div
            className={`grid gap-4 ${showCompare ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}
          >
            <textarea
              rows={8}
              value={recallText}
              onChange={(e) => setRecallText(e.target.value)}
              placeholder="Napisz własnymi słowami lub w punktach, co pamiętasz z tego tematu"
              className="w-full rounded-lg border border-border-hairline bg-canvas p-4 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-green focus:bg-surface"
            />
            {showCompare && (
              <div className="rounded-lg bg-brand-green-soft/75 border border-brand-green-border p-4 space-y-3 overflow-y-auto max-h-64">
                <div className="text-xs font-semibold text-brand-green">
                  Porównaj ze skrótem tematu
                </div>
                {topic.keyRules.map((r) => (
                  <div key={r.title} className="text-xs leading-relaxed">
                    <div className="font-semibold text-ink-primary">{r.title}</div>
                    <div className="text-ink-secondary">{r.mechanism}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setShowCompare((v) => !v)}
              className="h-9 px-4 rounded-lg bg-surface border border-brand-green text-brand-green text-sm font-medium hover:bg-brand-green-soft transition-colors cursor-pointer"
            >
              {showCompare ? 'Ukryj skrót' : 'Pokaż skrót i porównaj'}
            </button>
            <button
              type="button"
              onClick={() => setStep('practice')}
              className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-brand-green text-white text-sm font-medium hover:bg-brand-green-hover transition-colors cursor-pointer"
            >
              <span>Dalej: Zadania CKE</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </section>
      )}

      {/* STEP 3: Practice Tasks */}
      {step === 'practice' && (
        <div className="space-y-4">
          {topicTasks.map((task, idx) => (
            <TaskCard key={task.id} task={task} index={idx} />
          ))}

          <div className="bg-surface border border-border-hairline rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-ink-primary">Gotowe z tym tematem?</div>
              <div className="text-xs text-ink-secondary">
                Oznacz temat jako opanowany albo przejdź do fiszek na powtórkę.
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => void handleToggleTopicDone()}
                className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-brand-green text-white text-sm font-medium hover:bg-brand-green-hover transition-colors cursor-pointer"
              >
                <Check className="w-4 h-4" strokeWidth={1.8} />
                <span>{isTopicDone ? 'Opanowany' : 'Oznacz jako opanowany'}</span>
              </button>
              <Link
                to={`/fiszki?topic=${topic.id}`}
                className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-surface border border-border-hairline text-sm font-medium text-ink-primary hover:border-border-strong transition-colors"
              >
                <span>Fiszki z tego tematu</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Prev / Next Topic Footer */}
      <footer className="flex items-center justify-between pt-5 border-t border-border-hairline">
        {prevTopic ? (
          <Link
            to={`/temat/${prevTopic.id}`}
            className="inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-ink-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>{prevTopic.shortTitle}</span>
          </Link>
        ) : (
          <span />
        )}
        {nextTopic && (
          <Link
            to={`/temat/${nextTopic.id}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-green hover:underline"
          >
            <span>Następny: {nextTopic.shortTitle}</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        )}
      </footer>
    </div>
  );
}
