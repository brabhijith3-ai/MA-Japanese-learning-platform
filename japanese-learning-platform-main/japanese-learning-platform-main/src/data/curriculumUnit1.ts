/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Module } from '../types';

export const unit0And1Modules: Module[] = [
  {
    id: 'minna-intro-module',
    number: 0,
    part: 1,
    stage: 'PART 1: INTRO & PRELIM',
    title: 'Introduction & Preliminary Lesson',
    description:
      'Japanese writing systems, pronunciation rules, classroom expressions, greetings, and basic numbers from Minna no Nihongo I.',
    lessons: [
      {
        id: 'minna-intro',
        lessonNumber: 'Intro',
        part: 1,
        title: 'Introduction: Pronunciation & Writing',
        japanese_title: 'はじめに・日本語の発音と文字',
        type: 'explanation',
        estimated_minutes: 15,
        xp_reward: 100,
        kanji_watermark: '字',
        content_markdown:
          'Japanese uses three scripts together: Hiragana (ひらがな) for native words and grammar, Katakana (カタカナ) for foreign loanwords, and Kanji (漢字) for core meanings. Five pure vowels (あ a, い i, う u, え e, お o) keep crisp, even length.',
        vocabulary: [
          { jp: 'ひらがな', kana: 'ひらがな', romaji: 'hiragana', en: 'Curved phonetic syllabary (native & grammar)' },
          { jp: 'カタカナ', kana: 'かたかな', romaji: 'katakana', en: 'Angular phonetic syllabary (loanwords & emphasis)' },
          { jp: '漢字', kana: 'かんじ', romaji: 'kanji', en: 'Chinese-origin logographic characters' },
          { jp: '始めましょう', kana: 'はじめましょう', romaji: 'hajimemashō', en: "Let's begin (classroom)" },
          { jp: '終わりましょう', kana: 'おわりましょう', romaji: 'owarimashō', en: "Let's finish (classroom)" },
          { jp: '休みましょう', kana: 'やすみましょう', romaji: 'yasumimashō', en: "Let's take a break" },
          { jp: 'わかりますか', kana: 'わかりますか', romaji: 'wakarimasu ka', en: 'Do you understand?' },
          { jp: 'はい、わかります', kana: 'はい、わかります', romaji: 'hai, wakarimasu', en: 'Yes, I understand.' },
          { jp: 'いいえ、わかりません', kana: 'いいえ、わかりません', romaji: 'iie, wakarimasen', en: "No, I don't understand." },
          { jp: 'もう一度', kana: 'もういちど', romaji: 'mō ichido', en: 'Once more, please' }
        ],
        sentencePatterns: [
          { jp: 'Long vowels: おかあさん / おにいさん / くうこう / とけい / おおきい', romaji: 'okāsan / oniisan / kūkō / tokei / ōkii', en: 'Doubled vowels hold twice the beat length and can change word meaning.' },
          { jp: 'Double consonants (っ): きって vs きて', romaji: 'kitte vs kite', en: 'Small っ creates a brief silent pause before the next consonant (stamp vs come).' },
          { jp: 'Devoiced i / u: わたし / です', romaji: 'watashi / desu (des)', en: 'Final u in です and ます is often whispered or dropped in natural speech.' }
        ],
        exampleSentences: [
          {
            q: { jp: 'わかりましたか。', romaji: 'Wakarimashita ka.', en: 'Did you understand?' },
            a: { jp: 'はい、わかりました。', romaji: 'Hai, wakarimashita.', en: 'Yes, I understood.' }
          },
          {
            q: { jp: 'もう一度 お願いします。', romaji: 'Mō ichido onegaishimasu.', en: 'One more time, please.' },
            a: { jp: 'はい、どうぞ 聞いて ください。', romaji: 'Hai, dōzo kiite kudasai.', en: 'Yes, please listen.' }
          }
        ],
        conversation: {
          title: 'First Day in the Classroom',
          setting: 'Teacher greets students at the start of class',
          lines: [
            { speaker: 'Teacher', speakerJp: '先生', jp: 'おはようございます。始めましょう。', romaji: 'Ohayō gozaimasu. Hajimemashō.', en: 'Good morning. Let us begin.' },
            { speaker: 'Student', speakerJp: '学生', jp: 'すみません、もう一度 お願いします。', romaji: 'Sumimasen, mō ichido onegaishimasu.', en: 'Excuse me, once more please.' },
            { speaker: 'Teacher', speakerJp: '先生', jp: 'よく できました。少し 休みましょう。', romaji: 'Yoku dekimashita. Sukoshi yasumimashō.', en: 'Well done. Let us take a short break.' }
          ]
        },
        grammarNotes: [
          {
            number: '1',
            title: 'Three Writing Systems',
            explanation: 'Modern Japanese blends Kanji for nouns and verb/adjective stems, Hiragana for particles and conjugations, and Katakana for foreign names, loanwords, and onomatopoeia.'
          },
          {
            number: '2',
            title: 'Mora Rhythm (拍)',
            explanation: 'Every kana character, including small っ (sokuon) and ん (hatsuon), takes an equal single beat in spoken Japanese.'
          }
        ],
        drillsIntro: 'Check your mastery of Japanese scripts, mora length, and classroom phrases.',
        exercises: [
          {
            id: 'minna-intro-ex1',
            type: 'multiple-choice',
            drill_label: 'Script Recognition',
            question: 'Which script is primarily used for foreign loanwords and foreign names like ミラー (Miller)?',
            options: ['Hiragana (ひらがな)', 'Katakana (カタカナ)', 'Kanji (漢字)', 'Romaji'],
            correct_answer: '1',
            explanation: 'Katakana (カタカナ) is used for foreign names and loanwords such as マイク・ミラー.'
          },
          {
            id: 'minna-intro-ex2',
            type: 'multiple-choice',
            drill_label: 'Pronunciation Beat',
            question: 'What does a small っ (sokuon) indicate in words like きって (kitte, stamp)?',
            options: [
              'A nasalized vowel',
              'A brief pause / doubled consonant beat',
              'A silent vowel at the end',
              'Falling pitch accent'
            ],
            correct_answer: '1',
            explanation: 'Small っ holds one rhythmic beat before releasing the following consonant.'
          },
          {
            id: 'minna-intro-ex3',
            type: 'fill-blank',
            drill_label: 'Classroom Japanese',
            question: 'Type the Romaji for "Do you understand?" (わかりますか):',
            correct_answer: 'wakarimasu ka',
            kana_hint: 'wa-ka-ri-ma-su ka',
            explanation: 'わかりますか (wakarimasu ka) means "Do you understand?".'
          }
        ]
      },
      {
        id: 'minna-prelim',
        lessonNumber: 'Prelim',
        part: 1,
        title: 'Preliminary Lesson: Greetings & Numbers',
        japanese_title: '発音・あいさつ・数字',
        type: 'explanation',
        estimated_minutes: 15,
        xp_reward: 110,
        kanji_watermark: '礼',
        content_markdown:
          'Essential daily greetings (あいさつ) and core counting numbers (0–100) before starting Lesson 1.',
        vocabulary: [
          { jp: 'おはようございます', kana: 'おはようございます', romaji: 'ohayō gozaimasu', en: 'Good morning (polite)' },
          { jp: 'こんにちは', kana: 'こんにちは', romaji: 'konnichiwa', en: 'Hello / Good afternoon' },
          { jp: 'こんばんは', kana: 'こんばんは', romaji: 'konbanwa', en: 'Good evening' },
          { jp: 'おやすみなさい', kana: 'おやすみなさい', romaji: 'oyasuminasai', en: 'Good night' },
          { jp: 'さようなら', kana: 'さようなら', romaji: 'sayōnara', en: 'Goodbye' },
          { jp: 'ありがとうございます', kana: 'ありがとうございます', romaji: 'arigatō gozaimasu', en: 'Thank you very much' },
          { jp: 'すみません', kana: 'すみません', romaji: 'sumimasen', en: 'Excuse me / I am sorry' },
          { jp: 'お願いします', kana: 'おねがいします', romaji: 'onegaishimasu', en: 'Please (when asking for something)' },
          { jp: '失礼します', kana: 'しつれいします', romaji: 'shitsurei shimasu', en: 'Excuse me (entering/leaving)' },
          { jp: '一・二・三・四・五', kana: 'いち・に・さん・よん・ご', romaji: 'ichi, ni, san, yon/shi, go', en: '1, 2, 3, 4, 5' },
          { jp: '六・七・八・九・十', kana: 'ろく・なな・はち・きゅう・じゅう', romaji: 'roku, nana/shichi, hachi, kyū/ku, jū', en: '6, 7, 8, 9, 10' }
        ],
        sentencePatterns: [
          { jp: 'いらっしゃいませ。', romaji: 'Irasshaimase.', en: 'Welcome (said by shop/restaurant staff).' },
          { jp: 'いただきます / ごちそうさまでした。', romaji: 'Itadakimasu / Gochisōsama deshita.', en: 'Before eating / after finishing a meal.' },
          { jp: 'いってきます / いってらっしゃい。', romaji: 'Itte kimasu / Itte rasshai.', en: "I'm off / Have a safe trip (leaving home)." }
        ],
        exampleSentences: [
          {
            q: { jp: 'おはようございます。お元気ですか。', romaji: 'Ohayō gozaimasu. Ogenki desu ka.', en: 'Good morning. How are you?' },
            a: { jp: 'はい、元気です。ありがとうございます。', romaji: 'Hai, genki desu. Arigatō gozaimasu.', en: 'Yes, I am fine. Thank you.' }
          }
        ],
        conversation: {
          title: 'Daily Exchanges',
          setting: 'Morning departure & returning home',
          lines: [
            { speaker: 'Ken', speakerJp: '健', jp: 'いってきます。', romaji: 'Itte kimasu.', en: "I'm leaving now." },
            { speaker: 'Mother', speakerJp: '母', jp: 'いってらっしゃい。', romaji: 'Itte rasshai.', en: 'Have a good day!' },
            { speaker: 'Ken', speakerJp: '健', jp: 'ただいま。', romaji: 'Tadaima.', en: "I'm home." },
            { speaker: 'Mother', speakerJp: '母', jp: 'おかえりなさい。', romaji: 'Okaerinasai.', en: 'Welcome back.' }
          ]
        },
        grammarNotes: [
          {
            number: '1',
            title: 'Numbers 4, 7, and 9',
            explanation: '4 has readings よん/し, 7 has なな/しち, and 9 has きゅう/く. Standard counting prefers よん, なな, きゅう, while time and months often use しち and く.'
          },
          {
            number: '2',
            title: 'Writing は in こんにちは / こんばんは',
            explanation: 'Although pronounced "wa", こんにちは and こんばんは preserve historical particle spelling with は.'
          }
        ],
        drillsIntro: 'Test your knowledge of daily greetings and basic Japanese numbers.',
        exercises: [
          {
            id: 'minna-prelim-ex1',
            type: 'multiple-choice',
            drill_label: 'Greetings',
            question: 'What do you say right before starting a meal?',
            options: ['ごちそうさまでした', 'いただきます', 'おかえりなさい', 'おやすみなさい'],
            correct_answer: '1',
            explanation: 'いただきます (itadakimasu) is said before eating; ごちそうさまでした is said afterward.'
          },
          {
            id: 'minna-prelim-ex2',
            type: 'multiple-choice',
            drill_label: 'Numbers',
            question: 'How is the number 27 read in Japanese?',
            options: ['にじゅうなな', 'ななじゅうに', 'じゅうなな', 'にじゅうろく'],
            correct_answer: '0',
            explanation: '20 (にじゅう) + 7 (なな) = にじゅうなな (nijūnana).'
          },
          {
            id: 'minna-prelim-ex3',
            type: 'audio',
            drill_label: 'Listening & Typing',
            question: 'Listen and type the greeting "すみません" in Romaji:',
            correct_answer: 'sumimasen',
            kana_hint: 'su-mi-ma-se-n',
            explanation: 'すみません means "Excuse me" or "I am sorry".'
          }
        ]
      }
    ]
  },
  {
    id: 'minna-unit-1',
    number: 1,
    part: 1,
    stage: 'PART 1: UNIT 1 (L1–L5)',
    title: 'Unit 1: Introductions, Demonstratives, Time & Travel (L1–L5)',
    description:
      'Lessons 1 to 5 of Minna no Nihongo I: N1は N2です, これ・それ・あれ, ここ・そこ・あそこ, verbs in ます-form, and movement verbs.',
    lessons: [
      {
        id: 'minna-l1',
        lessonNumber: 1,
        part: 1,
        title: 'Lesson 1: Nice to Meet You',
        japanese_title: '第1課 はじめまして',
        type: 'explanation',
        estimated_minutes: 20,
        xp_reward: 130,
        kanji_watermark: '私',
        content_markdown:
          'Introductions using N1 は N2 です, negative じゃありません, questions with か, inclusive も, possessive の, and polite suffix 〜さん.',
        vocabulary: [
          { jp: 'わたし', kana: 'わたし', romaji: 'watashi', en: 'I' },
          { jp: 'あなた', kana: 'あなた', romaji: 'anata', en: 'you' },
          { jp: 'あの人（あの方）', kana: 'あのひと（あのかた）', romaji: 'ano hito (ano kata)', en: 'that person (polite: ano kata)' },
          { jp: '先生', kana: 'せんせい', romaji: 'sensei', en: 'teacher, instructor (not used for self)' },
          { jp: '教師', kana: 'きょうし', romaji: 'kyōshi', en: 'teacher, instructor (occupation)' },
          { jp: '学生', kana: 'がくせい', romaji: 'gakusei', en: 'student' },
          { jp: '会社員', kana: 'かいしゃいん', romaji: 'kaishain', en: 'company employee' },
          { jp: '社員', kana: 'しゃいん', romaji: 'shain', en: 'employee of ~ Company' },
          { jp: '銀行員', kana: 'ぎんこういん', romaji: 'ginkōin', en: 'bank employee' },
          { jp: '医者', kana: 'いしゃ', romaji: 'isha', en: 'medical doctor' },
          { jp: '研究者', kana: 'けんきゅうしゃ', romaji: 'kenkyūsha', en: 'researcher, scholar' },
          { jp: '大学', kana: 'だいがく', romaji: 'daigaku', en: 'university' },
          { jp: '病院', kana: 'びょういん', romaji: 'byōin', en: 'hospital' },
          { jp: 'だれ（どなた）', kana: 'だれ（どなた）', romaji: 'dare (donata)', en: 'who (polite: donata)' },
          { jp: '〜歳', kana: '〜さい', romaji: '-sai', en: '~ years old' },
          { jp: '何歳（おいくつ）', kana: 'なんさい（おいくつ）', romaji: 'nansai (oikutsu)', en: 'how old (polite: oikutsu)' }
        ],
        sentencePatterns: [
          { jp: 'わたしは マイク・ミラーです。', romaji: 'Watashi wa Maiku Mirā desu.', en: 'I am Mike Miller.' },
          { jp: 'サントスさんは 学生じゃ ありません。', romaji: 'Santosu-san wa gakusei ja arimasen.', en: 'Mr. Santos is not a student.' },
          { jp: 'ミラーさんは 会社員ですか。', romaji: 'Mirā-san wa kaishain desu ka.', en: 'Is Mr. Miller a company employee?' },
          { jp: 'サントスさんも 会社員です。', romaji: 'Santosu-san mo kaishain desu.', en: 'Mr. Santos is also a company employee.' }
        ],
        exampleSentences: [
          {
            q: { jp: 'マイク・ミラーさんですか。', romaji: 'Maiku Mirā-san desu ka.', en: 'Are you Mr. Mike Miller?' },
            a: { jp: 'はい、マイク・ミラーです。', romaji: 'Hai, Maiku Mirā desu.', en: 'Yes, I am Mike Miller.' }
          },
          {
            q: { jp: 'ミラーさんは 学生ですか。', romaji: 'Mirā-san wa gakusei desu ka.', en: 'Is Mr. Miller a student?' },
            a: { jp: 'いいえ、学生じゃ ありません。会社員です。', romaji: 'Iie, gakusei ja arimasen. Kaishain desu.', en: 'No, he is not a student. He is a company employee.' }
          },
          {
            q: { jp: 'あの方は どなたですか。', romaji: 'Ano kata wa donata desu ka.', en: 'Who is that person?' },
            a: { jp: 'ワットさんです。さくら大学の 先生です。', romaji: 'Watto-san desu. Sakura Daigaku no sensei desu.', en: 'That is Mr. Watt. He is a teacher at Sakura University.' }
          }
        ],
        conversation: {
          title: 'Nice to meet you (はじめまして)',
          setting: 'Miller introduces himself to Sato and Yamada at IMC',
          lines: [
            { speaker: 'Sato', speakerJp: '佐藤', jp: 'おはようございます。', romaji: 'Ohayō gozaimasu.', en: 'Good morning.' },
            { speaker: 'Yamada', speakerJp: '山田', jp: '佐藤さん、こちらは マイク・ミラーさんです。', romaji: 'Satō-san, kochira wa Maiku Mirā-san desu.', en: 'Ms. Sato, this is Mr. Mike Miller.' },
            { speaker: 'Miller', speakerJp: 'ミラー', jp: 'はじめまして。マイク・ミラーです。アメリカから 来ました。どうぞ よろしく。', romaji: 'Hajimemashite. Maiku Mirā desu. Amerika kara kimashita. Dōzo yoroshiku.', en: 'How do you do? I am Mike Miller. I came from America. Pleased to meet you.' },
            { speaker: 'Sato', speakerJp: '佐藤', jp: '佐藤けい子です。どうぞ よろしく。', romaji: 'Satō Keiko desu. Dōzo yoroshiku.', en: 'I am Keiko Sato. Nice to meet you.' }
          ]
        },
        grammarNotes: [
          {
            number: '1',
            title: 'N1 は N2 です (Topic Marker & Copula)',
            explanation: 'は (pronounced "wa") marks N1 as the sentence topic. です makes the sentence polite and affirms that N1 is N2.'
          },
          {
            number: '2',
            title: 'N1 は N2 じゃ ありません (Negative)',
            explanation: 'じゃ ありません (more formally では ありません) is the polite negative form of です.'
          },
          {
            number: '3',
            title: 'Sentence + か / N も / N1 の N2',
            explanation: 'Adding か creates a question. Replacing は with も means "also / too". の links two nouns to show affiliation or possession (IMCの 社員).'
          },
          {
            number: '4',
            title: '〜さん (Polite Name Suffix)',
            explanation: 'Never attach 〜さん to your own name. Use 〜さん when addressing or referring to others.'
          }
        ],
        drillsIntro: 'Practice introductions, particle は / も / の, and polite negatives from Lesson 1.',
        exercises: [
          {
            id: 'minna-l1-ex1',
            type: 'multiple-choice',
            drill_label: 'Particle Selection',
            question: 'Complete: 「サントスさん___ ブラジル人です。」 (Mr. Santos is Brazilian too.)',
            options: ['は', 'も', 'の', 'か'],
            correct_answer: '1',
            explanation: 'も replaces は to express "also / too".'
          },
          {
            id: 'minna-l1-ex2',
            type: 'sentence-build',
            drill_label: 'Sentence Construction',
            question: 'Arrange the tiles to say: "Mr. Miller is an employee of IMC."',
            sentence_tiles: ['ミラーさんは', 'IMCの', '社員です'],
            correct_answer: 'ミラーさんは,IMCの,社員です',
            explanation: 'Topic + は + Affiliation + の + Noun + です.'
          },
          {
            id: 'minna-l1-ex3',
            type: 'fill-blank',
            drill_label: 'Polite Negative',
            question: 'Complete the polite negative copula: 「わたしは 学生 ___ ありません。」',
            correct_answer: 'じゃ',
            kana_hint: 'ja (or では)',
            explanation: 'じゃ ありません negates noun predicates politely.'
          }
        ]
      },
      {
        id: 'minna-l2',
        lessonNumber: 2,
        part: 1,
        title: 'Lesson 2: This Is Something',
        japanese_title: '第2課 なんですか',
        type: 'explanation',
        estimated_minutes: 20,
        xp_reward: 130,
        kanji_watermark: '本',
        content_markdown:
          'Demonstratives これ/それ/あれ and この/その/あの + Noun, confirming with そうです/そうじゃありません, alternative questions, and noun possession.',
        vocabulary: [
          { jp: 'これ / それ / あれ', kana: 'これ / それ / あれ', romaji: 'kore / sore / are', en: 'this one / that one / that one over there' },
          { jp: 'この〜 / その〜 / あの〜', kana: 'この〜 / その〜 / あの〜', romaji: 'kono / sono / ano', en: 'this ~ / that ~ / that ~ over there (+ Noun)' },
          { jp: '本', kana: 'ほん', romaji: 'hon', en: 'book' },
          { jp: '辞書', kana: 'じしょ', romaji: 'jisho', en: 'dictionary' },
          { jp: '雑誌', kana: 'ざっし', romaji: 'zasshi', en: 'magazine' },
          { jp: '新聞', kana: 'しんぶん', romaji: 'shinbun', en: 'newspaper' },
          { jp: '手帳', kana: 'てちょう', romaji: 'techō', en: 'pocket notebook' },
          { jp: '名刺', kana: 'めいし', romaji: 'meishi', en: 'business card' },
          { jp: '鉛筆', kana: 'えんぴつ', romaji: 'enpitsu', en: 'pencil' },
          { jp: '鍵', kana: 'かぎ', romaji: 'kagi', en: 'key' },
          { jp: '時計', kana: 'とけい', romaji: 'tokei', en: 'watch, clock' },
          { jp: '傘', kana: 'かさ', romaji: 'kasa', en: 'umbrella' },
          { jp: '鞄', kana: 'かばん', romaji: 'kaban', en: 'bag, briefcase' },
          { jp: '自動車', kana: 'じどうしゃ', romaji: 'jidōsha', en: 'automobile, car' }
        ],
        sentencePatterns: [
          { jp: 'これは 辞書です。', romaji: 'Kore wa jisho desu.', en: 'This is a dictionary.' },
          { jp: 'これは コンピューターの 本です。', romaji: 'Kore wa konpyūtā no hon desu.', en: 'This is a book on computers.' },
          { jp: 'それは わたしの 傘です。', romaji: 'Sore wa watashi no kasa desu.', en: 'That is my umbrella.' },
          { jp: 'この 傘は わたしのです。', romaji: 'Kono kasa wa watashi no desu.', en: 'This umbrella is mine.' }
        ],
        exampleSentences: [
          {
            q: { jp: 'それは 何ですか。', romaji: 'Sore wa nan desu ka.', en: 'What is that?' },
            a: { jp: 'これは 手帳です。', romaji: 'Kore wa techō desu.', en: 'This is a pocket notebook.' }
          },
          {
            q: { jp: 'それは 「9」ですか、「7」ですか。', romaji: 'Sore wa "kyū" desu ka, "nana" desu ka.', en: 'Is that a "9" or a "7"?' },
            a: { jp: '「9」です。', romaji: '"Kyū" desu.', en: 'It is a "9".' }
          },
          {
            q: { jp: 'あれは だれの 鞄ですか。', romaji: 'Are wa dare no kaban desu ka.', en: 'Whose bag is that over there?' },
            a: { jp: '佐藤さんのです。', romaji: 'Satō-san no desu.', en: 'It is Ms. Sato’s.' }
          }
        ],
        conversation: {
          title: 'Just a Small Token (ほんの 気持ちです)',
          setting: 'Miller meets his new neighbor Yamada in room 408',
          lines: [
            { speaker: 'Miller', speakerJp: 'ミラー', jp: 'これから お世話に なります。どうぞ よろしく お願いします。', romaji: 'Kore kara osewa ni narimasu. Dōzo yoroshiku onegaishimasu.', en: 'I hope for your kind assistance from now on. Nice to meet you.' },
            { speaker: 'Yamada', speakerJp: '山田', jp: 'こちらこそ よろしく。', romaji: 'Kochira koso yoroshiku.', en: 'Likewise, nice to meet you.' },
            { speaker: 'Miller', speakerJp: 'ミラー', jp: 'あのう、これ、ほんの 気持ちです。', romaji: 'Anō, kore, honno kimochi desu.', en: 'Um, this is just a small token of my gratitude.' },
            { speaker: 'Yamada', speakerJp: '山田', jp: 'あ、どうも。何ですか。', romaji: 'A, dōmo. Nan desu ka.', en: 'Oh, thank you. What is it?' },
            { speaker: 'Miller', speakerJp: 'ミラー', jp: 'コーヒーです。どうぞ。', romaji: 'Kōhī desu. Dōzo.', en: 'It is coffee. Here you are.' }
          ]
        },
        grammarNotes: [
          {
            number: '1',
            title: 'これ / それ / あれ vs. この / その / あの',
            explanation: 'これ・それ・あれ stand alone as pronouns ("this one"). この・その・あの must precede a noun ("this book").'
          },
          {
            number: '2',
            title: 'そうです / そうじゃ ありません',
            explanation: 'When answering a yes/no noun question, you can reply concisely with はい、そうです ("Yes, that is right") or いいえ、そうじゃ ありません ("No, it is not").'
          },
          {
            number: '3',
            title: 'N1 の N2 (Topic & Owner)',
            explanation: 'の expresses both what something is about (日本語の 本) and who owns it (わたしの 鍵), and replaces a previously stated noun (佐藤さんのです).'
          }
        ],
        drillsIntro: 'Drill demonstrative pronouns and ownership expressions from Lesson 2.',
        exercises: [
          {
            id: 'minna-l2-ex1',
            type: 'multiple-choice',
            drill_label: 'Pronoun vs Modifier',
            question: 'Choose the correct form before a noun: 「___ とけいは わたしのです。」',
            options: ['これ', 'この', 'それ', 'あれ'],
            correct_answer: '1',
            explanation: 'この・その・あの directly modify a following noun like とけい.'
          },
          {
            id: 'minna-l2-ex2',
            type: 'sentence-build',
            drill_label: 'Possession',
            question: 'Build: "Whose umbrella is this?"',
            sentence_tiles: ['これは', 'だれの', '傘ですか'],
            correct_answer: 'これは,だれの,傘ですか',
            explanation: 'だれ + の asks "whose ~?".'
          },
          {
            id: 'minna-l2-ex3',
            type: 'fill-blank',
            drill_label: 'Confirmation',
            question: 'Reply politely "Yes, it is" in Romaji (はい、___ です):',
            correct_answer: 'sō',
            kana_hint: 'sō / そう',
            explanation: 'はい、そうです means "Yes, that is correct."'
          }
        ]
      },
      {
        id: 'minna-l3',
        lessonNumber: 3,
        part: 1,
        title: 'Lesson 3: Here, There & Shopping',
        japanese_title: '第3課 ここ・そこ・あそこ',
        type: 'explanation',
        estimated_minutes: 20,
        xp_reward: 130,
        kanji_watermark: '国',
        content_markdown:
          'Place demonstratives ここ・そこ・あそこ and polite こちら・そちら・あちら, asking prices with いくら, and identifying countries/companies.',
        vocabulary: [
          { jp: 'ここ / そこ / あそこ / どこ', kana: 'ここ / そこ / あそこ / どこ', romaji: 'koko / soko / asoko / doko', en: 'here / there / over there / where' },
          { jp: 'こちら / そちら / あちら / どちら', kana: 'こちら / そちら / あちら / どちら', romaji: 'kochira / sochira / achira / dochira', en: 'this way / that way / that way over there / which way (polite)' },
          { jp: '教室', kana: 'きょうしつ', romaji: 'kyōshitsu', en: 'classroom' },
          { jp: '食堂', kana: 'しょくどう', romaji: 'shokudō', en: 'dining hall, canteen' },
          { jp: '事務所', kana: 'じむしょ', romaji: 'jimusho', en: 'office' },
          { jp: '会議室', kana: 'かいぎしつ', romaji: 'kaigishitsu', en: 'conference room' },
          { jp: '受付', kana: 'うけつけ', romaji: 'uketsuke', en: 'reception desk' },
          { jp: 'ロビー', kana: 'ろびー', romaji: 'robī', en: 'lobby' },
          { jp: '部屋', kana: 'へや', romaji: 'heya', en: 'room' },
          { jp: 'トイレ（お手洗い）', kana: 'といれ（おてあらい）', romaji: 'toire (otearai)', en: 'toilet, restroom' },
          { jp: '階段', kana: 'かいだん', romaji: 'kaidan', en: 'staircase' },
          { jp: 'エレベーター', kana: 'えれべーたー', romaji: 'erebētā', en: 'elevator' },
          { jp: 'お国', kana: 'おくに', romaji: 'okuni', en: 'country (polite)' },
          { jp: '靴', kana: 'くつ', romaji: 'kutsu', en: 'shoes' },
          { jp: 'いくら', kana: 'いくら', romaji: 'ikura', en: 'how much' },
          { jp: '〜円', kana: '〜えん', romaji: '-en', en: '~ yen' }
        ],
        sentencePatterns: [
          { jp: 'ここは 食堂です。', romaji: 'Koko wa shokudō desu.', en: 'Here is the dining hall.' },
          { jp: 'エレベーターは あそこです。', romaji: 'Erebētā wa asoko desu.', en: 'The elevator is over there.' },
          { jp: 'お国は どちらですか。', romaji: 'Okuni wa dochira desu ka.', en: 'Which country are you from?' },
          { jp: 'この ワインは 2,800円です。', romaji: 'Kono wain wa nisen-happyaku-en desu.', en: 'This wine is 2,800 yen.' }
        ],
        exampleSentences: [
          {
            q: { jp: 'お手洗いは どこですか。', romaji: 'Otearai wa doko desu ka.', en: 'Where is the restroom?' },
            a: { jp: 'あそこです。', romaji: 'Asoko desu.', en: 'It is over there.' }
          },
          {
            q: { jp: '会社は どちらですか。', romaji: 'Kaisha wa dochira desu ka.', en: 'Which company do you work for?' },
            a: { jp: 'MTです。', romaji: 'MT desu.', en: 'It is MT.' }
          }
        ],
        conversation: {
          title: 'Please Give Me This (これを ください)',
          setting: 'Maria buys Italian wine at a department store',
          lines: [
            { speaker: 'Maria', speakerJp: 'マリア', jp: 'すみません。ワイン売り場は どこですか。', romaji: 'Sumimasen. Wain-uriba wa doko desu ka.', en: 'Excuse me. Where is the wine counter?' },
            { speaker: 'Clerk', speakerJp: '店員', jp: '地下 1階で ございます。', romaji: 'Chika ikkai de gozaimasu.', en: 'It is on the first basement floor.' },
            { speaker: 'Maria', speakerJp: 'マリア', jp: 'すみません、その ワインを 見せて ください。これは どこの ワインですか。', romaji: 'Sumimasen, sono wain o misete kudasai. Kore wa doko no wain desu ka.', en: 'Excuse me, please show me that wine. Where is this wine from?' },
            { speaker: 'Clerk', speakerJp: '店員', jp: 'イタリアのです。2,500円です。', romaji: 'Itaria no desu. Nisen-gohyaku-en desu.', en: 'It is from Italy. It is 2,500 yen.' },
            { speaker: 'Maria', speakerJp: 'マリア', jp: 'じゃ、これを ください。', romaji: 'Ja, kore o kudasai.', en: 'Well then, please give me this one.' }
          ]
        },
        grammarNotes: [
          {
            number: '1',
            title: 'ここ・そこ・あそこ & こちら・そちら・あちら',
            explanation: 'ここ/そこ/あそこ indicate places. こちら/そちら/あちら point to direction or politely refer to places, countries, and organizations.'
          },
          {
            number: '2',
            title: 'どこの N (Origin)',
            explanation: 'どこの + Noun asks where a product was made or which organization/country a noun belongs to (どこの 靴ですか).'
          }
        ],
        drillsIntro: 'Practice asking where places are, origins, and prices.',
        exercises: [
          {
            id: 'minna-l3-ex1',
            type: 'multiple-choice',
            drill_label: 'Polite Place',
            question: 'When asking someone politely which country or company they belong to, which word is used?',
            options: ['どこ', 'だれ', 'どちら', 'いくら'],
            correct_answer: '2',
            explanation: 'どちら is the polite equivalent of どこ when asking about countries or organizations.'
          },
          {
            id: 'minna-l3-ex2',
            type: 'sentence-build',
            drill_label: 'Shopping Phrase',
            question: 'Order: "Well then, please give me this one."',
            sentence_tiles: ['じゃ、', 'これを', 'ください'],
            correct_answer: 'じゃ、,これを,ください',
            explanation: 'じゃ、これを ください is used when deciding to buy something.'
          }
        ]
      },
      {
        id: 'minna-l4',
        lessonNumber: 4,
        part: 1,
        title: 'Lesson 4: Time & Daily Routine',
        japanese_title: '第4課 今 何時ですか',
        type: 'explanation',
        estimated_minutes: 25,
        xp_reward: 140,
        kanji_watermark: '時',
        content_markdown:
          'Telling time (〜時〜分), days of the week, first verbs in polite ます-form (present/past/negative), specific time particle に, and から〜まで.',
        vocabulary: [
          { jp: '起きます', kana: 'おきます', romaji: 'okimasu', en: 'get up, wake up' },
          { jp: '寝ます', kana: 'ねます', romaji: 'nemasu', en: 'sleep, go to bed' },
          { jp: '働きます', kana: 'はたらきます', romaji: 'hatarakimasu', en: 'work' },
          { jp: '休みます', kana: 'やすみます', romaji: 'yasumimasu', en: 'take a rest, take a holiday' },
          { jp: '勉強します', kana: 'べんきょうします', romaji: 'benkyō shimasu', en: 'study' },
          { jp: '終わります', kana: 'おわります', romaji: 'owarimasu', en: 'finish' },
          { jp: '今', kana: 'いま', romaji: 'ima', en: 'now' },
          { jp: '〜時 / 〜分', kana: '〜じ / 〜ふん（ぷん）', romaji: '-ji / -fun (-pun)', en: "~ o'clock / ~ minute(s)" },
          { jp: '午前 / 午後', kana: 'ごぜん / ごご', romaji: 'gozen / gogo', en: 'a.m. / p.m.' },
          { jp: '朝 / 昼 / 晩（夜）', kana: 'あさ / ひる / ばん（よる）', romaji: 'asa / hiru / ban (yoru)', en: 'morning / daytime / night' },
          { jp: 'きのう / きょう / あした', kana: 'きのう / きょう / あした', romaji: 'kinō / kyō / ashita', en: 'yesterday / today / tomorrow' },
          { jp: '月曜日〜日曜日', kana: 'げつようび〜にちようび', romaji: 'getsuyōbi ~ nichiyōbi', en: 'Monday through Sunday' },
          { jp: '番号', kana: 'ばんごう', romaji: 'bangō', en: 'number' },
          { jp: '何番', kana: 'なんばん', romaji: 'nanban', en: 'what number' }
        ],
        sentencePatterns: [
          { jp: '今 4時5分です。', romaji: 'Ima yoji gofun desu.', en: 'It is 4:05 now.' },
          { jp: 'わたしは 毎朝 6時に 起きます。', romaji: 'Watashi wa maiasa rokuji ni okimasu.', en: 'I wake up at 6 o’clock every morning.' },
          { jp: 'わたしは きのう 勉強しました。', romaji: 'Watashi wa kinō benkyō shimashita.', en: 'I studied yesterday.' },
          { jp: '銀行は 9時から 3時までです。', romaji: 'Ginkō wa kuji kara sanji made desu.', en: 'The bank is open from 9:00 to 3:00.' }
        ],
        exampleSentences: [
          {
            q: { jp: '毎晩 何時に 寝ますか。', romaji: 'Maiban nanji ni nemasu ka.', en: 'What time do you go to bed every night?' },
            a: { jp: '11時に 寝ます。', romaji: 'Jūichiji ni nemasu.', en: 'I go to bed at 11 o’clock.' }
          },
          {
            q: { jp: 'きのうの 晩 勉強しましたか。', romaji: 'Kinō no ban benkyō shimashita ka.', en: 'Did you study last night?' },
            a: { jp: 'いいえ、勉強しませんでした。', romaji: 'Iie, benkyō shimasen deshita.', en: 'No, I did not study.' }
          }
        ],
        conversation: {
          title: 'What Are Your Hours?',
          setting: 'Karina calls Yamato Art Museum for opening hours',
          lines: [
            { speaker: 'Karina', speakerJp: 'カリナ', jp: 'あのう、やまと美術館は 何時から 何時までですか。', romaji: 'Anō, Yamato Bijutsukan wa nanji kara nanji made desu ka.', en: 'Excuse me, from what time until what time is Yamato Art Museum open?' },
            { speaker: 'Staff', speakerJp: '職員', jp: '9時から 4時までです。', romaji: 'Kuji kara yoji made desu.', en: 'From 9:00 to 4:00.' },
            { speaker: 'Karina', speakerJp: 'カリナ', jp: '休みは 何曜日ですか。', romaji: 'Yasumi wa nanyōbi desu ka.', en: 'What day is it closed?' },
            { speaker: 'Staff', speakerJp: '職員', jp: '月曜日です。', romaji: 'Getsuyōbi desu.', en: 'Mondays.' }
          ]
        },
        grammarNotes: [
          {
            number: '1',
            title: 'Four Tenses of ます Verbs',
            explanation: 'Non-past: 〜ます / 〜ません. Past: 〜ました / 〜ませんでした.'
          },
          {
            number: '2',
            title: 'Specific Time Particle に',
            explanation: 'Add に after exact clock times or days of the week (6時に、月曜日に). Omit に after relative words like きょう, あした, まいにち.'
          },
          {
            number: '3',
            title: 'から 〜 まで (From ~ To)',
            explanation: 'Indicates starting and ending times or places.'
          }
        ],
        drillsIntro: 'Practice verb tenses, telling time, and particle に.',
        exercises: [
          {
            id: 'minna-l4-ex1',
            type: 'multiple-choice',
            drill_label: 'Time Particle',
            question: 'Which sentence correctly omits particle に?',
            options: [
              'あした 6時に 起きます。',
              'あしたに 6時 起きます。',
              '6時 起きます。',
              '月曜日 起きます。'
            ],
            correct_answer: '0',
            explanation: 'Do not put に after あした (tomorrow); put に after 6時.'
          },
          {
            id: 'minna-l4-ex2',
            type: 'fill-blank',
            drill_label: 'Past Negative',
            question: 'Type the past-negative of 働きます (did not work): 働き___',
            correct_answer: 'ませんでした',
            kana_hint: 'masen deshita',
            explanation: '〜ませんでした is the polite past-negative ending.'
          }
        ]
      },
      {
        id: 'minna-l5',
        lessonNumber: 5,
        part: 1,
        title: 'Lesson 5: Going, Coming & Returning',
        japanese_title: '第5課 京都へ 行きます',
        type: 'explanation',
        estimated_minutes: 25,
        xp_reward: 140,
        kanji_watermark: '行',
        content_markdown:
          'Movement verbs 行きます・来ます・帰ります with destination へ, means of transport で, companion と, dates of the month, and question word いつ.',
        vocabulary: [
          { jp: '行きます', kana: 'いきます', romaji: 'ikimasu', en: 'go' },
          { jp: '来ます', kana: 'きます', romaji: 'kimasu', en: 'come' },
          { jp: '帰ります', kana: 'かえります', romaji: 'kaerimasu', en: 'go home, return' },
          { jp: '学校', kana: 'がっこう', romaji: 'gakkō', en: 'school' },
          { jp: 'スーパー', kana: 'すーぱー', romaji: 'sūpā', en: 'supermarket' },
          { jp: '駅', kana: 'えき', romaji: 'eki', en: 'station' },
          { jp: '飛行機', kana: 'ひこうき', romaji: 'hikōki', en: 'airplane' },
          { jp: '電車', kana: 'でんしゃ', romaji: 'densha', en: 'electric train' },
          { jp: '地下鉄', kana: 'ちかてつ', romaji: 'chikatetsu', en: 'subway' },
          { jp: '新幹線', kana: 'しんかんせん', romaji: 'shinkansen', en: 'Shinkansen bullet train' },
          { jp: '自転車', kana: 'じてんしゃ', romaji: 'jitensha', en: 'bicycle' },
          { jp: '歩いて', kana: 'あるいて', romaji: 'aruite', en: 'on foot (no で!)' },
          { jp: '友だち', kana: 'ともだち', romaji: 'tomodachi', en: 'friend' },
          { jp: '家族', kana: 'かぞく', romaji: 'kazoku', en: 'family' },
          { jp: '一人で', kana: 'ひとりで', romaji: 'hitori de', en: 'alone, by oneself' },
          { jp: 'いつ', kana: 'いつ', romaji: 'itsu', en: 'when' }
        ],
        sentencePatterns: [
          { jp: 'わたしは 京都へ 行きます。', romaji: 'Watashi wa Kyōto e ikimasu.', en: 'I go to Kyoto.' },
          { jp: 'わたしは タクシーで うちへ 帰ります。', romaji: 'Watashi wa takushī de uchi e kaerimasu.', en: 'I go home by taxi.' },
          { jp: 'わたしは 家族と 日本へ 来ました。', romaji: 'Watashi wa kazoku to Nihon e kimashita.', en: 'I came to Japan with my family.' }
        ],
        exampleSentences: [
          {
            q: { jp: 'あした どこへ 行きますか。', romaji: 'Ashita doko e ikimasu ka.', en: 'Where are you going tomorrow?' },
            a: { jp: '奈良へ 行きます。', romaji: 'Nara e ikimasu.', en: 'I am going to Nara.' }
          },
          {
            q: { jp: '何で 東京へ 行きますか。', romaji: 'Nan de Tōkyō e ikimasu ka.', en: 'By what means will you go to Tokyo?' },
            a: { jp: '新幹線で 行きます。', romaji: 'Shinkansen de ikimasu.', en: 'I will go by Shinkansen.' }
          },
          {
            q: { jp: 'いつ 日本へ 来ましたか。', romaji: 'Itsu Nihon e kimashita ka.', en: 'When did you come to Japan?' },
            a: { jp: '3月25日に 来ました。', romaji: 'Sangatsu nijūgonichi ni kimashita.', en: 'I came on March 25.' }
          }
        ],
        conversation: {
          title: 'Does This Train Go to Koshien?',
          setting: 'Santos asks a station attendant at Umeda Station',
          lines: [
            { speaker: 'Santos', speakerJp: 'サントス', jp: 'すみません。甲子園まで いくらですか。', romaji: 'Sumimasen. Kōshien made ikura desu ka.', en: 'Excuse me. How much is it to Koshien?' },
            { speaker: 'Attendant', speakerJp: '駅員', jp: '350円です。', romaji: 'Sanbyaku-gojū-en desu.', en: '350 yen.' },
            { speaker: 'Santos', speakerJp: 'サントス', jp: 'あのう、甲子園へ 行く 電車は どれですか。', romaji: 'Anō, Kōshien e iku densha wa dore desu ka.', en: 'Um, which train goes to Koshien?' },
            { speaker: 'Attendant', speakerJp: '駅員', jp: '5番線です。普通ですよ。', romaji: 'Gobansen desu. Futsū desu yo.', en: 'Track 5. It is a local train.' }
          ]
        },
        grammarNotes: [
          {
            number: '1',
            title: 'Destination へ / Transport で / Companion と',
            explanation: 'Use へ before 行きます・来ます・帰ります. Use で after vehicles (not after 歩いて). Use と for companions (not after 一人で).'
          },
          {
            number: '2',
            title: 'どこも / どこへも + Negative',
            explanation: 'どこ[へ]も + negative means "nowhere / not anywhere": どこへも 行きません.'
          }
        ],
        drillsIntro: 'Practice particles へ, で, と and negative どこへも.',
        exercises: [
          {
            id: 'minna-l5-ex1',
            type: 'multiple-choice',
            drill_label: 'Walking Exception',
            question: 'How do you say "I go to school on foot"?',
            options: [
              '歩いてで 学校へ 行きます。',
              '歩いて 学校へ 行きます。',
              '電車と 学校へ 行きます。',
              '一人でを 行きます。'
            ],
            correct_answer: '1',
            explanation: 'Do not attach で to 歩いて (on foot).'
          },
          {
            id: 'minna-l5-ex2',
            type: 'sentence-build',
            drill_label: 'Destination & Transport',
            question: 'Arrange: "I am going to Kyoto with a friend by train."',
            sentence_tiles: ['友だちと', '電車で', '京都へ', '行きます'],
            correct_answer: '友だちと,電車で,京都へ,行きます',
            explanation: 'Companion と + Transport で + Destination へ + Verb.'
          }
        ]
      }
    ]
  }
];
