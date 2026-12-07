/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Book } from '../types';

export const MINNA_PART1_PDF_URL =
  '/assets/aistudio/minna-no-nihongo-i-c3bcbersetzungen-grammatikalische-erklc3a4rungen-englisch_04adb332.pdf';

export const books: Book[] = [
  {
    id: 'minna-part-1',
    title: 'Minna no Nihongo I — Translation & Grammatical Notes (Part 1)',
    author: '3A Corporation',
    level: 'N5 (L1–L25)',
    partLabel: 'PART 1 · UPLOADED PDF',
    category: 'Textbook',
    description:
      'Primary course textbook (212 pages). Includes Introduction, Preliminary Lesson, Lessons 1–25 Vocabulary, Sentence Patterns, Example Sentences, Conversations, Grammar Explanations, Summary Lesson, and Appendices.',
    is_free: true,
    cover_url: '',
    buy_url: MINNA_PART1_PDF_URL,
    pdf_url: MINNA_PART1_PDF_URL
  },
  {
    id: 'minna-part-2',
    title: 'Minna no Nihongo II — Translation & Grammatical Notes (Part 2)',
    author: '3A Corporation',
    level: 'N4 (L26–L50)',
    partLabel: 'PART 2 · NEXT VOLUME',
    category: 'Textbook',
    description:
      'Second volume of the Minna no Nihongo Elementary series (Lessons 26–50). Reserved slot ready for Part 2 textbook PDF upload in the next update.',
    is_free: false,
    cover_url: '',
    buy_url: 'https://www.amazon.com/Minna-no-Nihongo-Shokyu-English/dp/488319664X',
    coming_soon: true
  },
  {
    id: 'book-4',
    title: 'A Dictionary of Basic Japanese Grammar',
    author: 'Seiichi Makino & Michio Tsutsui',
    level: 'N5–N4',
    category: 'Grammar',
    description:
      'Essential companion dictionary organized alphabetically with side-by-side nuance comparisons and clear grammatical explanations.',
    is_free: false,
    cover_url: '',
    buy_url: 'https://www.amazon.com/Dictionary-Basic-Japanese-Grammar/dp/4789004546'
  },
  {
    id: 'book-10',
    title: 'Remembering the Kanji (RTK)',
    author: 'James Heisig',
    level: 'All Levels',
    category: 'Kanji',
    description:
      'Systematic guide dismantling Jōyō Kanji into basic components paired with vivid imagery and stroke-order principles.',
    is_free: false,
    cover_url: '',
    buy_url: 'https://www.amazon.com/Remembering-Kanji-Complete-Course-Learning/dp/0824835921'
  },
  {
    id: 'book-11',
    title: 'Kanji in Context',
    author: 'Nishiguchi & Kono',
    level: 'N3–N1',
    category: 'Kanji',
    description:
      'Focuses on practical compound vocabulary (jukugo) in natural context once foundational Kana and elementary Kanji are mastered.',
    is_free: false,
    cover_url: '',
    buy_url: 'https://www.amazon.com/Kanji-Context-Reference-Book-Revised/dp/4789015293'
  }
];
