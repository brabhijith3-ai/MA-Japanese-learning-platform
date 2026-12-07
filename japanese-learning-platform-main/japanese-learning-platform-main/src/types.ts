/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'user' | 'admin';

export type JapaneseLevel =
  | 'Complete Beginner'
  | 'Elementary (N5)'
  | 'Pre-Intermediate (N4)'
  | 'Intermediate (N3)'
  | 'Upper-Intermediate (N2)'
  | 'Advanced (N1)';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  placement_level: JapaneseLevel | null;
  current_level: JapaneseLevel;
  xp_points: number;
  streak_days: number;
  last_activity_date: string | null;
  completed_modules: string[];
  completed_lessons: string[];
  test_attempts: TestAttempt[];
  certificates: Certificate[];
  reading_list: string[];
  created_at: string;
}

export interface TestAttempt {
  id: string;
  test_type: 'placement' | 'final';
  score_percentage: number;
  correct_count: number;
  total_questions: number;
  assigned_level?: JapaneseLevel;
  timestamp: string;
}

export interface Certificate {
  id: string;
  recipient_name: string;
  tier_name:
    | 'Certificate of Completion'
    | 'Certificate of Proficiency'
    | 'Certificate of Mastery'
    | 'Zero to Hero Certificate';
  criteria: string;
  score: number;
  issue_date: string;
  verification_id: string;
  approved_by: string;
}

export type LessonType = 'explanation' | 'drill' | 'audio-shadowing';

export interface VocabItem {
  jp: string;
  kana: string;
  romaji: string;
  en: string;
  category?: 'vocab' | 'conversation' | 'proper' | 'reference';
  note?: string;
}

export interface SentenceItem {
  jp: string;
  romaji: string;
  en: string;
  note?: string;
}

export interface DialogueLine {
  speaker: string;
  speakerJp?: string;
  jp: string;
  romaji: string;
  en: string;
}

export interface GrammarPoint {
  number: string;
  title: string;
  explanation: string;
  examples?: SentenceItem[];
}

export interface LessonExercise {
  id: string;
  question: string;
  options?: string[];
  correct_answer: string;
  explanation?: string;
  audio_url?: string;
  type:
    | 'multiple-choice'
    | 'handwriting'
    | 'audio'
    | 'fill-blank'
    | 'sentence-build'
    | 'audio-shadowing';
  kana_hint?: string;
  sentence_tiles?: string[];
  drill_label?: string;
}

export interface Lesson {
  id: string;
  lessonNumber?: number | string;
  part?: 1 | 2;
  title: string;
  japanese_title?: string;
  type: LessonType;
  estimated_minutes: number;
  xp_reward: number;
  kanji_watermark?: string;
  content_markdown: string;
  vocabulary?: VocabItem[];
  sentencePatterns?: SentenceItem[];
  exampleSentences?: { q: SentenceItem; a: SentenceItem }[];
  conversation?: {
    title: string;
    setting?: string;
    lines: DialogueLine[];
  };
  referenceWords?: {
    title: string;
    items: VocabItem[];
    culturalNote?: string;
  };
  grammarNotes?: GrammarPoint[];
  drillsIntro?: string;
  exercises: LessonExercise[];
  stroke_order_svg_path?: string;
}

export type SyllabusStage =
  | 'PART 1: INTRO & PRELIM'
  | 'PART 1: UNIT 1 (L1–L5)'
  | 'PART 1: UNIT 2 (L6–L10)'
  | 'PART 1: UNIT 3 (L11–L16)'
  | 'PART 1: UNIT 4 (L17–L21)'
  | 'PART 1: UNIT 5 (L22–L25)'
  | 'PART 2: LESSONS 26–50';

export interface Module {
  id: string;
  number: number;
  part: 1 | 2;
  stage: SyllabusStage;
  title: string;
  description: string;
  comingSoon?: boolean;
  lessons: Lesson[];
}

export interface Book {
  id: string;
  title: string;
  author: string;
  level: string;
  category: string;
  description: string;
  is_free: boolean;
  cover_url: string;
  buy_url: string;
  pdf_url?: string;
  partLabel?: string;
  coming_soon?: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  start_date: string;
  end_date: string;
  active: boolean;
}

export interface SRSFlashcard {
  id: string;
  user_id: string;
  kanji: string;
  kana: string;
  romaji?: string;
  english: string;
  example_sentence?: string;
  example_translation?: string;
  lesson_id?: string;
  card_type: 'vocabulary' | 'kanji' | 'grammar';
  repetitions: number;
  interval_days: number;
  ease_factor: number;
  due_date: string;
}

export interface AdminSettings {
  final_test_enabled: boolean;
  min_pass_score: number;
  retake_cooldown_days: number;
  time_limit_minutes: number;
  issuance_mode: 'auto' | 'manual' | 'hybrid';
}

export interface KanjiInfo {
  kanji: string;
  onyomi: string[];
  kunyomi: string[];
  meaning: string;
  strokeCount: number;
  jlpt?: string;
  examples?: { word: string; reading: string; meaning: string }[];
}
