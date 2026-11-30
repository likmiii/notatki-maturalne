export type CurriculumStatus = 'todo' | 'review' | 'done';

export type ParetoPriority = 'high' | 'medium' | 'compact';

export interface CurriculumItem {
  id: string;
  section: string;
  text: string;
}

export interface CurriculumChapter {
  id: string;
  roman: string;
  title: string;
  priority: ParetoPriority;
  hasDemoContent: boolean;
  items: CurriculumItem[];
}

export interface CurriculumDataset {
  version: string;
  totalItems: number;
  chapters: CurriculumChapter[];
}

export type DiagramId =
  | 'elements-hierarchy'
  | 'water-properties'
  | 'carbohydrates-bonds'
  | 'starch-experiment'
  | 'protein-structures'
  | 'protein-denaturation'
  | 'lipids-membrane'
  | 'nucleic-acids';

export interface KeyRule {
  title: string;
  mechanism: string;
  example?: string;
}

export interface TopicExperiment {
  title: string;
  researchProblem: string;
  controlTrial: string;
  testTrial: string;
  observation: string;
  conclusion: string;
}

export interface StudyTopic {
  id: string;
  chapterId: string;
  order: number;
  title: string;
  shortTitle: string;
  estimatedMinutes: number;
  curriculumIds: string[];
  ckeFormulaCardHint: string;
  addedFromCurriculumNote?: string;
  diagrams: {
    id: DiagramId;
    title: string;
    caption: string;
  }[];
  keyRules: KeyRule[];
  commonTraps: string[];
  blurtingPrompts: string[];
  experiment?: TopicExperiment;
}

export type CkeVerb =
  | 'Podaj / Wymień'
  | 'Określ / Przedstaw'
  | 'Opisz'
  | 'Porównaj'
  | 'Wykaż'
  | 'Wyjaśnij'
  | 'Uzasadnij'
  | 'Rozstrzygnij i uzasadnij'
  | 'Zadanie zamknięte';

export interface CkeTask {
  id: string;
  topicId: string;
  curriculumId: string;
  type: 'open' | 'closed';
  verb: CkeVerb;
  maxPoints: number;
  context: string;
  prompt: string;
  options?: { id: string; text: string }[];
  correctOptionId?: string;
  scoringCriteria: string[];
  sampleAnswer: string;
  examinerWarning?: string;
}

export interface FlashcardDefinition {
  id: string;
  topicId: string;
  front: string;
  back: string;
}

export type SerializedFsrsState = Omit<import('ts-fsrs').Card, 'due' | 'last_review'> & {
  due: string;
  last_review?: string;
};

export interface FlashcardReviewRecord {
  cardId: string;
  topicId: string;
  customFront?: string;
  customBack?: string;
  fsrsState: SerializedFsrsState;
  dueAt: string;
  updatedAt: string;
}

export interface TaskAttemptRecord {
  id: string;
  taskId: string;
  topicId: string;
  userAnswer: string;
  earnedPoints: number;
  maxPoints: number;
  createdAt: string;
}

export interface UserProgressSnapshot {
  curriculum: Record<string, CurriculumStatus>;
  flashcards: Record<string, FlashcardReviewRecord>;
  taskAttempts: TaskAttemptRecord[];
}
