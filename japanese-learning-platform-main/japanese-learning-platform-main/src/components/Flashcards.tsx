/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Volume2, RefreshCw, CheckCircle, Flame, PlusCircle } from 'lucide-react';
import { User, SRSFlashcard } from '../types';
import { getPart1Lessons } from '../data/curriculum';
import KanjiText from './KanjiText';

interface FlashcardsProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
}

const initialCardsSeed: SRSFlashcard[] = [
  {
    id: 'fc_1',
    user_id: '',
    kanji: '先生',
    kana: 'せんせい',
    romaji: 'sensei',
    english: 'Teacher, instructor',
    example_sentence: 'ワットさんは さくら大学の 先生です。',
    example_translation: 'Mr. Watt is a teacher at Sakura University.',
    lesson_id: 'minna-l1',
    card_type: 'vocabulary',
    repetitions: 0,
    interval_days: 0,
    ease_factor: 2.5,
    due_date: new Date().toISOString()
  },
  {
    id: 'fc_2',
    user_id: '',
    kanji: '図書館',
    kana: 'としょかん',
    romaji: 'toshokan',
    english: 'Library',
    example_sentence: '図書館で 本を 借ります。',
    example_translation: 'I borrow books at the library.',
    lesson_id: 'minna-l6',
    card_type: 'vocabulary',
    repetitions: 0,
    interval_days: 0,
    ease_factor: 2.5,
    due_date: new Date().toISOString()
  },
  {
    id: 'fc_3',
    user_id: '',
    kanji: '新幹線',
    kana: 'しんかんせん',
    romaji: 'shinkansen',
    english: 'Bullet train (Shinkansen)',
    example_sentence: '新幹線で 東京へ 行きます。',
    example_translation: 'I go to Tokyo by Shinkansen.',
    lesson_id: 'minna-l5',
    card_type: 'vocabulary',
    repetitions: 0,
    interval_days: 0,
    ease_factor: 2.5,
    due_date: new Date().toISOString()
  },
  {
    id: 'fc_4',
    user_id: '',
    kanji: '約束',
    kana: 'やくそく',
    romaji: 'yakusoku',
    english: 'Appointment, promise',
    example_sentence: 'きょうは 約束が あります。',
    example_translation: 'I have an appointment today.',
    lesson_id: 'minna-l9',
    card_type: 'vocabulary',
    repetitions: 0,
    interval_days: 0,
    ease_factor: 2.5,
    due_date: new Date().toISOString()
  },
  {
    id: 'fc_5',
    user_id: '',
    kanji: '趣味',
    kana: 'しゅみ',
    romaji: 'shumi',
    english: 'Hobby',
    example_sentence: 'わたしの 趣味は 写真を 撮る ことです。',
    example_translation: 'My hobby is taking photographs.',
    lesson_id: 'minna-l18',
    card_type: 'vocabulary',
    repetitions: 0,
    interval_days: 0,
    ease_factor: 2.5,
    due_date: new Date().toISOString()
  }
];

export default function Flashcards({ user, onUpdateUser }: FlashcardsProps) {
  const [cards, setCards] = useState<SRSFlashcard[]>([]);
  const [activeQueue, setActiveQueue] = useState<SRSFlashcard[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [reviewsDoneToday, setReviewsDoneToday] = useState(0);
  const [showRomaji, setShowRomaji] = useState(true);
  const [selectedImportLesson, setSelectedImportLesson] = useState('minna-l1');
  const [importNotice, setImportNotice] = useState<string | null>(null);

  const part1Lessons = getPart1Lessons();

  useEffect(() => {
    const key = `flashcards_${user.id}`;
    const stored = localStorage.getItem(key);
    if (stored) {
      const parsed = JSON.parse(stored) as SRSFlashcard[];
      setCards(parsed);
      setActiveQueue(parsed.filter((c) => new Date(c.due_date) <= new Date()));
    } else {
      const seeded = initialCardsSeed.map((c) => ({ ...c, user_id: user.id }));
      localStorage.setItem(key, JSON.stringify(seeded));
      setCards(seeded);
      setActiveQueue(seeded);
    }
  }, [user.id]);

  const handleImportLessonVocab = () => {
    const match = part1Lessons.find((item) => item.lesson.id === selectedImportLesson);
    if (!match || !match.lesson.vocabulary) return;

    const existingTerms = new Set(cards.map((c) => c.kanji));
    const added: SRSFlashcard[] = match.lesson.vocabulary
      .filter((v) => !existingTerms.has(v.jp))
      .map((v, idx) => ({
        id: `fc_${match.lesson.id}_${idx}_${Date.now()}`,
        user_id: user.id,
        kanji: v.jp,
        kana: v.kana,
        romaji: v.romaji,
        english: v.en,
        lesson_id: match.lesson.id,
        card_type: 'vocabulary',
        repetitions: 0,
        interval_days: 0,
        ease_factor: 2.5,
        due_date: new Date().toISOString()
      }));

    if (added.length === 0) {
      setImportNotice(`All vocabulary from ${match.lesson.title} is already in your deck.`);
      return;
    }

    const updatedAll = [...cards, ...added];
    setCards(updatedAll);
    setActiveQueue((prev) => [...prev, ...added]);
    localStorage.setItem(`flashcards_${user.id}`, JSON.stringify(updatedAll));
    setImportNotice(`Added ${added.length} cards from ${match.lesson.title} to today's queue.`);
  };

  const handleRating = (quality: number) => {
    if (activeQueue.length === 0) return;
    const currentCard = activeQueue[currentIdx];
    let { repetitions, interval_days, ease_factor } = currentCard;

    if (quality >= 3) {
      if (repetitions === 0) interval_days = 1;
      else if (repetitions === 1) interval_days = 6;
      else interval_days = Math.round(interval_days * ease_factor);
      repetitions += 1;
    } else {
      repetitions = 0;
      interval_days = 1;
    }

    ease_factor = ease_factor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    if (ease_factor < 1.3) ease_factor = 1.3;

    const finalDueDate = new Date();
    finalDueDate.setDate(finalDueDate.getDate() + interval_days);

    const updatedCard: SRSFlashcard = {
      ...currentCard,
      repetitions,
      interval_days,
      ease_factor,
      due_date: finalDueDate.toISOString()
    };

    const nextTotalCards = cards.map((c) => (c.id === updatedCard.id ? updatedCard : c));
    setCards(nextTotalCards);
    localStorage.setItem(`flashcards_${user.id}`, JSON.stringify(nextTotalCards));

    setIsFlipped(false);
    setReviewsDoneToday((prev) => prev + 1);

    setTimeout(() => {
      const remainingQueue = activeQueue.filter((_, idx) => idx !== currentIdx);
      setActiveQueue(remainingQueue);
      if (currentIdx >= remainingQueue.length) setCurrentIdx(0);
    }, 180);

    if (quality >= 4) {
      onUpdateUser({ ...user, xp_points: user.xp_points + 5 });
    }
  };

  const playAudio = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const cleanText = text.split('(')[0].trim();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const currentCard = activeQueue[currentIdx];

  return (
    <div id="flashcards-viewport" className="space-y-8 pb-12">
      {/* Header */}
      <div className="border-b border-gold/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-grotesk tracking-[0.25em] text-gold uppercase">
            SPACED REPETITION · MINNA DECKS
          </span>
          <h1 className="text-3xl md:text-4xl font-mincho font-bold text-paper mt-1">
            Flashcards · 暗記
          </h1>
          <p className="text-xs text-silver mt-2">
            SuperMemo SM-2 review engine synced with Minna no Nihongo I lesson vocabulary. Click any Kanji for stroke-order details.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 items-center">
          <button
            onClick={() => setShowRomaji((r) => !r)}
            className="px-3.5 py-2 rounded-xl border border-gold/15 bg-obsidian text-xs font-mono text-gold-glow cursor-pointer"
          >
            Romaji: {showRomaji ? 'ON' : 'OFF'}
          </button>
          <div className="bg-obsidian/45 border border-gold/10 px-5 py-2.5 rounded-xl text-center">
            <p className="text-[10px] text-silver font-mono">DUE REVIEWS</p>
            <p className="text-lg font-mono font-bold text-gold-glow">{activeQueue.length}</p>
          </div>
          <div className="bg-obsidian/45 border border-gold/10 px-5 py-2.5 rounded-xl text-center">
            <p className="text-[10px] text-silver font-mono">DONE TODAY</p>
            <p className="text-lg font-mono font-bold text-green-400">{reviewsDoneToday}</p>
          </div>
        </div>
      </div>

      {/* Minna Lesson Importer */}
      <div className="bg-obsidian/65 border border-gold/15 rounded-2xl p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] font-mono text-gold uppercase">
            IMPORT LESSON VOCABULARY
          </span>
          <p className="text-xs text-silver">
            Load vocabulary directly from any Minna no Nihongo Part 1 unit into your SM-2 review queue.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={selectedImportLesson}
            onChange={(e) => setSelectedImportLesson(e.target.value)}
            className="bg-ink/75 border border-gold/15 rounded-xl px-4 py-2.5 text-xs text-paper focus:outline-none focus:border-gold"
          >
            {part1Lessons.map(({ lesson }) => (
              <option key={lesson.id} value={lesson.id}>
                {lesson.title} ({lesson.vocabulary?.length || 0} words)
              </option>
            ))}
          </select>
          <button
            onClick={handleImportLessonVocab}
            id="import-lesson-deck-btn"
            className="px-5 py-2.5 rounded-xl gold-btn text-xs font-grotesk font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Import Deck</span>
          </button>
        </div>
      </div>

      {importNotice && (
        <div className="px-4 py-3 rounded-xl bg-gold/10 border border-gold/25 text-xs text-gold-glow">
          {importNotice}
        </div>
      )}

      {/* Main Flashcard Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {activeQueue.length > 0 && currentCard ? (
            <div className="space-y-6">
              <div className="text-right text-xs font-mono text-silver pr-2">
                Card {currentIdx + 1} of {activeQueue.length}
              </div>

              <div
                onClick={() => setIsFlipped(!isFlipped)}
                id="interactive-flashcard-stage"
                className="perspective-1000 w-full h-[380px] cursor-pointer"
              >
                <div
                  className={`w-full h-full preserve-3d transition-transform duration-500 relative ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front */}
                  <div className="absolute inset-0 backface-hidden bg-obsidian border border-gold/15 rounded-3xl p-8 flex flex-col justify-between shadow-2xl overflow-hidden">
                    <div className="flex justify-between items-center text-[10px] font-mono text-gold tracking-widest uppercase">
                      <span>{currentCard.card_type} unit</span>
                      <span>TAP TO FLIP 翻</span>
                    </div>

                    <div className="text-center my-auto">
                      <span className="text-5xl md:text-6xl font-serif-jp font-black text-paper block">
                        <KanjiText text={currentCard.kanji} />
                      </span>
                    </div>

                    <div className="text-center text-xs text-silver/50">
                      Click any Kanji for stroke order, or tap card to reveal meaning
                    </div>
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#0F0F16] border border-gold/30 rounded-3xl p-8 flex flex-col justify-between shadow-2xl overflow-y-auto">
                    <div className="flex justify-between items-center border-b border-gold/10 pb-3">
                      <div>
                        <span className="text-[10px] font-mono text-gold-glow uppercase">
                          {currentCard.card_type} detail
                        </span>
                        <h4 className="text-xl font-serif-jp font-semibold text-paper mt-0.5">
                          <KanjiText text={currentCard.kanji} />
                        </h4>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          playAudio(currentCard.kana || currentCard.kanji);
                        }}
                        id="play-flashcard-speech"
                        className="p-3.5 rounded-full bg-gold/10 text-gold-glow hover:bg-gold/25 border border-gold/15 transition-all cursor-pointer"
                        title="Pronounce via TTS"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="my-auto space-y-4 py-4 text-center">
                      <div>
                        <span className="text-[10px] font-grotesk tracking-widest text-[#8A8A9A] uppercase block">
                          READING
                        </span>
                        <span className="text-lg font-serif-jp font-semibold text-gold-glow mt-1 block">
                          {currentCard.kana}
                        </span>
                        {showRomaji && currentCard.romaji && (
                          <span className="text-xs font-mono text-silver block mt-0.5">
                            {currentCard.romaji}
                          </span>
                        )}
                      </div>

                      <div>
                        <span className="text-[10px] font-grotesk tracking-widest text-[#8A8A9A] uppercase block">
                          MEANING
                        </span>
                        <span className="text-lg font-sans font-medium text-paper mt-1 block leading-relaxed">
                          {currentCard.english}
                        </span>
                      </div>

                      {currentCard.example_sentence && (
                        <div className="bg-ink/50 border border-gold/5 rounded-xl p-4 text-left">
                          <span className="text-[9px] font-grotesk text-gold/60 tracking-wider uppercase block">
                            EXAMPLE SENTENCE
                          </span>
                          <p className="text-xs font-serif-jp text-paper mt-1">
                            <KanjiText text={currentCard.example_sentence} />
                          </p>
                          <p className="text-[10px] text-silver mt-1">
                            {currentCard.example_translation}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="text-center text-[10px] text-silver/40">
                      Tap card to return to front
                    </div>
                  </div>
                </div>
              </div>

              <div
                id="flashcard-actions-row"
                className="bg-obsidian/40 border border-gold/10 rounded-2xl p-5 backdrop-blur-md"
              >
                <span className="text-[9px] font-mono text-silver block text-center uppercase mb-3.5">
                  {!isFlipped
                    ? 'Tap the card first to reveal & rate your recall'
                    : 'Rate your recall:'}
                </span>

                <div className="grid grid-cols-4 gap-3">
                  <button
                    disabled={!isFlipped}
                    onClick={() => handleRating(1)}
                    id="rate-again-btn"
                    className={`py-3 rounded-xl text-center border font-mono text-xs uppercase tracking-wider transition-all ${
                      !isFlipped
                        ? 'opacity-40 border-silver/10 text-silver/40 cursor-not-allowed'
                        : 'border-red-500/30 hover:bg-red-950/20 text-red-400 font-semibold cursor-pointer'
                    }`}
                  >
                    再 Again
                    <span className="block text-[8px] opacity-60 font-normal lowercase">1 min</span>
                  </button>

                  <button
                    disabled={!isFlipped}
                    onClick={() => handleRating(3)}
                    id="rate-hard-btn"
                    className={`py-3 rounded-xl text-center border font-mono text-xs uppercase tracking-wider transition-all ${
                      !isFlipped
                        ? 'opacity-40 border-silver/10 text-silver/40 cursor-not-allowed'
                        : 'border-orange-500/30 hover:bg-orange-950/20 text-orange-400 font-semibold cursor-pointer'
                    }`}
                  >
                    難 Hard
                    <span className="block text-[8px] opacity-60 font-normal lowercase">1 day</span>
                  </button>

                  <button
                    disabled={!isFlipped}
                    onClick={() => handleRating(4)}
                    id="rate-good-btn"
                    className={`py-3 rounded-xl text-center border font-mono text-xs uppercase tracking-wider transition-all ${
                      !isFlipped
                        ? 'opacity-40 border-silver/10 text-silver/40 cursor-not-allowed'
                        : 'border-gold/30 hover:bg-gold/10 text-gold font-bold cursor-pointer'
                    }`}
                  >
                    良 Good
                    <span className="block text-[8px] opacity-60 font-normal lowercase">3 days</span>
                  </button>

                  <button
                    disabled={!isFlipped}
                    onClick={() => handleRating(5)}
                    id="rate-easy-btn"
                    className={`py-3 rounded-xl text-center border font-mono text-xs uppercase tracking-wider transition-all ${
                      !isFlipped
                        ? 'opacity-40 border-silver/10 text-silver/40 cursor-not-allowed'
                        : 'border-green-500/30 hover:bg-green-950/20 text-green-400 font-semibold cursor-pointer'
                    }`}
                  >
                    易 Easy
                    <span className="block text-[8px] opacity-60 font-normal lowercase">7 days</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-obsidian/40 border border-gold/15 rounded-3xl p-12 text-center">
              <CheckCircle className="w-12 h-12 text-gold mx-auto mb-4 animate-bounce" />
              <h3 className="text-xl font-mincho text-paper">Reviews Completed for Today!</h3>
              <p className="text-sm text-silver mt-2 leading-relaxed max-w-md mx-auto">
                Import another Minna no Nihongo lesson above or reload the review queue to continue practicing.
              </p>

              <button
                onClick={() => setActiveQueue(cards)}
                id="reset-srs-queue-btn"
                className="mt-6 inline-flex items-center gap-2 px-6 py-2 rounded-full border border-gold/20 text-xs font-grotesk tracking-widest text-gold-glow hover:bg-gold/10 transition-all cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>REVIEW ALL SAVED CARDS</span>
              </button>
            </div>
          )}
        </div>

        {/* Side Column */}
        <div className="space-y-6">
          <div className="bg-obsidian border border-gold/10 rounded-2xl p-6 space-y-4">
            <h4 className="text-sm font-mincho font-bold text-paper border-b border-gold/5 pb-2">
              SM-2 Deck Overview
            </h4>
            <div className="space-y-3 text-xs text-silver">
              <div className="flex justify-between">
                <span>Total Saved Cards</span>
                <span className="font-mono text-gold-glow">{cards.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Due Now</span>
                <span className="font-mono text-paper">{activeQueue.length}</span>
              </div>
            </div>
            <p className="text-[11px] text-[#8A8A9A] leading-relaxed italic border-t border-gold/5 pt-4">
              Each review schedules the next interval dynamically based on recall ease.
            </p>
          </div>

          <div className="bg-gradient-to-br from-obsidian to-ink border border-gold/10 rounded-2xl p-6 text-center">
            <Flame className="w-8 h-8 text-gold mx-auto mb-2 animate-pulse" />
            <h5 className="text-sm font-mincho text-paper">Practice Streak</h5>
            <p className="text-2xl font-mono font-bold text-gold-glow mt-1">
              {user.streak_days} Days Active
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
