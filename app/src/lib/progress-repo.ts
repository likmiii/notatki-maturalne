import type { SupabaseClient } from '@supabase/supabase-js';
import type {
  CurriculumStatus,
  FlashcardReviewRecord,
  TaskAttemptRecord,
  UserProgressSnapshot,
} from '../types/study';

export const EMPTY_PROGRESS: UserProgressSnapshot = {
  curriculum: {},
  flashcards: {},
  taskAttempts: [],
};

const STORAGE_KEY = 'maturoza_progress_v1';

export interface ProgressRepository {
  load(): Promise<UserProgressSnapshot>;
  setCurriculumStatus(itemId: string, status: CurriculumStatus): Promise<void>;
  saveFlashcardReview(record: FlashcardReviewRecord): Promise<void>;
  addTaskAttempt(attempt: TaskAttemptRecord): Promise<void>;
}

export class LocalProgressRepo implements ProgressRepository {
  private readonly key: string;

  constructor(key = STORAGE_KEY) {
    this.key = key;
  }

  private readSync(): UserProgressSnapshot {
    try {
      const raw = localStorage.getItem(this.key);
      if (!raw) return { curriculum: {}, flashcards: {}, taskAttempts: [] };
      const parsed = JSON.parse(raw) as Partial<UserProgressSnapshot>;
      return {
        curriculum: parsed.curriculum ?? {},
        flashcards: parsed.flashcards ?? {},
        taskAttempts: Array.isArray(parsed.taskAttempts) ? parsed.taskAttempts : [],
      };
    } catch {
      return { curriculum: {}, flashcards: {}, taskAttempts: [] };
    }
  }

  private writeSync(data: UserProgressSnapshot): void {
    localStorage.setItem(this.key, JSON.stringify(data));
  }

  async load(): Promise<UserProgressSnapshot> {
    return this.readSync();
  }

  async setCurriculumStatus(itemId: string, status: CurriculumStatus): Promise<void> {
    const data = this.readSync();
    data.curriculum[itemId] = status;
    this.writeSync(data);
  }

  async saveFlashcardReview(record: FlashcardReviewRecord): Promise<void> {
    const data = this.readSync();
    data.flashcards[record.cardId] = record;
    this.writeSync(data);
  }

  async addTaskAttempt(attempt: TaskAttemptRecord): Promise<void> {
    const data = this.readSync();
    data.taskAttempts = [attempt, ...data.taskAttempts].slice(0, 200);
    this.writeSync(data);
  }

  clear(): void {
    localStorage.removeItem(this.key);
  }
}

export class SupabaseProgressRepo implements ProgressRepository {
  private readonly client: SupabaseClient;
  private readonly userId: string;

  constructor(client: SupabaseClient, userId: string) {
    this.client = client;
    this.userId = userId;
  }

  async load(): Promise<UserProgressSnapshot> {
    const [currRes, cardRes, taskRes] = await Promise.all([
      this.client
        .from('curriculum_progress')
        .select('item_id, status')
        .eq('user_id', this.userId),
      this.client
        .from('flashcard_reviews')
        .select('card_id, topic_id, custom_front, custom_back, fsrs_state, due_at, updated_at')
        .eq('user_id', this.userId),
      this.client
        .from('task_attempts')
        .select('id, task_id, topic_id, user_answer, earned_points, max_points, created_at')
        .eq('user_id', this.userId)
        .order('created_at', { ascending: false })
        .limit(200),
    ]);

    if (currRes.error) throw currRes.error;
    if (cardRes.error) throw cardRes.error;
    if (taskRes.error) throw taskRes.error;

    const curriculum: Record<string, CurriculumStatus> = {};
    for (const row of currRes.data ?? []) {
      curriculum[row.item_id] = row.status as CurriculumStatus;
    }

    const flashcards: Record<string, FlashcardReviewRecord> = {};
    for (const row of cardRes.data ?? []) {
      flashcards[row.card_id] = {
        cardId: row.card_id,
        topicId: row.topic_id,
        customFront: row.custom_front ?? undefined,
        customBack: row.custom_back ?? undefined,
        fsrsState: row.fsrs_state,
        dueAt: row.due_at,
        updatedAt: row.updated_at,
      };
    }

    const taskAttempts: TaskAttemptRecord[] = (taskRes.data ?? []).map((row) => ({
      id: row.id,
      taskId: row.task_id,
      topicId: row.topic_id,
      userAnswer: row.user_answer,
      earnedPoints: row.earned_points,
      maxPoints: row.max_points,
      createdAt: row.created_at,
    }));

    return { curriculum, flashcards, taskAttempts };
  }

  async setCurriculumStatus(itemId: string, status: CurriculumStatus): Promise<void> {
    const { error } = await this.client.from('curriculum_progress').upsert(
      {
        user_id: this.userId,
        item_id: itemId,
        status,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,item_id' }
    );
    if (error) throw error;
  }

  async saveFlashcardReview(record: FlashcardReviewRecord): Promise<void> {
    const { error } = await this.client.from('flashcard_reviews').upsert(
      {
        user_id: this.userId,
        card_id: record.cardId,
        topic_id: record.topicId,
        custom_front: record.customFront ?? null,
        custom_back: record.customBack ?? null,
        fsrs_state: record.fsrsState,
        due_at: record.dueAt,
        updated_at: record.updatedAt,
      },
      { onConflict: 'user_id,card_id' }
    );
    if (error) throw error;
  }

  async addTaskAttempt(attempt: TaskAttemptRecord): Promise<void> {
    const { error } = await this.client.from('task_attempts').insert({
      id: attempt.id,
      user_id: this.userId,
      task_id: attempt.taskId,
      topic_id: attempt.topicId,
      user_answer: attempt.userAnswer,
      earned_points: attempt.earnedPoints,
      max_points: attempt.maxPoints,
      created_at: attempt.createdAt,
    });
    if (error) throw error;
  }
}

export function mergeGuestProgress(
  remote: UserProgressSnapshot,
  local: UserProgressSnapshot
): {
  curriculumToPush: Array<[string, CurriculumStatus]>;
  flashcardsToPush: FlashcardReviewRecord[];
  attemptsToPush: TaskAttemptRecord[];
} {
  const curriculumToPush = Object.entries(local.curriculum).filter(
    ([itemId]) => !(itemId in remote.curriculum)
  );
  const flashcardsToPush = Object.values(local.flashcards).filter(
    (card) => !(card.cardId in remote.flashcards)
  );
  const remoteAttemptIds = new Set(remote.taskAttempts.map((a) => a.id));
  const attemptsToPush = local.taskAttempts.filter((a) => !remoteAttemptIds.has(a.id));
  return { curriculumToPush, flashcardsToPush, attemptsToPush };
}
