/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useKanji } from '../context/KanjiContext';
import { isKanjiChar } from '../data/kanjiDictionary';

interface KanjiTextProps {
  text: string;
  className?: string;
}

export default function KanjiText({ text, className = '' }: KanjiTextProps) {
  const { openKanji } = useKanji();

  if (!text) return null;

  return (
    <span className={className}>
      {Array.from(text).map((char, idx) => {
        if (isKanjiChar(char)) {
          return (
            <button
              key={`${char}-${idx}`}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openKanji(char);
              }}
              title={`Inspect Kanji: ${char}`}
              className="inline hover:text-gold-glow underline decoration-gold/30 hover:decoration-gold underline-offset-4 transition-colors cursor-pointer bg-transparent border-0 p-0 font-inherit text-inherit"
            >
              {char}
            </button>
          );
        }
        return <React.Fragment key={idx}>{char}</React.Fragment>;
      })}
    </span>
  );
}
