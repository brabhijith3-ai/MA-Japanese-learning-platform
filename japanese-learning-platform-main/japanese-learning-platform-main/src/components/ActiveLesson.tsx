/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Volume2,
  CheckCircle,
  Mic,
  Square,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Info,
  Layers,
  MessageSquare,
  FileText,
  Sparkles,
  Check
} from 'lucide-react';
import { User, Lesson, LessonExercise, SRSFlashcard } from '../types';
import KanjiText from './KanjiText';

interface ActiveLessonProps {
  user: User;
  lesson: Lesson;
  onComplete: (xpEarned: number) => void;
  onQuit: () => void;
}

type LessonStep =
  | { kind: 'vocab'; title: string; label: string }
  | { kind: 'patterns'; title: string; label: string }
  | { kind: 'conversation'; title: string; label: string }
  | { kind: 'grammar'; title: string; label: string }
  | { kind: 'exercise'; title: string; label: string; exercise: LessonExercise; exIndex: number };

export default function ActiveLesson({ user, lesson, onComplete, onQuit }: ActiveLessonProps) {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [showRomaji, setShowRomaji] = useState(true);
  const [syncedVocab, setSyncedVocab] = useState(false);

  // Exercise states
  const [typedAnswer, setTypedAnswer] = useState('');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [builtTileAnswer, setBuiltTileAnswer] = useState<string[]>([]);

  // Shadowing / Microphone states
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlobUrl, setRecordedBlobUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // Assemble authentic Minna no Nihongo textbook step flow
  const steps: LessonStep[] = useMemo(() => {
    const list: LessonStep[] = [];
    if (lesson.vocabulary && lesson.vocabulary.length > 0) {
      list.push({ kind: 'vocab', title: 'I. Vocabulary (ことば)', label: 'Step 1 · Vocab' });
    }
    if (
      (lesson.sentencePatterns && lesson.sentencePatterns.length > 0) ||
      (lesson.exampleSentences && lesson.exampleSentences.length > 0)
    ) {
      list.push({ kind: 'patterns', title: 'II. Sentence Patterns & Examples (文型・例文)', label: 'Patterns' });
    }
    if (lesson.conversation && lesson.conversation.lines.length > 0) {
      list.push({ kind: 'conversation', title: 'III. Conversation (会話)', label: 'Dialogue' });
    }
    list.push({ kind: 'grammar', title: 'IV. Grammar & Notes (文法説明)', label: 'Grammar' });

    lesson.exercises.forEach((exercise, idx) => {
      list.push({
        kind: 'exercise',
        title: `V. Drill ${idx + 1} (${exercise.drill_label || 'Practice'})`,
        label: `Drill ${idx + 1}`,
        exercise,
        exIndex: idx
      });
    });

    return list;
  }, [lesson]);

  const totalSteps = steps.length;
  const activeStep = steps[currentStepIdx];
  const isLastStep = currentStepIdx >= totalSteps - 1;

  // Reset per-exercise inputs whenever step shifts
  useEffect(() => {
    setSelectedIdx(null);
    setTypedAnswer('');
    setIsAnswerChecked(false);
    setIsCorrect(false);
    setBuiltTileAnswer([]);
    setRecordedBlobUrl(null);
  }, [currentStepIdx, lesson.id]);

  // Reset step index when switching to a different lesson
  useEffect(() => {
    setCurrentStepIdx(0);
    setSyncedVocab(false);
  }, [lesson.id]);

  const speakJapaneseLine = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const clean = text.replace(/[「」『』]/g, '').trim();
      const utterance = new SpeechSynthesisUtterance(clean);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const playFullConversation = () => {
    if (!lesson.conversation || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    lesson.conversation.lines.forEach((line) => {
      const u = new SpeechSynthesisUtterance(line.jp);
      u.lang = 'ja-JP';
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    });
  };

  const handleSyncVocabToFlashcards = () => {
    if (!lesson.vocabulary || lesson.vocabulary.length === 0) return;
    const key = `flashcards_${user.id}`;
    const existingRaw = localStorage.getItem(key);
    const existing: SRSFlashcard[] = existingRaw ? JSON.parse(existingRaw) : [];

    const existingTerms = new Set(existing.map((c) => c.kanji));
    const newCards: SRSFlashcard[] = lesson.vocabulary
      .filter((v) => !existingTerms.has(v.jp))
      .map((v, idx) => ({
        id: `fc_${lesson.id}_${idx}_${Date.now()}`,
        user_id: user.id,
        kanji: v.jp,
        kana: v.kana,
        romaji: v.romaji,
        english: v.en,
        lesson_id: lesson.id,
        card_type: 'vocabulary',
        repetitions: 0,
        interval_days: 0,
        ease_factor: 2.5,
        due_date: new Date().toISOString()
      }));

    if (newCards.length > 0) {
      localStorage.setItem(key, JSON.stringify([...existing, ...newCards]));
    }
    setSyncedVocab(true);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };
      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        setRecordedBlobUrl(URL.createObjectURL(audioBlob));
      };
      mediaRecorder.start();
      setIsRecording(true);
    } catch {
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        setRecordedBlobUrl('LOCAL_PREVIEW');
      }, 2000);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const handleCheckAnswer = (exercise: LessonExercise) => {
    let correct = false;
    if (exercise.type === 'multiple-choice') {
      correct = selectedIdx?.toString() === exercise.correct_answer;
    } else if (exercise.type === 'sentence-build') {
      correct = builtTileAnswer.join(',') === exercise.correct_answer;
    } else {
      correct = typedAnswer.trim().toLowerCase() === exercise.correct_answer.trim().toLowerCase();
    }
    setIsCorrect(correct);
    setIsAnswerChecked(true);
  };

  const toggleTileSelect = (tile: string) => {
    setBuiltTileAnswer((prev) =>
      prev.includes(tile) ? prev.filter((t) => t !== tile) : [...prev, tile]
    );
  };

  const handleNextStep = () => {
    if (!isLastStep) {
      setCurrentStepIdx((prev) => prev + 1);
    } else {
      onComplete(lesson.xp_reward);
    }
  };

  const handlePrevStep = () => {
    if (currentStepIdx > 0) {
      setCurrentStepIdx((prev) => prev - 1);
    }
  };

  const hasExerciseInput =
    selectedIdx !== null || typedAnswer.trim() !== '' || builtTileAnswer.length > 0;

  return (
    <div id="lesson-viewport" className="min-h-screen z-10 relative flex flex-col justify-between py-6 gap-4">
      {/* Top Bar: Quit, Step Progress Bar, Romaji Toggle */}
      <div className="w-full max-w-4xl mx-auto px-5 py-4 bg-obsidian/80 rounded-2xl border border-gold/15 backdrop-blur flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={onQuit}
          id="quit-lesson-trigger"
          className="text-xs font-mono text-silver hover:text-red-400 transition-colors cursor-pointer"
        >
          ← Curriculum 戻る
        </button>

        <div className="flex-1 min-w-[180px] max-w-md space-y-1.5">
          <div className="flex gap-1.5 items-center">
            {steps.map((s, idx) => (
              <button
                key={`${s.kind}-${idx}`}
                onClick={() => setCurrentStepIdx(idx)}
                title={s.title}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentStepIdx
                    ? 'bg-gold shadow-[0_0_8px_rgba(201,168,76,0.5)]'
                    : idx < currentStepIdx
                      ? 'bg-gold/45'
                      : 'bg-ink/70'
                }`}
              />
            ))}
          </div>
          <div className="flex justify-between text-[10px] font-mono text-silver">
            <span className="text-gold-glow truncate">{activeStep?.title}</span>
            <span>
              Step {currentStepIdx + 1} / {totalSteps}
            </span>
          </div>
        </div>

        <button
          onClick={() => setShowRomaji((prev) => !prev)}
          id="toggle-romaji-btn"
          className={`px-3 py-1.5 rounded-lg border text-[11px] font-mono transition-colors cursor-pointer ${
            showRomaji
              ? 'bg-gold/15 border-gold/30 text-gold-glow'
              : 'bg-ink/60 border-gold/10 text-silver'
          }`}
        >
          Romaji: {showRomaji ? 'ON' : 'OFF'}
        </button>
      </div>

      {/* Main Content Stage */}
      <div className="flex-1 flex items-center justify-center w-full max-w-4xl mx-auto px-2 sm:px-4">
        <div className="w-full bg-obsidian/90 border border-gold/15 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6 max-h-[72vh] overflow-y-auto">
          {/* Header Metadata */}
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gold/10 pb-4">
            <div>
              <span className="text-[10px] bg-gold/10 text-gold border border-gold/25 px-2.5 py-0.5 rounded font-mono uppercase">
                {lesson.lessonNumber ? `MINNA NO NIHONGO · LESSON ${lesson.lessonNumber}` : 'TEXTBOOK UNIT'}
              </span>
              <h2 className="text-xl md:text-2xl font-mincho font-bold text-paper mt-2">
                {lesson.title}
              </h2>
              {lesson.japanese_title && (
                <p className="text-xs font-serif-jp text-gold/80 mt-0.5">
                  <KanjiText text={lesson.japanese_title} />
                </p>
              )}
            </div>
            <p className="text-[11px] text-silver/70 font-mono">
              Tip: Click any Kanji character for animated stroke order
            </p>
          </div>

          {/* STAGE 1: VOCABULARY */}
          {activeStep?.kind === 'vocab' && lesson.vocabulary && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-silver">
                  <Layers className="w-4 h-4 text-gold" />
                  <span>Study each word, tap audio to hear Japanese pronunciation, or sync this deck to Flashcards.</span>
                </div>
                <button
                  onClick={handleSyncVocabToFlashcards}
                  id="sync-vocab-flashcards-btn"
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 border transition-colors cursor-pointer ${
                    syncedVocab
                      ? 'bg-green-950/30 border-green-500/30 text-green-300'
                      : 'bg-gold/10 border-gold/25 text-gold-glow hover:bg-gold/20'
                  }`}
                >
                  {syncedVocab ? <Check className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                  <span>{syncedVocab ? 'Added to Flashcards' : 'Add Lesson Vocab to Flashcards'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {lesson.vocabulary.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-ink/60 border border-gold/10 hover:border-gold/25 flex items-center justify-between gap-3 transition-colors"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="text-base font-serif-jp font-bold text-paper">
                          <KanjiText text={item.jp} />
                        </span>
                        {item.kana !== item.jp && (
                          <span className="text-xs font-serif-jp text-gold/80">({item.kana})</span>
                        )}
                      </div>
                      {showRomaji && (
                        <p className="text-[11px] font-mono text-gold-glow/85">{item.romaji}</p>
                      )}
                      <p className="text-xs text-silver">{item.en}</p>
                    </div>
                    <button
                      onClick={() => speakJapaneseLine(item.kana || item.jp)}
                      aria-label={`Play pronunciation for ${item.en}`}
                      className="p-2.5 rounded-full bg-gold/10 hover:bg-gold/25 text-gold-glow border border-gold/15 shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STAGE 2: SENTENCE PATTERNS & EXAMPLES */}
          {activeStep?.kind === 'patterns' && (
            <div className="space-y-6">
              {lesson.sentencePatterns && lesson.sentencePatterns.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-grotesk uppercase tracking-widest text-gold">
                    <BookOpen className="w-4 h-4" />
                    <span>Sentence Patterns (文型)</span>
                  </div>
                  <div className="space-y-2.5">
                    {lesson.sentencePatterns.map((pat, pIdx) => (
                      <div
                        key={pIdx}
                        className="p-4 rounded-xl bg-ink/65 border border-gold/10 flex items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <p className="text-base font-serif-jp text-paper font-medium">
                            <span className="text-xs font-mono text-gold mr-2">{pIdx + 1}.</span>
                            <KanjiText text={pat.jp} />
                          </p>
                          {showRomaji && (
                            <p className="text-xs font-mono text-gold-glow/80">{pat.romaji}</p>
                          )}
                          <p className="text-xs text-silver">{pat.en}</p>
                        </div>
                        <button
                          onClick={() => speakJapaneseLine(pat.jp)}
                          className="p-2.5 rounded-full bg-gold/10 hover:bg-gold/25 text-gold-glow border border-gold/15 shrink-0 cursor-pointer"
                          title="Listen"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {lesson.exampleSentences && lesson.exampleSentences.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs font-grotesk uppercase tracking-widest text-gold">
                    <FileText className="w-4 h-4" />
                    <span>Example Q&A (例文)</span>
                  </div>
                  <div className="space-y-3">
                    {lesson.exampleSentences.map((pair, eIdx) => (
                      <div key={eIdx} className="p-4 rounded-xl bg-ink/45 border border-gold/10 space-y-2.5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-serif-jp text-paper">
                              <span className="text-xs font-mono text-gold mr-2">Q:</span>
                              <KanjiText text={pair.q.jp} />
                            </p>
                            {showRomaji && (
                              <p className="text-[11px] font-mono text-gold-glow/75 ml-6">{pair.q.romaji}</p>
                            )}
                            <p className="text-xs text-silver ml-6">{pair.q.en}</p>
                          </div>
                          <button
                            onClick={() => speakJapaneseLine(pair.q.jp)}
                            className="p-2 rounded-full bg-gold/10 hover:bg-gold/25 text-gold-glow shrink-0 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-start justify-between gap-3 border-t border-gold/5 pt-2.5">
                          <div>
                            <p className="text-sm font-serif-jp text-paper">
                              <span className="text-xs font-mono text-green-400 mr-2">A:</span>
                              <KanjiText text={pair.a.jp} />
                            </p>
                            {showRomaji && (
                              <p className="text-[11px] font-mono text-gold-glow/75 ml-6">{pair.a.romaji}</p>
                            )}
                            <p className="text-xs text-silver ml-6">{pair.a.en}</p>
                          </div>
                          <button
                            onClick={() => speakJapaneseLine(pair.a.jp)}
                            className="p-2 rounded-full bg-gold/10 hover:bg-gold/25 text-gold-glow shrink-0 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STAGE 3: CONVERSATION */}
          {activeStep?.kind === 'conversation' && lesson.conversation && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-ink/50 p-4 rounded-xl border border-gold/10">
                <div>
                  <div className="flex items-center gap-2 text-xs font-grotesk uppercase tracking-wider text-gold">
                    <MessageSquare className="w-4 h-4" />
                    <span>{lesson.conversation.title}</span>
                  </div>
                  {lesson.conversation.setting && (
                    <p className="text-xs text-silver mt-1">{lesson.conversation.setting}</p>
                  )}
                </div>
                <button
                  onClick={playFullConversation}
                  id="play-full-conversation-btn"
                  className="px-4 py-2 rounded-lg bg-gold/15 hover:bg-gold/25 border border-gold/25 text-xs font-mono text-gold-glow flex items-center gap-1.5 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Play Dialogue</span>
                </button>
              </div>

              <div className="space-y-3">
                {lesson.conversation.lines.map((line, lIdx) => (
                  <div
                    key={lIdx}
                    className="p-4 rounded-xl bg-ink/65 border border-gold/10 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <span className="inline-block text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-gold/10 text-gold border border-gold/20">
                        {line.speaker} {line.speakerJp ? `(${line.speakerJp})` : ''}
                      </span>
                      <p className="text-base font-serif-jp text-paper pt-1">
                        <KanjiText text={line.jp} />
                      </p>
                      {showRomaji && (
                        <p className="text-xs font-mono text-gold-glow/85">{line.romaji}</p>
                      )}
                      <p className="text-xs text-silver">{line.en}</p>
                    </div>
                    <button
                      onClick={() => speakJapaneseLine(line.jp)}
                      className="p-2.5 rounded-full bg-gold/10 hover:bg-gold/25 text-gold-glow shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STAGE 4: GRAMMAR & OVERVIEW */}
          {activeStep?.kind === 'grammar' && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-ink/50 border border-gold/10 text-sm text-silver leading-relaxed">
                <KanjiText text={lesson.content_markdown} />
              </div>

              {lesson.grammarNotes && lesson.grammarNotes.length > 0 && (
                <div className="space-y-3">
                  {lesson.grammarNotes.map((note, gIdx) => (
                    <div key={gIdx} className="p-4 rounded-xl bg-ink/65 border border-gold/10 space-y-1.5">
                      <h4 className="text-sm font-mincho font-bold text-gold-glow">
                        {note.number}. <KanjiText text={note.title} />
                      </h4>
                      <p className="text-xs md:text-sm text-silver leading-relaxed">
                        <KanjiText text={note.explanation} />
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {lesson.drillsIntro && (
                <div className="p-3.5 rounded-xl bg-gold/5 border border-gold/15 text-xs text-gold-glow flex items-center gap-2">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>{lesson.drillsIntro}</span>
                </div>
              )}
            </div>
          )}

          {/* STAGE 5+: DRILLS & EXERCISES */}
          {activeStep?.kind === 'exercise' && (() => {
            const currentEx = activeStep.exercise;
            return (
              <div id="exercise-stage" className="space-y-5">
                <div className="flex justify-between items-center bg-ink/45 p-3.5 rounded-lg border border-gold/10">
                  <span className="text-[11px] font-mono text-gold-glow uppercase">
                    {currentEx.drill_label || 'TEXTBOOK DRILL'} • {currentEx.type.toUpperCase()}
                  </span>
                  {currentEx.kana_hint && (
                    <span className="text-xs font-serif-jp text-silver/70">Hint: {currentEx.kana_hint}</span>
                  )}
                </div>

                <p className="text-base md:text-lg font-sans font-medium text-paper leading-relaxed">
                  <KanjiText text={currentEx.question} />
                </p>

                {currentEx.type === 'multiple-choice' && currentEx.options && (
                  <div className="space-y-2.5">
                    {currentEx.options.map((opt, oIdx) => {
                      const isSelected = selectedIdx === oIdx;
                      return (
                        <button
                          key={oIdx}
                          disabled={isAnswerChecked}
                          onClick={() => setSelectedIdx(oIdx)}
                          id={`ex-option-${oIdx}`}
                          className={`w-full text-left px-5 py-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? isAnswerChecked
                                ? isCorrect
                                  ? 'bg-green-950/25 border-green-500 text-green-300 font-bold'
                                  : 'bg-red-950/25 border-red-500 text-red-300 font-bold'
                                : 'bg-gold/10 border-gold text-gold-glow font-medium'
                              : 'bg-ink/55 border-gold/10 text-silver hover:bg-obsidian/50'
                          }`}
                        >
                          <span className="font-serif-jp">{opt}</span>
                          <div
                            className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              isSelected ? 'border-gold bg-gold text-ink' : 'border-gold/30'
                            }`}
                          >
                            {isSelected && <div className="w-2 h-2 bg-ink rounded-full" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {(currentEx.type === 'handwriting' ||
                  currentEx.type === 'fill-blank' ||
                  currentEx.type === 'audio') && (
                  <div className="space-y-3">
                    <input
                      type="text"
                      disabled={isAnswerChecked}
                      placeholder="Enter Japanese or Romaji answer..."
                      value={typedAnswer}
                      onChange={(e) => setTypedAnswer(e.target.value)}
                      id="ex-text-input"
                      className="w-full bg-ink/75 border border-gold/15 rounded-xl py-3.5 px-4 text-sm text-paper focus:outline-none focus:border-gold placeholder:text-silver/40"
                    />
                    {currentEx.type === 'audio' && (
                      <button
                        type="button"
                        onClick={() => speakJapaneseLine(currentEx.correct_answer)}
                        id="play-exercise-audio-cue"
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gold/10 hover:bg-gold/25 text-xs text-gold-glow font-mono cursor-pointer border border-gold/20"
                      >
                        <Volume2 className="w-4 h-4 text-gold" />
                        <span>PLAY AUDIO CUE</span>
                      </button>
                    )}
                  </div>
                )}

                {currentEx.type === 'sentence-build' && currentEx.sentence_tiles && (
                  <div className="space-y-4">
                    <div className="p-4 bg-ink/65 border border-gold/10 rounded-xl min-h-12 flex flex-wrap gap-2 items-center">
                      {builtTileAnswer.map((tile, tIdx) => (
                        <span
                          key={tIdx}
                          onClick={() => !isAnswerChecked && toggleTileSelect(tile)}
                          className="px-3 py-1.5 rounded-lg bg-gold/15 border border-gold text-xs text-gold-glow font-serif-jp cursor-pointer hover:bg-red-950/25"
                        >
                          {tile}
                        </span>
                      ))}
                      {builtTileAnswer.length === 0 && (
                        <span className="text-xs text-silver/40 italic">Tap tiles in order...</span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2.5 p-2 bg-ink/25 rounded-xl">
                      {currentEx.sentence_tiles.map((tile, tIdx) => {
                        const active = builtTileAnswer.includes(tile);
                        return (
                          <button
                            key={tIdx}
                            disabled={active || isAnswerChecked}
                            onClick={() => toggleTileSelect(tile)}
                            id={`tile-${tIdx}`}
                            className={`px-4 py-2 rounded-xl border text-xs font-serif-jp font-semibold transition-all cursor-pointer ${
                              active
                                ? 'opacity-25 border-silver/10 bg-ink text-silver/30 cursor-not-allowed'
                                : 'bg-obsidian/70 border-gold/15 text-paper hover:border-gold'
                            }`}
                          >
                            {tile}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {currentEx.type === 'audio-shadowing' && (
                  <div className="space-y-4 p-5 bg-ink/50 border border-gold/10 rounded-2xl text-center">
                    <button
                      onClick={() => speakJapaneseLine(currentEx.question)}
                      className="p-4 bg-gold/15 hover:bg-gold/30 rounded-full text-gold-glow border border-gold/20 cursor-pointer"
                    >
                      <Volume2 className="w-6 h-6 text-gold" />
                    </button>
                    <div className="flex justify-center gap-3">
                      {!isRecording ? (
                        <button
                          type="button"
                          onClick={startRecording}
                          className="px-5 py-2.5 rounded-full bg-red-950/20 border border-red-500/30 text-red-400 text-xs font-mono flex items-center gap-1.5 cursor-pointer"
                        >
                          <Mic className="w-4 h-4" />
                          <span>START MIC</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={stopRecording}
                          className="px-5 py-2.5 rounded-full bg-red-600 text-paper text-xs font-mono flex items-center gap-1.5 cursor-pointer animate-pulse"
                        >
                          <Square className="w-4 h-4 fill-current" />
                          <span>STOP</span>
                        </button>
                      )}
                    </div>
                    {recordedBlobUrl && (
                      <p className="text-xs text-green-400">Rehearsal recorded successfully.</p>
                    )}
                  </div>
                )}

                {isAnswerChecked && (
                  <div
                    className={`p-4 rounded-xl border ${
                      isCorrect
                        ? 'bg-green-950/25 border-green-500/35 text-green-300'
                        : 'bg-red-950/25 border-red-500/35 text-red-300'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <Info className="w-4 h-4 mt-0.5 shrink-0" />
                      <div className="text-xs font-sans">
                        <strong className="block uppercase font-grotesk tracking-widest">
                          {isCorrect ? 'Correct ✓' : 'Review Answer'}
                        </strong>
                        {currentEx.explanation && (
                          <p className="mt-1 text-silver leading-relaxed">{currentEx.explanation}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {!isAnswerChecked && currentEx.type !== 'audio-shadowing' && (
                  <div className="flex justify-end">
                    <button
                      disabled={!hasExerciseInput}
                      onClick={() => handleCheckAnswer(currentEx)}
                      id="check-exercise-btn"
                      className={`px-7 py-2.5 rounded-full text-xs font-grotesk tracking-widest font-bold transition-all ${
                        hasExerciseInput
                          ? 'gold-btn cursor-pointer'
                          : 'bg-ink/60 border border-gold/10 text-silver/40 cursor-not-allowed'
                      }`}
                    >
                      CHECK ANSWER 判定
                    </button>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </div>

      {/* Persistent Bottom Navigation Bar (Previous & Next ALWAYS visible on every step!) */}
      <div className="w-full max-w-4xl mx-auto px-5 py-4 bg-obsidian/80 rounded-2xl border border-gold/15 flex items-center justify-between gap-4">
        <button
          disabled={currentStepIdx === 0}
          onClick={handlePrevStep}
          id="prev-page-btn"
          className={`py-2.5 px-5 rounded-full border text-xs font-mono flex items-center gap-1.5 transition-colors ${
            currentStepIdx === 0
              ? 'text-silver/25 border-silver/10 cursor-not-allowed'
              : 'text-silver border-gold/20 hover:border-gold hover:text-paper cursor-pointer'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <button
          onClick={handleNextStep}
          id="next-step-btn"
          className="py-2.5 px-7 rounded-full gold-btn text-xs font-grotesk tracking-widest uppercase font-bold flex items-center gap-2 cursor-pointer"
        >
          <span>{isLastStep ? 'Complete Lesson 完了' : 'Next Step 次へ'}</span>
          {isLastStep ? <CheckCircle className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
