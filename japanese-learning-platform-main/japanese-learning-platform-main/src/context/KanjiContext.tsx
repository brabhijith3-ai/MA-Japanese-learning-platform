/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState } from 'react';
import KanjiDetail from '../components/KanjiDetail';

interface KanjiContextValue {
  selectedKanji: string | null;
  openKanji: (kanji: string) => void;
  closeKanji: () => void;
}

const KanjiContext = createContext<KanjiContextValue>({
  selectedKanji: null,
  openKanji: () => {},
  closeKanji: () => {}
});

export const useKanji = () => useContext(KanjiContext);

export const KanjiProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedKanji, setSelectedKanji] = useState<string | null>(null);

  const openKanji = (kanji: string) => {
    if (!kanji) return;
    setSelectedKanji(kanji);
  };

  const closeKanji = () => {
    setSelectedKanji(null);
  };

  return (
    <KanjiContext.Provider value={{ selectedKanji, openKanji, closeKanji }}>
      {children}
      {selectedKanji && <KanjiDetail kanji={selectedKanji} onClose={closeKanji} />}
    </KanjiContext.Provider>
  );
};
