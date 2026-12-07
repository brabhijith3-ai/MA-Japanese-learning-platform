/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Module } from '../types';

export const unit4Module: Module = {
  id: 'minna-unit-4',
  number: 4,
  part: 1,
  stage: 'PART 1: UNIT 4 (L17–L21)',
  title: 'Unit 4: ない-Form, Dictionary Form, た-Form & Plain Style (L17–L21)',
  description:
    'Lessons 17 to 21 of Minna no Nihongo I: obligation/prohibition, abilities & hobbies, past experiences, plain casual speech, and quotations/opinions.',
  lessons: [
    {
      id: 'minna-l17',
      lessonNumber: 17,
      part: 1,
      title: 'Lesson 17: ない-Form & Obligation',
      japanese_title: '第17課 どう しましたか',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 165,
      kanji_watermark: '薬',
      content_markdown:
        'Forming the plain negative (ない-form), polite negative requests (Vないで ください), obligation (Vなければ なりません), no need (Vなくても いいです), and deadlines (までに).',
      vocabulary: [
        { jp: '覚えます / 忘れます', kana: 'おぼえます / わすれます', romaji: 'oboemasu / wasuremasu', en: 'memorize / forget' },
        { jp: 'なくします / 払います', kana: 'なくします / はらいます', romaji: 'nakushimasu / haraimasu', en: 'lose / pay' },
        { jp: '返します / 出かけます', kana: 'かえします / でかけます', romaji: 'kaeshimasu / dekakemasu', en: 'return (an item) / go out' },
        { jp: '脱ぎます / 持って行きます', kana: 'ぬぎます / もっていきます', romaji: 'nugimasu / motte ikimasu', en: 'take off [clothes] / bring along' },
        { jp: '心配します / 残業します', kana: 'しんぱいします / ざんぎょうします', romaji: 'shinpai shimasu / zangyō shimasu', en: 'worry / work overtime' },
        { jp: '大切な[な] / 大丈夫[な]', kana: 'たいせつ / だいじょうぶ', romaji: 'taisetsu / daijōbu', en: 'important / all right' },
        { jp: '危ない / 禁煙', kana: 'あぶない / きんえん', romaji: 'abunai / kin’en', en: 'dangerous / no smoking' },
        { jp: '熱 / 病気 / 薬', kana: 'ねつ / びょうき / くすり', romaji: 'netsu / byōki / kusuri', en: 'fever / illness / medicine' },
        { jp: '〜までに', kana: '〜までに', romaji: '~made ni', en: 'by [deadline]' }
      ],
      sentencePatterns: [
        { jp: 'ここで 写真を 撮らないで ください。', romaji: 'Koko de shashin o toranaide kudasai.', en: 'Please do not take photographs here.' },
        { jp: 'パスポートを 見せなければ なりません。', romaji: 'Pasupōto o misenakereba narimasen.', en: 'You must show your passport.' },
        { jp: '日曜日 会社へ 来なくても いいです。', romaji: 'Nichiyōbi kaisha e konakute mo ii desu.', en: 'You do not have to come to the company on Sunday.' }
      ],
      exampleSentences: [
        {
          q: { jp: 'レポートは いつまでに 出さなければ なりませんか。', romaji: 'Repōto wa itsu made ni dasanakereba narimasen ka.', en: 'By when must the report be submitted?' },
          a: { jp: '金曜日までに 出して ください。', romaji: 'Kinyōbi made ni dashite kudasai.', en: 'Please submit it by Friday.' }
        }
      ],
      conversation: {
        title: "What's Wrong? (どう しましたか)",
        setting: 'Mr. Matsumoto visits a doctor for a sore throat and fever',
        lines: [
          { speaker: 'Doctor', speakerJp: '医者', jp: 'どう しましたか。', romaji: 'Dō shimashita ka.', en: 'What seems to be the trouble?' },
          { speaker: 'Matsumoto', speakerJp: '松本', jp: 'きのうから のどが 痛くて、熱も 少し あります。', romaji: 'Kinō kara nodo ga itakute, netsu mo sukoshi arimasu.', en: 'My throat has hurt since yesterday, and I also have a slight fever.' },
          { speaker: 'Doctor', speakerJp: '医者', jp: 'かぜですね。2, 3日 おふろに 入らないで ください。', romaji: 'Kaze desu ne. Ni-sannichi ofuro ni hairanaide kudasai.', en: "It's a cold. Please don't take a bath for two or three days." }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'ない-Form Rules',
          explanation: 'Group II drops ます + ない. Group III: します → しない, 来ます → こない. Group I shifts the -i syllable before ます to its -a counterpart (書きます → 書かない; -い becomes -わ: 買います → 買わない).'
        },
        {
          number: '2',
          title: '〜なければ なりません vs 〜なくても いいです',
          explanation: 'Vない drop い + ければなりません means "must". Vない drop い + くてもいいです means "do not need to".'
        }
      ],
      drillsIntro: 'Drill ない-form conjugation, obligation, and deadlines.',
      exercises: [
        {
          id: 'minna-l17-ex1',
          type: 'multiple-choice',
          drill_label: 'ない-Form Rule',
          question: 'What is the ない-form of 買います (buy)?',
          options: ['かいない', 'かわない', 'かうない', 'かさない'],
          correct_answer: '1',
          explanation: 'Stems ending in い change to わ before ない: かわない.'
        },
        {
          id: 'minna-l17-ex2',
          type: 'multiple-choice',
          drill_label: 'Absence of Obligation',
          question: 'Translate: "You do not have to pay."',
          options: [
            '払わなければなりません',
            '払わないでください',
            '払わなくてもいいです',
            '払ってはいけません'
          ],
          correct_answer: '2',
          explanation: 'Vなくても いいです expresses "don’t have to".'
        }
      ]
    },
    {
      id: 'minna-l18',
      lessonNumber: 18,
      part: 1,
      title: 'Lesson 18: Dictionary Form, Ability & Hobbies',
      japanese_title: '第18課 趣味は 何ですか',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 165,
      kanji_watermark: '音',
      content_markdown:
        'Dictionary form (辞書形) of verbs, ability (N / Vdic ことが できます), stating hobbies (趣味は Vdic ことです), and "before doing" (Vdic / N の まえに).',
      vocabulary: [
        { jp: 'できます / 洗います', kana: 'できます / あらいます', romaji: 'dekimasu / araimasu', en: 'be able to, can / wash' },
        { jp: '弾きます / 歌います', kana: 'ひきます / うたいます', romaji: 'hikimasu / utaimasu', en: 'play [string/piano] / sing' },
        { jp: '集めます / 捨てます', kana: 'あつめます / すてます', romaji: 'atsumemasu / sutemasu', en: 'collect / throw away' },
        { jp: '運転します / 予約します', kana: 'うんてんします / よやくします', romaji: 'unten shimasu / yoyaku shimasu', en: 'drive / reserve' },
        { jp: 'ピアノ / メートル / 現金', kana: 'ぴあの / めーとる / げんきん', romaji: 'piano / mētoru / genkin', en: 'piano / meter / cash' },
        { jp: '趣味 / 日記 / お祈り', kana: 'しゅみ / にっき / おいのり', romaji: 'shumi / nikki / oinori', en: 'hobby / diary / prayer' },
        { jp: 'なかなか / ぜひ', kana: 'なかなか / ぜひ', romaji: 'nakanaka / zehi', en: 'not easily (+ neg) / by all means' }
      ],
      sentencePatterns: [
        { jp: 'ミラーさんは 漢字を 読む ことが できます。', romaji: 'Mirā-san wa kanji o yomu koto ga dekimasu.', en: 'Mr. Miller can read Kanji.' },
        { jp: 'わたしの 趣味は 写真を 撮る ことです。', romaji: 'Watashi no shumi wa shashin o toru koto desu.', en: 'My hobby is taking photographs.' },
        { jp: '寝る まえに、日記を 書きます。', romaji: 'Neru mae ni, nikki o kakimasu.', en: 'Before going to bed, I write in my diary.' }
      ],
      exampleSentences: [
        {
          q: { jp: 'どのくらい 泳ぐ ことが できますか。', romaji: 'Donokurai oyogu koto ga dekimasu ka.', en: 'How far can you swim?' },
          a: { jp: '100メートル ぐらい 泳ぐ ことが できます。', romaji: 'Hyaku-mētoru gurai oyogu koto ga dekimasu.', en: 'I can swim about 100 meters.' }
        }
      ],
      conversation: {
        title: 'What Is Your Hobby?',
        setting: 'Yamada and Santos chat about hobbies in the breakroom',
        lines: [
          { speaker: 'Yamada', speakerJp: '山田', jp: 'サントスさんの 趣味は 何ですか。', romaji: 'Santosu-san no shumi wa nan desu ka.', en: 'What is your hobby, Mr. Santos?' },
          { speaker: 'Santos', speakerJp: 'サントス', jp: '写真です。', romaji: 'Shashin desu.', en: 'Photography.' },
          { speaker: 'Yamada', speakerJp: '山田', jp: 'どんな 写真を 撮りますか。', romaji: 'Donna shashin o torimasu ka.', en: 'What kind of photos do you take?' },
          { speaker: 'Santos', speakerJp: 'サントス', jp: '動物の 写真です。とくに 馬が 好きです。', romaji: 'Dōbutsu no shashin desu. Tokuni uma ga suki desu.', en: 'Photos of animals. I especially like horses.' }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'Dictionary Form Rules',
          explanation: 'Group II drops ます + る (食べる). Group III: します → する, 来ます → くる. Group I shifts the -i sound before ます to its -u sound (書きます → 書く).'
        },
        {
          number: '2',
          title: 'Vdic + こと (Nominalizer)',
          explanation: 'Adding こと turns a dictionary-form verb phrase into a noun phrase usable with です or が できます.'
        }
      ],
      drillsIntro: 'Test dictionary form conversions, ability, and まえに.',
      exercises: [
        {
          id: 'minna-l18-ex1',
          type: 'multiple-choice',
          drill_label: 'Dictionary Form',
          question: 'What is the dictionary form of 泳ぎます (swim)?',
          options: ['およぐ', 'およく', 'およぎる', 'およぶ'],
          correct_answer: '0',
          explanation: 'ぎ (-gi) shifts to ぐ (-gu): およぐ.'
        },
        {
          id: 'minna-l18-ex2',
          type: 'sentence-build',
          drill_label: 'Ability Pattern',
          question: 'Build: "I can drive a car."',
          sentence_tiles: ['車を', '運転する', 'ことが', 'できます'],
          correct_answer: '車を,運転する,ことが,できます',
          explanation: 'Vdic + ことが できます.'
        }
      ]
    },
    {
      id: 'minna-l19',
      lessonNumber: 19,
      part: 1,
      title: 'Lesson 19: た-Form, Experience & Change',
      japanese_title: '第19課 ダイエットは あしたから',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 165,
      kanji_watermark: '旅',
      content_markdown:
        'Forming the plain past (た-form), expressing past life experience (Vた ことが あります), listing representative activities (Vたり、Vたり します), and describing change (〜くなります / 〜に なります).',
      vocabulary: [
        { jp: '登ります / 泊まります', kana: 'のぼります / とまります', romaji: 'noborimasu / tomarimasu', en: 'climb [a mountain] / stay [at a hotel]' },
        { jp: '掃除します / 洗濯します', kana: 'そうじします / せんたくします', romaji: 'sōji shimasu / sentaku shimasu', en: 'clean / do laundry' },
        { jp: '練習します / なります', kana: 'れんしゅうします / なります', romaji: 'renshū shimasu / narimasu', en: 'practice / become' },
        { jp: '眠い / 強い / 弱い', kana: 'ねむい / つよい / よわい', romaji: 'nemui / tsuyoi / yowai', en: 'sleepy / strong / weak' },
        { jp: '調子 / ゴルフ / 相撲', kana: 'ちょうし / ごるふ / すもう', romaji: 'chōshi / gorufu / sumō', en: 'condition / golf / sumo' },
        { jp: '一度 / 一度も', kana: 'いちど / いちども', romaji: 'ichido / ichido mo', en: 'once / not even once (+ neg)' },
        { jp: 'だんだん / もうすぐ', kana: 'だんだん / もうすぐ', romaji: 'dandan / mō sugu', en: 'gradually / soon' }
      ],
      sentencePatterns: [
        { jp: 'わたしは 相撲を 見た ことが あります。', romaji: 'Watashi wa sumō o mita koto ga arimasu.', en: 'I have watched sumo before.' },
        { jp: '日曜日は テニスを したり、映画を 見たり します。', romaji: 'Nichiyōbi wa tenisu o shitari, eiga o mitari shimasu.', en: 'On Sundays I do things like play tennis and watch movies.' },
        { jp: 'これから だんだん 暖かく なります。', romaji: 'Kore kara dandan atatakaku narimasu.', en: 'It will gradually get warmer from now on.' }
      ],
      exampleSentences: [
        {
          q: { jp: '北海道へ 行った ことが ありますか。', romaji: 'Hokkaidō e itta koto ga arimasu ka.', en: 'Have you ever been to Hokkaido?' },
          a: { jp: 'いいえ、一度も ありません。', romaji: 'Iie, ichido mo arimasen.', en: 'No, not even once.' }
        }
      ],
      conversation: {
        title: "My Diet Starts Tomorrow!",
        setting: 'Matsumoto catches Kimura dieting — almost',
        lines: [
          { speaker: 'Matsumoto', speakerJp: '松本', jp: '木村さん、顔色が いいですね。最近 調子が いいんですか。', romaji: 'Kimura-san, kaoiro ga ii desu ne. Saikin chōshi ga ii n desu ka.', en: 'Ms. Kimura, you look healthy. Are you feeling good lately?' },
          { speaker: 'Kimura', speakerJp: '木村', jp: 'ええ。毎日 体操を したり、歩いたり して いますから。', romaji: 'Ee. Mainichi taisō o shitari, aruitari shite imasu kara.', en: 'Yes, because every day I exercise and walk.' },
          { speaker: 'Matsumoto', speakerJp: '松本', jp: 'あ、ケーキ、食べませんか。', romaji: 'A, kēki, tabemasen ka.', en: 'Oh, would you like some cake?' },
          { speaker: 'Kimura', speakerJp: '木村', jp: 'いただきます！ダイエットは また あしたから します。', romaji: 'Itadakimasu! Daietto wa mata ashita kara shimasu.', en: 'Yes, please! My diet starts again tomorrow.' }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'た-Form Mirrors て-Form',
          explanation: 'Simply replace て/で of the て-form with た/だ: 飲んで → 飲んだ, 書いて → 書いた, 食べて → 食べた.'
        },
        {
          number: '2',
          title: 'Change with なります',
          explanation: 'い-adj drops い + く なります (寒く なります). な-adj / Noun adds に なります (元気 に なります / 医者 に なります).'
        }
      ],
      drillsIntro: 'Drill た-form experience, 〜たり〜たり, and 〜なります.',
      exercises: [
        {
          id: 'minna-l19-ex1',
          type: 'multiple-choice',
          drill_label: 'Past Experience',
          question: 'Select the natural translation of "Have you ever climbed Mt. Fuji?":',
          options: [
            '富士山に 登る ことが できますか。',
            '富士山に 登った ことが ありますか。',
            '富士山に 登って いますか。',
            '富士山に 登りたいですか。'
          ],
          correct_answer: '1',
          explanation: 'Vた ことが あります asks about past life experience.'
        },
        {
          id: 'minna-l19-ex2',
          type: 'multiple-choice',
          drill_label: 'Change Expression',
          question: 'Complete: 「息子は 来年 大学生___ なります。」',
          options: ['く', 'に', 'が', 'を'],
          correct_answer: '1',
          explanation: 'Nouns and な-adjectives take に before なります.'
        }
      ]
    },
    {
      id: 'minna-l20',
      lessonNumber: 20,
      part: 1,
      title: 'Lesson 20: Plain Style (Casual Speech)',
      japanese_title: '第20課 夏休みは どう するの',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 170,
      kanji_watermark: '話',
      content_markdown:
        'Transitioning from Polite Style (丁寧体) to Plain Style (普通体) across verbs, い-adjectives, な-adjectives, and nouns; conversational omission and questions in casual Japanese.',
      vocabulary: [
        { jp: '要ります / 調べます', kana: 'いります / しらべます', romaji: 'irimasu / shirabemasu', en: 'need [something が] / check, investigate' },
        { jp: '直します / 修理します', kana: 'なおします / しゅうりします', romaji: 'naoshimasu / shūri shimasu', en: 'correct, fix / repair' },
        { jp: 'ぼく / きみ', kana: 'ぼく / きみ', romaji: 'boku / kimi', en: 'I (male casual) / you (casual)' },
        { jp: 'うん / ううん', kana: 'うん / ううん', romaji: 'un / uun', en: 'yeah / nah, no' },
        { jp: 'サラリーマン / ことば', kana: 'さらりーまん / ことば', romaji: 'sararīman / kotoba', en: 'office worker / word, language' },
        { jp: '物価 / 着物 / ビザ', kana: 'ぶっか / きもの / びざ', romaji: 'bukka / kimono / biza', en: 'prices / kimono / visa' },
        { jp: '〜けど', kana: '〜けど', romaji: '~kedo', en: 'but (casual form of が)' }
      ],
      sentencePatterns: [
        { jp: 'サントスさんは パーティーに 来ない。', romaji: 'Santosu-san wa pātī ni konai.', en: 'Santos is not coming to the party.' },
        { jp: '東京は 人が 多い。', romaji: 'Tōkyō wa hito ga ōi.', en: 'Tokyo has many people.' },
        { jp: '日本は 物価が 高いけど、きれいだ。', romaji: 'Nihon wa bukka ga takai kedo, kirei da.', en: 'Prices in Japan are high, but it is clean.' },
        { jp: 'あした 暇？ — うん、暇だよ。', romaji: 'Ashita hima? — Un, hima da yo.', en: 'Free tomorrow? — Yeah, I am free.' }
      ],
      exampleSentences: [
        {
          q: { jp: 'コーヒー、飲む？', romaji: 'Kōhī, nomu?', en: 'Want some coffee?' },
          a: { jp: 'うん、飲む。', romaji: 'Un, nomu.', en: 'Yeah, I’ll have some.' }
        },
        {
          q: { jp: 'きょうは 暑かった？', romaji: 'Kyō wa atsukatta?', en: 'Was it hot today?' },
          a: { jp: 'ううん、あまり 暑くなかった。', romaji: 'Uun, amari atsukunakatta.', en: 'No, it wasn’t very hot.' }
        }
      ],
      conversation: {
        title: 'Are You Going Back Home This Summer?',
        setting: 'Kenji and Taka chat casually on campus',
        lines: [
          { speaker: 'Kenji', speakerJp: '健司', jp: 'たかさん、夏休みは 国へ 帰るの？', romaji: 'Taka-san, natsuyasumi wa kuni e kaeru no?', en: 'Taka, are you going back home for summer vacation?' },
          { speaker: 'Taka', speakerJp: 'タカ', jp: 'ううん、帰らない。ビザを 延長しなきゃ。', romaji: 'Uun, kaeranai. Biza o enchō shinakya.', en: 'Nah, not going back. I need to extend my visa.' }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'Plain Forms Summary',
          explanation: 'Verbs: Vdic / Vない / Vた / Vなかった. い-adj: drop です. な-adj & Nouns: replace です with だ, じゃありません with じゃない, でした with だった, じゃありませんでした with じゃなかった.'
        },
        {
          number: '2',
          title: 'Casual Questions',
          explanation: 'Drop か and use rising intonation (行く？ / 食べた？). For nouns and な-adjectives, omit だ in questions (元気？).'
        }
      ],
      drillsIntro: 'Practice converting polite speech into plain casual style.',
      exercises: [
        {
          id: 'minna-l20-ex1',
          type: 'multiple-choice',
          drill_label: 'Plain Conversion',
          question: 'What is the plain past negative of 学生じゃ ありませんでした?',
          options: ['学生だ', '学生じゃない', '学生じゃなかった', '学生だった'],
          correct_answer: '2',
          explanation: 'じゃ ありませんでした → じゃ なかった.'
        },
        {
          id: 'minna-l20-ex2',
          type: 'multiple-choice',
          drill_label: 'Casual Response',
          question: 'Choose the natural casual question: "Are you free?"',
          options: ['ひまだか？', 'ひま？', 'ひまですか？', 'ひまない？'],
          correct_answer: '1',
          explanation: 'Plain questions drop both だ and か, rising in tone: ひま？'
        }
      ]
    },
    {
      id: 'minna-l21',
      lessonNumber: 21,
      part: 1,
      title: 'Lesson 21: Opinions & Quotations',
      japanese_title: '第21課 わたしは こう 思います',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 170,
      kanji_watermark: '思',
      content_markdown:
        'Stating opinions with Plain + と思います, quoting statements with と 言いました, seeking agreement with Plain + でしょう？, and marking event venues with で.',
      vocabulary: [
        { jp: '思います / 言います', kana: 'おもいます / いいます', romaji: 'omoimasu / iimasu', en: 'think / say' },
        { jp: '足ります / 勝ちます / 負けます', kana: 'たります / かちます / まけます', romaji: 'tarimasu / kachimasu / makemasu', en: 'be enough / win / lose' },
        { jp: 'あります（お祭り）', kana: 'あります', romaji: 'arimasu', en: 'be held, take place [event]' },
        { jp: '役に 立ちます', kana: 'やくに たちます', romaji: 'yaku ni tachimasu', en: 'be useful' },
        { jp: 'むだ[な] / 不便[な]', kana: 'むだ / ふべん', romaji: 'muda / fuben', en: 'wasteful / inconvenient' },
        { jp: '同じ / すごい', kana: 'おなじ / すごい', romaji: 'onaji / sugoi', en: 'same / amazing' },
        { jp: '首相 / 大統領 / 政治', kana: 'しゅしょう / だいとうりょう / せいじ', romaji: 'shushō / daitōryō / seiji', en: 'prime minister / president / politics' },
        { jp: '意見 / ニュース / 経験', kana: 'いけん / にゅーす / けいけん', romaji: 'iken / nyūsu / keiken', en: 'opinion / news / experience' }
      ],
      sentencePatterns: [
        { jp: 'あしたは 雨が 降ると 思います。', romaji: 'Ashita wa ame ga furu to omoimasu.', en: 'I think it will rain tomorrow.' },
        { jp: 'ミラーさんは 来週 東京へ 出張すると 言いました。', romaji: 'Mirā-san wa raishū Tōkyō e shutchō suru to iimashita.', en: 'Mr. Miller said he will go on a business trip to Tokyo next week.' },
        { jp: 'あした パーティーに 行くでしょう？', romaji: 'Ashita pātī ni iku deshō?', en: 'You are going to the party tomorrow, aren’t you?' },
        { jp: '大阪城公園で コンサートが あります。', romaji: 'Ōsakajō-kōen de konsāto ga arimasu.', en: 'A concert will be held at Osaka Castle Park.' }
      ],
      exampleSentences: [
        {
          q: { jp: '日本に ついて どう 思いますか。', romaji: 'Nihon ni tsuite dō omoimasu ka.', en: 'What do you think about Japan?' },
          a: { jp: '物価が 高いと 思います。', romaji: 'Bukka ga takai to omoimasu.', en: 'I think prices are high.' }
        }
      ],
      conversation: {
        title: 'I Think So Too',
        setting: 'Students discuss modern conveniences in class',
        lines: [
          { speaker: 'Santos', speakerJp: 'サントス', jp: 'このごろ 日本語が だんだん 上手に なったでしょう？', romaji: 'Konogoro Nihongo ga dandan jōzu ni natta deshō?', en: 'My Japanese has gradually gotten better lately, hasn’t it?' },
          { speaker: 'Teacher', speakerJp: '先生', jp: 'ええ、わたしも そう 思います。', romaji: 'Ee, watashi mo sō omoimasu.', en: 'Yes, I think so too.' }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'Plain Clause + と 思います / 言いました',
          explanation: 'Always use the Plain Form (including だ after な-adjectives and nouns!) before と 思います or と 言いました: 便利だと 思います.'
        },
        {
          number: '2',
          title: 'Negative Opinion Placement',
          explanation: 'Put the negative inside the quoted clause rather than negating 思います: 雨が 降らないと 思います ("I don’t think it will rain").'
        }
      ],
      drillsIntro: 'Practice plain clauses before と 思います / と 言いました.',
      exercises: [
        {
          id: 'minna-l21-ex1',
          type: 'multiple-choice',
          drill_label: 'Plain Before Quote',
          question: 'Complete: 「彼は 親切___ 思います。」',
          options: ['と', 'だと', 'ですと', 'なと'],
          correct_answer: '1',
          explanation: 'な-adjectives and nouns require だ before と: 親切だと 思います.'
        },
        {
          id: 'minna-l21-ex2',
          type: 'multiple-choice',
          drill_label: 'Event Location Particle',
          question: 'Complete: 「きょう 学校___ 会議が あります。」',
          options: ['に', 'で', 'を', 'へ'],
          correct_answer: '1',
          explanation: 'Events taking place at a venue use で + あります.'
        }
      ]
    }
  ]
};
