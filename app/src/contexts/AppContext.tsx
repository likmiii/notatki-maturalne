import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { User } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  EMPTY_PROGRESS,
  LocalProgressRepo,
  mergeGuestProgress,
  SupabaseProgressRepo,
  type ProgressRepository,
} from '../lib/progress-repo';
import { createInitialFsrsState, scheduleFlashcardReview, type ReviewGrade } from '../lib/fsrs';
import type {
  CurriculumStatus,
  FlashcardDefinition,
  FlashcardReviewRecord,
  TaskAttemptRecord,
  UserProgressSnapshot,
} from '../types/study';
import { CHEMIZM_ZYCIA_FLASHCARDS } from '../content/topics/chemizm-zycia-flashcards';

interface AppContextValue {
  user: User | null;
  authLoading: boolean;
  syncError: string | null;
  isCloudConfigured: boolean;
  progress: UserProgressSnapshot;
  allFlashcards: FlashcardDefinition[];
  setCurriculumStatus: (itemId: string, status: CurriculumStatus) => Promise<void>;
  reviewFlashcard: (cardId: string, topicId: string, grade: ReviewGrade) => Promise<void>;
  addCustomFlashcard: (topicId: string, front: string, back: string) => Promise<void>;
  recordTaskAttempt: (
    taskId: string,
    topicId: string,
    userAnswer: string,
    earnedPoints: number,
    maxPoints: number
  ) => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<string | null>;
  signUpWithEmail: (email: string, password: string) => Promise<string | null>;
  signInWithGoogle: () => Promise<string | null>;
  signOut: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);
const localRepo = new LocalProgressRepo();

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(isSupabaseConfigured);
  const [progress, setProgress] = useState<UserProgressSnapshot>(EMPTY_PROGRESS);
  const [syncError, setSyncError] = useState<string | null>(null);

  const activeRepo: ProgressRepository = useMemo(() => {
    if (supabase && user) {
      return new SupabaseProgressRepo(supabase, user.id);
    }
    return localRepo;
  }, [user]);

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase || !user) return;
    const storageKey = `maturoza_welcome_sent_${user.id}`;
    try {
      if (localStorage.getItem(storageKey) === '1') return;
    } catch {
      // Ignore storage access failures in restricted environments
    }

    let cancelled = false;
    supabase.functions
      .invoke<{ sent?: boolean; reason?: string }>('send-welcome-email')
      .then(({ data, error }) => {
        if (cancelled || error) return;
        if (data?.sent || data?.reason === 'already_sent') {
          try {
            localStorage.setItem(storageKey, '1');
          } catch {
            // Ignore storage access failures
          }
        }
      })
      .catch(() => {
        // Welcome email failure must never interrupt study flow
      });

    return () => {
      cancelled = true;
    };
  }, [user]);

  useEffect(() => {
    if (authLoading) return;
    let cancelled = false;

    async function hydrate() {
      try {
        setSyncError(null);
        const loaded = await activeRepo.load();

        // shortcut: guest merge only pushes items missing on remote (remote wins); upgrade to updated_at merge if offline multi-device editing is added
        if (supabase && user) {
          const guestData = await localRepo.load();
          const diff = mergeGuestProgress(loaded, guestData);
          const hasGuestData =
            diff.curriculumToPush.length > 0 ||
            diff.flashcardsToPush.length > 0 ||
            diff.attemptsToPush.length > 0;

          if (hasGuestData) {
            await Promise.all([
              ...diff.curriculumToPush.map(async ([id, st]) => {
                await activeRepo.setCurriculumStatus(id, st);
                loaded.curriculum[id] = st;
              }),
              ...diff.flashcardsToPush.map(async (fc) => {
                await activeRepo.saveFlashcardReview(fc);
                loaded.flashcards[fc.cardId] = fc;
              }),
              ...diff.attemptsToPush.map(async (att) => {
                await activeRepo.addTaskAttempt(att);
                loaded.taskAttempts = [att, ...loaded.taskAttempts];
              }),
            ]);
            localRepo.clear();
          }
        }

        if (!cancelled) {
          setProgress(loaded);
        }
      } catch (err) {
        if (!cancelled) {
          setSyncError(err instanceof Error ? err.message : 'Błąd synchronizacji z bazą.');
          const fallback = await localRepo.load();
          setProgress(fallback);
        }
      }
    }

    hydrate();
    return () => {
      cancelled = true;
    };
  }, [activeRepo, authLoading, user]);

  const setCurriculumStatus = useCallback(
    async (itemId: string, status: CurriculumStatus) => {
      setProgress((prev) => ({
        ...prev,
        curriculum: { ...prev.curriculum, [itemId]: status },
      }));
      try {
        await activeRepo.setCurriculumStatus(itemId, status);
        setSyncError(null);
      } catch (err) {
        setSyncError(err instanceof Error ? err.message : 'Nie udało się zapisać statusu.');
      }
    },
    [activeRepo]
  );

  const reviewFlashcard = useCallback(
    async (cardId: string, topicId: string, grade: ReviewGrade) => {
      const existing = progress.flashcards[cardId];
      const nextFsrs = scheduleFlashcardReview(existing?.fsrsState, grade);
      const record: FlashcardReviewRecord = {
        cardId,
        topicId,
        customFront: existing?.customFront,
        customBack: existing?.customBack,
        fsrsState: nextFsrs,
        dueAt: nextFsrs.due,
        updatedAt: new Date().toISOString(),
      };
      setProgress((prev) => ({
        ...prev,
        flashcards: { ...prev.flashcards, [cardId]: record },
      }));
      try {
        await activeRepo.saveFlashcardReview(record);
        setSyncError(null);
      } catch (err) {
        setSyncError(err instanceof Error ? err.message : 'Nie udało się zapisać powtórki.');
      }
    },
    [activeRepo, progress.flashcards]
  );

  const addCustomFlashcard = useCallback(
    async (topicId: string, front: string, back: string) => {
      const cardId = `custom-${crypto.randomUUID()}`;
      const now = new Date();
      const fsrsState = createInitialFsrsState(now);
      const record: FlashcardReviewRecord = {
        cardId,
        topicId,
        customFront: front.trim(),
        customBack: back.trim(),
        fsrsState,
        dueAt: fsrsState.due,
        updatedAt: now.toISOString(),
      };
      setProgress((prev) => ({
        ...prev,
        flashcards: { ...prev.flashcards, [cardId]: record },
      }));
      try {
        await activeRepo.saveFlashcardReview(record);
        setSyncError(null);
      } catch (err) {
        setSyncError(err instanceof Error ? err.message : 'Nie udało się zapisać własnej fiszki.');
      }
    },
    [activeRepo]
  );

  const recordTaskAttempt = useCallback(
    async (
      taskId: string,
      topicId: string,
      userAnswer: string,
      earnedPoints: number,
      maxPoints: number
    ) => {
      const attempt: TaskAttemptRecord = {
        id: crypto.randomUUID(),
        taskId,
        topicId,
        userAnswer,
        earnedPoints,
        maxPoints,
        createdAt: new Date().toISOString(),
      };
      setProgress((prev) => ({
        ...prev,
        taskAttempts: [attempt, ...prev.taskAttempts],
      }));
      try {
        await activeRepo.addTaskAttempt(attempt);
        setSyncError(null);
      } catch (err) {
        setSyncError(err instanceof Error ? err.message : 'Nie udało się zapisać rozwiązania.');
      }
    },
    [activeRepo]
  );

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    if (!supabase) return 'Supabase nie jest jeszcze skonfigurowany (.env.local).';
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return error ? error.message : null;
  }, []);

  const signUpWithEmail = useCallback(async (email: string, password: string) => {
    if (!supabase) return 'Supabase nie jest jeszcze skonfigurowany (.env.local).';
    const { error } = await supabase.auth.signUp({ email, password });
    return error ? error.message : null;
  }, []);

  const signInWithGoogle = useCallback(async () => {
    if (!supabase) return 'Supabase nie jest jeszcze skonfigurowany (.env.local).';
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/konto`,
        queryParams: { prompt: 'select_account' },
      },
    });
    if (!error) return null;
    if (error.message.toLowerCase().includes('provider is not enabled')) {
      return 'Logowanie przez Google wymaga włączenia dostawcy Google w Supabase (Authentication → Providers → Google).';
    }
    return error.message;
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  }, []);

  const allFlashcards = useMemo(() => {
    const customCards: FlashcardDefinition[] = Object.values(progress.flashcards)
      .filter((r) => Boolean(r.customFront && r.customBack))
      .map((r) => ({
        id: r.cardId,
        topicId: r.topicId,
        front: r.customFront!,
        back: r.customBack!,
      }));
    return [...CHEMIZM_ZYCIA_FLASHCARDS, ...customCards];
  }, [progress.flashcards]);

  const value: AppContextValue = {
    user,
    authLoading,
    syncError,
    isCloudConfigured: isSupabaseConfigured,
    progress,
    allFlashcards,
    setCurriculumStatus,
    reviewFlashcard,
    addCustomFlashcard,
    recordTaskAttempt,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    signOut,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
