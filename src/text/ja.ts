import type { Words } from './en';

export const ja: Words = {
  name: '日本語',
  country: '',
  lang: 'ja',
  comma: '、',
  skip: '本文へ移動',
  menu: 'メニュー',
  close: '閉じる',
  pages: 'ページ',
  languages: '言語',
  listen: '聴けるところ',
  made: '[Lipis]が❤️を込めて制作',
  draft:
    'このサイトはまだ下書きです。バンドは[thesmallestcreature.com]にいます。',
  photo: '写真：',
  copy: 'コピー',
  copied: 'コピーしました',

  nav: {
    discography: '音楽',
    videos: 'ビデオ',
    about: 'バンド',
    press: 'プレス',
    shop: 'ショップ',
    contact: 'お問い合わせ',
    epk: 'EPK',
  },

  home: {
    description:
      'キプロス・ラルナカのオルタナティヴ・ロック。「Queen」「What Color Is the Rain」「Magic Beans」「Million」が聴けます。',
    closer: 'もっと近くで見る',
    from: 'キプロス、ラルナカのロックバンド。',
    legs: '人間は4人、足は8本。',
    listen: '「Queen」を聴く',
    quotes: 'メディアの声',
    who: '[私たちについて]。',
  },

  discography: {
    description:
      'The smallest Creatureのアルバムとシングル、そして全曲を短い順に。',
    lead: 'アルバム2枚とシングル2枚。全24曲、3分から6分ちょっとまで。',
    songs: '全曲、いちばん小さい曲から大きい曲へ',
  },

  videos: {
    description:
      'The smallest Creatureのミュージックビデオとリリックビデオ。最新の「Queen」から最初の「Reboot」まで。',
    lead: 'ミュージックビデオ8本とリリックビデオ2本。最新の「Queen」から最初の「Reboot」まで。',
    music: 'ミュージックビデオ',
    lyrics: 'リリックビデオ',
  },

  about: {
    description:
      'キプロス・ラルナカの4人：ステファノス・マルネリディス、パヴロス・パパドプロス、ヤコヴォス・スティリアニディス、アンドレアス・マテウ。',
    lead: '人間が4人、足が8本、生きものは1匹。キプロスのラルナカで、90年代にルーツを持つオルタナティヴ・ロックを鳴らしています。',
    legs: 'どれが誰の足？',
    half: '生きものの上半分。',
    grew: '成長の記録',
    story: {
      2007: 'まだ名前だけ。ステファノスがニューヨークで小さなライブをし、ブルックリンでデモを録るときの名義でした。',
      2016: '故郷のラルナカで、3人のバンドに育ちました。幼なじみのステファノス、ヤコヴォス、ステファノス・ニコラウが「Million」を作ります。',
      2020: 'ベースはパヴロス、ギターはアンドレアス。3人はもう4人になっていて、「Magic Beans」を作ります。',
      2023: 'シングル「What Color Is the Rain」と「Queen」。マスタリングはロンドンのアビー・ロード・スタジオです。',
      2026: 'Fengaros Festivalのラインナップに登場。',
    },
    live: 'ライブでの目撃情報',
    shows: [
      ['Fengaros Festival', 'マルキ、Petrides Farm Park', '2026年夏'],
      ['Needle Festival', 'ラルナカ、ズフリ広場', '2024年5月'],
      ['Savino Live', 'ラルナカ、Dzingovicと共演', '2023年5月'],
      ['Savino Live', 'ラルナカ、新作「Magic Beans」とともに', '2021年7月'],
    ],
    stage: 'ステージをお持ちですか？[ご連絡ください]。',
    back: '最後列から見ると、もっと小さい。2017年8月。',
    flamingo: 'なぜフラミンゴ？',
    lake: '毎年冬になると、ラルナカの塩湖にフラミンゴがやって来ます。ピンク色なのは、そこで食べるもののおかげ。道路からは小さすぎて見えない、ブラインシュリンプと藻です。',
    pink: 'とても小さなものが、とても大きなものを染める',
  },

  press: {
    description:
      '雑誌やブログがThe smallest Creatureについて書いた言葉を、そのまま。',
    lead: '私たちについて書かれた言葉を、原文のまま。あなたの記事は[プレスキット]からどうぞ。',
    band: 'バンドについて',
    voice: 'ステファノス・マルネリディスの声について',
    beans:
      '「October Song」はInternational Songwriting Competitionの準決勝に進出。「Glow」はThe Big TakeoverのJen Danが選ぶ[2020年の50曲]で6位に入りました。',
  },

  shop: {
    description:
      'The smallest CreatureのCDとダウンロード。Bandcampで、バンドから直接。',
    lead: 'バンドから直接お届けします。購入はBandcampで。CDにはダウンロードも付いてきます。',
    cd: (price) => `CD ${price}〜`,
    download: (price) => `ダウンロード ${price}〜`,
    shipping: '発送部門。',
  },

  contact: {
    description:
      'ライブのこと、取材のこと、ただの「こんにちは」も。The smallest Creatureへの連絡はこちら。',
    title: 'ライブのこと、取材のこと、ただの「こんにちは」も',
    copy: 'アドレスをコピー',
    also: '[Instagram]と[Facebook]にもいます。音楽について書く方、ライブを企画する方は、まず[プレスキット]をどうぞ。',
  },

  epk: {
    description:
      'The smallest Creatureのプレスキット。3つのサイズのバイオグラフィー、ダウンロードできる写真とジャケット、基本情報、最初に聴きたい曲、レビュー。',
    lead: '私たちのことを書くために、ステージに上げるために、必要なもの全部。',
    sizes: '3つのサイズのバンド紹介',
    bios: [
      'The smallest Creatureは、キプロスのラルナカ出身のオルタナティヴ・ロック・カルテット。',
      'The smallest Creatureは、キプロスのラルナカ出身のオルタナティヴ・ロック・カルテット。メンバーはステファノス・マルネリディス（ヴォーカル、ギター）、アンドレアス・マテウ（ギター、コーラス）、パヴロス・パパドプロス（ベース）、ヤコヴォス・スティリアニディス（ドラム）。これまでに2枚のアルバム「Million」（2016年）と「Magic Beans」（2020年）、2枚のシングル「What Color Is the Rain」と「Queen」（2023年）を発表している。',
      'The smallest Creatureは2007年ごろ、ステファノス・マルネリディスがニューヨークでの小さなライブやブルックリンで録ったデモに使う名義として始まった。故郷であるキプロスのラルナカで、幼なじみのヤコヴォス・スティリアニディス（ドラム）、ステファノス・ニコラウ（ベース）とともにバンドになる。3人は、かつてパブだった場所の下にあるFishbone Studiosで、ファーストアルバム「Million」（2016年）を録音した。ベースのパヴロス・パパドプロスとギターのアンドレアス・マテウを迎え、トリオはカルテットになった。セカンドアルバム「Magic Beans」（2020年）と、シングル「What Color Is the Rain」「Queen」（2023年）はアンドレアスのプロデュース。シングルのマスタリングは、ロンドンのアビー・ロード・スタジオでアンディ・ウォルターが手がけた。ゆったりとメランコリックな曲から轟音のパンクまで、その根には90年代のオルタナティヴ・ロックがある。2026年にはキプロスのFengaros Festivalのラインナップに名を連ねた。',
    ],
    pictures: '写真とジャケット',
    download:
      '画像を選ぶとダウンロードできます。写真を使うときは、撮影者の名前を添えてください。',
    by: (year, by) => `${year}年、撮影：${by}`,
    facts: '基本情報',
    name: '名前',
    small: 'The smallest Creature（sは小文字）',
    from: '出身',
    larnaca: 'キプロス、ラルナカ',
    plays: 'ジャンル',
    rock: 'オルタナティヴ・ロック',
    influences: '影響を受けた音楽',
    songs: '最初に聴くならこの5曲',
    quotes: 'メディアの声',
    all: 'すべてのレビュー',
    else: 'そのほか',
    more: '大きなサイズの写真、テクニカルライダー、ライブや取材については、[mail@thesmallestcreature.com]までご連絡ください。',
  },

  record: {
    single: 'シングル',
    album: 'アルバム',
    description: (kind, month) => `The smallest Creatureの${kind}、${month}。`,
    listen: 'ここで聴く',
    player: (title) => `Bandcampの「${title}」`,
    color: 'あなたには何色に見えますか？',
    songs: (count) => `全${count}曲、長い曲ほど大きな文字で`,
    cover: (title) => `「${title}」のジャケット：`,
    credits: '誰が何をしたか',
    watch: '観る',
    quotes: 'この作品へのレビュー',
  },

  records: {
    queen: {
      about:
        '前に進むべきときに振り返ってしまうことを、重いギターと最後の長いソロで。ひとつ前のシングルと同じく、パンデミックの最初の数か月に書いたスケッチから生まれました。',
      cover: '黒い背景に赤と黄色の形、その中に目を閉じた顔',
    },
    'what-color-is-the-rain': {
      about:
        '行進のようなビートが、最後は大音量に。混沌に立ち向かい、少しだけ足を止めて耳をすます歌です。',
      cover: '紫の空に立つ送電塔のてっぺんに、濃い青の嵐の雲',
    },
    'magic-beans': {
      about:
        'セカンドアルバムで、カルテットとしては最初の作品。2020年にHot Soap Studiosで録音とミックス、プロデュースはギターのアンドレアス・マテウ。',
      cover: '暗闇で光る長い枝を伸ばした神経細胞',
    },
    million: {
      about:
        '3人で作ったファーストアルバム。ラルナカのFishbone Studios、かつてBarrel Houseというパブだった場所の下で録音。「Reboot」「Copenhagen」「Spring」「Enchanting」は先にシングルとして出ました。',
      cover: '暗い部屋の古いテレビ、画面には砂嵐',
    },
  },

  people: {
    stefanos: 'ステファノス・マルネリディス',
    pavlos: 'パヴロス・パパドプロス',
    iacovos: 'ヤコヴォス・スティリアニディス',
    andreas: 'アンドレアス・マテウ',
    stephanos: 'ステファノス・ニコラウ',
    mikaella: 'ミカエラ・ツァンガリ',
    marios: 'マリオス・ハジコス',
    george: 'ジョージ・シリング',
    andy: 'アンディ・ウォルター（ロンドン、アビー・ロード・スタジオ）',
  },

  roles: {
    vocals: 'ヴォーカル',
    guitar: 'ギター',
    backing: 'コーラス',
    bass: 'ベース',
    drums: 'ドラム',
    cello: '「Spring」と「Sleep Baby」のチェロ',
    songs: 'ソングライティング',
    producer: 'プロデュース',
    coproducer: '共同プロデュース',
    recording: '録音',
    mix: 'ミックス',
    mastering: 'マスタリング',
  },

  photos: {
    wide: '暗い壁の前、赤と青の光の中に並ぶバンドの4人',
    tall: '赤と青の光の中に立つバンドの4人、頭からつま先まで',
    square: '赤と青の光の中で寄り添うバンドの4人',
    container: '長いコンテナの上に足をぶら下げて座る、とても小さなバンドの4人',
    wall: '大きな白い壁の足もとに立つ、とても小さなバンドの4人',
    door: '傷だらけの金属の扉にもたれるバンドの4人',
    stage: '赤いリボンの巨大な壁があるステージと、遠くてとても小さなバンド',
    ribbons: '紫の光のステージに立つバンド、後ろにはリボンの壁',
  },

  lost: {
    title: 'ページが見つかりません',
    text: 'このページは小さすぎて見つかりません。もともとなかったのかもしれません。[ホームへ]',
  },
};
