/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { X, Volume2, RotateCcw, Play, Pause, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { kanjiDictionary } from '../data/kanjiDictionary';
import { KanjiInfo } from '../types';

interface KanjiDetailProps {
  kanji: string;
  onClose: () => void;
}

interface KanjiApiResponse {
  kanji: string;
  stroke_count?: number;
  meanings?: string[];
  kun_readings?: string[];
  on_readings?: string[];
  jlpt?: number;
}

export default function KanjiDetail({ kanji, onClose }: KanjiDetailProps) {
  const [strokePaths, setStrokePaths] = useState<string[]>([]);
  const [svgLoading, setSvgLoading] = useState(true);
  const [svgError, setSvgError] = useState(false);

  const [apiInfo, setApiInfo] = useState<KanjiInfo | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeStroke, setActiveStroke] = useState<number>(0);
  const [animKey, setAnimKey] = useState(0);

  const localFallback = kanjiDictionary[kanji];

  const hexCode = useMemo(() => {
    const code = kanji.codePointAt(0);
    return code ? code.toString(16).padStart(5, '0') : '';
  }, [kanji]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    let cancelled = false;
    setSvgLoading(true);
    setSvgError(false);
    setStrokePaths([]);
    setActiveStroke(0);
    setIsPlaying(true);

    const fetchStrokeSvg = async () => {
      try {
        if (!hexCode) throw new Error('Invalid kanji code');
        const res = await fetch(
          `https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${hexCode}.svg`
        );
        if (!res.ok) throw new Error('SVG not found');
        const svgText = await res.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(svgText, 'image/svg+xml');
        const paths = Array.from(doc.querySelectorAll('path'))
          .map((p) => p.getAttribute('d'))
          .filter((d): d is string => Boolean(d));

        if (!cancelled) {
          if (paths.length > 0) {
            setStrokePaths(paths);
            setActiveStroke(paths.length);
          } else {
            setSvgError(true);
          }
          setSvgLoading(false);
        }
      } catch {
        if (!cancelled) {
          setSvgError(true);
          setSvgLoading(false);
        }
      }
    };

    const fetchMetadata = async () => {
      try {
        const res = await fetch(`https://kanjiapi.dev/v1/kanji/${encodeURIComponent(kanji)}`);
        if (!res.ok) return;
        const data = (await res.json()) as KanjiApiResponse;
        if (!cancelled) {
          setApiInfo({
            kanji,
            onyomi: data.on_readings && data.on_readings.length > 0 ? data.on_readings : localFallback?.onyomi || [],
            kunyomi: data.kun_readings && data.kun_readings.length > 0 ? data.kun_readings : localFallback?.kunyomi || [],
            meaning:
              data.meanings && data.meanings.length > 0
                ? data.meanings.slice(0, 3).join(', ')
                : localFallback?.meaning || 'Character meaning',
            strokeCount: data.stroke_count || localFallback?.strokeCount || 0,
            jlpt: data.jlpt ? `N${data.jlpt}` : localFallback?.jlpt,
            examples: localFallback?.examples
          });
        }
      } catch {
        // Fallback to local dictionary
      }
    };

    fetchStrokeSvg();
    fetchMetadata();

    return () => {
      cancelled = true;
    };
  }, [kanji, hexCode, localFallback]);

  const info: KanjiInfo = apiInfo ||
    localFallback || {
      kanji,
      onyomi: [],
      kunyomi: [],
      meaning: 'Lookup details',
      strokeCount: strokePaths.length
    };

  const totalStrokes = strokePaths.length || info.strokeCount;

  const speakCharacter = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleReplay = () => {
    setIsPlaying(true);
    setActiveStroke(strokePaths.length);
    setAnimKey((k) => k + 1);
  };

  const handleStep = (delta: number) => {
    if (strokePaths.length === 0) return;
    setIsPlaying(false);
    setActiveStroke((prev) => {
      const next = prev + delta;
      if (next < 1) return 1;
      if (next > strokePaths.length) return strokePaths.length;
      return next;
    });
  };

  return (
    <div
      id="kanji-detail-backdrop"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Kanji details for ${kanji}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-obsidian border border-gold/25 rounded-2xl shadow-2xl overflow-hidden text-paper"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gold/10 bg-ink/60">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-gold uppercase tracking-wider">Kanji Stroke Explorer</span>
            {info.jlpt && <span className="text-[11px] font-mono text-silver">· JLPT {info.jlpt}</span>}
            {totalStrokes > 0 && (
              <span className="text-[11px] font-mono text-silver tabular-nums">· {totalStrokes} strokes</span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close kanji details"
            className="p-1.5 rounded-lg text-silver hover:text-paper hover:bg-obsidian transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-5 gap-6 items-start">
          <div className="md:col-span-2 flex flex-col items-center gap-3">
            <div className="relative w-44 h-44 bg-ink border border-gold/20 rounded-xl flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 109 109" className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                <line x1="54.5" y1="0" x2="54.5" y2="109" stroke="#C9A84C" strokeDasharray="3,3" strokeWidth="0.7" />
                <line x1="0" y1="54.5" x2="109" y2="54.5" stroke="#C9A84C" strokeDasharray="3,3" strokeWidth="0.7" />
              </svg>

              {svgLoading ? (
                <div className="flex flex-col items-center gap-2 text-silver">
                  <span className="text-5xl font-serif-jp text-gold/50">{kanji}</span>
                  <span className="text-[10px] font-mono">Loading strokes...</span>
                </div>
              ) : svgError || strokePaths.length === 0 ? (
                <div className="flex flex-col items-center gap-1 text-center px-2">
                  <span className="text-7xl font-serif-jp text-gold-glow">{kanji}</span>
                  <span className="text-[10px] font-mono text-silver">Standard glyph preview</span>
                </div>
              ) : (
                <svg key={animKey} viewBox="0 0 109 109" className="w-40 h-40 relative z-10">
                  {strokePaths.map((d, idx) => (
                    <path
                      key={`ghost-${idx}`}
                      d={d}
                      fill="none"
                      stroke="rgba(245, 240, 232, 0.12)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ))}
                  {strokePaths.slice(0, activeStroke).map((d, idx) => (
                    <path
                      key={`stroke-${animKey}-${idx}`}
                      d={d}
                      fill="none"
                      stroke={idx === activeStroke - 1 && !isPlaying ? '#F2D07A' : '#C9A84C'}
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={
                        isPlaying
                          ? {
                              strokeDasharray: 300,
                              strokeDashoffset: 300,
                              animation: `strokeReveal 0.55s ease-out ${idx * 0.42}s forwards`
                            }
                          : undefined
                      }
                    />
                  ))}
                </svg>
              )}
            </div>

            {strokePaths.length > 0 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  className="p-2 rounded-lg bg-ink border border-gold/15 text-silver hover:text-gold hover:border-gold/40 cursor-pointer"
                  title="Previous stroke"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  className="px-3 py-1.5 rounded-lg bg-gold/15 border border-gold/30 text-gold-glow text-xs font-mono flex items-center gap-1.5 hover:bg-gold/25 cursor-pointer"
                  title="Replay animation"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Replay</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="p-2 rounded-lg bg-ink border border-gold/15 text-silver hover:text-gold hover:border-gold/40 cursor-pointer"
                  title={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  className="p-2 rounded-lg bg-ink border border-gold/15 text-silver hover:text-gold hover:border-gold/40 cursor-pointer"
                  title="Next stroke"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <div className="md:col-span-3 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-mono text-gold uppercase">Primary Meaning</p>
                <h2 className="text-xl font-mincho font-bold text-paper mt-0.5 capitalize">{info.meaning}</h2>
              </div>
              <button
                type="button"
                onClick={() => speakCharacter(info.kunyomi[0]?.replace('.', '') || info.onyomi[0] || kanji)}
                className="p-2.5 rounded-full bg-gold/10 border border-gold/25 text-gold-glow hover:bg-gold/20 cursor-pointer shrink-0"
                title="Listen"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-gold/10">
              <div className="p-3 rounded-xl bg-ink/70 border border-gold/10">
                <span className="text-[10px] font-mono text-silver uppercase block">On'yomi (音読み)</span>
                <p className="text-sm font-serif-jp text-gold-glow mt-1">
                  {info.onyomi.length > 0 ? info.onyomi.join('、 ') : '—'}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-ink/70 border border-gold/10">
                <span className="text-[10px] font-mono text-silver uppercase block">Kun'yomi (訓読み)</span>
                <p className="text-sm font-serif-jp text-paper mt-1">
                  {info.kunyomi.length > 0 ? info.kunyomi.join('、 ') : '—'}
                </p>
              </div>
            </div>

            {info.examples && info.examples.length > 0 && (
              <div className="pt-2 border-t border-gold/10 space-y-2">
                <span className="text-[10px] font-mono text-silver uppercase flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-gold" /> Textbook Compounds
                </span>
                <div className="space-y-1.5">
                  {info.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-xs bg-ink/40 px-3 py-2 rounded-lg border border-gold/5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-serif-jp text-paper font-semibold">{ex.word}</span>
                        <span className="text-silver font-serif-jp">({ex.reading})</span>
                      </div>
                      <span className="text-gold/90">{ex.meaning}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
