import { describe, expect, it, beforeEach } from 'vitest';
import curriculumRaw from '../content/curriculum-2027.json';
import { CHEMIZM_ZYCIA_TOPICS } from '../content/topics/chemizm-zycia';
import { CHEMIZM_ZYCIA_TASKS } from '../content/topics/chemizm-zycia-tasks';
import { CHEMIZM_ZYCIA_FLASHCARDS } from '../content/topics/chemizm-zycia-flashcards';
import {
  createInitialFsrsState,
  isFlashcardDue,
  previewIntervals,
  scheduleFlashcardReview,
} from './fsrs';
import { LocalProgressRepo, mergeGuestProgress } from './progress-repo';
import type { CurriculumDataset } from '../types/study';

const curriculum = curriculumRaw as CurriculumDataset;

describe('Maturoza curriculum & Chemizm zycia coverage', () => {
  it('parses all 18 chapters and covers 100% of Chapter I requirements', () => {
    expect(curriculum.chapters).toHaveLength(18);
    const ch1Ids = new Set(curriculum.chapters[0].items.map((i) => i.id));
    expect(ch1Ids.size).toBe(7); // I.1.1-3 + I.2.1-4

    const coveredByTopics = new Set(CHEMIZM_ZYCIA_TOPICS.flatMap((t) => t.curriculumIds));
    for (const reqId of ch1Ids) {
      expect(coveredByTopics.has(reqId)).toBe(true);
    }
  });

  it('links every CKE task and flashcard to an existing Chemizm zycia topic', () => {
    const topicIds = new Set(CHEMIZM_ZYCIA_TOPICS.map((t) => t.id));
    const ch1Ids = new Set(curriculum.chapters[0].items.map((i) => i.id));

    for (const task of CHEMIZM_ZYCIA_TASKS) {
      expect(topicIds.has(task.topicId)).toBe(true);
      expect(ch1Ids.has(task.curriculumId)).toBe(true);
      expect(task.scoringCriteria.length).toBeGreaterThan(0);
    }

    for (const card of CHEMIZM_ZYCIA_FLASHCARDS) {
      expect(topicIds.has(card.topicId)).toBe(true);
    }
  });
});

describe('FSRS scheduler wrapper', () => {
  it('schedules easy reviews further out than again and computes due status', () => {
    const now = new Date('2026-11-29T12:00:00Z');
    const initial = createInitialFsrsState(now);
    expect(isFlashcardDue(initial, now)).toBe(true);

    const afterAgain = scheduleFlashcardReview(initial, 'again', now);
    const afterEasy = scheduleFlashcardReview(initial, 'easy', now);

    expect(new Date(afterEasy.due).getTime()).toBeGreaterThan(new Date(afterAgain.due).getTime());
    expect(isFlashcardDue(afterEasy, now)).toBe(false);

    const preview = previewIntervals(initial, now);
    expect(preview.again).toBeTruthy();
    expect(preview.easy).toBeTruthy();
  });
});

describe('LocalProgressRepo & guest-to-cloud merge', () => {
  const repo = new LocalProgressRepo('maturoza_test_key');

  beforeEach(() => {
    repo.clear();
  });

  it('persists curriculum status, flashcard reviews, and task attempts', async () => {
    await repo.setCurriculumStatus('I.2.2', 'done');
    const state = createInitialFsrsState(new Date('2026-11-29T12:00:00Z'));
    await repo.saveFlashcardReview({
      cardId: 'fc-04-01',
      topicId: '04-bialka',
      fsrsState: state,
      dueAt: state.due,
      updatedAt: state.due,
    });
    await repo.addTaskAttempt({
      id: 'att-1',
      taskId: 'cke-i-08',
      topicId: '04-bialka',
      userAnswer: 'Hemoglobina ma IV, bo 4 łańcuchy',
      earnedPoints: 1,
      maxPoints: 1,
      createdAt: state.due,
    });

    const loaded = await repo.load();
    expect(loaded.curriculum['I.2.2']).toBe('done');
    expect(loaded.flashcards['fc-04-01'].topicId).toBe('04-bialka');
    expect(loaded.taskAttempts).toHaveLength(1);

    const diff = mergeGuestProgress(
      { curriculum: { 'I.2.2': 'review' }, flashcards: {}, taskAttempts: [] },
      loaded
    );
    expect(diff.curriculumToPush).toHaveLength(0); // remote wins if already present
    expect(diff.flashcardsToPush).toHaveLength(1);
    expect(diff.attemptsToPush).toHaveLength(1);
  });
});
