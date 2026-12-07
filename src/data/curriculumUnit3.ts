/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Module } from '../types';

export const unit3Module: Module = {
  id: 'minna-unit-3',
  number: 3,
  part: 1,
  stage: 'PART 1: UNIT 3 (L11–L16)',
  title: 'Unit 3: Counters, Comparisons, Desires & て-Form Mastery (L11–L16)',
  description:
    'Lessons 11 to 16 of Minna no Nihongo I: counters, comparisons, expressing desire (〜たい), Verb Groups & て-form requests, permissions, and connecting clauses.',
  lessons: [
    {
      id: 'minna-l11',
      lessonNumber: 11,
      part: 1,
      title: 'Lesson 11: Counting Items, People & Duration',
      japanese_title: '第11課 いくつ ありますか',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 155,
      kanji_watermark: '枚',
      content_markdown:
        'Counting objects (ひとつ〜とお), people (ひとり・ふたり・〜にん), flat/machinery counters (〜枚・〜台), frequency (〜回), and duration with どのくらい.',
      vocabulary: [
        { jp: 'ひとつ・ふたつ・みっつ', kana: 'ひとつ・ふたつ・みっつ', romaji: 'hitotsu, futatsu, mittsu', en: 'one, two, three (general items)' },
        { jp: 'よっつ・いつつ・むっつ', kana: 'よっつ・いつつ・むっつ', romaji: 'yottsu, itsutsu, muttsu', en: 'four, five, six (general items)' },
        { jp: 'ななつ・やっつ・ここのつ・とお', kana: 'ななつ・やっつ・ここのつ・とお', romaji: 'nanatsu, yattsu, kokonotsu, tō', en: 'seven, eight, nine, ten' },
        { jp: 'いくつ', kana: 'いくつ', romaji: 'ikutsu', en: 'how many' },
        { jp: '一人 / 二人 / 〜人', kana: 'ひとり / ふたり / 〜にん', romaji: 'hitori / futari / -nin', en: '1 person / 2 people / ~ people' },
        { jp: '〜台 / 〜枚 / 〜回', kana: '〜だい / 〜まい / 〜かい', romaji: '-dai / -mai / -kai', en: 'machines / flat objects / times' },
        { jp: 'りんご / みかん', kana: 'りんご / みかん', romaji: 'ringo / mikan', en: 'apple / mandarin orange' },
        { jp: '切手 / はがき / 封筒', kana: 'きって / はがき / ふうとう', romaji: 'kitte / hagaki / fūtō', en: 'postage stamp / postcard / envelope' },
        { jp: '船便 / 航空便', kana: 'ふなびん / こうくうびん', romaji: 'funabin / kōkūbin', en: 'surface mail / airmail' },
        { jp: 'どのくらい', kana: 'どのくらい', romaji: 'donokurai', en: 'how long (time) / how much' }
      ],
      sentencePatterns: [
        { jp: '会議室に テーブルが 7つ あります。', romaji: 'Kaigishitsu ni tēburu ga nanatsu arimasu.', en: 'There are 7 tables in the conference room.' },
        { jp: 'わたしは 日本に 1年 います。', romaji: 'Watashi wa Nihon ni ichinen imasu.', en: 'I am in Japan for one year.' },
        { jp: '1か月に 2回 映画を 見ます。', romaji: 'Ikkagetsu ni nikai eiga o mimasu.', en: 'I watch movies twice a month.' }
      ],
      exampleSentences: [
        {
          q: { jp: '80円の 切手を 5枚 ください。', romaji: 'Hachijū-en no kitte o gomai kudasai.', en: 'Please give me five 80-yen stamps.' },
          a: { jp: 'はい、400円です。', romaji: 'Hai, yonhyaku-en desu.', en: 'Certainly, that is 400 yen.' }
        }
      ],
      conversation: {
        title: 'Please Send This by Airmail',
        setting: 'Watt sends a parcel at the post office',
        lines: [
          { speaker: 'Watt', speakerJp: 'ワット', jp: 'すみません、これを 航空便で お願いします。オーストラリアまで いくらですか。', romaji: 'Sumimasen, kore o kōkūbin de onegaishimasu. Ōsutoraria made ikura desu ka.', en: 'Excuse me, please send this by airmail. How much is it to Australia?' },
          { speaker: 'Clerk', speakerJp: '局員', jp: '500円です。1週間ぐらい かかります。', romaji: 'Gohyaku-en desu. Isshūkan gurai kakarimasu.', en: 'It is 500 yen. It takes about one week.' }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'Position of Quantifiers',
          explanation: 'Quantifiers generally appear right before the verb without any particle: りんごを 4つ 買いました.'
        },
        {
          number: '2',
          title: 'Frequency: Period に Frequency',
          explanation: 'Use に after a time period to express frequency (1週間に 2回 = twice a week).'
        }
      ],
      drillsIntro: 'Test counters, duration phrases, and frequency expressions.',
      exercises: [
        {
          id: 'minna-l11-ex1',
          type: 'multiple-choice',
          drill_label: 'Counter Selection',
          question: 'Which counter is used for paper, postcards, and tickets?',
          options: ['〜台', '〜枚', '〜人', '〜回'],
          correct_answer: '1',
          explanation: '〜枚 (-mai) counts thin, flat objects.'
        },
        {
          id: 'minna-l11-ex2',
          type: 'fill-blank',
          drill_label: 'People Counter',
          question: 'Type the Romaji for "two people" (二人):',
          correct_answer: 'futari',
          kana_hint: 'fu-ta-ri',
          explanation: '1 person = hitori, 2 people = futari.'
        }
      ]
    },
    {
      id: 'minna-l12',
      lessonNumber: 12,
      part: 1,
      title: 'Lesson 12: Past Adjectives & Comparisons',
      japanese_title: '第12課 どちらが 好きですか',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 155,
      kanji_watermark: '比',
      content_markdown:
        'Past tense of nouns and adjectives (〜でした / 〜かったです), comparing two items (より / どちらが〜のほうが), and superlatives with いちばん.',
      vocabulary: [
        { jp: '簡単[な]', kana: 'かんたん', romaji: 'kantan', en: 'easy, simple' },
        { jp: '近い / 遠い', kana: 'ちかい / とおい', romaji: 'chikai / tōi', en: 'near / far' },
        { jp: '速い / 遅い', kana: 'はやい / おそい', romaji: 'hayai / osoi', en: 'fast, early / slow, late' },
        { jp: '多い / 少ない', kana: 'おおい / すくない', romaji: 'ōi / sukunai', en: 'many / few' },
        { jp: '暖かい / 涼しい', kana: 'あたたかい / すずしい', romaji: 'atatakai / suzushii', en: 'warm / cool' },
        { jp: '天気 / 雨 / 雪', kana: 'てんき / あめ / ゆき', romaji: 'tenki / ame / yuki', en: 'weather / rain / snow' },
        { jp: '季節 / 春 / 夏 / 秋 / 冬', kana: 'きせつ / はる / なつ / あき / ふゆ', romaji: 'kisetsu / haru / natsu / aki / fuyu', en: 'season / spring / summer / autumn / winter' },
        { jp: 'ずっと / いちばん', kana: 'ずっと / いちばん', romaji: 'zutto / ichiban', en: 'by far / the most (#1)' }
      ],
      sentencePatterns: [
        { jp: 'きのうは 雨でした。', romaji: 'Kinō wa ame deshita.', en: 'It rained yesterday.' },
        { jp: 'きのうは 寒かったです。', romaji: 'Kinō wa samukatta desu.', en: 'It was cold yesterday.' },
        { jp: '北海道は 九州より 大きいです。', romaji: 'Hokkaidō wa Kyūshū yori ōkii desu.', en: 'Hokkaido is larger than Kyushu.' },
        { jp: '1年で 夏が いちばん 好きです。', romaji: 'Ichinen de natsu ga ichiban suki desu.', en: 'I like summer the best in the year.' }
      ],
      exampleSentences: [
        {
          q: { jp: 'サッカーと 野球と どちらが おもしろいですか。', romaji: 'Sakkā to yakyū to dochira ga omoshiroi desu ka.', en: 'Between soccer and baseball, which is more interesting?' },
          a: { jp: 'サッカーの ほうが おもしろいです。', romaji: 'Sakkā no hō ga omoshiroi desu.', en: 'Soccer is more interesting.' }
        }
      ],
      conversation: {
        title: 'How Was the Gion Festival?',
        setting: 'Miller tells Kimura about Kyoto’s Gion Festival',
        lines: [
          { speaker: 'Kimura', speakerJp: '木村', jp: 'ただいま。祇園祭は どうでしたか。', romaji: 'Tadaima. Gion-matsuri wa dō deshita ka.', en: "I'm back. How was the Gion Festival?" },
          { speaker: 'Miller', speakerJp: 'ミラー', jp: 'とても きれいでした。でも、人が 多かったです。', romaji: 'Totemo kirei deshita. Demo, hito ga ōkatta desu.', en: 'It was very beautiful. However, there were many people.' }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'Past Tense of い-Adjectives',
          explanation: 'Drop い and add かったです (寒い → 寒かったです; いい → よかったです). Past negative is 〜くなかったです.'
        },
        {
          number: '2',
          title: 'Comparing Two Options',
          explanation: 'Ask with Aと Bと どちらが Adjですか and answer with A/B のほうが Adjです.'
        }
      ],
      drillsIntro: 'Drill past adjectives and comparison sentences.',
      exercises: [
        {
          id: 'minna-l12-ex1',
          type: 'multiple-choice',
          drill_label: 'Pastい-Adj',
          question: 'How do you say "Yesterday was hot" (あつい → past)?',
          options: ['あついで した', 'あつかったです', 'あつくないです', 'あつかったじゃありません'],
          correct_answer: '1',
          explanation: 'い-adjectives drop い and add かったです.'
        },
        {
          id: 'minna-l12-ex2',
          type: 'sentence-build',
          drill_label: 'Comparison',
          question: 'Build: "Shinkansen is faster than airplane."',
          sentence_tiles: ['新幹線は', '飛行機より', '速いです'],
          correct_answer: '新幹線は,飛行機より,速いです',
          explanation: 'Aは Bより Adjです means "A is more Adj than B."'
        }
      ]
    },
    {
      id: 'minna-l13',
      lessonNumber: 13,
      part: 1,
      title: 'Lesson 13: Desires & Purpose of Movement',
      japanese_title: '第13課 日本料理が 食べたいです',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 155,
      kanji_watermark: '欲',
      content_markdown:
        'Expressing wanting things (N が ほしいです), wanting to do actions (Vます-stem + たいです), and purpose of going/coming/returning (Vます-stem / N に 行きます).',
      vocabulary: [
        { jp: '遊びます / 泳ぎます', kana: 'あそびます / およぎます', romaji: 'asobimasu / oyogimasu', en: 'play, enjoy oneself / swim' },
        { jp: '迎えます / 疲れます', kana: 'むかえます / つかれます', romaji: 'mukaemasu / tsukaremasu', en: 'meet, welcome / get tired' },
        { jp: '結婚します / 買い物します', kana: 'けっこんします / かいものします', romaji: 'kekkon shimasu / kaimono shimasu', en: 'marry / go shopping' },
        { jp: '食事します / 散歩します', kana: 'しょくじします / さんぽします', romaji: 'shokuji shimasu / sanpo shimasu', en: 'have a meal / take a walk' },
        { jp: 'ほしい', kana: 'ほしい', romaji: 'hoshii', en: 'want (something)' },
        { jp: '広い / 狭い', kana: 'ひろい / せまい', romaji: 'hiroi / semai', en: 'spacious / narrow' },
        { jp: 'おなかが すきました / いっぱいです', kana: 'おなかが すきました / いっぱいです', romaji: 'onaka ga sukimashita / ippai desu', en: 'hungry / full' },
        { jp: 'のどが 渇きました', kana: 'のどが かわきました', romaji: 'nodo ga kawakimashita', en: 'thirsty' }
      ],
      sentencePatterns: [
        { jp: 'わたしは 新しい 車が ほしいです。', romaji: 'Watashi wa atarashii kuruma ga hoshii desu.', en: 'I want a new car.' },
        { jp: 'わたしは てんぷらを 食べたいです。', romaji: 'Watashi wa tenpura o tabetai desu.', en: 'I want to eat tempura.' },
        { jp: 'わたしは 神戸へ 買い物に 行きます。', romaji: 'Watashi wa Kōbe e kaimono ni ikimasu.', en: 'I am going to Kobe to shop.' }
      ],
      exampleSentences: [
        {
          q: { jp: '夏休みは どこか へ行きたいですか。', romaji: 'Natsuyasumi wa dokoka e ikitai desu ka.', en: 'Do you want to go somewhere for summer vacation?' },
          a: { jp: 'はい、沖縄へ 行きたいです。', romaji: 'Hai, Okinawa e ikitai desu.', en: 'Yes, I want to go to Okinawa.' }
        }
      ],
      conversation: {
        title: 'Separate Bills, Please (別々に お願いします)',
        setting: 'Yamada and Miller order lunch at a restaurant',
        lines: [
          { speaker: 'Yamada', speakerJp: '山田', jp: 'きょうは 暑いですね。何に しますか。', romaji: 'Kyō wa atsui desu ne. Nan ni shimasu ka.', en: "It's hot today, isn't it? What will you have?" },
          { speaker: 'Miller', speakerJp: 'ミラー', jp: 'わたしは 定食に します。', romaji: 'Watashi wa teishoku ni shimasu.', en: "I'll have the set meal." },
          { speaker: 'Waiter', speakerJp: '店員', jp: 'お会計は ごいっしょですか。', romaji: 'Okaikei wa goissho desu ka.', en: 'Is the bill together?' },
          { speaker: 'Yamada', speakerJp: '山田', jp: 'いいえ、別々に お願いします。', romaji: 'Iie, betsubetsu ni onegaishimasu.', en: 'No, separate please.' }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'N が ほしいです vs Vます-stem + たいです',
          explanation: 'ほしい takes が and conjugates like an い-adjective. V-たい also conjugates like an い-adjective (食べたくないです).'
        },
        {
          number: '2',
          title: 'Purpose Particle に',
          explanation: 'Attach に to a Vます-stem (見に行きます) or action noun (買い物に行きます) before 行きます・来ます・帰ります.'
        }
      ],
      drillsIntro: 'Practice ほしい, 〜たい, and purpose clauses.',
      exercises: [
        {
          id: 'minna-l13-ex1',
          type: 'multiple-choice',
          drill_label: 'Desire Conjugation',
          question: 'How do you say "I want to drink water"?',
          options: ['水を 飲みたいです', '水が ほしいです', '水を 飲みますたい', '水を 飲んでたいです'],
          correct_answer: '0',
          explanation: 'Replace ます with たいです: 飲みます → 飲みたいです.'
        },
        {
          id: 'minna-l13-ex2',
          type: 'sentence-build',
          drill_label: 'Purpose of Trip',
          question: 'Arrange: "I am going to Kyoto to see cherry blossoms."',
          sentence_tiles: ['京都へ', '桜を', '見に', '行きます'],
          correct_answer: '京都へ,桜を,見に,行きます',
          explanation: 'Place へ + Object を + Vます-stem + に + 行きます.'
        }
      ]
    },
    {
      id: 'minna-l14',
      lessonNumber: 14,
      part: 1,
      title: 'Lesson 14: Verb Groups & て-Form Requests',
      japanese_title: '第14課 みどり町まで お願いします',
      type: 'explanation',
      estimated_minutes: 30,
      xp_reward: 170,
      kanji_watermark: '書',
      content_markdown:
        'Essential verb classification (Group I, II, III), building the て-form, polite requests (Vて ください), ongoing actions (Vて います), and offering help (Vましょうか).',
      vocabulary: [
        { jp: 'つけます / 消します', kana: 'つけます / けします', romaji: 'tsukemasu / keshimasu', en: 'turn on / turn off' },
        { jp: '開けます / 閉めます', kana: 'あけます / しめます', romaji: 'akemasu / shimemasu', en: 'open / close' },
        { jp: '急ぎます / 待ちます', kana: 'いそぎます / まちます', romaji: 'isogimasu / machimasu', en: 'hurry / wait' },
        { jp: '止めます / 曲がります', kana: 'とめます / まがります', romaji: 'tomete / magarimasu', en: 'stop, park / turn' },
        { jp: '持ちます / 取ります', kana: 'もちます / とります', romaji: 'mochimasu / torimasu', en: 'hold / pass, take' },
        { jp: '手伝います / 呼びます', kana: 'てつだいます / よびます', romaji: 'tetsudaimasu / yobimasu', en: 'help / call' },
        { jp: '話します / 見せます', kana: 'はなします / みせます', romaji: 'hanashimasu / misemasu', en: 'speak, talk / show' },
        { jp: '雨が 降ります', kana: 'あめが ふります', romaji: 'ame ga furimasu', en: 'it rains' },
        { jp: 'コピーします', kana: 'こぴーします', romaji: 'kopī shimasu', en: 'copy' }
      ],
      sentencePatterns: [
        { jp: 'ちょっと 待って ください。', romaji: 'Chotto matte kudasai.', en: 'Please wait a moment.' },
        { jp: 'ミラーさんは 今 電話を かけて います。', romaji: 'Mirā-san wa ima denwa o kakete imasu.', en: 'Mr. Miller is making a phone call now.' },
        { jp: '荷物を 持ちましょうか。', romaji: 'Nimotsu o mochimashō ka.', en: 'Shall I carry your bag?' }
      ],
      exampleSentences: [
        {
          q: { jp: 'すみませんが、塩を 取って ください。', romaji: 'Sumimasen ga, shio o totte kudasai.', en: 'Excuse me, please pass the salt.' },
          a: { jp: 'はい、どうぞ。', romaji: 'Hai, dōzo.', en: 'Here you are.' }
        }
      ],
      conversation: {
        title: 'To Midoricho, Please',
        setting: 'Karina directs a taxi driver to her apartment',
        lines: [
          { speaker: 'Karina', speakerJp: 'カリナ', jp: 'みどり町まで お願いします。', romaji: 'Midorichō made onegaishimasu.', en: 'To Midoricho, please.' },
          { speaker: 'Driver', speakerJp: '運転手', jp: 'はい。', romaji: 'Hai.', en: 'Certainly.' },
          { speaker: 'Karina', speakerJp: 'カリナ', jp: 'すみません、あの 信号を 右へ 曲がって ください。', romaji: 'Sumimasen, ano shingō o migi e magatte kudasai.', en: 'Excuse me, please turn right at that traffic light.' },
          { speaker: 'Carina', speakerJp: 'カリナ', jp: 'あ、その 花屋の 前で 止めて ください。', romaji: 'A, sono hanaya no mae de tomete kudasai.', en: 'Oh, please stop in front of that flower shop.' }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'Verb Groups I, II, III',
          explanation: 'Group II stems mostly end in -e (食べます) plus a few -i stems (見ます・起きます). Group III is します and 来ます. All others belong to Group I (ending in -i sound before ます).'
        },
        {
          number: '2',
          title: 'て-Form Rules',
          explanation: 'Group II/III add て directly. Group I depends on the sound before ます: i/chi/ri → って, mi/bi/ni → んで, ki → いて (exception 行きます → いって), gi → いで, shi → して.'
        }
      ],
      drillsIntro: 'Master Group I/II/III て-form transformations and requests.',
      exercises: [
        {
          id: 'minna-l14-ex1',
          type: 'multiple-choice',
          drill_label: 'て-Form Conjugation',
          question: 'What is the て-form of 飲みます (drink)?',
          options: ['のみって', 'のんで', 'のいて', 'のみて'],
          correct_answer: '1',
          explanation: 'Stems ending in み (mi) change to んで: のんで.'
        },
        {
          id: 'minna-l14-ex2',
          type: 'fill-blank',
          drill_label: 'Irregular Exception',
          question: 'Type the て-form of 行きます (go) in Hiragana:',
          correct_answer: 'いって',
          kana_hint: 'i-tte',
          explanation: '行きます is the key Group I exception: いって.'
        }
      ]
    },
    {
      id: 'minna-l15',
      lessonNumber: 15,
      part: 1,
      title: 'Lesson 15: Permission, Prohibition & States',
      japanese_title: '第15課 ご家族は？',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 160,
      kanji_watermark: '住',
      content_markdown:
        'Granting permission (Vても いいです), stating prohibition (Vては いけません), and describing continuing states or occupations with Vて います.',
      vocabulary: [
        { jp: '置きます / 作ります', kana: 'おきます / つくります', romaji: 'okimasu / tsukurimasu', en: 'put / make, produce' },
        { jp: '売ります / 知ります', kana: 'うります / しります', romaji: 'urimasu / shirimasu', en: 'sell / get to know' },
        { jp: '住みます / 研究します', kana: 'すみます / けんきゅうします', romaji: 'sumimasu / kenkyū shimasu', en: 'live / do research' },
        { jp: '資料 / カタログ', kana: 'しりょう / かたろぐ', romaji: 'shiryō / katarogu', en: 'materials, data / catalog' },
        { jp: '時刻表 / 服', kana: 'じこくひょう / ふく', romaji: 'jikokuhyō / fuku', en: 'timetable / clothes' },
        { jp: '独身 / 高校', kana: 'どくしん / こうこう', romaji: 'dokushin / kōkō', en: 'single, unmarried / high school' }
      ],
      sentencePatterns: [
        { jp: '写真を 撮っても いいですか。', romaji: 'Shashin o totte mo ii desu ka.', en: 'May I take a photograph?' },
        { jp: 'ここで たばこを 吸っては いけません。', romaji: 'Koko de tabako o sutte wa ikemasen.', en: 'You must not smoke here.' },
        { jp: 'わたしは 大阪に 住んで います。', romaji: 'Watashi wa Ōsaka ni sunde imasu.', en: 'I live in Osaka.' },
        { jp: 'ミラーさんは IMCで 働いて います。', romaji: 'Mirā-san wa IMC de hataraite imasu.', en: 'Mr. Miller works at IMC.' }
      ],
      exampleSentences: [
        {
          q: { jp: 'ミラーさんの 電話番号を 知って いますか。', romaji: 'Mirā-san no denwa-bangō o shitte imasu ka.', en: "Do you know Mr. Miller's phone number?" },
          a: { jp: 'はい、知って います。 / いいえ、知りません。', romaji: 'Hai, shitte imasu. / Iie, shirimasen.', en: 'Yes, I know it. / No, I do not know it.' }
        }
      ],
      conversation: {
        title: 'Tell Me About Your Family',
        setting: 'Miller and Kimura talk about their families',
        lines: [
          { speaker: 'Kimura', speakerJp: '木村', jp: 'ミラーさんは どちらに 住んで いますか。', romaji: 'Mirā-san wa dochira ni sunde imasu ka.', en: 'Where do you live, Mr. Miller?' },
          { speaker: 'Miller', speakerJp: 'ミラー', jp: '大阪に 住んで います。', romaji: 'Ōsaka ni sunde imasu.', en: 'I live in Osaka.' },
          { speaker: 'Kimura', speakerJp: '木村', jp: 'ご家族は どちらですか。', romaji: 'Gokazoku wa dochira desu ka.', en: 'Where is your family?' },
          { speaker: 'Miller', speakerJp: 'ミラー', jp: '両親は ニューヨークに 住んで います。', romaji: 'Ryōshin wa Nyūyōku ni sunde imasu.', en: 'My parents live in New York.' }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'Vても いいです / Vては いけません',
          explanation: 'て + もいいです asks or gives permission; て + はいけません states a rule or prohibition.'
        },
        {
          number: '2',
          title: 'Know = 知って います / Don’t know = 知りません',
          explanation: 'Remember that the negative of 知って います is always 知りません (never 知って いません).'
        }
      ],
      drillsIntro: 'Drill permissions, prohibitions, and Vて います states.',
      exercises: [
        {
          id: 'minna-l15-ex1',
          type: 'multiple-choice',
          drill_label: 'Negative of 知っています',
          question: 'How do you reply "No, I do not know" to 知っていますか?',
          options: ['いいえ、知っていません。', 'いいえ、知りません。', 'いいえ、知らなかった。', 'いいえ、知りでした。'],
          correct_answer: '1',
          explanation: '知りません is the required negative of 知っています.'
        },
        {
          id: 'minna-l15-ex2',
          type: 'sentence-build',
          drill_label: 'Permission Request',
          question: 'Build: "May I sit here?"',
          sentence_tiles: ['ここに', '座っても', 'いいですか'],
          correct_answer: 'ここに,座っても,いいですか',
          explanation: 'Place に + Vても いいですか.'
        }
      ]
    },
    {
      id: 'minna-l16',
      lessonNumber: 16,
      part: 1,
      title: 'Lesson 16: Joining Sentences & Actions',
      japanese_title: '第16課 使い方を 教えて ください',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 160,
      kanji_watermark: '乗',
      content_markdown:
        'Sequential actions (V1て、V2て / V1て から V2), connecting い-adjectives (〜くて), な-adjectives/nouns (〜で), and describing attributes (N1は N2が Adj).',
      vocabulary: [
        { jp: '乗ります / 降ります', kana: 'のります / おります', romaji: 'norimasu / orimasu', en: 'get on [a train に] / get off [を]' },
        { jp: '乗り換えます', kana: 'のりかえます', romaji: 'norikaemasu', en: 'change trains' },
        { jp: '浴びます', kana: 'あびます', romaji: 'abimasu', en: 'take [a shower]' },
        { jp: '入れます / 出します', kana: 'いれます / だします', romaji: 'iremasu / dashimasu', en: 'put in / take out' },
        { jp: '押します / 引き出します', kana: 'おします / ひきだします', romaji: 'oshimasu / hikidashimasu', en: 'push / withdraw [money]' },
        { jp: '若い / 長い / 短い', kana: 'わかい / ながい / みじかい', romaji: 'wakai / nagai / mijikai', en: 'young / long / short' },
        { jp: '明るい / 暗い', kana: 'あかるい / くらい', romaji: 'akarui / kurai', en: 'bright / dark' },
        { jp: '背が 高い / 頭が いい', kana: 'せが たかい / あたまが いい', romaji: 'se ga takai / atama ga ii', en: 'tall / smart' }
      ],
      sentencePatterns: [
        { jp: '朝 ジョギングを して、シャワーを 浴びて、会社へ 行きます。', romaji: 'Asa jogingu o shite, shawā o abite, kaisha e ikimasu.', en: 'In the morning I jog, take a shower, and go to the company.' },
        { jp: 'コンサートが 終わってから、レストランで 食事しました。', romaji: 'Konsāto ga owatte kara, resutoran de shokuji shimashita.', en: 'After the concert ended, I ate at a restaurant.' },
        { jp: '大阪は にぎやかで、食べ物も おいしいです。', romaji: 'Ōsaka wa nigiyaka de, tabemono mo oishii desu.', en: 'Osaka is lively, and the food is delicious too.' },
        { jp: 'マリアさんは 髪が 長いです。', romaji: 'Maria-san wa kami ga nagai desu.', en: 'Maria has long hair.' }
      ],
      exampleSentences: [
        {
          q: { jp: '大阪城まで どうやって 行きますか。', romaji: 'Ōsakajō made dōyatte ikimasu ka.', en: 'How do you get to Osaka Castle?' },
          a: { jp: 'JRで 森ノ宮まで 行って、歩いて 15分です。', romaji: 'JR de Morinomiya made itte, aruite jūgofun desu.', en: 'Take JR to Morinomiya, and it is a 15-minute walk.' }
        }
      ],
      conversation: {
        title: 'Could You Show Me How to Use This?',
        setting: 'Maria withdraws money at a bank ATM',
        lines: [
          { speaker: 'Maria', speakerJp: 'マリア', jp: 'すみません、ちょっと 使い方を 教えて ください。おカネを 引き出したいんですが。', romaji: 'Sumimasen, chotto tsukaikata o oshiete kudasai. Okane o hikidashitai n desu ga.', en: 'Excuse me, please show me how to use this. I want to withdraw money.' },
          { speaker: 'Staff', speakerJp: '銀行員', jp: 'まず ここを 押して、それから カードを 入れて ください。', romaji: 'Mazu koko o oshite, sorekara kādo o irete kudasai.', en: 'First press here, and then insert your card.' }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'Joining Adjectives and Nouns',
          explanation: 'い-adjective drops い + くて (安くて 便利です). な-adjective / Noun adds で (静かで きれいです). Tense is marked only on the final predicate.'
        },
        {
          number: '2',
          title: 'N1 は N2 が Adj',
          explanation: 'Describes a physical attribute or part of a topic (京都は お寺が 多いです).'
        }
      ],
      drillsIntro: 'Practice て-form sequences and adjective connectors.',
      exercises: [
        {
          id: 'minna-l16-ex1',
          type: 'multiple-choice',
          drill_label: 'Connector Form',
          question: 'Connect two い-adjectives: 「この 部屋は ___ 明るいです。」 (spacious and bright)',
          options: ['広いで', '広くて', '広いな', '広く'],
          correct_answer: '1',
          explanation: 'い-adjectives drop い and add くて to connect clauses.'
        },
        {
          id: 'minna-l16-ex2',
          type: 'multiple-choice',
          drill_label: 'Getting Off Transport',
          question: 'Which particle marks the train or bus you get OFF?',
          options: ['に', 'を', 'で', 'へ'],
          correct_answer: '1',
          explanation: '乗ります uses に (電車に 乗ります), while 降ります uses を (電車を 降ります).'
        }
      ]
    }
  ]
};
