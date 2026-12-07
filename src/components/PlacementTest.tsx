/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sparkles, Timer, CheckCircle, AlertTriangle, ArrowRight, BookOpen } from 'lucide-react';
import { JapaneseLevel } from '../types';

interface PlacementTestProps {
  onComplete: (level: JapaneseLevel, scorePercent: number, correctCount: number) => void;
}

interface Question {
  id: string;
  category: string;
  text: string;
  options: string[];
  correctIdx: number;
  explanation: string;
}

const placementQuestions: Question[] = [
  {
    id: 'pq_1',
    category: 'Kana Scripts (Hiragana)',
    text: 'Match the phonetic sound "ko" with the correct Hiragana character:',
    options: ['か', 'さ', 'こ', 'お'],
    correctIdx: 2,
    explanation: 'こ is read as "ko". か is "ka", さ is "sa", and お is "o".'
  },
  {
    id: 'pq_2',
    category: 'Katakana Loanwords',
    text: 'Translate the Katakana loanword "アメリカ" into English:',
    options: ['Africa', 'America', 'England', 'Canada'],
    correctIdx: 1,
    explanation: 'アメリカ translates phonetically to "America".'
  },
  {
    id: 'pq_3',
    category: 'Essential Vocabulary',
    text: 'What does the basic verb "食べる" (taberu) signify?',
    options: ['To drink', 'To speak', 'To read', 'To eat'],
    correctIdx: 3,
    explanation: '食べる (taberu) is the dictionary form of the verb "to eat".'
  },
  {
    id: 'pq_4',
    category: 'Elementary Particles (N5)',
    text: 'Fill in the blank with the appropriate direction particle: "私は日本___行きます。" (I am going to Japan.)',
    options: ['を (wo)', 'に (ni / direction)', 'の (no)', 'が (ga)'],
    correctIdx: 1,
    explanation: 'に (ni) is the directional particle indicating destination. "I go to Japan."'
  },
  {
    id: 'pq_5',
    category: 'Grammar Conjugation (N4)',
    text: 'Which form is the informal/plain past-negative form of "Taberu" (吃)?',
    options: ['食べます', '食べない', '食べなかった', '食べました'],
    correctIdx: 2,
    explanation: '食べなかった (tabenakatta) means "did not eat" plain past/negative. 食べない is plain non-past negative.'
  },
  {
    id: 'pq_6',
    category: 'Kanji & Calendars (N5)',
    text: 'Identify the phonetic reading of the element calendar date: "木曜日"',
    options: ['げつようび (Getsuyōbi)', 'かようび (Kayōbi)', 'すいようび (Suiyōbi)', 'もくようび (Mokuyōbi)'],
    correctIdx: 3,
    explanation: '木曜日 stands for Thursday, pronounced "Mokuyōbi".'
  },
  {
    id: 'pq_7',
    category: 'Conjunction Connections (N4)',
    text: 'Connect the phrase: "雨が___から、出かけません。" (Because it is raining, I will not go out.)',
    options: ['降る (furuy)', '降ります (furi-masu)', '降らない (furanai)', '降って (futte)'],
    correctIdx: 0,
    explanation: ' から (kara) typically follows dictionary form of verbs (降る - as a root action) when declaring physical causation.'
  },
  {
    id: 'pq_8',
    category: 'Keigo Respectful Style (N3)',
    text: 'Identify the respectful (Sonkeigo) equivalent of the verb "to eat" (食べる):',
    options: ['いたす (itasu)', 'いただく (itadaku)', 'おっしゃる (ossharu)', '召し上がる (meshiagaru)'],
    correctIdx: 3,
    explanation: '召し上がる (meshiagaru) is the honorific/elevated term. いただく is humble (Kenjōgo).'
  },
  {
    id: 'pq_9',
    category: 'Intermediate Compounds (N3-N2)',
    text: 'What is the phonetic reading and definition of "図書館"?',
    options: ['としょかん (Library)', 'ぎんこう (Bank)', 'ゆうびんきょく (Post Office)', 'たいしかん (Embassy)'],
    correctIdx: 0,
    explanation: '図書館 (としょかん) translates directly as "Library" (Map of Books).'
  },
  {
    id: 'pq_10',
    category: 'Classical & Formal Prose (N1)',
    text: 'Complete the prestigious literary sentence: "未熟者なる___、失礼をいたしました。" (Because I am an apprentice, I committed an error.)',
    options: ['ため', 'において', 'がゆえに', 'つれて'],
    correctIdx: 2,
    explanation: 'がゆえに (ga yue ni) is a formal, classical literacy connector meaning "due to / because of".'
  }
];

export default function PlacementTest({ onComplete }: PlacementTestProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [timeRemaining, setTimeRemaining] = useState(600); // 10 minutes total
  const [isFinished, setIsFinished] = useState(false);
  const [assignedLevel, setAssignedLevel] = useState<JapaneseLevel>('Complete Beginner');
  const [correctCount, setCorrectCount] = useState(0);

  // Timer loop
  useEffect(() => {
    if (isFinished) return;
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinishTest(answers);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isFinished, answers]);

  const handleNext = () => {
    if (selectedIdx === null) return;
    
    const nextAnswers = [...answers, selectedIdx];
    setAnswers(nextAnswers);
    setSelectedIdx(null);

    if (currentIndex < placementQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      handleFinishTest(nextAnswers);
    }
  };

  const handleFinishTest = (finalAnswers: number[]) => {
    // Score calculation
    let corrects = 0;
    placementQuestions.forEach((q, idx) => {
      if (finalAnswers[idx] === q.correctIdx) {
        corrects += 1;
      }
    });

    // Level assignment logic matching instructions
    let computedLevel: JapaneseLevel = 'Complete Beginner';
    const pct = (corrects / placementQuestions.length) * 100;

    if (corrects <= 1) {
      computedLevel = 'Complete Beginner';
    } else if (corrects <= 3) {
      computedLevel = 'Elementary (N5)';
    } else if (corrects <= 5) {
      computedLevel = 'Pre-Intermediate (N4)';
    } else if (corrects <= 7) {
      computedLevel = 'Intermediate (N3)';
    } else if (corrects <= 9) {
      computedLevel = 'Upper-Intermediate (N2)';
    } else {
      computedLevel = 'Advanced (N1)';
    }

    setCorrectCount(corrects);
    setAssignedLevel(computedLevel);
    setIsFinished(true);
  };

  const formattedTime = () => {
    const min = Math.floor(timeRemaining / 60);
    const sec = timeRemaining % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  const currentQuestion = placementQuestions[currentIndex];
  const progressPercent = ((currentIndex + 1) / placementQuestions.length) * 100;

  return (
    <div id="placement-test-viewport" className="min-h-screen z-10 relative flex flex-col items-center justify-center p-4 md:p-8">
      
      {!isFinished ? (
        <div id="active-test-container" className="w-full max-w-2xl bg-obsidian/85 hover:border-gold/30 rounded-2xl border border-gold/10 p-6 md:p-8 backdrop-blur-md shadow-2xl relative">
          
          {/* Header Indicators */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-gold rounded-full animate-ping" />
              <span className="text-[10px] font-grotesk tracking-[0.2em] text-[#8A8A9A] uppercase">
                PLACEMENT MATRIX — Q{currentIndex + 1} OF {placementQuestions.length}
              </span>
            </div>
            
            <div className="flex items-center gap-2 bg-gold/10 px-3 py-1 rounded-full border border-gold/20 text-gold-glow">
              <Timer className="w-4 h-4 text-gold" />
              <span className="text-xs font-mono font-bold">{formattedTime()}</span>
            </div>
          </div>

          {/* Core Custom Progress Bar */}
          <div className="w-full h-1 bg-ink/40 rounded-full mb-8 overflow-hidden border border-gold/5">
            <div 
              className="h-full bg-gradient-to-r from-gold to-gold-glow rounded-full shadow-[0_0_8px_rgba(201,168,76,0.3)] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Question Level Badge */}
          <div className="mb-4">
            <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded bg-gold/5 text-gold-glow border border-gold/10">
              {currentQuestion.category}
            </span>
          </div>

          {/* Question Text */}
          <p className="text-lg md:text-xl font-sans font-medium text-paper leading-relaxed mb-8">
            {currentQuestion.text}
          </p>

          {/* Multi-choice options */}
          <div className="space-y-3 mb-8">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedIdx(idx)}
                  id={`option-${idx}`}
                  className={`w-full text-left px-5 py-4 rounded-xl text-sm md:text-base font-sans pointer-events-auto cursor-pointer border transition-all duration-300 flex items-center justify-between ${
                    isSelected 
                      ? 'bg-gold/10 border-gold text-gold-glow shadow-[0_0_15px_rgba(201,168,76,0.1)]' 
                      : 'bg-ink/50 border-gold/10 text-silver hover:bg-obsidian/40 hover:border-gold/25'
                  }`}
                >
                  <span>{opt}</span>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    isSelected ? 'border-gold bg-gold text-ink' : 'border-gold/30'
                  }`}>
                    {isSelected && <div className="w-2 h-2 bg-ink rounded-full" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Action Button */}
          <div className="flex justify-end">
            <button
              onClick={handleNext}
              disabled={selectedIdx === null}
              id="next-question-btn"
              className={`px-8 py-3.5 rounded-full flex items-center gap-2 font-grotesk text-sm tracking-wider font-bold transition-all duration-300 cursor-pointer ${
                selectedIdx === null 
                  ? 'bg-obsidian border border-gold/10 text-gold/30 cursor-not-allowed' 
                  : 'gold-btn'
              }`}
            >
              <span>{currentIndex === placementQuestions.length - 1 ? 'FINISH TEST 結' : 'NEXT QUESTION 次'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      ) : (
        /* Cinematic Animated Results Panel */
        <div 
          id="results-card" 
          className="w-full max-w-xl bg-obsidian rounded-2xl border border-gold/20 p-8 text-center backdrop-blur-md shadow-[0_0_50px_rgba(201,168,76,0.1)] relative overflow-hidden"
        >
          {/* Accent Gold Ornaments */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent" />
          
          <div className="w-20 h-20 rounded-full border border-gold/30 mx-auto flex items-center justify-center bg-ink shadow-inner mb-6 relative">
            <Sparkles className="w-10 h-10 text-gold animate-bounce" />
            <div className="absolute inset-0 border-2 border-dashed border-gold/10 rounded-full animate-spin" style={{ animationDuration: '30s' }} />
          </div>

          <h2 className="text-sm font-grotesk uppercase tracking-[0.25em] text-gold mb-2">
            EVALUATION COMPLETE · 判定
          </h2>
          <h1 className="text-3xl font-mincho font-bold text-paper mb-6">
            Your Japanese Spirit Level
          </h1>

          {/* Level Badge Display */}
          <div className="my-8 py-6 px-4 bg-ink/75 rounded-xl border border-gold/10 relative">
            <div className="absolute top-0 right-3 flex items-center gap-1 opacity-20">
              <span className="text-xs font-serif-jp text-gold">勝</span>
            </div>
            
            <p className="text-[11px] font-mono text-silver uppercase tracking-widest mb-1">Assigned Path</p>
            <h3 className="text-2xl md:text-3xl font-serif-jp font-extrabold text-gold-glow uppercase tracking-wide">
              {assignedLevel}
            </h3>
            <p className="text-xs text-silver mt-2">
              Based on a perfect ratio of {correctCount} of {placementQuestions.length} answered successfully.
            </p>
          </div>

          {/* Summary Box */}
          <div className="text-left text-sm text-silver space-y-3 bg-ink/30 p-5 rounded-xl border border-gold/5 mb-8 leading-relaxed">
            <div className="flex gap-2.5">
              <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <p>
                <strong>Personalized Journey Plan:</strong> We have customized your course outline to bypass unnecessary basic materials, positioning you to optimize your learning velocity.
              </p>
            </div>
          </div>

          {/* Continue CTA Button */}
          <button
            onClick={() => onComplete(assignedLevel, (correctCount / placementQuestions.length) * 100, correctCount)}
            id="start-journey-btn"
            className="w-full text-center py-4 rounded-xl font-grotesk text-sm font-bold tracking-widest uppercase transition-all duration-300 gold-btn flex items-center justify-center gap-2 cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>Begin Your Journey → 入会</span>
          </button>
        </div>
      )}

    </div>
  );
}
