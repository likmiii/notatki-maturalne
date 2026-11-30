import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, CheckSquare, FileText } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { CHEMIZM_ZYCIA_TOPICS } from '../content/topics/chemizm-zycia';
import { CHEMIZM_ZYCIA_TASKS } from '../content/topics/chemizm-zycia-tasks';
import { isFlashcardDue } from '../lib/fsrs';
import { BiologyDiagram } from '../components/BiologyDiagrams';
import { HedgehogMascot, MASCOT_NAME, type MascotMood } from '../components/HedgehogMascot';

const TOPIC_SUMMARIES: Record<string, string> = {
  '01-sklad-chemiczny': 'Pierwiastki biogenne CHONSP, makro- i mikroelementy (Fe, I, F)',
  '02-woda': 'Dipol wody, wiązania wodorowe, kapilarność i anomalia gęstości 4°C',
  '03-weglowodany': 'Cukry proste, dwucukry, wielocukry (α i β) oraz wykrywanie skrobi',
  '04-bialka': 'Aminokwasy, struktury I–IV-rzędowa, koagulacja i denaturacja',
  '05-lipidy': 'Tłuszcze właściwe, fosfolipidy w błonach, cholesterol i karotenoidy',
  '06-kwasy-nukleinowe': 'Budowa nukleotydu, rodzaje wiązań i porównanie DNA z RNA',
};

export function DashboardPage() {
  const { progress, allFlashcards, setCurriculumStatus } = useApp();

  const isTopicDone = (curriculumIds: string[]) =>
    curriculumIds.every((id) => progress.curriculum[id] === 'done');

  const isTopicStarted = (curriculumIds: string[]) =>
    curriculumIds.some(
      (id) => progress.curriculum[id] === 'done' || progress.curriculum[id] === 'review'
    );

  const toggleTopicDone = async (curriculumIds: string[]) => {
    const nextStatus = isTopicDone(curriculumIds) ? 'review' : 'done';
    await Promise.all(curriculumIds.map((id) => setCurriculumStatus(id, nextStatus)));
  };

  const completedTopics = CHEMIZM_ZYCIA_TOPICS.filter((t) => isTopicDone(t.curriculumIds)).length;

  const dueCount = allFlashcards.filter((card) =>
    isFlashcardDue(progress.flashcards[card.id]?.fsrsState)
  ).length;

  const solvedTaskCount = new Set(progress.taskAttempts.map((a) => a.taskId)).size;

  const nextTopic =
    CHEMIZM_ZYCIA_TOPICS.find((t) => !isTopicDone(t.curriculumIds)) ?? CHEMIZM_ZYCIA_TOPICS[0];

  const [previewTopicId, setPreviewTopicId] = useState<string>(nextTopic.id);
  const previewTopic =
    CHEMIZM_ZYCIA_TOPICS.find((t) => t.id === previewTopicId) ?? nextTopic;

  const mascotMood: MascotMood =
    completedTopics === CHEMIZM_ZYCIA_TOPICS.length
      ? 'cheer'
      : completedTopics > 0 || solvedTaskCount > 0
        ? 'study'
        : 'idle';

  const mascotMessage =
    completedTopics === CHEMIZM_ZYCIA_TOPICS.length
      ? `Wszystkie 6 tematów z Chemizmu życia opanowane. Teraz utrwal całość na zadaniach CKE i fiszkach.`
      : completedTopics > 0
        ? `Dobre tempo — ${completedTopics} z ${CHEMIZM_ZYCIA_TOPICS.length} tematów za Tobą. Kolejny krok to ${nextTopic.shortTitle}${dueCount > 0 ? ` i ${dueCount} fiszek na dziś` : ''}.`
        : `Cześć, tu ${MASCOT_NAME}. Zacznij od tematu „${nextTopic.shortTitle}” — schemat i notatka zajmą ok. ${nextTopic.estimatedMinutes} min.`;

  return (
    <div className="space-y-8">
      {/* Editorial Workspace Header */}
      <header className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <div className="space-y-2">
          <div className="font-mono text-xs font-medium text-brand-green">
            Dział I · Podstawa 2027 (I.1–I.2)
          </div>
          <h1 className="font-display text-3xl md:text-[42px] font-normal tracking-[-0.02em] leading-[1.08] text-ink-primary">
            Chemizm życia
          </h1>
          <p className="text-sm text-ink-secondary max-w-xl leading-relaxed">
            Sześć zagadnień z podstawy programowej 2027 — każdy temat przejdziesz przez
            interaktywny schemat, sprawdzenie z pamięci i zadania maturalne CKE.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            to={`/temat/${nextTopic.id}`}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-brand-green text-white text-sm font-medium hover:bg-brand-green-hover active:scale-[0.98] transition-[background-color,transform] duration-150"
          >
            <span>
              Kontynuuj: 0{nextTopic.order} {nextTopic.shortTitle}
            </span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
          <Link
            to="/fiszki"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-surface border border-border-hairline text-sm font-medium text-ink-primary hover:border-border-strong transition-colors"
          >
            <span>Powtórz fiszki</span>
            <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-sidebar text-ink-secondary tabular-nums">
              {dueCount}
            </span>
          </Link>
        </div>
      </header>

      {/* Spajk Mascot Companion Strip */}
      <section className="bg-surface border border-border-hairline rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_1px_2px_rgba(24,25,23,0.03)]">
        <div className="flex items-center gap-4 min-w-0">
          <HedgehogMascot mood={mascotMood} size="md" />
          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-ink-primary">{MASCOT_NAME}</span>
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-brand-green-soft text-brand-green">
                Przewodnik po biologii
              </span>
            </div>
            <p className="text-sm text-ink-secondary leading-relaxed">{mascotMessage}</p>
          </div>
        </div>

        <Link
          to={`/temat/${nextTopic.id}`}
          className="text-xs font-medium text-brand-green hover:underline inline-flex items-center gap-1 shrink-0 self-start sm:self-center"
        >
          <span>Otwórz temat</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
        </Link>
      </section>

      {/* Quiet 3-Metric Summary Bar */}
      <section className="grid grid-cols-1 sm:grid-cols-3 bg-surface border border-border-hairline rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-border-hairline shadow-[0_1px_2px_rgba(24,25,23,0.04)]">
        <div className="p-5 space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-ink-secondary">Opanowane tematy</span>
            <span className="font-mono text-xs font-medium text-brand-green tabular-nums">
              {Math.round((completedTopics / CHEMIZM_ZYCIA_TOPICS.length) * 100)}%
            </span>
          </div>
          <div className="font-mono text-3xl font-medium text-ink-primary tabular-nums leading-none">
            {completedTopics}
            <span className="text-ink-muted font-normal text-lg">
              {' '}
              / {CHEMIZM_ZYCIA_TOPICS.length}
            </span>
          </div>
          <div className="grid grid-cols-6 gap-1.5 pt-1" aria-hidden="true">
            {CHEMIZM_ZYCIA_TOPICS.map((t) => {
              const done = isTopicDone(t.curriculumIds);
              const started = !done && isTopicStarted(t.curriculumIds);
              return (
                <span
                  key={t.id}
                  title={t.shortTitle}
                  className={`h-1.5 rounded-full transition-colors ${
                    done
                      ? 'bg-brand-green'
                      : started
                        ? 'bg-warn'
                        : 'bg-border-hairline'
                  }`}
                />
              );
            })}
          </div>
        </div>

        <div className="p-5 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-ink-secondary">Fiszki FSRS na dziś</span>
            <Link
              to="/fiszki"
              className="text-xs font-medium text-brand-green hover:underline inline-flex items-center gap-1"
            >
              <span>Rozpocznij</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-3xl font-medium text-ink-primary tabular-nums leading-none">
              {dueCount}
            </span>
            <span className="text-xs text-ink-secondary">kart w kolejce algorytmu</span>
          </div>
          <div className="text-xs text-ink-muted flex items-center gap-1.5">
            <span>Skróty:</span>
            <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-sidebar border border-border-hairline text-ink-secondary">
              Spacja
            </kbd>
            <span>i</span>
            <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-sidebar border border-border-hairline text-ink-secondary">
              1–4
            </kbd>
          </div>
        </div>

        <div className="p-5 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-ink-secondary">Zadania maturalne CKE</span>
            <Link
              to="/zadania"
              className="text-xs font-medium text-brand-green hover:underline inline-flex items-center gap-1"
            >
              <span>Otwórz arkusz</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
          </div>
          <div className="font-mono text-3xl font-medium text-ink-primary tabular-nums leading-none">
            {solvedTaskCount}
            <span className="text-ink-muted font-normal text-lg">
              {' '}
              / {CHEMIZM_ZYCIA_TASKS.length}
            </span>
          </div>
          <div className="text-xs text-ink-muted">Samoocena według oficjalnego klucza CKE</div>
        </div>
      </section>

      {/* Asymmetric 12-Column Studio: Syllabus Index (7) + Live Specimen Preview (5) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7: Clean Architectural Syllabus Sheet */}
        <section className="lg:col-span-7 bg-surface border border-border-hairline rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(24,25,23,0.04)]">
          <div className="px-5 py-3.5 border-b border-border-hairline flex items-center justify-between bg-sidebar/60">
            <h2 className="text-sm font-semibold text-ink-primary">Spis tematów</h2>
            <span className="font-mono text-xs text-ink-secondary tabular-nums">
              Podstawa 2027 · I.1–I.2
            </span>
          </div>

          <div className="divide-y divide-border-hairline">
            {CHEMIZM_ZYCIA_TOPICS.map((topic) => {
              const done = isTopicDone(topic.curriculumIds);
              const started = !done && isTopicStarted(topic.curriculumIds);
              const taskCount = CHEMIZM_ZYCIA_TASKS.filter((t) => t.topicId === topic.id).length;

              return (
                <div
                  key={topic.id}
                  onMouseEnter={() => setPreviewTopicId(topic.id)}
                  className="px-5 py-4 flex items-center justify-between gap-4 hover:bg-canvas transition-colors duration-150 group"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => void toggleTopicDone(topic.curriculumIds)}
                      title={done ? 'Oznacz jako nieopanowany' : 'Oznacz jako opanowany'}
                      aria-label={
                        done
                          ? `Oznacz temat ${topic.shortTitle} jako do powtórki`
                          : `Oznacz temat ${topic.shortTitle} jako opanowany`
                      }
                      className={`mt-1 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        done
                          ? 'bg-brand-green border-brand-green text-white'
                          : started
                            ? 'border-warn bg-warn-soft text-warn'
                            : 'border-border-strong hover:border-brand-green bg-surface'
                      }`}
                    >
                      {done && <Check className="w-3 h-3" strokeWidth={2.5} />}
                    </button>

                    <Link to={`/temat/${topic.id}`} className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs text-ink-muted tabular-nums">
                          0{topic.order}
                        </span>
                        <span
                          className={`text-[15px] font-medium transition-colors ${
                            done
                              ? 'text-ink-secondary group-hover:text-brand-green'
                              : 'text-ink-primary group-hover:text-brand-green'
                          }`}
                        >
                          {topic.shortTitle}
                        </span>
                        {done && (
                          <span className="text-xs text-brand-green font-medium">Opanowany</span>
                        )}
                        {!done && started && (
                          <span className="text-xs text-warn font-medium">Do powtórki</span>
                        )}
                      </div>
                      <p className="text-xs text-ink-secondary line-clamp-1">
                        {TOPIC_SUMMARIES[topic.id]}
                      </p>
                    </Link>
                  </div>

                  <Link
                    to={`/temat/${topic.id}`}
                    className="flex items-center gap-4 shrink-0"
                  >
                    <div className="hidden sm:block text-right font-mono text-xs text-ink-muted tabular-nums">
                      <div>
                        {topic.diagrams.length} sch. · {taskCount} zad.
                      </div>
                      <div>{topic.estimatedMinutes} min</div>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 text-ink-muted group-hover:text-brand-green group-hover:translate-x-0.5 transition-[color,transform]"
                      strokeWidth={1.5}
                    />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right 5: Live Scientific Specimen Plate + Materials */}
        <div className="lg:col-span-5 space-y-5">
          <section className="bg-surface border border-border-hairline rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(24,25,23,0.04)]">
            <div className="px-5 py-3.5 border-b border-border-hairline flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="font-mono text-[11px] text-ink-muted tabular-nums">
                  Podgląd tablicy · 0{previewTopic.order}
                </div>
                <div className="text-sm font-medium text-ink-primary truncate">
                  {previewTopic.diagrams[0].title}
                </div>
              </div>
              <Link
                to={`/temat/${previewTopic.id}`}
                className="text-xs font-medium text-brand-green hover:underline shrink-0 inline-flex items-center gap-1"
              >
                <span>Ucz się</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
            </div>

            <div className="p-4 atlas-plate-bg">
              <BiologyDiagram id={previewTopic.diagrams[0].id} />
            </div>

            <div className="px-4 py-2.5 border-t border-border-hairline bg-surface flex items-center justify-between gap-2">
              <span className="text-xs text-ink-secondary">Tablice działu</span>
              <div className="flex items-center gap-1">
                {CHEMIZM_ZYCIA_TOPICS.map((t) => {
                  const active = t.id === previewTopic.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setPreviewTopicId(t.id)}
                      title={t.shortTitle}
                      className={`w-7 h-7 rounded-md font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                        active
                          ? 'bg-brand-green text-white font-medium'
                          : 'text-ink-secondary hover:bg-sidebar hover:text-ink-primary'
                      }`}
                    >
                      0{t.order}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Quiet CKE Reference List */}
          <section className="bg-surface border border-border-hairline rounded-xl divide-y divide-border-hairline shadow-[0_1px_2px_rgba(24,25,23,0.04)]">
            <Link
              to="/podstawa"
              className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-canvas transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <CheckSquare className="w-4 h-4 text-brand-green shrink-0" strokeWidth={1.5} />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-ink-primary group-hover:text-brand-green transition-colors">
                    Podstawa programowa 2027
                  </div>
                  <div className="text-xs text-ink-secondary">
                    18 działów · 300 wymagań maturalnych
                  </div>
                </div>
              </div>
              <ArrowRight
                className="w-4 h-4 text-ink-muted group-hover:text-brand-green shrink-0"
                strokeWidth={1.5}
              />
            </Link>

            <Link
              to="/sciaga"
              className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-canvas transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <FileText className="w-4 h-4 text-brand-green shrink-0" strokeWidth={1.5} />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-ink-primary group-hover:text-brand-green transition-colors">
                    Ściąga i karta wzorów CKE
                  </div>
                  <div className="text-xs text-ink-secondary">
                    Czasowniki operacyjne i wykaz tablic
                  </div>
                </div>
              </div>
              <ArrowRight
                className="w-4 h-4 text-ink-muted group-hover:text-brand-green shrink-0"
                strokeWidth={1.5}
              />
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
