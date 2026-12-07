/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, Layers, Volume2, Sparkles, Clock } from 'lucide-react';
import {
  summaryParticles,
  summaryForms,
  summaryAdverbsAndConjunctions,
  appendixCounters,
  appendixTimeAndPeriod,
  appendixVerbConjugations
} from '../data/minnaReference';
import KanjiText from './KanjiText';

export default function Reference() {
  const [activeSection, setActiveSection] = useState<'summary' | 'appendices'>('summary');
  const [verbGroupFilter, setVerbGroupFilter] = useState<'All' | 'Group I' | 'Group II' | 'Group III'>('All');
  const [showRomaji, setShowRomaji] = useState(true);

  const speakLine = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ja-JP';
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  const filteredVerbs =
    verbGroupFilter === 'All'
      ? appendixVerbConjugations
      : appendixVerbConjugations.filter((v) => v.group === verbGroupFilter);

  return (
    <div id="reference-viewport" className="space-y-8 pb-12">
      {/* Header */}
      <div className="border-b border-gold/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-grotesk tracking-[0.25em] text-gold uppercase">
            MINNA NO NIHONGO I · REFERENCE
          </span>
          <h1 className="text-3xl md:text-4xl font-mincho font-bold text-paper mt-1">
            Summary Lesson & Appendices · まとめと付録
          </h1>
          <p className="text-xs text-silver mt-2">
            Consolidated review of Part 1 particles, forms, adverbs, conjunctions, counters, time tables, and Group I/II/III verb conjugations. Click any Kanji for stroke order.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveSection('summary')}
            className={`px-4 py-2 rounded-xl border text-xs font-grotesk font-bold uppercase tracking-wider cursor-pointer ${
              activeSection === 'summary'
                ? 'gold-btn'
                : 'bg-obsidian border-gold/15 text-silver hover:text-paper'
            }`}
          >
            Summary Lesson
          </button>
          <button
            onClick={() => setActiveSection('appendices')}
            className={`px-4 py-2 rounded-xl border text-xs font-grotesk font-bold uppercase tracking-wider cursor-pointer ${
              activeSection === 'appendices'
                ? 'gold-btn'
                : 'bg-obsidian border-gold/15 text-silver hover:text-paper'
            }`}
          >
            Appendices I–V
          </button>
          <button
            onClick={() => setShowRomaji((r) => !r)}
            className="px-3 py-2 rounded-xl border border-gold/15 bg-obsidian text-xs font-mono text-gold-glow cursor-pointer"
          >
            Romaji: {showRomaji ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {activeSection === 'summary' ? (
        <div className="space-y-8">
          {/* Particles Summary */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-gold text-xs font-grotesk uppercase tracking-widest">
              <Sparkles className="w-4 h-4" />
              <span>I. Particles Summary (助詞のまとめ)</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {summaryParticles.map((p, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-obsidian/70 border border-gold/10 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded bg-gold/15 border border-gold/25 text-sm font-serif-jp font-bold text-gold-glow">
                        {p.particle}
                      </span>
                      <span className="text-xs font-mono text-silver">({p.romaji})</span>
                      <span className="text-[10px] font-mono text-gold/70 ml-auto">{p.lessonRef}</span>
                    </div>
                    <p className="text-xs text-paper font-medium pt-1">{p.usage}</p>
                    <p className="text-sm font-serif-jp text-gold-glow pt-1">
                      <KanjiText text={p.exampleJp} />
                    </p>
                    {showRomaji && <p className="text-[11px] font-mono text-silver/80">{p.exampleRomaji}</p>}
                    <p className="text-xs text-silver">{p.exampleEn}</p>
                  </div>
                  <button
                    onClick={() => speakLine(p.exampleJp)}
                    className="p-2 rounded-full bg-gold/10 hover:bg-gold/25 text-gold-glow shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* How to Use Forms */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-gold text-xs font-grotesk uppercase tracking-widest">
              <Layers className="w-4 h-4" />
              <span>II. How to Use Verb Forms (動詞のフォーム)</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {summaryForms.map((f, idx) => (
                <div key={idx} className="p-5 rounded-xl bg-obsidian/70 border border-gold/10 space-y-3">
                  <div className="flex items-center justify-between border-b border-gold/10 pb-2">
                    <h3 className="text-sm font-mincho font-bold text-paper">{f.formName}</h3>
                    <span className="text-xs font-serif-jp text-gold">{f.jpLabel}</span>
                  </div>
                  <ul className="space-y-2">
                    {f.patterns.map((pt, pIdx) => (
                      <li key={pIdx} className="text-xs space-y-0.5">
                        <div className="flex justify-between gap-2">
                          <span className="font-serif-jp text-gold-glow">
                            <KanjiText text={pt.pattern} />
                          </span>
                          <span className="text-[10px] font-mono text-silver/70 shrink-0">{pt.lesson}</span>
                        </div>
                        <p className="text-silver">{pt.meaning}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Adverbs & Conjunctions */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-obsidian/70 border border-gold/10 space-y-3">
              <h3 className="text-sm font-mincho font-bold text-gold-glow border-b border-gold/10 pb-2">
                III. Essential Adverbs (副詞)
              </h3>
              <div className="space-y-2.5">
                {summaryAdverbsAndConjunctions.adverbs.map((a, i) => (
                  <div key={i} className="text-xs space-y-0.5">
                    <p className="font-serif-jp text-paper">
                      <KanjiText text={a.jp} />
                    </p>
                    {showRomaji && <p className="font-mono text-[11px] text-gold-glow/80">{a.romaji}</p>}
                    <p className="text-silver">{a.en}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-xl bg-obsidian/70 border border-gold/10 space-y-3">
              <h3 className="text-sm font-mincho font-bold text-gold-glow border-b border-gold/10 pb-2">
                IV. Sentence Conjunctions (接続詞)
              </h3>
              <div className="space-y-2.5">
                {summaryAdverbsAndConjunctions.conjunctions.map((c, i) => (
                  <div key={i} className="text-xs space-y-0.5">
                    <p className="font-serif-jp text-paper">
                      <KanjiText text={c.jp} />
                    </p>
                    {showRomaji && <p className="font-mono text-[11px] text-gold-glow/80">{c.romaji}</p>}
                    <p className="text-silver">{c.en}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Verb Conjugation Appendix */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-gold text-xs font-grotesk uppercase tracking-widest">
                <BookOpen className="w-4 h-4" />
                <span>Appendix V: Verb Conjugations (動詞の活用表)</span>
              </div>
              <div className="flex gap-2">
                {(['All', 'Group I', 'Group II', 'Group III'] as const).map((g) => (
                  <button
                    key={g}
                    onClick={() => setVerbGroupFilter(g)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono border cursor-pointer ${
                      verbGroupFilter === g
                        ? 'bg-gold/15 border-gold text-gold-glow'
                        : 'bg-obsidian border-gold/10 text-silver'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-gold/10 bg-obsidian/70">
              <table className="w-full text-left text-xs">
                <thead className="bg-ink/80 text-gold font-mono uppercase text-[10px]">
                  <tr>
                    <th className="p-3">Group</th>
                    <th className="p-3">ます-Form</th>
                    <th className="p-3">て-Form</th>
                    <th className="p-3">Dictionary</th>
                    <th className="p-3">ない-Form</th>
                    <th className="p-3">た-Form</th>
                    <th className="p-3">Meaning</th>
                    <th className="p-3">Audio</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold/10 font-serif-jp">
                  {filteredVerbs.map((row, idx) => (
                    <tr key={idx} className="hover:bg-ink/40">
                      <td className="p-3 font-mono text-[11px] text-silver">{row.group}</td>
                      <td className="p-3 text-paper font-semibold">{row.masu}</td>
                      <td className="p-3 text-gold-glow">{row.te}</td>
                      <td className="p-3 text-paper">{row.dictionary}</td>
                      <td className="p-3 text-silver">{row.nai}</td>
                      <td className="p-3 text-silver">{row.ta}</td>
                      <td className="p-3 font-sans text-silver">
                        {row.meaning} {showRomaji && <span className="font-mono text-[10px] text-gold/70 block">{row.romaji}</span>}
                      </td>
                      <td className="p-3">
                        <button
                          onClick={() => speakLine(`${row.masu}、${row.te}、${row.dictionary}、${row.nai}、${row.ta}`)}
                          className="p-1.5 rounded-full bg-gold/10 text-gold-glow hover:bg-gold/25 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Counters Appendix */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-gold text-xs font-grotesk uppercase tracking-widest">
              <Layers className="w-4 h-4" />
              <span>Appendices I–II: Counters (助数詞)</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {appendixCounters.map((c, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-obsidian/70 border border-gold/10 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mincho font-bold text-paper">{c.name}</span>
                    <span className="text-xs font-serif-jp text-gold-glow">
                      <KanjiText text={c.jp} /> (Q: {c.q})
                    </span>
                  </div>
                  <p className="text-xs text-silver leading-relaxed">{c.notes}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Time & Period Appendix */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-gold text-xs font-grotesk uppercase tracking-widest">
              <Clock className="w-4 h-4" />
              <span>Appendix III: Time, Days & Periods (時間・日付)</span>
            </div>
            <div className="space-y-3">
              {appendixTimeAndPeriod.map((row, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-obsidian/70 border border-gold/10 space-y-1">
                  <span className="text-xs font-mono text-gold uppercase">{row.category}</span>
                  <p className="text-xs md:text-sm font-serif-jp text-paper leading-relaxed">
                    <KanjiText text={row.items} />
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
