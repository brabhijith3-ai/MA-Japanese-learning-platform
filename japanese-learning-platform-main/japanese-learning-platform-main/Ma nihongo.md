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
| `PROJECT_GUIDE.md` | Saved project documentation file in the repository root. |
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
| `src/components/KanjiDetail.tsx` | Modal displaying animated KanjiVG stroke-order SVGs + KanjiAPI data (with `kanjiDictionary.ts` fallback), playback controls, stroke steps, readings, and compounds. |
| `src/components/Flashcards.tsx` | 3D flip SM-2 flashcard review tool with Part 1 lesson deck importer, Romaji toggle, TTS playback, and clickable Kanji. |
| `src/components/Library.tsx` | Searchable and filterable catalog with bookmarks, embedded PDF launch for Part 1, and reserved Part 2 card. |
| `src/components/BookCoverArt.tsx` | Vector/typographic cover art for Library cards and Dashboard thumbnails. |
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

### A. Add New Lessons (e.g., Part 2: Lessons 26–50)
1. Create a new unit file such as `src/data/curriculumUnit6.ts` exporting a `Module` object (`lessons: Lesson[]`).
2. Import and add it to `modules` inside `src/data/curriculum.ts` (replacing `part2PlaceholderModule`).
3. Populate `vocabulary`, `sentencePatterns`, `exampleSentences`, `conversation`, `grammarNotes`, and `exercises` (`multiple-choice`, `fill-blank`, `handwriting`, `sentence-build`, `audio`, or `audio-shadowing`).

### B. Add & Embed a New Textbook PDF in the Library
1. Place the PDF inside `public/assets/aistudio/` (for example, `public/assets/aistudio/minna-no-nihongo-ii.pdf`).
2. Add the URL (`/assets/aistudio/minna-no-nihongo-ii.pdf`) to `pdf_url` and `buy_url` in `src/data/books.ts` (setting `is_free: true` and `coming_soon: false`).
3. `Library.tsx` and `BookPdfViewer.tsx` will automatically enable **READ PDF IN APP**.

### C. Add Offline Kanji Definitions & Clickable Stroke-Order Text
1. Add entries to `kanjiDictionary` in `src/data/kanjiDictionary.ts` (`kanji`, `onyomi`, `kunyomi`, `meaning`, `strokeCount`, `jlpt`, `examples`).
2. Wrap Japanese text in `<KanjiText text="あなたの 日本語" />` (`src/components/KanjiText.tsx`) anywhere in a component so clicking any Kanji opens `KanjiDetail`.

### D. Add a New Page / Sidebar Tab
1. Create `src/components/MyNewTab.tsx`.
2. Add `{ id: 'my-tab', label: 'My New View', icon: Sparkles }` to `navItems` in `src/components/Sidebar.tsx`.
3. Import and render `<MyNewTab />` in `src/App.tsx` when `currentView === 'my-tab'`.

### E. Add Reference Tables (`Summary Lesson` or `Appendices`)
- Append entries to `summaryParticles`, `summaryForms`, `summaryAdverbsAndConjunctions`, `appendixCounters`, `appendixTimeAndPeriod`, or `appendixVerbConjugations` in `src/data/minnaReference.ts`.

---

## 4. Storage Keys & CLI Commands

- **Browser `localStorage` Keys:** `ma_users_database`, `ma_current_session`, `ma_admin_settings`, `flashcards_<userId>`
- **Commands:**
  - `npm install` — Install dependencies
  - `npm run dev` — Start development server on port `3000`
  - `npm run lint` — TypeScript check (`tsc --noEmit`)
  - `npm run build` — Production build (`dist/`)
