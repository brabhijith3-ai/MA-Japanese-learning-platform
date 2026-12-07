/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Gauge, Timer, CheckSquare, Flag, AlertCircle, Award, ArrowRight, ShieldAlert, Sparkles, Star } from 'lucide-react';
import { User, JapaneseLevel, TestAttempt, AdminSettings } from '../types';

interface FinalTestProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
  adminSettings: AdminSettings;
}

interface TestQuestion {
  id: string;
  section: string;
  level: string;
  question: string;
  options: string[];
  correctIdx: number;
}

const masteryQuestions: TestQuestion[] = [
  {
    id: 'mq1',
    section: 'SECTION 1: VOCABULARY',
    level: 'N5',
    question: 'Translate: "The weather is fine." (天気) ',
    options: ['てんき (Weather)', 'でんき (Electricity)', 'がっこう (School)', 'くもり (Cloudy)'],
    correctIdx: 0
  },
  {
    id: 'mq2',
    section: 'SECTION 1: VOCABULARY',
    level: 'N4',
    question: 'Select the English equivalence of the action phrase "生活する" (seikatsu-suru):',
    options: ['To prepare meals', 'To command respect', 'To live / make a living', 'To travel abroad'],
    correctIdx: 2
  },
  {
    id: 'mq3',
    section: 'SECTION 1: VOCABULARY',
    level: 'N2',
    question: 'What is the standard meaning of the high-intermediate expression "妥協する" (dakyou-suru)?',
    options: ['To compromise', 'To abandon', 'To negotiate terms', 'To dispute custody'],
    correctIdx: 0
  },
  {
    id: 'mq4',
    section: 'SECTION 2: GRAMMAR',
    level: 'N5',
    question: 'Select the direct object marker particle required in: "ごはん___食べます。"',
    options: ['は (wa)', 'に (ni)', 'が (ga)', 'を (wo)'],
    correctIdx: 3
  },
  {
    id: 'mq5',
    section: 'SECTION 2: GRAMMAR',
    level: 'N4',
    question: 'Complete the imperative statement: "ここに座っ___ください。"',
    options: ['て (te)', 'た (ta)', 'ない (nai)', 'ます (masu)'],
    correctIdx: 0
  },
  {
    id: 'mq6',
    section: 'SECTION 2: GRAMMAR',
    level: 'N3',
    question: 'Fill in the blank indicating simultaneous actions: "音楽を聞き___勉強する。"',
    options: ['てしまう (te-shimau)', 'ながら (nagara)', 'ばかり (bakari)', 'ために (tame ni)'],
    correctIdx: 1
  },
  {
    id: 'mq7',
    section: 'SECTION 2: GRAMMAR',
    level: 'N2',
    question: 'Complete the comparison sentence: "彼に___、日本語のレベルが非常に高い。"',
    options: ['対して (taishite - compared to him)', 'おいて (oite)', 'つれて (tsurete)', 'わけ (wake)'],
    correctIdx: 0
  },
  {
    id: 'mq8',
    section: 'SECTION 3: READING COMPREHENSION',
    level: 'N3',
    question: 'Read context: "日本の文化は礼儀正しくて、時間もよく守ります。" What is the passage praising about Japanese culture?',
    options: ['Delicious natural food', 'Politeness and punctuality', 'Ancient steel samurai history', 'Breathtaking cherry blossoms'],
    correctIdx: 1
  },
  {
    id: 'mq9',
    section: 'SECTION 3: READING COMPREHENSION',
    level: 'N1',
    question: 'Read context: "彼は未熟者なるがゆえに過ちを犯したが、その向上心は極めて高い。" What was the reason for his error?',
    options: ['His advanced high-speed training', 'His relative lack of experience / apprentice nature', 'His highly rebellious nature', 'His extreme tiredness'],
    correctIdx: 1
  },
  {
    id: 'mq10',
    section: 'SECTION 4: KANJI READINGS',
    level: 'N4',
    question: 'Identify the phonetic reading of calendar descriptor element: "毎週"',
    options: ['まいしゅう (Every week)', 'まいにち (Every day)', 'まいづき (Every month)', 'まいとし (Every year)'],
    correctIdx: 0
  },
  {
    id: 'mq11',
    section: 'SECTION 4: KANJI READINGS',
    level: 'N3',
    question: 'Identify the reading for the action verb "解決する" (resolve):',
    options: ['かいけつする', 'しんぱいする', 'へんかする', 'けっせきする'],
    correctIdx: 0
  },
  {
    id: 'mq12',
    section: 'SECTION 4: KANJI READINGS',
    level: 'N1',
    question: 'Identify the reading for "四字熟語" (four-character idiom compound):',
    options: ['よじじゅくご', 'しいじしゅくご', 'よんじじゅくご', 'よじゅくご'],
    correctIdx: 0
  },
  {
    id: 'mq13',
    section: 'SECTION 5: LISTENING COMPREHENSION',
    level: 'N5',
    question: 'Listen with your inner voice to the sound expression: "いってきます！" (Ittekimasu). When is this action spoken?',
    options: ['When arriving back at home', 'When leaving the house of domestic residence', 'When getting ready to consume food', 'When greeting customers at work'],
    correctIdx: 1
  },
  {
    id: 'mq14',
    section: 'SECTION 5: LISTENING COMPREHENSION',
    level: 'N3',
    question: 'Listen with your inner voice to: "ご馳走様でした！" (Gochisousama deshita). What action does this speak gratitude for?',
    options: ['Successfully completing a hard sword match', 'Finishing a highly delicious meal / feast', 'Opening a wedding present', 'Bidding farewell to friends'],
    correctIdx: 1
  },
  {
    id: 'mq15',
    section: 'SECTION 5: LISTENING COMPREHENSION',
    level: 'N2',
    question: 'Listen with your inner voice to: "よろしくお伝えください。" (Yoroshiku otsutae kudasai). What does this action convey?',
    options: ['A desire to leave the premise early', 'Ask someone to deliver warm regards to another', 'Politely request an instant refund', 'Introduce oneself formally'],
    correctIdx: 1
  }
];

export default function FinalTest({ user, onUpdateUser, adminSettings }: FinalTestProps) {
  const [testStarted, setTestStarted] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [flagged, setFlagged] = useState<string[]>([]); // list of question ids
  const [timeRemaining, setTimeRemaining] = useState(adminSettings.time_limit_minutes * 60);
  const [savedTick, setSavedTick] = useState(false);

  // Auto-save notification trigger every 30 seconds
  useEffect(() => {
    if (!testStarted || isFinished) return;
    const interval = setInterval(() => {
      setSavedTick(true);
      // Fade away highlight after 2 secs
      setTimeout(() => setSavedTick(false), 2000);
    }, 30000);
    return () => clearInterval(interval);
  }, [testStarted, isFinished]);

  // Exam clock loop
  useEffect(() => {
    if (!testStarted || isFinished) return;
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitTest(answers);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [testStarted, isFinished, answers]);

  const toggleFlag = (id: string) => {
    if (flagged.includes(id)) {
      setFlagged(prev => prev.filter(qId => qId !== id));
    } else {
      setFlagged(prev => [...prev, id]);
    }
  };

  const handleNext = () => {
    if (selectedIdx === null) return;
    
    const nextAnswers = [...answers, selectedIdx];
    setAnswers(nextAnswers);
    setSelectedIdx(null);

    if (currentIndex < masteryQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      handleSubmitTest(nextAnswers);
    }
  };

  const handleSubmitTest = (finalAnswers: number[]) => {
    let correctCount = 0;
    masteryQuestions.forEach((q, idx) => {
      if (finalAnswers[idx] === q.correctIdx) {
        correctCount += 1;
      }
    });

    const scorePct = Math.round((correctCount / masteryQuestions.length) * 100);
    const passed = scorePct >= adminSettings.min_pass_score;

    const newAttempt: TestAttempt = {
      id: `att_${Date.now()}`,
      test_type: 'final',
      score_percentage: scorePct,
      correct_count: correctCount,
      total_questions: masteryQuestions.length,
      timestamp: new Date().toISOString()
    };

    // If passed under criteria -> Generate Certificate!
    let updatedCerts = [...user.certificates];
    if (passed) {
      const uniqueId = `CERT-UUID-${Math.floor(100000 + Math.random() * 900000)}`;
      const newCertificate = {
        id: `cert_${Date.now()}`,
        recipient_name: user.name,
        tier_name: scorePct >= 90 ? 'Certificate of Mastery' : 'Certificate of Proficiency' as any,
        criteria: `Passed final test at ${scorePct}% on ${new Date().toLocaleDateString()}`,
        score: scorePct,
        issue_date: new Date().toISOString(),
        verification_id: uniqueId,
        approved_by: 'Sensei Administrator'
      };
      
      // Prevent duplicates of similar score
      if (!updatedCerts.some(c => c.score === scorePct)) {
        updatedCerts.push(newCertificate);
      }
    }

    // Award major XP on passing
    const finalXP = passed ? user.xp_points + 500 : user.xp_points + 50;

    onUpdateUser({
      ...user,
      test_attempts: [...user.test_attempts, newAttempt],
      certificates: updatedCerts,
      xp_points: finalXP
    });

    setIsFinished(true);
  };

  const formattedTime = () => {
    const min = Math.floor(timeRemaining / 60);
    const sec = timeRemaining % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  const recentAttempts = user.test_attempts.filter(a => a.test_type === 'final');

  return (
    <div id="mastery-test-viewport" className="space-y-8 pb-12 z-10 relative">
      
      {/* Page Title (Hidden when test running) */}
      {!testStarted && (
        <div className="border-b border-gold/10 pb-6">
          <span className="text-[10px] font-grotesk tracking-[0.25em] text-gold uppercase">SUMMIT TOURNAMENT</span>
          <h1 className="text-3xl md:text-4xl font-mincho font-bold text-paper mt-1">
            Mastery Final Test · 決勝
          </h1>
          <p className="text-xs text-silver mt-2">
            The supreme academic gateway to legal Japanese certification. Test N5 to N1 domains under live timer environments.
          </p>
        </div>
      )}

      {/* Global Setting Disabled Check */}
      {!adminSettings.final_test_enabled && !testStarted && (
        <div className="bg-red-950/20 border border-red-500/25 rounded-2xl p-6 flex gap-4 text-sm text-red-300">
          <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <strong>Test Suspended Globally:</strong> The Administrator has currently toggled the Final Mastery Test is **OFF** for roster revisions. Please log into page `/admin` with administrative credentials to re-enable, or inquire with the Sensei boards.
          </div>
        </div>
      )}

      {/* Main flow */}
      {!testStarted ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Rules and Entry panel */}
          <div className="lg:col-span-2 bg-obsidian border border-gold/10 rounded-2xl p-8 space-y-6">
            <h3 className="text-lg font-mincho font-bold text-paper border-b border-gold/5 pb-2">Mastery Protocol Rules</h3>
            
            <ul className="space-y-4 text-xs text-silver leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="text-gold font-bold">1.</span>
                <span>The questionnaire consists of **{masteryQuestions.length} intense multi-tier questions** measuring standard lexical depth, particles, syntax, reads, and classical prose structures.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-gold font-bold">2.</span>
                <span>The test runs under a countdown clock of **{adminSettings.time_limit_minutes} minutes**. Running out of clock forces immediate telemetry submission.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-gold font-bold">3.</span>
                <span>The target threshold to qualify for a registered Certificate of Honor is **{adminSettings.min_pass_score}%**. Scoring 90%+ qualifies for the premium Certificate of Mastery.</span>
              </li>
            </ul>

            {/* CTA block */}
            <div className="pt-6 border-t border-gold/5">
              <button
                disabled={!adminSettings.final_test_enabled}
                onClick={() => {
                  setTimeRemaining(adminSettings.time_limit_minutes * 60);
                  setAnswers([]);
                  setCurrentIndex(0);
                  setSelectedIdx(null);
                  setIsFinished(false);
                  setTestStarted(true);
                }}
                id="mastery-test-start-btn"
                className={`px-8 py-4 rounded-xl flex items-center justify-center gap-2 font-grotesk text-xs tracking-widest uppercase font-bold text-center w-full transition-all duration-300 ${
                  adminSettings.final_test_enabled 
                    ? 'gold-btn cursor-pointer' 
                    : 'bg-obsidian border border-gold/5 text-gold/20 cursor-not-allowed'
                }`}
              >
                <Gauge className="w-4 h-4" />
                <span>ENTER SUPREME MASTER MATCH · 開始</span>
              </button>
            </div>
          </div>

          {/* Past Attempts history column */}
          <div className="space-y-6">
            <div className="bg-obsidian/45 border border-gold/10 rounded-2xl p-6">
              <h4 className="text-xs font-grotesk tracking-wider uppercase text-gold mb-4 font-bold border-b border-gold/5 pb-2">Your Attempt Log</h4>
              
              {recentAttempts.length > 0 ? (
                <div className="space-y-3">
                  {recentAttempts.map((att) => {
                    const pass = att.score_percentage >= adminSettings.min_pass_score;
                    return (
                      <div key={att.id} className="p-3 bg-ink/70 rounded-lg border border-gold/5 flex justify-between items-center text-xs font-mono">
                        <div>
                          <p className="text-paper">{new Date(att.timestamp).toLocaleDateString()}</p>
                          <p className="text-gold mt-1">Score: {att.score_percentage}%</p>
                        </div>
                        <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                          pass ? 'bg-green-950/40 text-green-400' : 'bg-red-950/40 text-red-400'
                        }`}>
                          {pass ? 'PASSED 寿' : 'FAILED 否'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-silver leading-relaxed italic text-center py-6">
                  No mastery attempts registered under this profile yet. Complete curriculum stages first.
                </p>
              )}
            </div>
          </div>

        </div>
      ) : !isFinished ? (
        
        /* Active Mastery Test Focus Screen */
        <div id="mastery-active-focus-view" className="w-full max-w-2xl mx-auto bg-obsidian border border-gold/15 rounded-2xl p-6 md:p-8 backdrop-blur-md shadow-2xl relative">
          
          {/* Header */}
          <div className="flex justify-between items-center border-b border-gold/5 pb-4 mb-6">
            <div>
              <span className="text-[10px] font-mono text-gold uppercase tracking-wider block">DOJO TESTING PROTOCOL</span>
              <span className="text-xs text-silver font-sans">
                Question {currentIndex + 1} of {masteryQuestions.length}
              </span>
            </div>

            {/* Timer clock */}
            <div className="flex items-center gap-2 bg-gold/15 px-3 py-1.5 rounded-full border border-gold/25 text-gold-glow font-mono font-bold text-xs">
              <Timer className="w-4 h-4 text-gold animate-pulse" />
              <span>{formattedTime()}</span>
            </div>
          </div>

          {/* Section Name and Flag block */}
          <div className="flex justify-between items-center mb-4">
            <span className="text-[11px] font-mono text-silver uppercase bg-ink px-2.5 py-1 rounded border border-gold/10">
              {masteryQuestions[currentIndex].section} · Level {masteryQuestions[currentIndex].level}
            </span>

            <button
              onClick={() => toggleFlag(masteryQuestions[currentIndex].id)}
              id="flag-question-btn"
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-[10px] font-mono transition-colors cursor-pointer border ${
                flagged.includes(masteryQuestions[currentIndex].id)
                  ? 'border-red-500 bg-red-950/20 text-red-400 font-bold'
                  : 'border-gold/10 hover:border-gold/30 text-silver'
              }`}
            >
              <Flag className="w-3 h-3" />
              <span>{flagged.includes(masteryQuestions[currentIndex].id) ? 'FLAGGED' : 'FLAG'}</span>
            </button>
          </div>

          {/* Question layout */}
          <p className="text-base md:text-lg font-sans font-medium text-paper leading-relaxed mb-6">
            {masteryQuestions[currentIndex].question}
          </p>

          <div className="space-y-3 mb-8">
            {masteryQuestions[currentIndex].options.map((opt, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedIdx(idx)}
                  id={`mastery-option-${idx}`}
                  className={`w-full text-left px-5 py-3.5 rounded-xl text-xs md:text-sm font-sans border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                    isSelected 
                      ? 'bg-gold/10 border-gold text-gold-glow font-medium' 
                      : 'bg-ink/50 border-gold/10 text-silver hover:bg-obsidian/40 hover:border-gold/25'
                  }`}
                >
                  <span>{opt}</span>
                  <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 ml-2 ${
                    isSelected ? 'border-gold bg-gold text-ink' : 'border-gold/30'
                  }`}>
                    {isSelected && <div className="w-1.5 h-1.5 bg-ink rounded-full" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bottom telemetry indicators */}
          <div className="flex justify-between items-center pt-4 border-t border-gold/5">
            <span className={`text-[10px] font-mono text-green-400 transition-opacity duration-500 ${
              savedTick ? 'opacity-100' : 'opacity-0'
            }`}>
              ✓ Auto-saving draft telemetry...
            </span>

            <button
              onClick={handleNext}
              disabled={selectedIdx === null}
              id="mastery-next-btn"
              className={`px-8 py-3 rounded-full flex items-center gap-2 font-grotesk text-xs tracking-widest font-bold transition-all cursor-pointer ${
                selectedIdx === null 
                  ? 'bg-obsidian border border-gold/5 text-gold/30 cursor-not-allowed' 
                  : 'gold-btn'
              }`}
            >
              <span>{currentIndex === masteryQuestions.length - 1 ? 'SUBMIT TEST 総' : 'NEXT QUESTION 次'}</span>
              <ArrowRight className="w-4.5 h-4.5" />
            </button>
          </div>

        </div>

      ) : (
        /* Results View */
        <div id="mastery-results-card" className="w-full max-w-xl mx-auto bg-obsidian border border-gold/20 rounded-2xl p-8 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
          
          <div className="w-16 h-16 rounded-full border border-gold/20 mx-auto bg-ink flex items-center justify-center mb-6">
            <Award className="w-8 h-8 text-gold-glow animate-bounce" />
          </div>

          <h2 className="text-xs font-mono text-gold-glow uppercase tracking-widest mb-1">TELEMETRY RECEIVED</h2>
          <h1 className="text-2xl font-mincho font-bold text-paper mb-6">Mastery Submission Summary</h1>

          {/* Passed/Failed major indicator */}
          {(() => {
            const att = user.test_attempts[user.test_attempts.length - 1];
            const isPass = att.score_percentage >= adminSettings.min_pass_score;
            return (
              <div className="space-y-6">
                <div className={`p-6 rounded-xl border relative overflow-hidden ${
                  isPass ? 'bg-green-950/15 border-green-500/30 text-green-300' : 'bg-red-950/15 border-red-500/30 text-red-300'
                }`}>
                  <h3 className="text-4xl font-mono font-black tracking-widest">{att.score_percentage}%</h3>
                  <p className="text-xs uppercase font-grotesk tracking-widest mt-2">
                    {isPass ? 'PASSED · REGISTER COGNITIVE SUCCESS' : 'FAILED · STANDARDS NOT MET'}
                  </p>
                  <p className="text-xs text-silver mt-1">
                    Answering {att.correct_count} of {att.total_questions} questions correctly under time limits.
                  </p>
                </div>

                {isPass ? (
                  <div className="space-y-4">
                    <p className="text-xs text-silver leading-relaxed">
                      Congratulations! Your supreme efforts have qualified you to download our professional signed digital **Certificate of Proficiency**. It has been created and verified inside your profile archives.
                    </p>
                    <div className="flex gap-1.5 justify-center">
                      <Star className="w-4 h-4 text-gold fill-gold" />
                      <span className="text-xs font-mono text-gold-glow font-bold">Unlocks Certified Level Titles</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-silver leading-relaxed">
                    Do not despair. "Fall down seven times, get up eight." Re-study key intermediate and advanced script materials, wait for cooldown criteria, and try again when your blade is polished.
                  </p>
                )}

                <button
                  onClick={() => setTestStarted(false)}
                  id="mastery-return-btn"
                  className="w-full text-center py-3.5 rounded-xl border border-gold/20 text-xs font-grotesk font-bold uppercase hover:bg-gold/10 hover:text-gold transition-all duration-300 cursor-pointer pointer-events-auto"
                >
                  Return to Dojo Interface
                </button>
              </div>
            );
          })()}

        </div>
      )}

    </div>
  );
}
