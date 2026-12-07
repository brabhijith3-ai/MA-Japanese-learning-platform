/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Module } from '../types';

export const unit2Module: Module = {
  id: 'minna-unit-2',
  number: 2,
  part: 1,
  stage: 'PART 1: UNIT 2 (L6–L10)',
  title: 'Unit 2: Actions, Adjectives, Preferences & Existence (L6–L10)',
  description:
    'Lessons 6 to 10 of Minna no Nihongo I: transitive objects (を), tools/recipients (で/に), い/な adjectives, likes/skills (が), and います/あります.',
  lessons: [
    {
      id: 'minna-l6',
      lessonNumber: 6,
      part: 1,
      title: 'Lesson 6: Eating, Drinking & Inviting',
      japanese_title: '第6課 いっしょに 行きませんか',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 150,
      kanji_watermark: '食',
      content_markdown:
        'Transitive verbs with direct object particle を, place of action で, invitations with 〜ませんか, and proposals with 〜ましょう.',
      vocabulary: [
        { jp: '食べます / 飲みます', kana: 'たべます / のみます', romaji: 'tabemasu / nomimasu', en: 'eat / drink' },
        { jp: '吸います', kana: 'すいます', romaji: 'suimasu', en: 'smoke [a cigarette]' },
        { jp: '見ます / 聞きます', kana: 'みます / ききます', romaji: 'mimasu / kikimasu', en: 'see, look at / hear, listen' },
        { jp: '読みます / 書きます', kana: 'よみます / かきます', romaji: 'yomimasu / kakimasu', en: 'read / write, draw' },
        { jp: '買います', kana: 'かいます', romaji: 'kaimasu', en: 'buy' },
        { jp: '撮ります', kana: 'とります', romaji: 'torimasu', en: 'take [a photograph]' },
        { jp: 'します / 会います', kana: 'します / あいます', romaji: 'shimasu / aimasu', en: 'do / meet [a friend に]' },
        { jp: 'ごはん / パン', kana: 'ごはん / ぱん', romaji: 'gohan / pan', en: 'a meal, cooked rice / bread' },
        { jp: '野菜 / 果物', kana: 'やさい / くだもの', romaji: 'yasai / kudamono', en: 'vegetable / fruit' },
        { jp: '水 / お茶 / 牛乳', kana: 'みず / おちゃ / ぎゅうにゅう', romaji: 'mizu / ocha / gyūnyū', en: 'water / green tea / milk' },
        { jp: '映画', kana: 'えいが', romaji: 'eiga', en: 'movie' },
        { jp: '手紙 / レポート', kana: 'てがみ / れぽーと', romaji: 'tegami / repōto', en: 'letter / report' },
        { jp: '駅 / 庭 / 図書館', kana: 'えき / にわ / としょかん', romaji: 'eki / niwa / toshokan', en: 'station / garden / library' }
      ],
      sentencePatterns: [
        { jp: 'わたしは ジュースを 飲みます。', romaji: 'Watashi wa jūsu o nomimasu.', en: 'I drink juice.' },
        { jp: 'わたしは 駅で 新聞を 買います。', romaji: 'Watashi wa eki de shinbun o kaimasu.', en: 'I buy the newspaper at the station.' },
        { jp: 'いっしょに 神戸へ 行きませんか。', romaji: 'Issho ni Kōbe e ikimasen ka.', en: "Won't you go to Kobe with me?" },
        { jp: 'ちょっと 休みましょう。', romaji: 'Chotto yasumimashō.', en: "Let's take a short break." }
      ],
      exampleSentences: [
        {
          q: { jp: 'まいあさ 何を 食べますか。', romaji: 'Maiasa nani o tabemasu ka.', en: 'What do you eat every morning?' },
          a: { jp: 'パンと 卵を 食べます。', romaji: 'Pan to tamago o tabemasu.', en: 'I eat bread and eggs.' }
        },
        {
          q: { jp: 'どこで その 靴を 買いましたか。', romaji: 'Doko de sono kutsu o kaimashita ka.', en: 'Where did you buy those shoes?' },
          a: { jp: 'デパートで 買いました。', romaji: 'Depāto de kaimashita.', en: 'I bought them at a department store.' }
        }
      ],
      conversation: {
        title: 'Shall We Go Together?',
        setting: 'Sato invites Miller to go cherry blossom viewing',
        lines: [
          { speaker: 'Sato', speakerJp: '佐藤', jp: 'ミラーさん、あした ともだちと お花見を します。ミラーさんも いっしょに 行きませんか。', romaji: 'Mirā-san, ashita tomodachi to ohanami o shimasu. Mirā-san mo issho ni ikimasen ka.', en: "Mr. Miller, tomorrow I'm going flower-viewing with friends. Won't you come along?" },
          { speaker: 'Miller', speakerJp: 'ミラー', jp: 'いいですね。どこへ 行きますか。', romaji: 'Ii desu ne. Doko e ikimasu ka.', en: 'That sounds great! Where are you going?' },
          { speaker: 'Sato', speakerJp: '佐藤', jp: '大阪城公園です。10時に 大阪城公園駅で 会いましょう。', romaji: 'Ōsakajō-kōen desu. Jūji ni Ōsakajō-kōen-eki de aimashō.', en: "Osaka Castle Park. Let's meet at Osakajo-koen Station at 10 o'clock." }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'N を V (Direct Object)',
          explanation: 'を (pronounced "o") marks the direct object of a transitive action.'
        },
        {
          number: '2',
          title: 'Place で V (Action Location)',
          explanation: 'で indicates the place where an action occurs (図書館で 勉強します).'
        },
        {
          number: '3',
          title: 'Vませんか vs Vましょう',
          explanation: 'Vませんか politely invites the listener ("Won’t you...?"); Vましょう affirmatively proposes "Let’s..." or accepts an invitation.'
        }
      ],
      drillsIntro: 'Drill を objects, で locations, and invitations.',
      exercises: [
        {
          id: 'minna-l6-ex1',
          type: 'multiple-choice',
          drill_label: 'Location of Action',
          question: 'Pick the correct particle: 「うち___ テレビを 見ます。」',
          options: ['へ', 'を', 'で', 'に'],
          correct_answer: '2',
          explanation: 'で marks the place where an activity (watching TV) happens.'
        },
        {
          id: 'minna-l6-ex2',
          type: 'sentence-build',
          drill_label: 'Invitation',
          question: 'Build: "Won’t you drink tea together?"',
          sentence_tiles: ['いっしょに', 'お茶を', '飲みませんか'],
          correct_answer: 'いっしょに,お茶を,飲みませんか',
          explanation: 'Vませんか forms polite invitations.'
        }
      ]
    },
    {
      id: 'minna-l7',
      lessonNumber: 7,
      part: 1,
      title: 'Lesson 7: Tools, Languages & Giving',
      japanese_title: '第7課 あげます・もらいます',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 150,
      kanji_watermark: '語',
      content_markdown:
        'Using で for tools and languages, asking how to say words in another language, giving and receiving (あげます / もらいます), and もう〜ました (already).',
      vocabulary: [
        { jp: '切ります / 送ります', kana: 'きります / おくります', romaji: 'kirimasu / okurimasu', en: 'cut / send' },
        { jp: 'あげます / もらいます', kana: 'あげます / もらいます', romaji: 'agemasu / moraimasu', en: 'give / receive' },
        { jp: '貸します / 借ります', kana: 'かします / かります', romaji: 'kashimasu / karimasu', en: 'lend / borrow' },
        { jp: '教えます / 習います', kana: 'おしえます / ならいます', romaji: 'oshiemasu / naraimasu', en: 'teach / learn' },
        { jp: 'はし / スプーン / ナイフ', kana: 'はし / すぷーん / ないふ', romaji: 'hashi / supūn / naifu', en: 'chopsticks / spoon / knife' },
        { jp: 'はさみ / パソコン', kana: 'はさみ / ぱそこん', romaji: 'hasami / pasokon', en: 'scissors / PC' },
        { jp: '日本語 / 英語', kana: 'にほんご / えいご', romaji: 'Nihongo / Eigo', en: 'Japanese / English language' },
        { jp: 'プレゼント / 花', kana: 'ぷれぜんと / はな', romaji: 'purezento / hana', en: 'present / flower' },
        { jp: 'もう / まだ', kana: 'もう / まだ', romaji: 'mō / mada', en: 'already / not yet' }
      ],
      sentencePatterns: [
        { jp: 'わたしは はしで 食べます。', romaji: 'Watashi wa hashi de tabemasu.', en: 'I eat with chopsticks.' },
        { jp: '「ありがとう」は 英語で 何ですか。', romaji: '"Arigatō" wa Eigo de nan desu ka.', en: 'What is "arigato" in English?' },
        { jp: 'わたしは 木村さんに 花を あげました。', romaji: 'Watashi wa Kimura-san ni hana o agemashita.', en: 'I gave flowers to Ms. Kimura.' },
        { jp: 'わたしは カリナさんに チョコレートを もらいました。', romaji: 'Watashi wa Karina-san ni chokorēto o moraimashita.', en: 'I received chocolate from Karina.' }
      ],
      exampleSentences: [
        {
          q: { jp: 'もう 荷物を 送りましたか。', romaji: 'Mō nimotsu o okurimashita ka.', en: 'Have you sent the parcel yet?' },
          a: { jp: 'はい、もう 送りました。 / いいえ、まだです。', romaji: 'Hai, mō okurimashita. / Iie, mada desu.', en: 'Yes, I already sent it. / No, not yet.' }
        }
      ],
      conversation: {
        title: 'Thank You Very Much',
        setting: 'Santos visits the Yamada family in Osaka',
        lines: [
          { speaker: 'Jose', speakerJp: 'ホセ', jp: 'ごめんください。', romaji: 'Gomen kudasai.', en: 'Hello! Anyone home?' },
          { speaker: 'Yamada', speakerJp: '山田', jp: 'いらっしゃい。どうぞ お上がり ください。', romaji: 'Irasshai. Dōzo oagari kudasai.', en: 'Welcome! Please come in.' },
          { speaker: 'Yamada', speakerJp: '山田', jp: 'コーヒーは いかがですか。', romaji: 'Kōhī wa ikaga desu ka.', en: 'How about some coffee?' },
          { speaker: 'Jose', speakerJp: 'ホセ', jp: 'ありがとうございます。いただきます。', romaji: 'Arigatō gozaimasu. Itadakimasu.', en: 'Thank you very much. (Accepting)' }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'Tool or Language で',
          explanation: 'Use で to specify the instrument (パソコンで 書きます) or language (日本語で レポートを 書きます).'
        },
        {
          number: '2',
          title: 'Direction of Giving (に / から)',
          explanation: 'With あげます・貸します・教えます, に marks the receiver. With もらいます・借ります・習います, に (or から) marks the source/giver.'
        }
      ],
      drillsIntro: 'Check giving/receiving verbs, tools with で, and もう / まだ.',
      exercises: [
        {
          id: 'minna-l7-ex1',
          type: 'multiple-choice',
          drill_label: 'Language Marker',
          question: 'Complete: 「この 字は 日本語___ 何ですか。」',
          options: ['を', 'で', 'に', 'へ'],
          correct_answer: '1',
          explanation: 'Use で for expressing a language medium.'
        },
        {
          id: 'minna-l7-ex2',
          type: 'fill-blank',
          drill_label: 'Not Yet',
          question: 'Reply politely "No, not yet" (いいえ、___ です):',
          correct_answer: 'mada',
          kana_hint: 'ma-da / まだ',
          explanation: 'いいえ、まだです answers もう Vましたか when the action has not happened yet.'
        }
      ]
    },
    {
      id: 'minna-l8',
      lessonNumber: 8,
      part: 1,
      title: 'Lesson 8: Adjectives & Descriptions',
      japanese_title: '第8課 きれいな 町です',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 150,
      kanji_watermark: '新',
      content_markdown:
        'Using な-adjectives and い-adjectives as predicates and noun modifiers, negative forms (じゃありません / 〜くないです), とても / あまり, and どう / どんな.',
      vocabulary: [
        { jp: 'ハンサム[な] / きれい[な]', kana: 'はんさむ / きれい', romaji: 'hansamu / kirei', en: 'handsome / beautiful, clean' },
        { jp: '静か[な] / にぎやか[な]', kana: 'しずか / にぎやか', romaji: 'shizuka / nigiyaka', en: 'quiet / lively' },
        { jp: '有名[な] / 親切[な]', kana: 'ゆうめい / しんせつ', romaji: 'yūmei / shinsetsu', en: 'famous / kind' },
        { jp: '元気[な] / 便利[な]', kana: 'げんき / べんり', romaji: 'genki / benri', en: 'healthy, cheerful / convenient' },
        { jp: '大きい / 小さい', kana: 'おおきい / ちいさい', romaji: 'ōkii / chiisai', en: 'big / small' },
        { jp: '新しい / 古い', kana: 'あたらしい / ふるい', romaji: 'atarashii / furui', en: 'new / old (not age)' },
        { jp: 'いい（よい）/ 悪い', kana: 'いい / わるい', romaji: 'ii / warui', en: 'good / bad' },
        { jp: '暑い / 寒い', kana: 'あつい / さむい', romaji: 'atsui / samui', en: 'hot (weather) / cold (weather)' },
        { jp: '高い / 安い', kana: 'たかい / やすい', romaji: 'takai / yasui', en: 'expensive, tall / cheap' },
        { jp: 'おもしろい / おいしい', kana: 'おもしろい / おいしい', romaji: 'omoshiroi / oishii', en: 'interesting / delicious' }
      ],
      sentencePatterns: [
        { jp: 'ワットさんは 親切です。', romaji: 'Watto-san wa shinsetsu desu.', en: 'Mr. Watt is kind.' },
        { jp: '富士山は 高いです。', romaji: 'Fujisan wa takai desu.', en: 'Mt. Fuji is high.' },
        { jp: '奈良は 静かな 町です。', romaji: 'Nara wa shizuka na machi desu.', en: 'Nara is a quiet town.' },
        { jp: 'あそこは あまり にぎやかじゃ ありません。', romaji: 'Asoko wa amari nigiyaka ja arimasen.', en: 'That place is not very lively.' }
      ],
      exampleSentences: [
        {
          q: { jp: '日本の 生活は どうですか。', romaji: 'Nihon no seikatsu wa dō desu ka.', en: 'How is life in Japan?' },
          a: { jp: 'とても おもしろいです。', romaji: 'Totemo omoshiroi desu.', en: 'It is very interesting.' }
        },
        {
          q: { jp: '東京は どんな 町ですか。', romaji: 'Tōkyō wa donna machi desu ka.', en: 'What kind of town is Tokyo?' },
          a: { jp: 'にぎやかな 町です。', romaji: 'Nigiyaka na machi desu.', en: 'It is a lively town.' }
        }
      ],
      conversation: {
        title: 'It’s About Time to Leave (そろそろ 失礼します)',
        setting: 'Miller visits the Sato family home',
        lines: [
          { speaker: 'Mrs. Sato', speakerJp: '佐藤', jp: 'もう 一杯 いかがですか。', romaji: 'Mō ippai ikaga desu ka.', en: 'Would you like another cup?' },
          { speaker: 'Miller', speakerJp: 'ミラー', jp: 'いいえ、けっこうです。あ、もう 6時ですね。そろそろ 失礼します。', romaji: 'Iie, kekkō desu. A, mō rokuji desu ne. Sorosoro shitsurei shimasu.', en: "No, thank you. Oh, it's 6 o'clock already. I'd better be going soon." }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'Negative of い-Adjectives vs な-Adjectives',
          explanation: 'い-adj drops い and adds くないです (高い → 高くないです; exception いい → よくないです). な-adj uses 〜じゃ ありません.'
        },
        {
          number: '2',
          title: 'Adjectives Before Nouns',
          explanation: 'な-adjectives keep な before a noun (きれいな 花). い-adjectives keep い (高い 山).'
        }
      ],
      drillsIntro: 'Test い/な adjective negatives and noun modifiers.',
      exercises: [
        {
          id: 'minna-l8-ex1',
          type: 'multiple-choice',
          drill_label: 'Negative い-Adj',
          question: 'What is the polite negative of いいです (good)?',
          options: ['いくないです', 'よくないです', 'いいじゃありません', 'よかったです'],
          correct_answer: '1',
          explanation: 'いい conjugates from its base よい → よくないです.'
        },
        {
          id: 'minna-l8-ex2',
          type: 'multiple-choice',
          drill_label: 'Noun Modifier',
          question: 'Complete: 「京都は ___ ところです。」 (Kyoto is a quiet place.)',
          options: ['静か', '静かな', '静かい', '静かに'],
          correct_answer: '1',
          explanation: '静か is a な-adjective, so it takes な before a noun.'
        }
      ]
    },
    {
      id: 'minna-l9',
      lessonNumber: 9,
      part: 1,
      title: 'Lesson 9: Likes, Skills & Reasons',
      japanese_title: '第9課 残念ですが',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 150,
      kanji_watermark: '好',
      content_markdown:
        'Subject particle が with 好き・きらい・上手・下手・わかります・あります, degree adverbs (よく・だいたい・少し・あまり・全然), and stating reasons with 〜から.',
      vocabulary: [
        { jp: 'わかります / あります', kana: 'わかります / あります', romaji: 'wakarimasu / arimasu', en: 'understand / have' },
        { jp: '好き[な] / きらい[な]', kana: 'すき / きらい', romaji: 'suki / kirai', en: 'like / dislike' },
        { jp: '上手[な] / 下手[な]', kana: 'じょうず / へた', romaji: 'jōzu / heta', en: 'good at / poor at' },
        { jp: '料理 / 飲み物', kana: 'りょうり / のみもの', romaji: 'ryōri / nomimono', en: 'dish, cooking / drink' },
        { jp: 'スポーツ / 野球 / ダンス', kana: 'すぽーつ / やきゅう / だんす', romaji: 'supōtsu / yakyū / dansu', en: 'sports / baseball / dance' },
        { jp: '音楽 / 歌 / クラシック', kana: 'おんがく / うた / くらしっく', romaji: 'ongaku / uta / kurashikku', en: 'music / song / classical' },
        { jp: '漢字 / ひらがな / ローマ字', kana: 'かんじ / ひらがな / ろーまじ', romaji: 'kanji / hiragana / rōmaji', en: 'Kanji / Hiragana / Roman letters' },
        { jp: '時間 / 用事 / 約束', kana: 'じかん / ようじ / やくそく', romaji: 'jikan / yōji / yakusoku', en: 'time / errand / appointment' },
        { jp: 'よく / だいたい / たくさん / 少し', kana: 'よく / だいたい / たくさん / すこし', romaji: 'yoku / daitai / takusan / sukoshi', en: 'well / mostly / many, much / a little' },
        { jp: 'あまり / 全然', kana: 'あまり / ぜんぜん', romaji: 'amari / zenzen', en: 'not very / not at all (+ negative)' }
      ],
      sentencePatterns: [
        { jp: 'わたしは イタリア料理が 好きです。', romaji: 'Watashi wa Itaria-ryōri ga suki desu.', en: 'I like Italian food.' },
        { jp: 'わたしは 日本語が 少し わかります。', romaji: 'Watashi wa Nihongo ga sukoshi wakarimasu.', en: 'I understand Japanese a little.' },
        { jp: 'きょうは 用事が ありますから、早く 帰ります。', romaji: 'Kyō wa yōji ga arimasu kara, hayaku kaerimasu.', en: 'Because I have errands today, I am going home early.' }
      ],
      exampleSentences: [
        {
          q: { jp: 'どんな 音楽が 好きですか。', romaji: 'Donna ongaku ga suki desu ka.', en: 'What kind of music do you like?' },
          a: { jp: 'ジャズが 好きです。', romaji: 'Jazu ga suki desu.', en: 'I like jazz.' }
        },
        {
          q: { jp: 'どうして きょうは 早く 帰りますか。', romaji: 'Dōshite kyō wa hayaku kaerimasu ka.', en: 'Why are you going home early today?' },
          a: { jp: '子どもの 誕生日ですから。', romaji: 'Kodomo no tanjōbi desu kara.', en: "Because it's my child's birthday." }
        }
      ],
      conversation: {
        title: "It's a Pity, But... (残念ですが)",
        setting: 'Kimura invites Miller to a classical concert',
        lines: [
          { speaker: 'Kimura', speakerJp: '木村', jp: 'ミラーさん、今晩 いっしょに コンサートへ 行きませんか。', romaji: 'Mirā-san, konban issho ni konsāto e ikimasen ka.', en: "Mr. Miller, won't you go to a concert with me tonight?" },
          { speaker: 'Miller', speakerJp: 'ミラー', jp: 'すみません、今晩は ちょっと…。', romaji: 'Sumimasen, konban wa chotto...', en: 'I am sorry, tonight is a bit difficult...' },
          { speaker: 'Kimura', speakerJp: '木村', jp: 'そうですか。残念ですね。また 今度 お願いします。', romaji: 'Sō desu ka. Zannen desu ne. Mata kondo onegaishimasu.', en: 'I see. That is a pity. Next time, then.' }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'Objects Marked with が',
          explanation: 'Use が (not を) with 好き・きらい・上手・下手・わかります・あります.'
        },
        {
          number: '2',
          title: 'Adverbs Requiring Negative Verbs',
          explanation: 'あまり ("not very") and 全然 ("not at all") always pair with a negative verb or negative adjective.'
        },
        {
          number: '3',
          title: 'Sentence1 から、Sentence2 (Reason)',
          explanation: 'から attaches to the reason clause before stating the result.'
        }
      ],
      drillsIntro: 'Drill particle が, negative adverbs, and から clauses.',
      exercises: [
        {
          id: 'minna-l9-ex1',
          type: 'multiple-choice',
          drill_label: 'Particle Selection',
          question: 'Choose the particle: 「サントスさんは サッカー___ 上手です。」',
          options: ['を', 'に', 'が', 'で'],
          correct_answer: '2',
          explanation: '上手です takes が to mark the skill.'
        },
        {
          id: 'minna-l9-ex2',
          type: 'multiple-choice',
          drill_label: 'Negative Adverb',
          question: 'Complete: 「わたしは 漢字が 全然 ___。」',
          options: ['わかります', 'わかりました', 'わかりません', 'すきです'],
          correct_answer: '2',
          explanation: '全然 always pairs with a negative predicate.'
        }
      ]
    },
    {
      id: 'minna-l10',
      lessonNumber: 10,
      part: 1,
      title: 'Lesson 10: Existence & Locations',
      japanese_title: '第10課 います・あります',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 150,
      kanji_watermark: '上',
      content_markdown:
        'Animate existence (います) vs. inanimate existence (あります), location particle に, positional nouns (上・下・前・後ろ・右・左・中・外・隣・近く・間), and representative lists with や〜など.',
      vocabulary: [
        { jp: 'います / あります', kana: 'います / あります', romaji: 'imasu / arimasu', en: 'exist (animate / inanimate)' },
        { jp: 'いろいろ[な]', kana: 'いろいろ[な]', romaji: 'iroiro [na]', en: 'various' },
        { jp: '男の人 / 女の人', kana: 'おとこのひと / おんなのひと', romaji: 'otoko no hito / onna no hito', en: 'man / woman' },
        { jp: '犬 / 猫', kana: 'いぬ / ねこ', romaji: 'inu / neko', en: 'dog / cat' },
        { jp: '木 / 物', kana: 'き / もの', romaji: 'ki / mono', en: 'tree, wood / thing' },
        { jp: '上 / 下 / 前 / 後ろ', kana: 'うえ / した / まえ / うしろ', romaji: 'ue / shita / mae / ushiro', en: 'on / under / front / behind' },
        { jp: '右 / 左 / 中 / 外', kana: 'みぎ / ひだり / なか / そと', romaji: 'migi / hidari / naka / soto', en: 'right / left / inside / outside' },
        { jp: '隣 / 近く / 間', kana: 'となり / ちかく / あいだ', romaji: 'tonari / chikaku / aida', en: 'next to / near / between' },
        { jp: '〜や〜[など]', kana: '〜や〜[など]', romaji: '~ya~ [nado]', en: '~ and ~ [and so on]' }
      ],
      sentencePatterns: [
        { jp: 'あそこに 佐藤さんが います。', romaji: 'Asoko ni Satō-san ga imasu.', en: 'Ms. Sato is over there.' },
        { jp: '机の 上に 写真が あります。', romaji: 'Tsukue no ue ni shashin ga arimasu.', en: 'There is a photo on the desk.' },
        { jp: '家族は ニューヨークに います。', romaji: 'Kazoku wa Nyūyōku ni imasu.', en: 'My family is in New York.' },
        { jp: '箱の 中に 手紙や 写真が あります。', romaji: 'Hako no naka ni tegami ya shashin ga arimasu.', en: 'There are letters, photos, etc. inside the box.' }
      ],
      exampleSentences: [
        {
          q: { jp: 'ミラーさんは どこに いますか。', romaji: 'Mirā-san wa doko ni imasu ka.', en: 'Where is Mr. Miller?' },
          a: { jp: '会議室に います。', romaji: 'Kaigishitsu ni imasu.', en: 'He is in the conference room.' }
        },
        {
          q: { jp: 'ポストは どこに ありますか。', romaji: 'Posuto wa doko ni arimasu ka.', en: 'Where is the mailbox?' },
          a: { jp: '銀行の 隣に あります。', romaji: 'Ginkō no tonari ni arimasu.', en: 'It is next to the bank.' }
        }
      ],
      conversation: {
        title: 'Do You Have Asian Chili Sauce?',
        setting: 'Miller asks a supermarket clerk for chili sauce',
        lines: [
          { speaker: 'Miller', speakerJp: 'ミラー', jp: 'すみません。ナンプラーは ありますか。', romaji: 'Sumimasen. Nanpurā wa arimasu ka.', en: 'Excuse me. Do you have fish sauce (nam pla)?' },
          { speaker: 'Clerk', speakerJp: '店員', jp: 'はい、あります。あちらの アジア食品の コーナーです。', romaji: 'Hai, arimasu. Achira no Ajia shokuhin no kōnā desu.', en: 'Yes, we do. It is over there in the Asian foods corner.' }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'います vs あります',
          explanation: 'Use います for people and animals (living things able to move on their own), and あります for objects, plants, and events.'
        },
        {
          number: '2',
          title: 'Positional Structure: Place に N が あります / います',
          explanation: 'Combine Noun + の + Position (上/下/隣/中) + に to locate items accurately.'
        }
      ],
      drillsIntro: 'Master います vs あります and positional nouns.',
      exercises: [
        {
          id: 'minna-l10-ex1',
          type: 'multiple-choice',
          drill_label: 'Animate vs Inanimate',
          question: 'Complete: 「公園に 小さい 犬が ___。」',
          options: ['あります', 'います', 'です', 'します'],
          correct_answer: '1',
          explanation: 'A dog is animate, so existence uses います.'
        },
        {
          id: 'minna-l10-ex2',
          type: 'sentence-build',
          drill_label: 'Positional Sentence',
          question: 'Arrange: "There is a cat under the chair."',
          sentence_tiles: ['いすの', '下に', '猫が', 'います'],
          correct_answer: 'いすの,下に,猫が,います',
          explanation: 'Noun の + Position に + Subject が + います.'
        }
      ]
    }
  ]
};
