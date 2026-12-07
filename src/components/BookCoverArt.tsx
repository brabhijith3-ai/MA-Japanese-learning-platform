/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Book } from '../types';

interface BookCoverArtProps {
  book: Book;
  compact?: boolean;
}

export default function BookCoverArt({ book, compact = false }: BookCoverArtProps) {
  const isPart1 = book.id === 'minna-part-1';
  const isPart2 = book.id === 'minna-part-2';

  const palette = isPart1
    ? 'from-[#2A1F0D] via-[#171209] to-[#0B0B10] border-gold/40'
    : isPart2
      ? 'from-[#182232] via-[#101622] to-[#0B0B10] border-sky-400/25'
      : 'from-[#1A1624] via-[#12101A] to-[#0A0A0E] border-gold/20';

  if (compact) {
    return (
      <div
        className={`w-10 h-14 rounded border bg-gradient-to-br ${palette} flex flex-col items-center justify-center shrink-0 shadow-md`}
      >
        <span className="text-sm font-serif-jp font-bold text-gold">
          {isPart1 ? 'Ⅰ' : isPart2 ? 'Ⅱ' : book.category[0]}
        </span>
        <span className="text-[8px] font-mono text-silver/70 uppercase">
          {book.pdf_url ? 'PDF' : 'BOOK'}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${palette} border rounded-lg p-5 flex flex-col justify-between relative overflow-hidden select-none`}
    >
      <div className="absolute -right-4 -bottom-6 text-[8rem] font-serif-jp text-gold/10 pointer-events-none leading-none">
        {isPart1 ? '初' : isPart2 ? '続' : '書'}
      </div>

      <div className="flex justify-between items-center z-10">
        <span className="text-[10px] font-mono tracking-widest text-gold uppercase">
          {book.partLabel || book.category}
        </span>
      </div>

      <div className="my-auto z-10 space-y-2">
        <p className="text-xs font-serif-jp text-gold/80">
          {isPart1 ? 'みんなの日本語 初級Ⅰ' : isPart2 ? 'みんなの日本語 初級Ⅱ' : '日本語文献'}
        </p>
        <h4 className="text-lg font-mincho font-bold text-paper leading-snug line-clamp-3">
          {book.title}
        </h4>
      </div>

      <div className="z-10 pt-2 border-t border-gold/15 flex items-center justify-between text-[10px] font-mono text-silver">
        <span className="truncate">{book.author}</span>
        <span>{book.level}</span>
      </div>
    </div>
  );
}
