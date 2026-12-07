/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Module, Lesson } from '../types';
import { unit0And1Modules } from './curriculumUnit1';
import { unit2Module } from './curriculumUnit2';
import { unit3Module } from './curriculumUnit3';
import { unit4Module } from './curriculumUnit4';
import { unit5Module } from './curriculumUnit5';

export const part2PlaceholderModule: Module = {
  id: 'minna-part-2-placeholder',
  number: 6,
  part: 2,
  stage: 'PART 2: LESSONS 26–50',
  title: 'Minna no Nihongo II — Lessons 26–50 (Part 2 Slot)',
  description:
    'Reserved slot for Minna no Nihongo II (Potential, Volitional, Imperative, Transitive/Intransitive, Passive, Causative, Honorifics & Humble Speech).',
  comingSoon: true,
  lessons: []
};

export const modules: Module[] = [
  ...unit0And1Modules,
  unit2Module,
  unit3Module,
  unit4Module,
  unit5Module,
  part2PlaceholderModule
];

export const getPart1Lessons = (): { module: Module; lesson: Lesson }[] => {
  const list: { module: Module; lesson: Lesson }[] = [];
  for (const mod of modules) {
    if (mod.part === 1) {
      for (const les of mod.lessons) {
        list.push({ module: mod, lesson: les });
      }
    }
  }
  return list;
};
