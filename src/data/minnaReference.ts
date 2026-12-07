/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ParticleSummary {
  particle: string;
  romaji: string;
  usage: string;
  exampleJp: string;
  exampleRomaji: string;
  exampleEn: string;
  lessonRef: string;
}

export interface FormUsageSummary {
  formName: string;
  jpLabel: string;
  patterns: { pattern: string; meaning: string; lesson: string }[];
}

export interface VerbConjugationRow {
  group: 'Group I' | 'Group II' | 'Group III';
  masu: string;
  romaji: string;
  meaning: string;
  te: string;
  dictionary: string;
  nai: string;
  ta: string;
  lesson: number;
}

export const summaryParticles: ParticleSummary[] = [
  { particle: 'は', romaji: 'wa', usage: 'Topic marker; contrast marker', exampleJp: 'わたしは マイク・ミラーです。', exampleRomaji: 'Watashi wa Maiku Mirā desu.', exampleEn: 'I am Mike Miller.', lessonRef: 'L1, L8, L10, L17' },
  { particle: 'も', romaji: 'mo', usage: '"Also / too"; interrogative + negative = "none/nothing/nowhere"', exampleJp: 'サントスさんも 会社員です。', exampleRomaji: 'Santosu-san mo kaishain desu.', exampleEn: 'Mr. Santos is also a company employee.', lessonRef: 'L1, L5, L10' },
  { particle: 'の', romaji: 'no', usage: 'Connects nouns (affiliation, possession, apposition, position)', exampleJp: 'IMCの 社員 / 机の 上', exampleRomaji: 'IMC no shain / tsukue no ue', exampleEn: 'IMC employee / on the desk', lessonRef: 'L1–L3, L10, L22' },
  { particle: 'を', romaji: 'o', usage: 'Direct object of transitive verb; path traversed (walk, cross); exit point', exampleJp: '本を 読みます / 橋を 渡ります', exampleRomaji: 'Hon o yomimasu / hashi o watarimasu', exampleEn: 'read a book / cross a bridge', lessonRef: 'L6, L16, L23' },
  { particle: 'が', romaji: 'ga', usage: 'Subject of existence/preference/ability/description; "but" conjunction', exampleJp: 'イタリア料理が 好きです。', exampleRomaji: 'Itaria-ryōri ga suki desu.', exampleEn: 'I like Italian food.', lessonRef: 'L8–L10, L14, L16, L22' },
  { particle: 'に', romaji: 'ni', usage: 'Specific time; recipient/source; location of existence; purpose', exampleJp: '6時に 起きます / 友だちに あげます', exampleRomaji: 'Rokuji ni okimasu / tomodachi ni agemasu', exampleEn: 'wake up at 6 / give to a friend', lessonRef: 'L4, L7, L10, L11, L13, L19' },
  { particle: 'へ', romaji: 'e', usage: 'Direction / destination of movement', exampleJp: '京都へ 行きます。', exampleRomaji: 'Kyōto e ikimasu.', exampleEn: 'go to Kyoto', lessonRef: 'L5' },
  { particle: 'で', romaji: 'de', usage: 'Place of action; means of transport, tool, or language; limit/total', exampleJp: '駅で 買います / はしで 食べます', exampleRomaji: 'Eki de kaimasu / hashi de tabemasu', exampleEn: 'buy at the station / eat with chopsticks', lessonRef: 'L5–L7, L11, L12, L21' },
  { particle: 'と', romaji: 'to', usage: 'Companion; exhaustive listing ("and"); quotation ("that..."); natural conditional', exampleJp: '家族と 来ました / 雨だと 思います', exampleRomaji: 'Kazoku to kimashita / ame da to omoimasu', exampleEn: 'came with family / I think it is rain', lessonRef: 'L4, L5, L21, L23' },
  { particle: 'や', romaji: 'ya', usage: 'Inexhaustive listing of representative nouns ("A, B, etc.")', exampleJp: '机の 上に 本や ノートが あります。', exampleRomaji: 'Tsukue no ue ni hon ya nōto ga arimasu.', exampleEn: 'There are books, notebooks, etc. on the desk.', lessonRef: 'L10' },
  { particle: 'から / まで / までに', romaji: 'kara / made / made ni', usage: 'Starting point ("from / because"), end point ("until"), deadline ("by")', exampleJp: '9時から 5時まで / 金曜日までに', exampleRomaji: 'Kuji kara goji made / kinyōbi made ni', exampleEn: 'from 9 to 5 / by Friday', lessonRef: 'L4, L9, L17' },
  { particle: 'より / でも / か / ね / よ', romaji: 'yori / demo / ka / ne / yo', usage: 'Comparison ("than"); suggestion ("or something"); question; agreement; emphasis', exampleJp: 'お茶でも 飲みませんか。', exampleRomaji: 'Ocha demo nomimasen ka.', exampleEn: 'Won’t you drink tea or something?', lessonRef: 'L1–L5, L12, L21' }
];

export const summaryForms: FormUsageSummary[] = [
  {
    formName: 'ます-Form (Stem)',
    jpLabel: 'ます形',
    patterns: [
      { pattern: 'Vます・ません・ました・ませんでした', meaning: 'Polite present/future & past affirmative/negative', lesson: 'L4' },
      { pattern: 'Vませんか / Vましょう / Vましょうか', meaning: 'Invitations, proposals, offers of help', lesson: 'L6, L14' },
      { pattern: 'Vます-stem + たいです', meaning: 'Express desire to do an action', lesson: 'L13' },
      { pattern: 'Vます-stem + に 行きます・来ます・帰ります', meaning: 'Purpose of movement', lesson: 'L13' }
    ]
  },
  {
    formName: 'て-Form',
    jpLabel: 'て形',
    patterns: [
      { pattern: 'Vて ください / Vて います', meaning: 'Polite request / ongoing action or state', lesson: 'L14, L15' },
      { pattern: 'Vても いいです / Vては いけません', meaning: 'Permission ("may") / prohibition ("must not")', lesson: 'L15' },
      { pattern: 'V1て、V2 / V1て から V2', meaning: 'Sequential actions / immediately after V1', lesson: 'L16' },
      { pattern: 'Vて あげます・もらいます・くれます', meaning: 'Giving and receiving favors', lesson: 'L24' }
    ]
  },
  {
    formName: 'ない-Form',
    jpLabel: 'ない形',
    patterns: [
      { pattern: 'Vないで ください', meaning: 'Polite negative request ("Please do not...")', lesson: 'L17' },
      { pattern: 'Vなければ なりません / Vなくても いいです', meaning: 'Obligation ("must") / lack of obligation ("need not")', lesson: 'L17' },
      { pattern: 'Vない とき / Vない と 思います', meaning: 'When not doing V / think someone will not do V', lesson: 'L21, L23' }
    ]
  },
  {
    formName: 'Dictionary Form',
    jpLabel: '辞書形',
    patterns: [
      { pattern: 'Vdic ことが できます / 趣味は Vdic ことです', meaning: 'Ability ("can") / hobby ("is doing...")', lesson: 'L18' },
      { pattern: 'Vdic まえに / Vdic とき / Vdic と', meaning: 'Before V / when V / natural consequence if V', lesson: 'L18, L23' },
      { pattern: 'Vdic + Noun', meaning: 'Noun modification (future/habitual action)', lesson: 'L22' }
    ]
  },
  {
    formName: 'た-Form & Conditionals',
    jpLabel: 'た形・条件',
    patterns: [
      { pattern: 'Vた ことが あります', meaning: 'Past life experience ("have done before")', lesson: 'L19' },
      { pattern: 'Vたり、Vたり します', meaning: 'Listing representative actions', lesson: 'L19' },
      { pattern: 'Vたら / Vても', meaning: 'If or when ("~tara") / even if ("~temo")', lesson: 'L25' }
    ]
  }
];

export const summaryAdverbsAndConjunctions = {
  adverbs: [
    { jp: 'とても / たいへん / よく / だいたい', romaji: 'totemo / taihen / yoku / daitai', en: 'very / very much / well, often / mostly' },
    { jp: 'たくさん / 少し / ちょっと', romaji: 'takusan / sukoshi / chotto', en: 'many, much / a little / a little, a bit' },
    { jp: 'あまり〜ません / 全然〜ません / なかなか〜ません', romaji: 'amari / zenzen / nakanaka', en: 'not very / not at all / not easily (+ negative)' },
    { jp: 'もう / まだ / これから / そろそろ', romaji: 'mō / mada / kore kara / sorosoro', en: 'already / not yet, still / from now on / soon, about time' },
    { jp: 'まず / それから / 最後に / だんだん', romaji: 'mazu / sorekara / saigo ni / dandan', en: 'first / after that / finally / gradually' },
    { jp: 'たぶん / きっと / もし / いくら', romaji: 'tabun / kitto / moshi / ikura', en: 'probably / surely / if / however much' }
  ],
  conjunctions: [
    { jp: 'そして / それから', romaji: 'soshite / sorekara', en: 'and then (connecting sentences / sequence)' },
    { jp: 'でも / が / けれど（けれども）', romaji: 'demo / ga / keredo', en: 'but, however' },
    { jp: 'ですから / から', romaji: 'desu kara / kara', en: 'therefore / because' },
    { jp: 'じゃ / それでは', romaji: 'ja / soredewa', en: 'well then (changing topic or concluding)' }
  ]
};

export const appendixCounters = [
  { name: 'General Items', jp: '〜つ (ひとつ〜とお)', q: 'いくつ', notes: '1 hitotsu, 2 futatsu, 3 mittsu, 4 yottsu, 5 itsutsu, 6 muttsu, 7 nanatsu, 8 yattsu, 9 kokonotsu, 10 tō' },
  { name: 'People', jp: '〜人 (-にん)', q: 'なんにん', notes: '1 hitori, 2 futari, 3 sannin, 4 yonin, 5 gonin...' },
  { name: 'Machines & Vehicles', jp: '〜台 (-だい)', q: 'なんだい', notes: '1 ichidai, 2 nidai, 3 sandai, 4 yondai...' },
  { name: 'Flat Objects (paper, tickets)', jp: '〜枚 (-まい)', q: 'なんまい', notes: '1 ichimai, 2 nimai, 3 sanmai...' },
  { name: 'Times / Frequency', jp: '〜回 (-かい)', q: 'なんかい', notes: '1 ikkai, 2 nikai, 3 sankai, 6 rokkai, 10 jukkai...' },
  { name: 'Floors of a Building', jp: '〜階 (-かい/-がい)', q: 'なんがい', notes: '1 ikkai, 2 nikai, 3 sangai, 4 yonkai...' },
  { name: 'Hours (Duration)', jp: '〜時間 (-じかん)', q: 'なんじかん', notes: '1 ichijikan, 4 yojikan, 7 shichijikan/nanajikan, 9 kujikan' },
  { name: 'O’Clock (Point in Time)', jp: '〜時 (-じ)', q: 'なんじ', notes: '4 yoji, 7 shichiji, 9 kuji (special readings)' }
];

export const appendixTimeAndPeriod = [
  { category: 'Days (Month)', items: '1日 tsuitachi, 2日 futsuka, 3日 mikka, 4日 yokka, 5日 itsuka, 6日 muika, 7日 nanoka, 8日 yōka, 9日 kokonoka, 10日 tōka, 14日 jūyokka, 20日 hatsuka, 24日 nijūyokka' },
  { category: 'Relative Days', items: 'おととい (day before yesterday) → きのう (yesterday) → きょう (today) → あした (tomorrow) → あさって (day after tomorrow)' },
  { category: 'Relative Weeks', items: '先々週 (2 weeks ago) → 先週 (last week) → 今週 (this week) → 来週 (next week) → 再来週 (week after next)' },
  { category: 'Relative Months', items: '先月 (last month) → 今月 (this month) → 来月 (next month)' },
  { category: 'Relative Years', items: 'おととし (2 years ago) → きょねん (last year) → ことし (this year) → らいねん (next year) → さらいねん (year after next)' }
];

export const appendixVerbConjugations: VerbConjugationRow[] = [
  { group: 'Group I', masu: 'かきます', romaji: 'kakimasu', meaning: 'write', te: 'かいて', dictionary: 'かく', nai: 'かかない', ta: 'かいた', lesson: 6 },
  { group: 'Group I', masu: 'いきます', romaji: 'ikimasu', meaning: 'go', te: 'いって', dictionary: 'いく', nai: 'いかない', ta: 'いった', lesson: 5 },
  { group: 'Group I', masu: 'のみます', romaji: 'nomimasu', meaning: 'drink', te: 'のんで', dictionary: 'のむ', nai: 'のまない', ta: 'のんだ', lesson: 6 },
  { group: 'Group I', masu: 'かいます', romaji: 'kaimasu', meaning: 'buy', te: 'かって', dictionary: 'かう', nai: 'かわない', ta: 'かった', lesson: 6 },
  { group: 'Group I', masu: 'まちます', romaji: 'machimasu', meaning: 'wait', te: 'まって', dictionary: 'まつ', nai: 'またない', ta: 'まった', lesson: 14 },
  { group: 'Group I', masu: 'はなします', romaji: 'hanashimasu', meaning: 'speak', te: 'はなして', dictionary: 'はなす', nai: 'はなさない', ta: 'はなした', lesson: 14 },
  { group: 'Group I', masu: 'およぎます', romaji: 'oyogimasu', meaning: 'swim', te: 'およいで', dictionary: 'およぐ', nai: 'およがない', ta: 'およいだ', lesson: 13 },
  { group: 'Group I', masu: 'よびます', romaji: 'yobimasu', meaning: 'call', te: 'よんで', dictionary: 'よぶ', nai: 'よばない', ta: 'よんだ', lesson: 14 },
  { group: 'Group II', masu: 'たべます', romaji: 'tabemasu', meaning: 'eat', te: 'たべて', dictionary: 'たべる', nai: 'たべない', ta: 'たべた', lesson: 6 },
  { group: 'Group II', masu: 'みます', romaji: 'mimasu', meaning: 'see, watch', te: 'みて', dictionary: 'みる', nai: 'みない', ta: 'みた', lesson: 6 },
  { group: 'Group II', masu: 'おきます', romaji: 'okimasu', meaning: 'get up', te: 'おきて', dictionary: 'おきる', nai: 'おきない', ta: 'おきた', lesson: 4 },
  { group: 'Group II', masu: 'ねます', romaji: 'nemasu', meaning: 'sleep', te: 'ねて', dictionary: 'ねる', nai: 'ねない', ta: 'ねた', lesson: 4 },
  { group: 'Group II', masu: 'おしえます', romaji: 'oshiemasu', meaning: 'teach', te: 'おしえて', dictionary: 'おしえる', nai: 'おしえない', ta: 'おしえた', lesson: 7 },
  { group: 'Group II', masu: 'かります', romaji: 'karimasu', meaning: 'borrow', te: 'かりて', dictionary: 'かりる', nai: 'かりない', ta: 'かりた', lesson: 7 },
  { group: 'Group III', masu: 'します', romaji: 'shimasu', meaning: 'do', te: 'して', dictionary: 'する', nai: 'しない', ta: 'した', lesson: 6 },
  { group: 'Group III', masu: 'きます', romaji: 'kimasu', meaning: 'come', te: 'きて', dictionary: 'くる', nai: 'こない', ta: 'きた', lesson: 5 },
  { group: 'Group III', masu: 'べんきょうします', romaji: 'benkyō shimasu', meaning: 'study', te: 'べんきょうして', dictionary: 'べんきょうする', nai: 'べんきょうしない', ta: 'べんきょうした', lesson: 4 }
];
