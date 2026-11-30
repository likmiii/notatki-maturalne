import { createEmptyCard, fsrs, Rating, type Card, type Grade } from 'ts-fsrs';
import type { SerializedFsrsState } from '../types/study';

const scheduler = fsrs({ enable_fuzz: false });

export type ReviewGrade = 'again' | 'hard' | 'good' | 'easy';

const GRADE_MAP: Record<ReviewGrade, Grade> = {
  again: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
  easy: Rating.Easy,
};

const toSerialized = (card: Card): SerializedFsrsState => ({
  ...card,
  due: card.due.toISOString(),
  last_review: card.last_review?.toISOString(),
});

const toCard = (state?: SerializedFsrsState, now = new Date()): Card =>
  state
    ? {
        ...state,
        due: new Date(state.due),
        last_review: state.last_review ? new Date(state.last_review) : undefined,
      }
    : createEmptyCard(now);

export const createInitialFsrsState = (now = new Date()): SerializedFsrsState =>
  toSerialized(createEmptyCard(now));

export function scheduleFlashcardReview(
  currentState: SerializedFsrsState | undefined,
  grade: ReviewGrade,
  now = new Date()
): SerializedFsrsState {
  return toSerialized(scheduler.repeat(toCard(currentState, now), now)[GRADE_MAP[grade]].card);
}

export const isFlashcardDue = (state: SerializedFsrsState | undefined, now = new Date()): boolean =>
  !state || new Date(state.due).getTime() <= now.getTime();

function formatIntervalPl(due: Date, now: Date): string {
  const mins = Math.round(Math.max(0, due.getTime() - now.getTime()) / 60000);
  if (mins < 60) return `${Math.max(1, mins)} min`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} godz.`;
  const days = Math.round(hours / 24);
  return days === 1 ? '1 dzień' : `${days} dni`;
}

export function previewIntervals(
  currentState: SerializedFsrsState | undefined,
  now = new Date()
): Record<ReviewGrade, string> {
  const log = scheduler.repeat(toCard(currentState, now), now);
  return {
    again: formatIntervalPl(log[Rating.Again].card.due, now),
    hard: formatIntervalPl(log[Rating.Hard].card.due, now),
    good: formatIntervalPl(log[Rating.Good].card.due, now),
    easy: formatIntervalPl(log[Rating.Easy].card.due, now),
  };
}
