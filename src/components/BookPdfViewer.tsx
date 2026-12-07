/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { X, Download, ExternalLink, FileText } from 'lucide-react';
import { Book } from '../types';

interface BookPdfViewerProps {
  book: Book | null;
  onClose: () => void;
}

export default function BookPdfViewer({ book, onClose }: BookPdfViewerProps) {
  useEffect(() => {
    if (!book) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [book, onClose]);

  if (!book || !book.pdf_url) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[88vh] bg-obsidian border border-gold/25 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 border-b border-gold/15 bg-ink/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-4 h-4 text-gold shrink-0" />
            <div className="min-w-0">
              <h3 className="text-sm font-mincho font-bold text-paper truncate">{book.title}</h3>
              <p className="text-[11px] font-mono text-silver">{book.author} · {book.level}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={book.pdf_url}
              download
              className="px-3 py-1.5 rounded-lg bg-gold/10 hover:bg-gold/20 border border-gold/25 text-xs font-mono text-gold-glow flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <a
              href={book.pdf_url}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-lg bg-ink border border-gold/15 text-xs font-mono text-silver hover:text-paper flex items-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Tab</span>
            </a>
            <button
              onClick={onClose}
              aria-label="Close PDF Reader"
              className="p-1.5 rounded-lg text-silver hover:text-paper hover:bg-gold/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <iframe
          src={`${book.pdf_url}#view=FitH`}
          title={book.title}
          className="w-full flex-1 bg-[#1b1b22]"
        />
      </div>
    </div>
  );
}
