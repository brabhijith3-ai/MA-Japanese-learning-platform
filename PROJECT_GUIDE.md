# Ma Japanese — Complete Project Guide & Developer Manual

**Ma Japanese (`間`)** is a React + TypeScript + Tailwind CSS v4 Japanese language learning application structured around the **Minna no Nihongo I** (*みんなの日本語 初級Ⅰ*) syllabus, with a reserved slot for **Minna no Nihongo II (Lessons 26–50)**, an embedded textbook PDF reader, SM-2 spaced repetition flashcards, clickable animated Kanji stroke-order inspection, placement/mastery assessments, achievements, and certificates.

---

## 1. How the Application Works

1. **Bootstrap (`src/main.tsx` → `src/App.tsx`)**:
   - `App.tsx` loads user records, active session, and admin configuration from `localStorage`.
   - Wraps the interface inside `<KanjiProvider>` (`src/context/KanjiContext.tsx`) so clicking any `<KanjiText />` character anywhere in the app opens the animated stroke-order modal (`KanjiDetail.tsx`).
2. **Navigation (`Sidebar.tsx` + `App.tsx`)**:
   - Clicking the **top-left logo** (`間 (Ma)`) in either the desktop sidebar or mobile header navigates directly to the **Dashboard**.
   - Authenticated views route via `currentView` state across Dashboard, Textbook Syllabus (`learn`), Summary & Appendices (`reference`), Flashcards, Book Library & PDF, Achievements, Certificates, Mastery Test, Profile, and Admin Console.
3. **Stepped Textbook Lessons (`Learn.tsx` → `ActiveLesson.tsx`)**:
   - Each unit follows the Minna no Nihongo learning sequence:
     1. **I. Vocabulary** (`vocabulary`) — Japanese, Kana, optional Romaji toggle, `ja-JP` Web Speech pronunciation, plus one-click sync to SM-2 Flashcards.
     2. **II. Sentence Patterns & Examples** (`sentencePatterns`, `exampleSentences`).
     3. **III. Conversation** (`conversation`) — line-by-line or continuous dialogue playback.
     4. **IV. Grammar & Notes** (`content_markdown`, `grammarNotes`).
     5. **V. Drills** (`exercises`) — interactive checks (`multiple-choice`, `fill-blank`, `handwriting`, `sentence-build`, `audio`, `audio-shadowing`).
   - Both **Previous** and **Next Step / Complete Lesson** buttons stay visible on every step.
4. **SM-2 Spaced Repetition (`Flashcards.tsx`)**:
   - Stores per-user flashcards in `localStorage` (`flashcards_<userId>`), calculates intervals using SuperMemo SM-2 recall quality ratings (`Again`, `Hard`, `Good`, `Easy`), and lets learners import vocabulary from any Part 1 lesson.
5. **Embedded Textbook PDF Library (`Library.tsx` → `BookPdfViewer.tsx`)**:
   - Displays local textbook PDFs inside an `<iframe>` viewer with download and external-tab options alongside typographic covers rendered by `BookCoverArt.tsx`.

---

## 2. Complete File Inventory (Every File & Its Responsibility)

### Root & Public Assets
| File | Purpose |
| :--- | :--- |
| `index.html` | HTML shell loading Google Fonts (`Noto Serif JP`, `Shippori Mincho`, `Space Grotesk`, etc.), page `<title>`, and meta tags. |
| `package.json` | Project dependencies (`react`, `react-dom`, `lucide-react`, `vite`, `@tailwindcss/vite`, `typescript`) and scripts (`dev`, `build`, `lint`). |
| `vite.config.ts` | Vite configuration enabling React, Tailwind CSS v4, `@` path alias, and `DISABLE_HMR` controls. |
| `tsconfig.json` | TypeScript compiler settings (`tsc --noEmit` for `npm run lint`). |
| `metadata.json` | App title, description, and frame permissions (`microphone` for voice shadowing drills). |
| `.env.example` | Template documenting optional environment variables. |
| `.gitignore` | Files and directories excluded from Git (`node_modules`, build output). |
| `README.md` | Quickstart README for running the AI Studio applet locally. |
| `PROJECT_GUIDE.md` | This comprehensive reference guide covering architecture, every file, and developer extension instructions. |
| `public/assets/aistudio/minna-no-nihongo-i-c3bcbersetzungen-grammatikalische-erklc3a4rungen-englisch_04adb332.pdf` | Local **Minna no Nihongo I** PDF textbook embedded into the Library viewer at `/assets/aistudio/...`. |

### Core Application (`src/` & `src/context/`)
| File | Purpose |
| :--- | :--- |
| `src/main.tsx` | Mounts `<App />` into `#root` and loads `src/index.css`. |
| `src/App.tsx` | Central state controller: auth/demo sign-in, routing (`currentView`), XP/lesson completion handlers, `localStorage` persistence, and `<KanjiProvider>`. |
| `src/index.css` | Tailwind CSS v4 import (`@import "tailwindcss";`), dark luxury theme palette (`ink`, `obsidian`, `paper`, `gold`, `silver`), and card-flip / button utilities. |
| `src/types.ts` | All TypeScript domain models: `User`, `Module`, `Lesson`, `VocabItem`, `SentenceItem`, `DialogueLine`, `GrammarPoint`, `LessonExercise`, `SyllabusStage`, `Book`, `SRSFlashcard`, `AdminSettings`, `KanjiInfo`. |
| `src/context/KanjiContext.tsx` | React context exposing `openKanji(char)` and `closeKanji()`, and rendering the global `<KanjiDetail />` overlay. |

### Curriculum, Reference & Dictionaries (`src/data/`)
| File | Purpose |
| :--- | :--- |
| `src/data/curriculumUnit1.ts` | Minna no Nihongo I **Introduction**, **Preliminary Lesson**, and **Unit 1 (Lessons 1–5)**. |
| `src/data/curriculumUnit2.ts` | Minna no Nihongo I **Unit 2 (Lessons 6–10)**. |
| `src/data/curriculumUnit3.ts` | Minna no Nihongo I **Unit 3 (Lessons 11–16)**. |
| `src/data/curriculumUnit4.ts` | Minna no Nihongo I **Unit 4 (Lessons 17–21)**. |
| `src/data/curriculumUnit5.ts` | Minna no Nihongo I **Unit 5 (Lessons 22–25)**. |
| `src/data/curriculum.ts` | Combines all Part 1 modules + `part2PlaceholderModule` (`Lessons 26–50`) and exports `modules` and `getPart1Lessons()`. |
| `src/data/minnaReference.ts` | Structured tables for the **Summary Lesson** (Particles, Form Usage, Adverbs, Conjunctions) and **Appendices I–V** (Counters, Time/Dates, Group I/II/III Verb Conjugations). |
| `src/data/kanjiDictionary.ts` | Offline fallback dictionary of N5–N4 Kanji (On'yomi, Kun'yomi, meanings, stroke count, examples) plus `isKanjiChar()`. |
| `src/data/books.ts` | Library book metadata, `MINNA_PART1_PDF_URL`, Part 2 placeholder entry (`minna-part-2`), and reference books. |

### UI Components (`src/components/`)
| File | Purpose |
| :--- | :--- |
| `src/components/Sidebar.tsx` | Left navigation drawer (desktop) and top sticky bar (mobile). Clicking either **top-left `間 (Ma)` logo** opens the Dashboard; shows XP bar, streak, and tab links. |
| `src/components/Dashboard.tsx` | Student home page displaying next textbook lesson, focus word with clickable Kanji, Flashcards/Reference shortcuts, activity grid, standing card, and mini book shelf. |
| `src/components/Learn.tsx` | Expandable syllabus map organized by Minna no Nihongo stages, displaying lesson stats, Part 2 slot, and Summary/Appendices shortcut. |
| `src/components/ActiveLesson.tsx` | Interactive stepped lesson player (`Vocabulary → Patterns & Examples → Conversation → Grammar → Drills`) with persistent `Previous` / `Next Step`, Romaji toggle, audio synthesis, and Flashcard sync. |
| `src/components/Reference.tsx` | Two-tab textbook reference (`Summary Lesson` and `Appendices I–V`) featuring verb-group filters, Romaji toggle, TTS audio, and clickable Kanji. |
| `src/components/KanjiText.tsx` | Parses any Japanese text and turns every CJK Kanji character into a clickable `<button>` that triggers `openKanji(char)`. |
| `src/components/KanjiDetail.tsx` | Modal fetching animated KanjiVG stroke-order SVGs + KanjiAPI data (with `kanjiDictionary.ts` fallback), playback controls, stroke slider/steps, readings, and compounds. |
| `src/components/Flashcards.tsx` | 3D flip SM-2 flashcard review tool with Part 1 lesson deck importer, Romaji toggle, TTS playback, and clickable Kanji. |
| `src/components/Library.tsx` | Searchable and filterable catalog with bookmarks, embedded PDF launch for Part 1, and reserved Part 2 card. |
| `src/components/BookCoverArt.tsx` | Vector/typographic cover art for Library cards and Dashboard thumbnails (zero external image failures). |
| `src/components/BookPdfViewer.tsx` | Full-viewport modal rendering local textbook PDFs in an `<iframe>` with download and open-in-tab controls. |
| `src/components/PlacementTest.tsx` | Timed 10-question diagnostic assessment assigning an initial Japanese level and awarding XP. |
| `src/components/FinalTest.tsx` | Mastery exam checking score thresholds from `AdminSettings` and awarding completion certificates. |
| `src/components/Achievements.tsx` | Achievement badge grid evaluated dynamically against `User` stats (lessons completed, streak, XP, certificates). |
| `src/components/Certificates.tsx` | Printable certificate previewer with verification ID and inline clipboard share notification. |
| `src/components/Profile.tsx` | User profile editor (display name, study focus) and confirmation workflow to reset and retake the Placement Test. |
| `src/components/Admin.tsx` | Admin dashboard (`role === 'admin'`) to promote/demote users, inspect curriculum metrics, adjust Final Test rules, and post notices. |
| `src/components/FloatingKanji.tsx` | Ambient drifting sakura petal canvas plus subtle background watermark Kanji corresponding to the active view or lesson. |
| `src/components/Confetti.tsx` | Celebration particle burst canvas played after finishing a lesson or test. |

---

## 3. How to Add New Code & Features

### A. How to Add New Lessons (e.g., Part 2: Lessons 26–50)
1. **Create a new unit data file** such as `src/data/curriculumUnit6.ts`:
   ```ts
   import { Module } from '../types';

   export const unit6Module: Module = {
     id: 'minna-unit-6',
     number: 6,
     part: 2,
     stage: 'PART 2: LESSONS 26–50',
     title: 'Unit 6: Potential Form & ~んです (L26–L30)',
     description: 'Lessons 26 to 30 of Minna no Nihongo II.',
     lessons: [
       {
         id: 'minna-l26',
         lessonNumber: 26,
         part: 2,
         title: 'Lesson 26: Asking for Explanations (~んです)',
         japanese_title: '第26課 どこに ごみを 出したら いいですか',
         type: 'explanation',
         estimated_minutes: 25,
         xp_reward: 180,
         kanji_watermark: '説',
         content_markdown: 'Grammar summary text...',
         vocabulary: [
           { jp: '見ます', kana: 'みます', romaji: 'mimasu', en: 'look, examine' }
         ],
         sentencePatterns: [
           { jp: 'どうしたんですか。', romaji: 'Dō shita n desu ka.', en: 'What happened?' }
         ],
         exampleSentences: [
           {
             q: { jp: 'いつ 日本へ 来たんですか。', romaji: 'Itsu Nihon e kita n desu ka.', en: 'When did you come to Japan?' },
             a: { jp: '去年の 9月に 来ました。', romaji: 'Kyonen no kugatsu ni kimashita.', en: 'I came in September last year.' }
           }
         ],
         conversation: {
           title: 'Sorting Garbage',
           lines: [
             { speaker: 'Miller', speakerJp: 'ミラー', jp: 'ごみを どこに 出したら いいですか。', romaji: 'Gomi o doko ni dashitara ii desu ka.', en: 'Where should I put out the garbage?' }
           ]
         },
         grammarNotes: [
           { number: '1', title: 'Plain Form + んです', explanation: 'Adds explanatory or empathetic nuance.' }
         ],
         exercises: [
           {
             id: 'minna-l26-ex1',
             type: 'multiple-choice',
             drill_label: 'Usage',
             question: 'Choose the natural explanatory form...',
             options: ['行きますんです', '行くんです', '行ってんです', '行っただ'],
             correct_answer: '1',
             explanation: 'Attach んです to plain forms.'
           }
         ]
       }
     ]
   };
   ```
2. **Register it in `src/data/curriculum.ts`**:
   - Import `unit6Module` and replace `part2PlaceholderModule` inside `export const modules: Module[] = [...]`.
   - If you want Lesson IDs included in the Flashcards lesson importer automatically for Part 2 as well, update `getPart1Lessons()` (or add `getAllLessons()`) in `src/data/curriculum.ts`.

### B. How to Add & Embed a New Textbook PDF in the Library
1. Place the `.pdf` file inside `public/assets/aistudio/` (for example, `public/assets/aistudio/minna-no-nihongo-ii.pdf`).
2. Open `src/data/books.ts`:
   - Export its URL constant:
     ```ts
     export const MINNA_PART2_PDF_URL = '/assets/aistudio/minna-no-nihongo-ii.pdf';
     ```
   - Update the `minna-part-2` object (or push a new `Book` entry):
     ```ts
     {
       id: 'minna-part-2',
       title: 'Minna no Nihongo II — Translation & Grammatical Notes (Part 2)',
       author: '3A Corporation',
       level: 'N4 (L26–L50)',
       partLabel: 'PART 2 · UPLOADED PDF',
       category: 'Textbook',
       description: 'Second volume (Lessons 26–50)...',
       is_free: true,
       cover_url: '',
       buy_url: MINNA_PART2_PDF_URL,
       pdf_url: MINNA_PART2_PDF_URL,
       coming_soon: false
     }
     ```
3. `Library.tsx` and `BookPdfViewer.tsx` will automatically show **READ PDF IN APP** and open it cleanly in the modal.

### C. How to Add New Kanji Offline Entries & Make Text Clickable
1. Open `src/data/kanjiDictionary.ts` and add a new key inside `kanjiDictionary`:
   ```ts
   電: {
     kanji: '電',
     onyomi: ['デン'],
     kunyomi: [],
     meaning: 'Electricity',
     strokeCount: 13,
     jlpt: 'N5',
     examples: [{ word: '電車', reading: 'でんしゃ', meaning: 'train' }]
   }
   ```
2. Whenever rendering Japanese text inside any component, wrap it with `<KanjiText />`:
   ```tsx
   import KanjiText from './KanjiText';
   <KanjiText text="毎日 電車で 行きます。" />
   ```
   Every Kanji character automatically becomes clickable and opens the `KanjiDetail` animated stroke-order viewer.

### D. How to Add a New Page / Tab to the Navigation
1. Create your new component, e.g. `src/components/MyNewTab.tsx`.
2. Add a navigation button entry in `src/components/Sidebar.tsx` inside `navItems`:
   ```ts
   { id: 'my-tab', label: 'My New View', icon: Sparkles }
   ```
3. Import `<MyNewTab />` in `src/App.tsx` and render it inside `<main>` when `currentView === 'my-tab'`.

### E. How to Add Reference Tables (`Summary Lesson` or `Appendices`)
- Edit the arrays exported by `src/data/minnaReference.ts` (`summaryParticles`, `summaryForms`, `summaryAdverbsAndConjunctions`, `appendixCounters`, `appendixTimeAndPeriod`, `appendixVerbConjugations`). `src/components/Reference.tsx` automatically maps over them with audio playback and clickable Kanji.

---

## 4. Storage Keys & Development Commands

### Browser `localStorage` Keys
- `ma_users_database`: Array of registered/demo `User` profiles and progress.
- `ma_current_session`: Currently signed-in `User` object.
- `ma_admin_settings`: Global `AdminSettings` configuration.
- `flashcards_<userId>`: User's SM-2 flashcard deck and due timestamps.

### CLI Commands
```bash
npm install      # Install dependencies
npm run dev      # Start development server on http://localhost:3000
npm run lint     # Run TypeScript type check (tsc --noEmit)
npm run build    # Build production bundle into dist/
```
