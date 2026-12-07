/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Flame, Trophy, PlayCircle, Zap, ScrollText } from 'lucide-react';
import { User } from '../types';
import { books } from '../data/books';
import { modules } from '../data/curriculum';
import BookCoverArt from './BookCoverArt';
import KanjiText from './KanjiText';

interface DashboardProps {
  user: User;
  onNavigateTab: (tab: string) => void;
  onStartLesson: (moduleId: string, lessonId: string) => void;
}

export default function Dashboard({ user, onNavigateTab, onStartLesson }: DashboardProps) {
  const getNextLesson = () => {
    for (const mod of modules) {
      if (mod.comingSoon || mod.lessons.length === 0) continue;
      for (const les of mod.lessons) {
        if (!user.completed_lessons.includes(les.id)) {
          return { module: mod, lesson: les };
        }
      }
    }
    const firstMod = modules[0];
    return { module: firstMod, lesson: firstMod.lessons[0] };
  };

  const nextObj = getNextLesson();

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const mockActivity = [
    [0, 1, 2, 0, 1, 3, 4],
    [2, 0, 1, 2, 0, 1, 2],
    [1, 3, 0, 4, 3, 1, 0],
    [0, 2, 1, 4, 1, 0, 2],
    [1, 2, 3, 3, 4, 2, 3]
  ];

  const wordOfTheDay = {
    kanji: '先生',
    reading: 'せんせい (sensei)',
    meaning: 'Teacher, instructor, master (Minna no Nihongo Lesson 1)',
    context: 'ワットさんは さくら大学の 先生です。',
    contextTranslation: 'Mr. Watt is a teacher at Sakura University.'
  };

  const recentBooks = books.slice(0, 3);

  const levelTitle = (() => {
    const xp = user.xp_points;
    if (xp < 1000) return 'Wanderer';
    if (xp < 2000) return 'Student 門下生';
    if (xp < 3000) return 'Scholar 学者';
    if (xp < 4000) return 'Ronin 浪人';
    if (xp < 5000) return 'Samurai 侍';
    return 'Sensei 先生';
  })();

  return (
    <div id="dashboard-viewport" className="space-y-8 pb-12">
      {/* Upper Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-8 rounded-2xl bg-gradient-to-r from-obsidian via-obsidian/70 to-transparent border border-gold/10 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
        <div>
          <span className="text-[10px] font-grotesk tracking-[0.25em] text-gold uppercase">
            MINNA NO NIHONGO STUDY HUB
          </span>
          <h2 className="text-3xl font-mincho font-bold text-paper mt-1 flex items-center gap-2">
            お帰りなさい, <span className="font-sans">{user.name}</span>
          </h2>
          <p className="text-sm text-silver mt-2 max-w-xl">
            Work through Part 1 (Introduction through Lesson 25) using authentic Vocabulary, Patterns, Conversation, Grammar, and Drills. Click any Kanji for animated stroke order.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="bg-ink/80 border border-gold/10 p-4 rounded-xl text-center min-w-24 shadow-inner">
            <p className="text-[10px] text-silver font-grotesk tracking-widest uppercase">STREAK</p>
            <div className="flex items-center justify-center gap-1 mt-1 text-gold-glow">
              <Flame className="w-5 h-5 text-[#E8A5B0] fill-[#E8A5B0] animate-pulse" />
              <span className="text-xl font-mono font-bold text-gold">{user.streak_days}</span>
            </div>
            <p className="text-[9px] text-[#8A8A9A] mt-0.5">Days Active</p>
          </div>

          <div className="bg-ink/80 border border-gold/10 p-4 rounded-xl text-center min-w-24 shadow-inner">
            <p className="text-[10px] text-silver font-grotesk tracking-widest uppercase font-bold">
              TOTAL XP
            </p>
            <div className="flex items-center justify-center gap-1 mt-1">
              <Zap className="w-5 h-5 text-gold-glow fill-gold-glow" />
              <span className="text-xl font-mono font-bold text-paper">{user.xp_points}</span>
            </div>
            <p className="text-[9px] text-[#8A8A9A] mt-0.5">Part 1 Path</p>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Next Textbook Lesson */}
          {nextObj && nextObj.lesson && (
            <div className="bg-obsidian/75 border border-gold/10 hover:border-gold/20 rounded-2xl p-6 relative group overflow-hidden">
              <div className="absolute right-0 bottom-0 text-[10rem] font-serif-jp text-gold/3 pointer-events-none select-none tracking-tighter transform translate-x-4 translate-y-8">
                {nextObj.lesson.kanji_watermark || '学'}
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded bg-gold/10 border border-gold/20 text-[10px] font-mono font-bold text-gold-glow">
                      {nextObj.module.stage}
                    </span>
                    <span className="text-xs text-silver font-medium">
                      {nextObj.module.title}
                    </span>
                  </div>
                  <h3 className="text-xl font-mincho font-bold text-paper group-hover:text-gold-glow transition-colors">
                    {nextObj.lesson.title}
                  </h3>
                  <p className="text-xs text-silver flex items-center gap-4">
                    <span>Est: {nextObj.lesson.estimated_minutes} min</span>
                    <span>Reward: +{nextObj.lesson.xp_reward} XP</span>
                  </p>
                </div>

                <button
                  onClick={() => onStartLesson(nextObj.module.id, nextObj.lesson.id)}
                  id="dashboard-resume-lesson-btn"
                  className="px-6 py-3 rounded-full text-xs uppercase font-grotesk tracking-widest font-bold gold-btn flex items-center gap-2 grow-0 cursor-pointer pointer-events-auto"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>CONTINUE STUDY 行く</span>
                </button>
              </div>
            </div>
          )}

          {/* Focus Word + Quick Reference */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-obsidian/60 border border-gold/10 rounded-2xl p-6 relative">
              <span className="text-[10px] font-grotesk text-gold tracking-widest uppercase block mb-3">
                TEXTBOOK FOCUS WORD · 今日の単語
              </span>

              <div className="flex items-baseline gap-4 mb-3">
                <span className="text-4xl font-serif-jp font-black text-gold-glow">
                  <KanjiText text={wordOfTheDay.kanji} />
                </span>
                <span className="text-sm font-grotesk text-paper font-medium">
                  {wordOfTheDay.reading}
                </span>
              </div>
              <h4 className="text-sm font-sans font-bold text-paper mb-4">{wordOfTheDay.meaning}</h4>

              <div className="border-t border-gold/10 pt-3 space-y-1">
                <p className="text-xs font-serif-jp text-silver leading-relaxed">
                  "<KanjiText text={wordOfTheDay.context} />"
                </p>
                <p className="text-[10px] text-silver/60">"{wordOfTheDay.contextTranslation}"</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-obsidian to-[#12121A] border border-gold/10 rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div>
                <span className="text-[10px] font-grotesk text-gold tracking-widest uppercase block mb-3">
                  REVIEW & REFERENCE · 反復とまとめ
                </span>
                <h4 className="text-lg font-mincho font-bold text-paper">
                  Flashcards & Appendices
                </h4>
                <p className="text-xs text-silver mt-2 leading-relaxed">
                  Import vocabulary directly from any Lesson 1–25 into SM-2 Flashcards or review Verb Conjugations & Particles.
                </p>
              </div>

              <div className="space-y-2.5">
                <button
                  onClick={() => onNavigateTab('flashcards')}
                  id="dashboard-review-flashcards-btn"
                  className="w-full text-center py-2.5 rounded-xl border border-gold/20 text-xs font-grotesk font-bold uppercase hover:bg-gold/10 hover:text-gold-glow transition-all cursor-pointer"
                >
                  OPEN SM-2 FLASHCARDS →
                </button>
                <button
                  onClick={() => onNavigateTab('reference')}
                  id="dashboard-open-reference-btn"
                  className="w-full text-center py-2.5 rounded-xl border border-gold/10 text-xs font-mono text-silver hover:text-paper hover:border-gold/25 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ScrollText className="w-3.5 h-3.5 text-gold" />
                  <span>Summary Lesson & Appendices I–V</span>
                </button>
              </div>
            </div>
          </div>

          {/* Weekly Heatmap */}
          <div className="bg-obsidian/50 border border-gold/10 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-grotesk text-gold tracking-widest uppercase">
                ACTIVITY MATRIX · 実績の軌跡
              </span>
              <span className="text-xs font-mono text-silver">Consistency is mastery</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex gap-2 items-center">
                <div className="grid grid-rows-7 gap-1 text-[9px] font-mono text-[#8A8A9A]">
                  {daysOfWeek.map((d, i) => (
                    <span key={i} className="h-4 flex items-center justify-end pr-1">
                      {i % 2 === 0 ? d : ''}
                    </span>
                  ))}
                </div>

                <div className="flex gap-1.5 overflow-x-auto pb-2">
                  {mockActivity.map((week, weekIdx) => (
                    <div key={weekIdx} className="grid grid-rows-7 gap-1">
                      {week.map((level, dayIdx) => {
                        const colors = [
                          'bg-ink border border-gold/5',
                          'bg-gold/15 border border-gold/10',
                          'bg-gold/40',
                          'bg-gold/70',
                          'bg-gold-glow shadow-[0_0_8px_rgba(242,208,122,0.4)]'
                        ];
                        return (
                          <div
                            key={dayIdx}
                            className={`w-4 h-4 rounded-sm transition-all duration-300 hover:scale-125 ${colors[level]}`}
                            title={`Level ${level} activity`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 md:border-l border-gold/5 md:pl-6 text-xs text-silver">
                <p className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-sm bg-gold-glow inline-block" />
                  <strong>Peak State:</strong> Completed multiple lesson units & drills.
                </p>
                <p className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-sm bg-gold/40 inline-block" />
                  <strong>Maintain:</strong> Short flashcard review loops.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div id="right-dashboard-pane" className="space-y-8">
          <div className="bg-gradient-to-b from-obsidian to-ink border border-gold/10 rounded-2xl p-6 text-center relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
            <span className="text-[9px] font-mono tracking-widest text-silver uppercase">
              YOUR STANDING
            </span>

            <div className="w-24 h-24 mx-auto rounded-full border border-gold/30 flex items-center justify-center bg-ink my-4 relative">
              <Trophy className="w-10 h-10 text-gold-glow" />
              <div
                className="absolute inset-0 border-2 border-dashed border-gold/20 rounded-full animate-spin"
                style={{ animationDuration: '40s' }}
              />
            </div>

            <h4 className="text-xl font-mincho font-bold text-paper">{user.current_level}</h4>
            <p className="text-xs text-[#8A8A9A] font-grotesk uppercase tracking-wider mt-1">
              {levelTitle}
            </p>

            <div className="border-t border-gold/5 mt-6 pt-4 flex justify-between text-xs text-silver font-mono">
              <div>
                <p className="text-[10px] text-[#8A8A9A]">COMPLETED</p>
                <p className="text-base text-gold-glow font-bold mt-1">
                  {user.completed_lessons.length} Lessons
                </p>
              </div>
              <div className="border-l border-gold/5" />
              <div>
                <p className="text-[10px] text-[#8A8A9A]">CERTIFICATES</p>
                <p className="text-base text-gold-glow font-bold mt-1">{user.certificates.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-obsidian/45 border border-gold/10 rounded-2xl p-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-grotesk text-gold tracking-widest uppercase">
                TEXTBOOK SHELF
              </span>
              <button
                onClick={() => onNavigateTab('library')}
                className="text-[11px] font-mono text-gold-glow hover:underline text-right cursor-pointer"
              >
                Open Library & PDF
              </button>
            </div>

            <div className="space-y-3">
              {recentBooks.map((b) => (
                <div
                  key={b.id}
                  onClick={() => onNavigateTab('library')}
                  className="flex gap-3 p-2 bg-ink/50 border border-gold/5 hover:border-gold/20 rounded-lg transition-colors cursor-pointer"
                >
                  <BookCoverArt book={b} compact />
                  <div className="flex-1 min-w-0">
                    <h5 className="text-xs font-semibold text-paper truncate">{b.title}</h5>
                    <p className="text-[10px] text-silver truncate">{b.author}</p>
                    <span className="inline-block text-[8px] font-mono bg-gold/10 text-gold-glow px-2 py-0.5 rounded border border-gold/20 mt-1">
                      {b.level}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
