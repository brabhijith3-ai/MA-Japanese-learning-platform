/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, ExternalLink, Bookmark, Sparkles, BookOpen, Clock } from 'lucide-react';
import { Book, User } from '../types';
import { books } from '../data/books';
import BookCoverArt from './BookCoverArt';
import BookPdfViewer from './BookPdfViewer';

interface LibraryProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
}

export default function Library({ user, onUpdateUser }: LibraryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPremium, setSelectedPremium] = useState<string>('All');
  const [activePdfBook, setActivePdfBook] = useState<Book | null>(null);

  const levels = ['All', 'N5 (L1–L25)', 'N4 (L26–L50)', 'N5–N4', 'N3–N1', 'All Levels'];
  const categories = ['All', 'Textbook', 'Grammar', 'Kanji'];

  const toggleReadingList = (bookId: string) => {
    let updatedList = [...user.reading_list];
    if (updatedList.includes(bookId)) {
      updatedList = updatedList.filter((id) => id !== bookId);
    } else {
      updatedList.push(bookId);
    }
    onUpdateUser({ ...user, reading_list: updatedList });
  };

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesLevel = selectedLevel === 'All' || book.level === selectedLevel;
    const matchesCat = selectedCategory === 'All' || book.category === selectedCategory;

    let matchesPremium = true;
    if (selectedPremium === 'Free') matchesPremium = book.is_free;
    if (selectedPremium === 'Premium') matchesPremium = !book.is_free;

    return matchesSearch && matchesLevel && matchesCat && matchesPremium;
  });

  return (
    <div id="library-viewport" className="space-y-8 pb-12">
      {/* Header */}
      <div className="border-b border-gold/10 pb-6">
        <span className="text-[10px] font-grotesk tracking-[0.25em] text-gold uppercase">
          COURSE TEXTBOOKS & ARCHIVE
        </span>
        <h1 className="text-3xl md:text-4xl font-mincho font-bold text-paper mt-1">
          Japanese Library · 図書館
        </h1>
        <p className="text-xs text-silver mt-2">
          Read your uploaded Minna no Nihongo I PDF directly inside the app, with Part 2 reserved for lessons 26–50 and supporting reference works.
        </p>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-obsidian/70 p-5 rounded-2xl border border-gold/10 backdrop-blur-md">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 text-silver" />
          <input
            type="text"
            placeholder="Search by title, author, topic..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            id="book-search-input"
            className="w-full bg-ink/65 border border-gold/10 rounded-xl py-3 pl-10 pr-4 text-sm text-paper focus:outline-none focus:border-gold placeholder:text-silver/50"
          />
        </div>

        <div>
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            id="filter-level-select"
            className="w-full bg-ink/65 border border-gold/10 rounded-xl py-3 px-4 text-sm text-silver focus:outline-none focus:border-gold cursor-pointer"
          >
            <option value="All">All Levels</option>
            {levels
              .filter((l) => l !== 'All')
              .map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
          </select>
        </div>

        <div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            id="filter-category-select"
            className="w-full bg-ink/65 border border-gold/10 rounded-xl py-3 px-4 text-sm text-silver focus:outline-none focus:border-gold cursor-pointer"
          >
            <option value="All">All Categories</option>
            {categories
              .filter((c) => c !== 'All')
              .map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
          </select>
        </div>

        <div className="md:col-span-4 flex flex-wrap gap-2 pt-2 border-t border-gold/5 text-xs text-silver">
          <span className="self-center font-mono mr-2 uppercase">Format:</span>
          {['All', 'Free', 'Premium'].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedPremium(type)}
              id={`filter-premium-${type}`}
              className={`px-4 py-1.5 rounded-full border transition-all duration-300 cursor-pointer ${
                selectedPremium === type
                  ? 'bg-gold/10 border-gold text-gold-glow'
                  : 'bg-obsidian/30 border-gold/5 hover:border-gold/20'
              }`}
            >
              {type === 'All' ? 'All Volumes' : type === 'Free' ? 'Embedded PDF' : 'Publisher Reference'}
            </button>
          ))}
        </div>
      </div>

      {/* Books Grid */}
      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBooks.map((book) => {
            const hasBookmark = user.reading_list.includes(book.id);
            return (
              <div
                key={book.id}
                className="glass-panel rounded-2xl p-5 flex flex-col justify-between group h-full relative"
                id={`book-card-${book.id}`}
              >
                <div>
                  {/* Cover & Badges */}
                  <div className="relative aspect-[3/4] w-full rounded-lg overflow-hidden mb-4 border border-gold/15 shadow-inner">
                    <BookCoverArt book={book} />

                    <div
                      className={`absolute top-3 right-3 text-[9px] font-bold px-2 py-0.5 rounded shadow z-10 ${
                        book.pdf_url
                          ? 'bg-green-950/90 text-green-300 border border-green-500/30'
                          : book.coming_soon
                            ? 'bg-sky-950/90 text-sky-300 border border-sky-400/30'
                            : 'bg-indigo-950/90 text-indigo-300 border border-indigo-500/30'
                      }`}
                    >
                      {book.pdf_url ? 'PDF READY' : book.coming_soon ? 'AWAITING PART 2' : 'REFERENCE'}
                    </div>

                    <button
                      onClick={() => toggleReadingList(book.id)}
                      id={`bookmark-btn-${book.id}`}
                      className={`absolute top-3 left-3 p-2 rounded-full border transition-all duration-300 cursor-pointer z-10 ${
                        hasBookmark
                          ? 'bg-gold text-ink border-gold'
                          : 'bg-ink/80 text-silver border-gold/10 hover:text-gold-glow hover:border-gold'
                      }`}
                      title={hasBookmark ? 'Remove from Reading List' : 'Add to Reading List'}
                    >
                      <Bookmark className="w-3.5 h-3.5 fill-current" />
                    </button>
                  </div>

                  <h3 className="text-base font-mincho font-bold text-paper group-hover:text-gold-glow transition-colors line-clamp-2">
                    {book.title}
                  </h3>
                  <p className="text-xs text-silver mt-0.5 italic">By {book.author}</p>
                  <p className="text-xs text-silver/80 mt-3 leading-relaxed line-clamp-3">
                    {book.description}
                  </p>
                </div>

                {/* Actions */}
                <div className="border-t border-gold/5 mt-5 pt-4 flex gap-2">
                  {book.pdf_url ? (
                    <button
                      onClick={() => setActivePdfBook(book)}
                      id={`open-pdf-btn-${book.id}`}
                      className="flex-1 py-2.5 rounded-lg gold-btn text-center text-xs font-grotesk tracking-wider font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>READ PDF IN APP</span>
                    </button>
                  ) : book.coming_soon ? (
                    <div className="flex-1 py-2.5 rounded-lg border border-sky-400/20 bg-sky-950/15 text-center text-xs font-mono text-sky-300 flex items-center justify-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>READY FOR PART 2 PDF</span>
                    </div>
                  ) : (
                    <a
                      href={book.buy_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2.5 rounded-lg border border-gold/25 hover:border-gold-glow hover:bg-gold/5 text-center text-xs font-grotesk tracking-wider text-gold-glow font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>PUBLISHER INFO</span>
                      <ExternalLink className="w-3 h-3 text-gold" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-obsidian/30 rounded-2xl border border-dashed border-gold/10">
          <Sparkles className="w-8 h-8 text-gold/30 mx-auto mb-4" />
          <h3 className="text-lg font-mincho text-paper">No books match your filters</h3>
          <p className="text-sm text-silver mt-1">Clear your search or choose another category.</p>
        </div>
      )}

      {/* Embedded PDF Modal */}
      <BookPdfViewer book={activePdfBook} onClose={() => setActivePdfBook(null)} />
    </div>
  );
}
