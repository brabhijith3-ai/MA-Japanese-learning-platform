/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Module } from '../types';

export const unit5Module: Module = {
  id: 'minna-unit-5',
  number: 5,
  part: 1,
  stage: 'PART 1: UNIT 5 (L22–L25)',
  title: 'Unit 5: Noun Modification, Conditionals & Favors (L22–L25)',
  description:
    'Final 4 lessons of Minna no Nihongo I: relative noun-modifying clauses, とき / と conditionals, giving & receiving favors (〜てあげる/もらう/くれる), and 〜たら / 〜ても.',
  lessons: [
    {
      id: 'minna-l22',
      lessonNumber: 22,
      part: 1,
      title: 'Lesson 22: Modifying Nouns with Clauses',
      japanese_title: '第22課 どんな マンションが いいですか',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 175,
      kanji_watermark: '着',
      content_markdown:
        'Using full plain-form clauses directly before nouns (相対節・連体修飾), specific Japanese verbs for putting on clothes, and expressing having no time or errands.',
      vocabulary: [
        { jp: '着ます / はきます', kana: 'きます / はきます', romaji: 'kimasu / hakimasu', en: 'put on [upper body] / put on [shoes, pants]' },
        { jp: 'かぶります / かけます', kana: 'かぶります / かけます', romaji: 'kaburimasu / kakemasu', en: 'put on [a hat] / put on [glasses]' },
        { jp: '生まれます', kana: 'うまれます', romaji: 'umaremasu', en: 'be born' },
        { jp: 'コート / スーツ / セーター', kana: 'こーと / すーつ / せーたー', romaji: 'kōto / sūtsu / sētā', en: 'coat / suit / sweater' },
        { jp: '帽子 / めがね', kana: 'ぼうし / めがね', romaji: 'bōshi / megane', en: 'hat / eyeglasses' },
        { jp: 'よく / おめでとう ございます', kana: 'よく / おめでとう ございます', romaji: 'yoku / omedetō gozaimasu', en: 'often / Congratulations!' },
        { jp: '家賃 / ダイニングキッチン', kana: 'やちん / だいにんぐきっちん', romaji: 'yachin / diningu kicchin', en: 'rent / dining-kitchen' },
        { jp: '押し入れ / 布団', kana: 'おしいれ / ふとん', romaji: 'oshiire / futon', en: 'Japanese closet / futon bedding' }
      ],
      sentencePatterns: [
        { jp: 'これは ミラーさんが 作った ケーキです。', romaji: 'Kore wa Mirā-san ga tsukutta kēki desu.', en: 'This is the cake Mr. Miller made.' },
        { jp: 'あそこに いる 人は ミラーさんです。', romaji: 'Asoko ni iru hito wa Mirā-san desu.', en: 'The person over there is Mr. Miller.' },
        { jp: 'わたしは 朝ごはんを 食べる 時間が ありません。', romaji: 'Watashi wa asagohan o taberu jikan ga arimasen.', en: 'I do not have time to eat breakfast.' }
      ],
      exampleSentences: [
        {
          q: { jp: 'カリナさんは どの 人ですか。', romaji: 'Karina-san wa dono hito desu ka.', en: 'Which person is Karina?' },
          a: { jp: '赤い セーターを 着て いる 人です。', romaji: 'Akai sētā o kite iru hito desu.', en: 'She is the person wearing a red sweater.' }
        }
      ],
      conversation: {
        title: 'What Kind of Apartment Would You Like?',
        setting: 'Miller looks at apartments with a real-estate agent',
        lines: [
          { speaker: 'Agent', speakerJp: '不動産屋', jp: 'どんな マンションが いいですか。', romaji: 'Donna manshon ga ii desu ka.', en: 'What kind of apartment would you like?' },
          { speaker: 'Miller', speakerJp: 'ミラー', jp: '駅に 近くて、静かな マンションが いいです。', romaji: 'Eki ni chikakute, shizuka na manshon ga ii desu.', en: 'I would like a quiet apartment near the station.' }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'Plain Clause Modifying a Noun',
          explanation: 'Place a plain-form sentence directly in front of the noun. Inside the modifying clause, replace topic particle は with が (ミラーさんが 住んで いる 町).'
        },
        {
          number: '2',
          title: 'Wearing Verbs',
          explanation: '着ます (shirt/coat), はきます (pants/shoes), かぶります (hat), かけます (glasses). Ongoing state uses 〜て います.'
        }
      ],
      drillsIntro: 'Drill relative clauses and clothing verbs.',
      exercises: [
        {
          id: 'minna-l22-ex1',
          type: 'multiple-choice',
          drill_label: 'Relative Clause Subject',
          question: 'Complete: 「これは わたし___ 撮った 写真です。」',
          options: ['は', 'が', 'を', 'に'],
          correct_answer: '1',
          explanation: 'The subject inside a noun-modifying clause takes が (or の), never は.'
        },
        {
          id: 'minna-l22-ex2',
          type: 'multiple-choice',
          drill_label: 'Clothing Verbs',
          question: 'Which verb means "wear glasses"?',
          options: ['着ています', 'はいています', 'かぶっています', 'かけています'],
          correct_answer: '3',
          explanation: 'めがねを かけています uses かける.'
        }
      ]
    },
    {
      id: 'minna-l23',
      lessonNumber: 23,
      part: 1,
      title: 'Lesson 23: When (とき) & Inevitable Conditions (と)',
      japanese_title: '第23課 どう やって 行きますか',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 175,
      kanji_watermark: '橋',
      content_markdown:
        'Subordinate time clauses with とき ("when"), inevitable natural or mechanical results with Vdic と, and walking/crossing paths with を.',
      vocabulary: [
        { jp: '聞きます / 回します', kana: 'ききます / まわします', romaji: 'kikimasu / mawashimasu', en: 'ask [the teacher に] / turn [a dial]' },
        { jp: '引きます / 変えます', kana: 'ひきます / かえます', romaji: 'hikimasu / kaemasu', en: 'pull / change' },
        { jp: '触ります / 出ます（おつり）', kana: 'さわります / でます', romaji: 'sawarimasu / demasu', en: 'touch [に] / come out [change が]' },
        { jp: '歩きます / 渡ります', kana: 'あるきます / わたります', romaji: 'arukimasu / watarimasu', en: 'walk / cross [a bridge を]' },
        { jp: '交差点 / 信号 / 角', kana: 'こうさてん / しんごう / かど', romaji: 'kōsaten / shingō / kado', en: 'intersection / traffic light / corner' },
        { jp: '橋 / 駐車場', kana: 'はし / ちゅうしゃじょう', romaji: 'hashi / chūshajō', en: 'bridge / parking lot' },
        { jp: 'お正月 / ごちそう', kana: 'おしょうがつ / ごちそう', romaji: 'oshōgatsu / gochisō', en: 'New Year / feast' }
      ],
      sentencePatterns: [
        { jp: '図書館で 本を 借りるとき、カードが 要ります。', romaji: 'Toshokan de hon o kariru toki, kādo ga irimasu.', en: 'When you borrow books at the library, you need a card.' },
        { jp: 'この ボタンを 押すと、おつりが 出ます。', romaji: 'Kono botan o osu to, otsuri ga demasu.', en: 'When you press this button, change comes out.' },
        { jp: '橋を 渡って、右へ 曲がって ください。', romaji: 'Hashi o watatte, migi e magatte kudasai.', en: 'Cross the bridge and turn right.' }
      ],
      exampleSentences: [
        {
          q: { jp: '日本へ 来るとき、カメラを 買いましたか。', romaji: 'Nihon e kuru toki, kamera o kaimashita ka.', en: 'Did you buy a camera before coming to Japan?' },
          a: { jp: 'いいえ、日本へ 来たとき、買いました。', romaji: 'Iie, Nihon e kita toki, kaimashita.', en: 'No, I bought it after arriving in Japan.' }
        }
      ],
      conversation: {
        title: 'How Do I Get to the Library?',
        setting: 'Miller asks directions at the station',
        lines: [
          { speaker: 'Miller', speakerJp: 'ミラー', jp: 'すみません、みどり図書館は どこですか。', romaji: 'Sumimasen, Midori Toshokan wa doko desu ka.', en: 'Excuse me, where is Midori Library?' },
          { speaker: 'Passerby', speakerJp: '通行人', jp: 'この 道を まっすぐ 行くと、右に ありますよ。', romaji: 'Kono michi o massugu iku to, migi ni arimasu yo.', en: 'If you go straight down this road, it will be on your right.' }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'Vdic とき vs Vた とき',
          explanation: 'Even for a past event, Vdic とき means before/while completing the action (寝るとき = before going to sleep); Vた とき means after completing it (日本へ 来たとき = after arriving in Japan).'
        },
        {
          number: '2',
          title: 'Vdic と (Natural / Direction Result)',
          explanation: 'Connects an action to an automatic, mechanical, or directional result. Do not put requests or commands in the second clause.'
        }
      ],
      drillsIntro: 'Practice とき aspect differences, と conditionals, and path を.',
      exercises: [
        {
          id: 'minna-l23-ex1',
          type: 'multiple-choice',
          drill_label: 'Natural Result と',
          question: 'Complete: 「春に ___、花が 咲きます。」 (When spring comes, flowers bloom.)',
          options: ['なると', 'なったら', 'なってから', 'なり'],
          correct_answer: '0',
          explanation: 'Seasonal or natural invariable results take Vdic と.'
        },
        {
          id: 'minna-l23-ex2',
          type: 'sentence-build',
          drill_label: 'Path Particle を',
          question: 'Arrange: "Go straight down this road."',
          sentence_tiles: ['この 道を', 'まっすぐ', '行って ください'],
          correct_answer: 'この 道を,まっすぐ,行って ください',
          explanation: 'Motion along a street, park, or bridge uses を.'
        }
      ]
    },
    {
      id: 'minna-l24',
      lessonNumber: 24,
      part: 1,
      title: 'Lesson 24: Giving & Receiving Favors',
      japanese_title: '第24課 手伝って くれます',
      type: 'explanation',
      estimated_minutes: 25,
      xp_reward: 180,
      kanji_watermark: '助',
      content_markdown:
        'Using くれます (someone gives to me/us) and applying あげます・もらいます・くれます with the て-form of verbs to describe doing favors for others or receiving kindness.',
      vocabulary: [
        { jp: 'くれます', kana: 'くれます', romaji: 'kuremasu', en: 'give [to me / my group]' },
        { jp: '直します / 連れて行きます', kana: 'なおします / つれていきます', romaji: 'naoshimasu / tsurete ikimasu', en: 'repair, correct / take [someone] along' },
        { jp: '連れて来ます / 送ります', kana: 'つれてきます / おくります', romaji: 'tsurete kimasu / okurimasu', en: 'bring [someone] / escort, see off' },
        { jp: '紹介します / 案内します', kana: 'しょうかいします / あんないします', romaji: 'shōkai shimasu / annai shimasu', en: 'introduce / show around' },
        { jp: '説明します', kana: 'せつめいします', romaji: 'setsumei shimasu', en: 'explain' },
        { jp: 'おじいさん / おばあさん', kana: 'おじいさん / おばあさん', romaji: 'ojiisan / obāsan', en: 'grandfather / grandmother' },
        { jp: '準備 / 引っ越し', kana: 'じゅんび / ひっこし', romaji: 'junbi / hikkoshi', en: 'preparation / moving house' }
      ],
      sentencePatterns: [
        { jp: '佐藤さんは わたしに クリスマスカードを くれました。', romaji: 'Satō-san wa watashi ni Kurisumasu kādo o kuremashita.', en: 'Ms. Sato gave me a Christmas card.' },
        { jp: 'わたしは 木村さんに 本を 貸して あげました。', romaji: 'Watashi wa Kimura-san ni hon o kashite agemashita.', en: 'I kindly lent a book to Ms. Kimura.' },
        { jp: 'わたしは 山田さんに 図書館の 電話番号を 教えて もらいました。', romaji: 'Watashi wa Yamada-san ni toshokan no denwa-bangō o oshiete moraimashita.', en: 'I had Mr. Yamada tell me the library’s phone number.' },
        { jp: '母は わたしに セーターを 送って くれました。', romaji: 'Haha wa watashi ni sētā o okutte kuremashita.', en: 'My mother sent a sweater to me.' }
      ],
      exampleSentences: [
        {
          q: { jp: 'だれが 引っ越しを 手伝って くれましたか。', romaji: 'Dare ga hikkoshi o tetsudatte kuremashita ka.', en: 'Who helped you move?' },
          a: { jp: 'カリナさんが 手伝って くれました。', romaji: 'Karina-san ga tetsudatte kuremashita.', en: 'Karina helped me.' }
        }
      ],
      conversation: {
        title: "I'll Help with Moving",
        setting: 'Friends help Yamada prepare to move to a new apartment',
        lines: [
          { speaker: 'Miller', speakerJp: 'ミラー', jp: '山田さん、あした 引っ越しですね。みんなで 手伝いましょうか。', romaji: 'Yamada-san, ashita hikkoshi desu ne. Minna de tetsudaimashō ka.', en: "Mr. Yamada, you're moving tomorrow, aren't you? Shall we all help?" },
          { speaker: 'Yamada', speakerJp: '山田', jp: 'ありがとうございます。じゃあ、カリナさんに 荷物を 運んで もらいましょうか。', romaji: 'Arigatō gozaimasu. Jā, Karina-san ni nimotsu o hakonde moraimashō ka.', en: 'Thank you. Then could Karina carry the parcels for me?' }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'くれます vs あげます vs もらいます',
          explanation: 'あげます = I/someone give to another. くれます = someone gives to me (or my family). もらいます = I/subject receive from someone.'
        },
        {
          number: '2',
          title: 'Doing/Receiving Favors with て-Form',
          explanation: 'Attach て to any action verb before あげます/もらいます/くれます to express gratitude or goodwill.'
        }
      ],
      drillsIntro: 'Master the perspective distinction between あげます, もらいます, and くれます.',
      exercises: [
        {
          id: 'minna-l24-ex1',
          type: 'multiple-choice',
          drill_label: 'Perspective Choice',
          question: 'Choose the right verb: 「先生は わたしに 漢字を 教えて ___。」 (The teacher taught me Kanji.)',
          options: ['あげました', 'くれました', 'もらいました', 'しました'],
          correct_answer: '1',
          explanation: 'When the giver (先生) is the subject and the speaker (わたし) is the receiver, always use くれました.'
        },
        {
          id: 'minna-l24-ex2',
          type: 'sentence-build',
          drill_label: 'Favor Sentence',
          question: 'Arrange: "My friend introduced Tokyo to me."',
          sentence_tiles: ['友だちが', '東京を', '案内して', 'くれました'],
          correct_answer: '友だちが,東京を,案内して,くれました',
          explanation: 'Friend (giver) が + 東京を + 案内して + くれました.'
        }
      ]
    },
    {
      id: 'minna-l25',
      lessonNumber: 25,
      part: 1,
      title: 'Lesson 25: Conditionals (〜たら) & Even If (〜ても)',
      japanese_title: '第25課 いろいろ お世話に なりました',
      type: 'explanation',
      estimated_minutes: 30,
      xp_reward: 200,
      kanji_watermark: '卒',
      content_markdown:
        'Culminating lesson of Minna no Nihongo I: general conditional 〜たら ("if / when"), hypothetical もし, concessive 〜ても ("even if") with いくら, and parting gratitude.',
      vocabulary: [
        { jp: '考えます / 着きます', kana: 'かんがえます / つきます', romaji: 'kangaemasu / tsukimasu', en: 'think, consider / arrive [at a station に]' },
        { jp: '留学します / 取ります（年を）', kana: 'りゅうがくします / とります', romaji: 'ryūgaku shimasu / torimasu', en: 'study abroad / grow old' },
        { jp: '田舎 / 大使館 / グループ', kana: 'いなか / たいしかん / ぐるーぷ', romaji: 'inaka / taishikan / gurūpu', en: 'countryside, hometown / embassy / group' },
        { jp: 'チャンス / 億', kana: 'ちゃんす / おく', romaji: 'chansu / oku', en: 'chance / hundred million' },
        { jp: 'もし [〜たら]', kana: 'もし', romaji: 'moshi', en: 'if [hypothetical emphasis]' },
        { jp: 'いくら [〜ても]', kana: 'いくら', romaji: 'ikura', en: 'no matter how much / even if' },
        { jp: '転勤 / こと', kana: 'てんきん / こと', romaji: 'tenkin / koto', en: 'job transfer / matter, thing' }
      ],
      sentencePatterns: [
        { jp: '雨が 降ったら、出かけません。', romaji: 'Ame ga futtara, dekakemasen.', en: 'If it rains, I will not go out.' },
        { jp: '12時に なったら、昼ごはんを 食べましょう。', romaji: 'Jūniji ni nattara, hirugohan o tabemashō.', en: 'When it turns 12 o’clock, let’s eat lunch.' },
        { jp: '雨が 降っても、出かけます。', romaji: 'Ame ga futte mo, dekakemasu.', en: 'Even if it rains, I will go out.' },
        { jp: 'いくら 考えても、わかりません。', romaji: 'Ikura kangaete mo, wakarimasen.', en: 'No matter how hard I think, I cannot figure it out.' }
      ],
      exampleSentences: [
        {
          q: { jp: 'もし 1億円 あったら、何を したいですか。', romaji: 'Moshi ichioku-en attara, nani o shitai desu ka.', en: 'If you had 100 million yen, what would you want to do?' },
          a: { jp: '世界を 旅行したいです。', romaji: 'Sekai o ryokō shitai desu.', en: 'I would want to travel the world.' }
        }
      ],
      conversation: {
        title: 'Thank You for Everything (いろいろ お世話に なりました)',
        setting: 'Santos says goodbye at the airport before returning to Brazil',
        lines: [
          { speaker: 'Santos', speakerJp: 'サントス', jp: 'みなさん、いろいろ お世話に なりました。', romaji: 'Minasan, iroiro osewa ni narimashita.', en: 'Everyone, thank you so much for all your kindness.' },
          { speaker: 'Kimura', speakerJp: '木村', jp: 'お元気で。日本へ 来たら、ぜひ 連絡して ください。', romaji: 'Ogenki de. Nihon e kitara, zehi renraku shite kudasai.', en: 'Take care! If you ever come back to Japan, please be sure to get in touch.' },
          { speaker: 'Santos', speakerJp: 'サントス', jp: 'はい、また 会いましょう。', romaji: 'Hai, mata aimashō.', en: "Yes, let's meet again!" }
        ]
      },
      grammarNotes: [
        {
          number: '1',
          title: 'Forming 〜たら Across All Predicates',
          explanation: 'Take the plain past form (Vた / い-adjかった / な-adj・Nounだった) and add ら: 行った → 行ったら, 高い → 高かったら, 暇だ → 暇だったら.'
        },
        {
          number: '2',
          title: 'Forming 〜ても (Concessive "Even if")',
          explanation: 'Vて + も, い-adj drop い + くても, な-adj/Noun + でも: 高くても 買います, 日曜日でも 働きます.'
        }
      ],
      drillsIntro: 'Complete Part 1 by mastering 〜たら conditionals and 〜ても concessives.',
      exercises: [
        {
          id: 'minna-l25-ex1',
          type: 'multiple-choice',
          drill_label: 'Conditional 〜たら',
          question: 'How do you say "When I arrive at the station, I will call"?',
          options: [
            '駅に 着くたら、電話します。',
            '駅に 着いたら、電話します。',
            '駅に 着いても、電話します。',
            '駅に 着くても、電話します。'
          ],
          correct_answer: '1',
          explanation: 'Past た-form of 着きます is 着いた + ら → 着いたら.'
        },
        {
          id: 'minna-l25-ex2',
          type: 'multiple-choice',
          drill_label: 'Concessive 〜ても',
          question: 'Complete: 「いくら ___、この 料理を 食べたいです。」 (Even if it is expensive...)',
          options: ['高いでも', '高かったら', '高くても', '高いても'],
          correct_answer: '2',
          explanation: 'い-adjectives form 〜ても by dropping い and adding くても.'
        }
      ]
    }
  ]
};
