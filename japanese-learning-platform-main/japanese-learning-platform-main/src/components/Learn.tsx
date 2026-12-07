/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  CheckCircle,
  Circle,
  ChevronRight,
  ChevronDown,
  ScrollText,
  Clock
} from 'lucide-react';
import { User, SyllabusStage } from '../types';
import { modules } from '../data/curriculum';
import KanjiText from './KanjiText';

interface LearnProps {
  user: User;
  onStartLesson: (moduleId: string, lessonId: string) => void;
  onOpenReference?: () => void;
}

export default function Learn({ user, onStartLesson, onOpenReference }: LearnProps) {
  const [expandedModuleId, setExpandedModuleId] = useState<string | null>('minna-unit-1');

  const toggleExpandModule = (id: string) => {
    setExpandedModuleId(expandedModuleId === id ? null : id);
  };

  const stages: { name: string; key: SyllabusStage; icon: string }[] = [
    { name: 'Introduction & Preliminary Lesson', key: 'PART 1: INTRO & PRELIM', icon: '初' },
    { name: 'Unit 1 · Introductions, Places & Time (L1–L5)', key: 'PART 1: UNIT 1 (L1–L5)', icon: '一' },
    { name: 'Unit 2 · Actions, Adjectives & Existence (L6–L10)', key: 'PART 1: UNIT 2 (L6–L10)', icon: '二' },
    { name: 'Unit 3 · Counters, Desires & て-Form (L11–L16)', key: 'PART 1: UNIT 3 (L11–L16)', icon: '三' },
    { name: 'Unit 4 · ない / Dictionary / Plain Style (L17–L21)', key: 'PART 1: UNIT 4 (L17–L21)', icon: '四' },
    { name: 'Unit 5 · Clauses, Conditionals & Favors (L22–L25)', key: 'PART 1: UNIT 5 (L22–L25)', icon: '五' },
    { name: 'Part 2 · Minna no Nihongo II (L26–L50)', key: 'PART 2: LESSONS 26–50', icon: '続' }
  ];

  const getStageCompletedPercent = (stageKey: SyllabusStage) => {
    const stageModules = modules.filter((m) => m.stage === stageKey);
    let totalLessonsCount = 0;
    let completedCount = 0;
    stageModules.forEach((mod) => {
      mod.lessons.forEach((les) => {
        totalLessonsCount++;
        if (user.completed_lessons.includes(les.id)) completedCount++;
      });
    });
    if (totalLessonsCount === 0) return 0;
    return Math.round((completedCount / totalLessonsCount) * 100);
  };

  const totalPart1Lessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);

  return (
    <div id="curriculum-viewport" className="space-y-8 pb-12">
      {/* Header */}
      <div className="border-b border-gold/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-grotesk tracking-[0.25em] text-gold uppercase">
            MINNA NO NIHONGO I & II SYLLABUS
          </span>
          <h1 className="text-3xl md:text-4xl font-mincho font-bold text-paper mt-1">
            Textbook Curriculum · みんなの日本語
          </h1>
          <p className="text-xs text-silver mt-2 max-w-2xl">
            Structured step-by-step after みんなの日本語 初級Ⅰ: Vocabulary, Sentence Patterns, Examples, Conversation, Grammar, and Drills. Part 2 (Lessons 26–50) is prepared as the next module slot.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start">
          {onOpenReference && (
            <button
              onClick={onOpenReference}
              id="open-reference-from-learn"
              className="px-4 py-3 rounded-xl border border-gold/25 bg-obsidian hover:bg-gold/10 text-xs font-grotesk font-bold text-gold-glow flex items-center gap-2 cursor-pointer"
            >
              <ScrollText className="w-4 h-4" />
              <span>Summary Lesson & Appendices</span>
            </button>
          )}
          <div className="flex gap-4 bg-obsidian/40 border border-gold/5 px-5 py-3 rounded-xl text-center">
            <div>
              <p className="text-[10px] text-silver font-mono">PART 1 DONE</p>
              <p className="text-lg text-gold font-bold font-mono">
                {user.completed_lessons.length} / {totalPart1Lessons}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Syllabus Stages */}
      <div className="space-y-8">
        {stages.map((stage) => {
          const stageModules = modules.filter((m) => m.stage === stage.key);
          const percentCompleted = getStageCompletedPercent(stage.key);

          return (
            <div key={stage.key} className="space-y-4">
              {/* Stage Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 bg-obsidian/35 px-5 py-4 rounded-xl border border-gold/10 relative overflow-hidden">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full border border-gold/25 flex items-center justify-center bg-ink">
                    <span className="text-sm font-serif-jp text-gold font-bold">{stage.icon}</span>
                  </span>
                  <div>
                    <h3 className="text-md font-mincho font-bold text-paper tracking-wide">
                      {stage.name}
                    </h3>
                    <p className="text-[11px] font-mono text-silver">{stage.key}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-xs font-mono text-gold-glow font-bold">
                    {percentCompleted}%
                  </span>
                  <div className="w-24 h-1.5 bg-ink rounded-full overflow-hidden border border-gold/10">
                    <div
                      className="h-full bg-gradient-to-r from-gold to-gold-glow rounded-full"
                      style={{ width: `${percentCompleted}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Modules in Stage */}
              <div className="grid grid-cols-1 gap-4">
                {stageModules.map((mod) => {
                  const isExpanded = expandedModuleId === mod.id;
                  const moduleCompletedCount = mod.lessons.filter((l) =>
                    user.completed_lessons.includes(l.id)
                  ).length;
                  const isModCompleted =
                    mod.lessons.length > 0 && moduleCompletedCount === mod.lessons.length;

                  if (mod.comingSoon) {
                    return (
                      <div
                        key={mod.id}
                        className="rounded-xl border border-sky-400/20 bg-obsidian/45 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono text-sky-300 uppercase">
                            RESERVED SLOT · PART 2
                          </span>
                          <h4 className="text-base font-mincho font-bold text-paper">{mod.title}</h4>
                          <p className="text-xs text-silver max-w-2xl">{mod.description}</p>
                        </div>
                        <span className="px-3.5 py-2 rounded-lg bg-sky-950/30 border border-sky-400/25 text-xs font-mono text-sky-300 flex items-center gap-1.5 shrink-0 self-start sm:self-center">
                          <Clock className="w-3.5 h-3.5" />
                          <span>AWAITING PART 2</span>
                        </span>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={mod.id}
                      className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                        isExpanded
                          ? 'bg-obsidian border-gold/20 shadow-xl'
                          : 'bg-obsidian/60 border-gold/10 hover:border-gold/20'
                      }`}
                    >
                      <button
                        onClick={() => toggleExpandModule(mod.id)}
                        id={`module-header-${mod.id}`}
                        className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-obsidian/40"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="shrink-0">
                            {isModCompleted ? (
                              <CheckCircle className="w-5 h-5 text-gold-glow fill-gold/10" />
                            ) : (
                              <div className="w-6 h-6 rounded-full border border-gold/30 flex items-center justify-center bg-ink">
                                <span className="text-[10px] text-silver font-mono">{mod.number}</span>
                              </div>
                            )}
                          </div>

                          <div className="min-w-0">
                            <span className="text-[9px] font-grotesk text-gold tracking-widest uppercase block">
                              TEXTBOOK UNIT {mod.number}
                            </span>
                            <h4 className="text-base font-mincho font-bold text-paper mt-0.5 truncate">
                              {mod.title}
                            </h4>
                            <p className="text-xs text-silver truncate max-w-sm md:max-w-xl mt-0.5">
                              {mod.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 shrink-0">
                          <span className="hidden sm:inline-block text-[10px] font-mono bg-ink/75 text-silver px-2.5 py-1 rounded border border-gold/5">
                            {moduleCompletedCount} / {mod.lessons.length} DONE
                          </span>
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4 text-gold" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-silver" />
                          )}
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="border-t border-gold/5 bg-ink/30 divide-y divide-gold/5">
                          {mod.lessons.map((les) => {
                            const isCompleted = user.completed_lessons.includes(les.id);
                            return (
                              <div
                                key={les.id}
                                className="px-6 sm:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors hover:bg-obsidian/30"
                              >
                                <div className="flex items-start gap-3">
                                  <button
                                    className="p-1 mt-0.5 cursor-pointer"
                                    onClick={() => onStartLesson(mod.id, les.id)}
                                  >
                                    {isCompleted ? (
                                      <CheckCircle className="w-4.5 h-4.5 text-gold" />
                                    ) : (
                                      <Circle className="w-4.5 h-4.5 text-gold/30 hover:text-gold" />
                                    )}
                                  </button>

                                  <div>
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <h5 className="text-sm font-medium text-paper">{les.title}</h5>
                                      {les.japanese_title && (
                                        <span className="text-xs font-serif-jp text-gold/75">
                                          (<KanjiText text={les.japanese_title} />)
                                        </span>
                                      )}
                                    </div>
                                    <div className="flex items-center gap-4 text-[11px] text-silver mt-1">
                                      <span>{les.vocabulary?.length || 0} Vocab</span>
                                      <span>Est: {les.estimated_minutes} Min</span>
                                      <span className="text-gold-glow">+{les.xp_reward} XP</span>
                                    </div>
                                  </div>
                                </div>

                                <button
                                  onClick={() => onStartLesson(mod.id, les.id)}
                                  id={`start-lesson-${les.id}`}
                                  className={`px-5 py-2 rounded-full text-xs font-grotesk tracking-widest cursor-pointer shrink-0 ${
                                    isCompleted
                                      ? 'bg-gold/5 hover:bg-gold/10 text-gold border border-gold/20'
                                      : 'gold-btn font-semibold'
                                  }`}
                                >
                                  {isCompleted ? 'REVIEW LESSON' : 'BEGIN LESSON'}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
