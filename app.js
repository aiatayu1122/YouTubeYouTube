(() => {
  'use strict';

  const STORAGE_KEY = 'tubequeue_v1';
  const SAMPLE_CATALOG_VERSION = 4;
  const MAX_HISTORY = 100;

  // 指定41チャンネルの実在YouTube動画（通常動画 + ショート、すべてoEmbed確認済み）
  function createSampleVideos() {
    const now = Date.now();
    return [
      { id: 'ch-1-1', source: 'youtube', videoId: 'fesdbmI_mZ0', url: 'https://www.youtube.com/watch?v=fesdbmI_mZ0', title: "時間を止めたり超能力を使ってドッキリマインクラフトww【まいくら / マインクラフト】", channel: "けなそゆ", channelGroup: "けなそゆ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/fesdbmI_mZ0/hqdefault.jpg', isShort: false, addedAt: now - 123000 },
      { id: 'ch-1-2', source: 'youtube', videoId: 'dgOl-s3Rn5Q', url: 'https://www.youtube.com/watch?v=dgOl-s3Rn5Q', title: "最強ドラゴン「ヤマタノオロチ」を作ってドッキリマインクラフト 【まいくら / マインクラフト】", channel: "けなそゆ", channelGroup: "けなそゆ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/dgOl-s3Rn5Q/hqdefault.jpg', isShort: false, addedAt: now - 122000 },
      { id: 'ch-1-3', source: 'youtube', videoId: 'g3-BJutqpHc', url: 'https://www.youtube.com/shorts/g3-BJutqpHc', title: "クリスマスプレゼントでモテが決まる世界", channel: "けなそゆ", channelGroup: "けなそゆ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/g3-BJutqpHc/hqdefault.jpg', isShort: true, addedAt: now - 121000 },
      { id: 'ch-2-1', source: 'youtube', videoId: 'NCNvgdY3UlI', url: 'https://www.youtube.com/watch?v=NCNvgdY3UlI', title: "プールをひたすら掃除してお金を稼ぐロブロックス...(roblox)", channel: "けなそゆ【ロブロブch】", channelGroup: "けなそゆロブ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/NCNvgdY3UlI/hqdefault.jpg', isShort: false, addedAt: now - 120000 },
      { id: 'ch-2-2', source: 'youtube', videoId: '8trZBwiHknU', url: 'https://www.youtube.com/watch?v=8trZBwiHknU', title: "ライバルの新アプデ鬼課金して調査しまくるロブロックス..オニキス目指す...(roblox)", channel: "けなそゆ【ロブロブch】", channelGroup: "けなそゆロブ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/8trZBwiHknU/hqdefault.jpg', isShort: false, addedAt: now - 119000 },
      { id: 'ch-2-3', source: 'youtube', videoId: 'O6CzvdiSRtU', url: 'https://www.youtube.com/shorts/O6CzvdiSRtU', title: "1日1回、時を止められる世界", channel: "けなそゆ【ロブロブch】", channelGroup: "けなそゆロブ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/O6CzvdiSRtU/hqdefault.jpg', isShort: true, addedAt: now - 118000 },
      { id: 'ch-3-1', source: 'youtube', videoId: 'HhVrnVSzV-Y', url: 'https://www.youtube.com/watch?v=HhVrnVSzV-Y', title: "謎のエイリアンが出現する「エリア51」を調査した結果【ロブロックス / ROBLOX】", channel: "けなたろう「けなそゆの弟」", channelGroup: "けなたろう", duration: 0, thumbnail: 'https://i.ytimg.com/vi/HhVrnVSzV-Y/hqdefault.jpg', isShort: false, addedAt: now - 117000 },
      { id: 'ch-3-2', source: 'youtube', videoId: 'wG4nLXUtgSI', url: 'https://www.youtube.com/watch?v=wG4nLXUtgSI', title: "ルーレットで出た武器だけでライバルPvP対決👻【ロブロックス / ROBLOX】", channel: "けなたろう「けなそゆの弟」", channelGroup: "けなたろう", duration: 0, thumbnail: 'https://i.ytimg.com/vi/wG4nLXUtgSI/hqdefault.jpg', isShort: false, addedAt: now - 116000 },
      { id: 'ch-3-3', source: 'youtube', videoId: 'jTdWT2UcyM0', url: 'https://www.youtube.com/shorts/jTdWT2UcyM0', title: "職員室に入ると若返る世界", channel: "けなたろう「けなそゆの弟」", channelGroup: "けなたろう", duration: 0, thumbnail: 'https://i.ytimg.com/vi/jTdWT2UcyM0/hqdefault.jpg', isShort: true, addedAt: now - 115000 },
      { id: 'ch-4-1', source: 'youtube', videoId: 'f4UEyMl57s4', url: 'https://www.youtube.com/watch?v=f4UEyMl57s4', title: "【ベッドウォーズ】1000☆8人集めて戦ってみた！", channel: "Mr.ピピちゃんねる", channelGroup: "ぴぴちゃんねる", duration: 0, thumbnail: 'https://i.ytimg.com/vi/f4UEyMl57s4/hqdefault.jpg', isShort: false, addedAt: now - 114000 },
      { id: 'ch-4-2', source: 'youtube', videoId: 'JNWxOus9YVA', url: 'https://www.youtube.com/watch?v=JNWxOus9YVA', title: "【緊急】ハイピクセルトーナメント終了のお知らせ。", channel: "Mr.ピピちゃんねる", channelGroup: "ぴぴちゃんねる", duration: 0, thumbnail: 'https://i.ytimg.com/vi/JNWxOus9YVA/hqdefault.jpg', isShort: false, addedAt: now - 113000 },
      { id: 'ch-4-3', source: 'youtube', videoId: '0JTDf45uAp4', url: 'https://www.youtube.com/shorts/0JTDf45uAp4', title: "100%壊されない最強のフェイク防衛！ #minecraft #ベッドウォーズ  #マインクラフト #マイクラ #ハイピクセル", channel: "Mr.ピピちゃんねる", channelGroup: "ぴぴちゃんねる", duration: 0, thumbnail: 'https://i.ytimg.com/vi/0JTDf45uAp4/hqdefault.jpg', isShort: true, addedAt: now - 112000 },
      { id: 'ch-5-1', source: 'youtube', videoId: 'rADMUipJYFE', url: 'https://www.youtube.com/watch?v=rADMUipJYFE', title: "【コント】英語禁止しりとりしたらアホ解答連発したんだがｗｗ　(マイッキー声真似・まいぜん・maizen・アニメ）", channel: "みやっちもんちっち", channelGroup: "みやっちもんちっち", duration: 0, thumbnail: 'https://i.ytimg.com/vi/rADMUipJYFE/hqdefault.jpg', isShort: false, addedAt: now - 111000 },
      { id: 'ch-5-2', source: 'youtube', videoId: 'opa1zV8Xkl0', url: 'https://www.youtube.com/watch?v=opa1zV8Xkl0', title: "【コント】闇落ちしたサンタが子供のプレゼントを奪いに来たんだがｗｗ　(マイッキー声真似・まいぜん・maizen・アニメ）", channel: "みやっちもんちっち", channelGroup: "みやっちもんちっち", duration: 0, thumbnail: 'https://i.ytimg.com/vi/opa1zV8Xkl0/hqdefault.jpg', isShort: false, addedAt: now - 110000 },
      { id: 'ch-5-3', source: 'youtube', videoId: 'XzUuHb76MnI', url: 'https://www.youtube.com/shorts/XzUuHb76MnI', title: "スカイダイビングでパラシュート付けるの忘れたヤツがおこした奇跡ww　＃まいぜん　＃まいぜんシスターズ　＃あるある　＃学校あるある　＃コント", channel: "みやっちもんちっち", channelGroup: "みやっちもんちっち", duration: 0, thumbnail: 'https://i.ytimg.com/vi/XzUuHb76MnI/hqdefault.jpg', isShort: true, addedAt: now - 109000 },
      { id: 'ch-6-1', source: 'youtube', videoId: 'GznPn7fHxy8', url: 'https://www.youtube.com/watch?v=GznPn7fHxy8', title: "貧乏 vs 金持ち：世界一豪華な山のホテル作り対決", channel: "まいぜんシスターズ", channelGroup: "まいぜん", duration: 0, thumbnail: 'https://i.ytimg.com/vi/GznPn7fHxy8/hqdefault.jpg', isShort: false, addedAt: now - 108000 },
      { id: 'ch-6-2', source: 'youtube', videoId: '3_hj-j5o7h4', url: 'https://www.youtube.com/watch?v=3_hj-j5o7h4', title: "ベッドの中にセキュリティハウスを作った結果！？", channel: "まいぜんシスターズ", channelGroup: "まいぜん", duration: 0, thumbnail: 'https://i.ytimg.com/vi/3_hj-j5o7h4/hqdefault.jpg', isShort: false, addedAt: now - 107000 },
      { id: 'ch-6-3', source: 'youtube', videoId: '8OIa-kVYxjU', url: 'https://www.youtube.com/shorts/8OIa-kVYxjU', title: "まいぜんシスターズがサンタになった結果！？", channel: "まいぜんシスターズ", channelGroup: "まいぜん", duration: 0, thumbnail: 'https://i.ytimg.com/vi/8OIa-kVYxjU/hqdefault.jpg', isShort: true, addedAt: now - 106000 },
      { id: 'ch-7-1', source: 'youtube', videoId: 'd9wOvcu0XkU', url: 'https://www.youtube.com/watch?v=d9wOvcu0XkU', title: "怪人が街にいる世界 S級0位編", channel: "しいちゃんねる", channelGroup: "しいちゃんねる", duration: 0, thumbnail: 'https://i.ytimg.com/vi/d9wOvcu0XkU/hqdefault.jpg', isShort: false, addedAt: now - 105000 },
      { id: 'ch-7-2', source: 'youtube', videoId: 'eBNUt7WQUl4', url: 'https://www.youtube.com/watch?v=eBNUt7WQUl4', title: "異世界に飛ばされたら、ぼくが魔王でした", channel: "しいちゃんねる", channelGroup: "しいちゃんねる", duration: 0, thumbnail: 'https://i.ytimg.com/vi/eBNUt7WQUl4/hqdefault.jpg', isShort: false, addedAt: now - 104000 },
      { id: 'ch-7-3', source: 'youtube', videoId: 'FtyK9CfLJ-Q', url: 'https://www.youtube.com/shorts/FtyK9CfLJ-Q', title: "怪盗は伝説の絵を盗む", channel: "しいちゃんねる", channelGroup: "しいちゃんねる", duration: 0, thumbnail: 'https://i.ytimg.com/vi/FtyK9CfLJ-Q/hqdefault.jpg', isShort: true, addedAt: now - 103000 },
      { id: 'ch-8-1', source: 'youtube', videoId: 'd1I4JRzhZdw', url: 'https://www.youtube.com/watch?v=d1I4JRzhZdw', title: "【ホームアローン５】 クリスマスに命を狙われるひとりぼっちの小学生", channel: "ニューポテトパーティー", channelGroup: "ニューポテトパーティー", duration: 0, thumbnail: 'https://i.ytimg.com/vi/d1I4JRzhZdw/hqdefault.jpg', isShort: false, addedAt: now - 102000 },
      { id: 'ch-8-2', source: 'youtube', videoId: 'z75nU97O370', url: 'https://www.youtube.com/watch?v=z75nU97O370', title: "【総集編】最終章に向けておさらい！HA２〜４一気見総集編", channel: "ニューポテトパーティー", channelGroup: "ニューポテトパーティー", duration: 0, thumbnail: 'https://i.ytimg.com/vi/z75nU97O370/hqdefault.jpg', isShort: false, addedAt: now - 101000 },
      { id: 'ch-8-3', source: 'youtube', videoId: 'jEg-NHJUzxw', url: 'https://www.youtube.com/shorts/jEg-NHJUzxw', title: "みんなで一狩り行こうぜ！", channel: "ニューポテトパーティー", channelGroup: "ニューポテトパーティー", duration: 0, thumbnail: 'https://i.ytimg.com/vi/jEg-NHJUzxw/hqdefault.jpg', isShort: true, addedAt: now - 100000 },
      { id: 'ch-9-1', source: 'youtube', videoId: '6QPlASeZBgg', url: 'https://www.youtube.com/watch?v=6QPlASeZBgg', title: "食べて食べて食べまくるモッパンロブロックス【ロブロックス/Roblox】", channel: "ウォーターチャレンジ", channelGroup: "ウォーターチャレンジ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/6QPlASeZBgg/hqdefault.jpg', isShort: false, addedAt: now - 99000 },
      { id: 'ch-9-2', source: 'youtube', videoId: 'kLlTsSgRG0g', url: 'https://www.youtube.com/watch?v=kLlTsSgRG0g', title: "色がない世界に色をつけるマインクラフト【 マイクラ / マインクラフト 】", channel: "ウォーターチャレンジ", channelGroup: "ウォーターチャレンジ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/kLlTsSgRG0g/hqdefault.jpg', isShort: false, addedAt: now - 98000 },
      { id: 'ch-9-3', source: 'youtube', videoId: '7AG0BaMZi6Y', url: 'https://www.youtube.com/shorts/7AG0BaMZi6Y', title: "危険すぎるセキュリティからお宝を盗め　俺たち怪盗兄弟【 マイクラ / マインクラフト 】", channel: "ウォーターチャレンジ", channelGroup: "ウォーターチャレンジ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/7AG0BaMZi6Y/hqdefault.jpg', isShort: true, addedAt: now - 97000 },
      { id: 'ch-10-1', source: 'youtube', videoId: 'wCs3DMYiJAg', url: 'https://www.youtube.com/watch?v=wCs3DMYiJAg', title: "不法侵入でサンタクロースを捕獲し警察に通報する小学生の末路【ショートドラマ】", channel: "アイルトンモカ", channelGroup: "アイルトンモカ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/wCs3DMYiJAg/hqdefault.jpg', isShort: false, addedAt: now - 96000 },
      { id: 'ch-10-2', source: 'youtube', videoId: 'kF_nRUJLdvo', url: 'https://www.youtube.com/watch?v=kF_nRUJLdvo', title: "【松本花山vs獣塚完全決着】本当は不良なのに陰キャになりすます高校生の日常【コントVol.615】", channel: "アイルトンモカ", channelGroup: "アイルトンモカ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/kF_nRUJLdvo/hqdefault.jpg', isShort: false, addedAt: now - 95000 },
      { id: 'ch-10-3', source: 'youtube', videoId: 'Wrv4N6wNlP0', url: 'https://www.youtube.com/shorts/Wrv4N6wNlP0', title: "荷物検査で教師にガチ恋なのバレる女子#shorts#コント#ドラマ", channel: "アイルトンモカ", channelGroup: "アイルトンモカ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/Wrv4N6wNlP0/hqdefault.jpg', isShort: true, addedAt: now - 94000 },
      { id: 'ch-11-1', source: 'youtube', videoId: '6XReUMDsleg', url: 'https://www.youtube.com/watch?v=6XReUMDsleg', title: "アリの巣を歯ブラシで浄化する", channel: "おーちゃんねる", channelGroup: "おーちゃんねる", duration: 0, thumbnail: 'https://i.ytimg.com/vi/6XReUMDsleg/hqdefault.jpg', isShort: false, addedAt: now - 93000 },
      { id: 'ch-11-2', source: 'youtube', videoId: 'P3Rjp5Q2K1g', url: 'https://www.youtube.com/watch?v=P3Rjp5Q2K1g', title: "漁港でなんかデカいのきた", channel: "おーちゃんねる", channelGroup: "おーちゃんねる", duration: 0, thumbnail: 'https://i.ytimg.com/vi/P3Rjp5Q2K1g/hqdefault.jpg', isShort: false, addedAt: now - 92000 },
      { id: 'ch-11-3', source: 'youtube', videoId: 'J4mI7s3Uo6g', url: 'https://www.youtube.com/shorts/J4mI7s3Uo6g', title: "スーパーで買った瀕死のエビを水槽に入れると#shorts", channel: "おーちゃんねる", channelGroup: "おーちゃんねる", duration: 0, thumbnail: 'https://i.ytimg.com/vi/J4mI7s3Uo6g/hqdefault.jpg', isShort: true, addedAt: now - 91000 },
      { id: 'ch-12-1', source: 'youtube', videoId: 'OSoJC1Vw37c', url: 'https://www.youtube.com/watch?v=OSoJC1Vw37c', title: "大阪の「絶対に検索してはいけない場所」5つに行ったらガチすぎて震えた", channel: "マイコちゃん[MAIKO]", channelGroup: "まいこちゃん", duration: 0, thumbnail: 'https://i.ytimg.com/vi/OSoJC1Vw37c/hqdefault.jpg', isShort: false, addedAt: now - 90000 },
      { id: 'ch-12-2', source: 'youtube', videoId: 'zuzTMg6kzQU', url: 'https://www.youtube.com/watch?v=zuzTMg6kzQU', title: "山奥で見つけたアスレチックに挑戦したら難易度高すぎて死にかけた...", channel: "マイコちゃん[MAIKO]", channelGroup: "まいこちゃん", duration: 0, thumbnail: 'https://i.ytimg.com/vi/zuzTMg6kzQU/hqdefault.jpg', isShort: false, addedAt: now - 89000 },
      { id: 'ch-12-3', source: 'youtube', videoId: 'IOrxY3p3bnc', url: 'https://www.youtube.com/shorts/IOrxY3p3bnc', title: "撮影で死ぬかと思った瞬間💀", channel: "マイコちゃん[MAIKO]", channelGroup: "まいこちゃん", duration: 0, thumbnail: 'https://i.ytimg.com/vi/IOrxY3p3bnc/hqdefault.jpg', isShort: true, addedAt: now - 88000 },
      { id: 'ch-13-1', source: 'youtube', videoId: 'hsKlk3SBWN8', url: 'https://www.youtube.com/watch?v=hsKlk3SBWN8', title: "死なないゴーレムの都市伝説を検証してみた【まいくら・マインクラフト】", channel: "YASUGOYA:ヤスゴヤ", channelGroup: "やすごや", duration: 0, thumbnail: 'https://i.ytimg.com/vi/hsKlk3SBWN8/hqdefault.jpg', isShort: false, addedAt: now - 87000 },
      { id: 'ch-13-2', source: 'youtube', videoId: '3GPjLS-fYN8', url: 'https://www.youtube.com/watch?v=3GPjLS-fYN8', title: "『巨大ムカデ』で友達にイタズラしてみたw【まいくら・マインクラフト】", channel: "YASUGOYA:ヤスゴヤ", channelGroup: "やすごや", duration: 0, thumbnail: 'https://i.ytimg.com/vi/3GPjLS-fYN8/hqdefault.jpg', isShort: false, addedAt: now - 86000 },
      { id: 'ch-13-3', source: 'youtube', videoId: 'U1Bv2M2-xc8', url: 'https://www.youtube.com/shorts/U1Bv2M2-xc8', title: "人生を早送りできる男", channel: "YASUGOYA:ヤスゴヤ", channelGroup: "やすごや", duration: 0, thumbnail: 'https://i.ytimg.com/vi/U1Bv2M2-xc8/hqdefault.jpg', isShort: true, addedAt: now - 85000 },
      { id: 'ch-14-1', source: 'youtube', videoId: 'gz8vzfBllUc', url: 'https://www.youtube.com/watch?v=gz8vzfBllUc', title: "本当にあったガチでヤバいカンニングの手口4選【アニメ】【マンガ】", channel: "ペケペケ!ペケッツくん", channelGroup: "ぺけっつ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/gz8vzfBllUc/hqdefault.jpg', isShort: false, addedAt: now - 84000 },
      { id: 'ch-14-2', source: 'youtube', videoId: 'ttoB9GsaxBA', url: 'https://www.youtube.com/watch?v=ttoB9GsaxBA', title: "今はもうない？昔の学校で禁止されていたこと4選【アニメ】【マンガ】", channel: "ペケペケ!ペケッツくん", channelGroup: "ぺけっつ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/ttoB9GsaxBA/hqdefault.jpg', isShort: false, addedAt: now - 83000 },
      { id: 'ch-14-3', source: 'youtube', videoId: 'OTGhfsXJ6sA', url: 'https://www.youtube.com/shorts/OTGhfsXJ6sA', title: "メリーさんの電話に出たおバカな宇宙人 #ペケッツ#都市伝説", channel: "ペケペケ!ペケッツくん", channelGroup: "ぺけっつ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/OTGhfsXJ6sA/hqdefault.jpg', isShort: true, addedAt: now - 82000 },
      { id: 'ch-15-1', source: 'youtube', videoId: 'NSvqVBWexZ8', url: 'https://www.youtube.com/watch?v=NSvqVBWexZ8', title: "50体配合させて完成するSクラスのモンスターがラスボス級すぎたｗ #最終回 【ドラクエモンスターズ4】", channel: "ふうはや", channelGroup: "ふうはや", duration: 0, thumbnail: 'https://i.ytimg.com/vi/NSvqVBWexZ8/hqdefault.jpg', isShort: false, addedAt: now - 81000 },
      { id: 'ch-15-2', source: 'youtube', videoId: 'UXXVgnvXMQM', url: 'https://www.youtube.com/watch?v=UXXVgnvXMQM', title: "スライムたちがとんでもない強さをしている件について... #3【ドラクエモンスターズ4】", channel: "ふうはや", channelGroup: "ふうはや", duration: 0, thumbnail: 'https://i.ytimg.com/vi/UXXVgnvXMQM/hqdefault.jpg', isShort: false, addedAt: now - 80000 },
      { id: 'ch-15-3', source: 'youtube', videoId: '2alvT_H_dMU', url: 'https://www.youtube.com/shorts/2alvT_H_dMU', title: "たった1匹で全てを変えられる動物", channel: "ふうはや", channelGroup: "ふうはや", duration: 0, thumbnail: 'https://i.ytimg.com/vi/2alvT_H_dMU/hqdefault.jpg', isShort: true, addedAt: now - 79000 },
      { id: 'ch-16-1', source: 'youtube', videoId: 'SKUDXaYoAEs', url: 'https://www.youtube.com/watch?v=SKUDXaYoAEs', title: "卵を盗む『運営が消し忘れた秘密』を管理者パネル都市伝説使って知ってしまった結果、、、【ロブロックス/ROBLOX】", channel: "ミスターらいとさん", channelGroup: "ミスターライト", duration: 0, thumbnail: 'https://i.ytimg.com/vi/SKUDXaYoAEs/hqdefault.jpg', isShort: false, addedAt: now - 78000 },
      { id: 'ch-16-2', source: 'youtube', videoId: 'zBGd1_S1Ljo', url: 'https://www.youtube.com/watch?v=zBGd1_S1Ljo', title: "卵を盗む『バグ技で出る秘密の部屋』を管理者パネル使って都市伝説を調査した結果…【ROBLOX/ロブロックス】", channel: "ミスターらいとさん", channelGroup: "ミスターライト", duration: 0, thumbnail: 'https://i.ytimg.com/vi/zBGd1_S1Ljo/hqdefault.jpg', isShort: false, addedAt: now - 77000 },
      { id: 'ch-16-3', source: 'youtube', videoId: 'gAw7mVZecEw', url: 'https://www.youtube.com/shorts/gAw7mVZecEw', title: "卵を盗む最強のボスを裏技で弱くする方法【ロブロックス/ROBLOX】", channel: "ミスターらいとさん", channelGroup: "ミスターライト", duration: 0, thumbnail: 'https://i.ytimg.com/vi/gAw7mVZecEw/hqdefault.jpg', isShort: true, addedAt: now - 76000 },
      { id: 'ch-17-1', source: 'youtube', videoId: 'Q4sw2MOgRuk', url: 'https://www.youtube.com/watch?v=Q4sw2MOgRuk', title: "自分の家が最強ロボットになって襲ってくるドッキリｗｗ【まいくら・マインクラフト】", channel: "なるかみ", channelGroup: "なるかみ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/Q4sw2MOgRuk/hqdefault.jpg', isShort: false, addedAt: now - 75000 },
      { id: 'ch-17-2', source: 'youtube', videoId: 'Kv7frRYA18A', url: 'https://www.youtube.com/watch?v=Kv7frRYA18A', title: "超巨大な掃除ロボットでゴミ屋敷を大掃除してみた！【まいくら・マインクラフト】", channel: "なるかみ", channelGroup: "なるかみ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/Kv7frRYA18A/hqdefault.jpg', isShort: false, addedAt: now - 74000 },
      { id: 'ch-17-3', source: 'youtube', videoId: 'd-kigmniOMg', url: 'https://www.youtube.com/shorts/d-kigmniOMg', title: "動画の秘密", channel: "なるかみ", channelGroup: "なるかみ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/d-kigmniOMg/hqdefault.jpg', isShort: true, addedAt: now - 73000 },
      { id: 'ch-18-1', source: 'youtube', videoId: 'W5gpjAUupaI', url: 'https://www.youtube.com/watch?v=W5gpjAUupaI', title: "【マイクラ】自称有名Youtuberの『クソガキ』に家を燃やされたので100倍返ししたったｗｗｗｗｗ【マインクラフト】【Minecraft】", channel: "しうん", channelGroup: "しうん", duration: 0, thumbnail: 'https://i.ytimg.com/vi/W5gpjAUupaI/hqdefault.jpg', isShort: false, addedAt: now - 72000 },
      { id: 'ch-18-2', source: 'youtube', videoId: 'xOYBYKelTJo', url: 'https://www.youtube.com/watch?v=xOYBYKelTJo', title: "【マイクラ】イキリ小学生が『泥棒』していたことが発覚したので村をすべて爆破します【マインクラフト】【Minecraft】", channel: "しうん", channelGroup: "しうん", duration: 0, thumbnail: 'https://i.ytimg.com/vi/xOYBYKelTJo/hqdefault.jpg', isShort: false, addedAt: now - 71000 },
      { id: 'ch-18-3', source: 'youtube', videoId: 'lvHZ-VQvPmE', url: 'https://www.youtube.com/shorts/lvHZ-VQvPmE', title: "To be continuedを回避するやつ20 #minecraft", channel: "しうん", channelGroup: "しうん", duration: 0, thumbnail: 'https://i.ytimg.com/vi/lvHZ-VQvPmE/hqdefault.jpg', isShort: true, addedAt: now - 70000 },
      { id: 'ch-19-1', source: 'youtube', videoId: '0j1KaLRNVWA', url: 'https://www.youtube.com/watch?v=0j1KaLRNVWA', title: "ヤバイ虫がいた！！！！！！", channel: "むし岡だいき", channelGroup: "むしおかだいき", duration: 0, thumbnail: 'https://i.ytimg.com/vi/0j1KaLRNVWA/hqdefault.jpg', isShort: false, addedAt: now - 69000 },
      { id: 'ch-19-2', source: 'youtube', videoId: 'TuxEs6ZxN3U', url: 'https://www.youtube.com/watch?v=TuxEs6ZxN3U', title: "4年間ありがとうございました", channel: "むし岡だいき", channelGroup: "むしおかだいき", duration: 0, thumbnail: 'https://i.ytimg.com/vi/TuxEs6ZxN3U/hqdefault.jpg', isShort: false, addedAt: now - 68000 },
      { id: 'ch-19-3', source: 'youtube', videoId: 'Mh4Kf7F5gJo', url: 'https://www.youtube.com/shorts/Mh4Kf7F5gJo', title: "【ガチ】頭にマダニが刺さって病院送りに...", channel: "むし岡だいき", channelGroup: "むしおかだいき", duration: 0, thumbnail: 'https://i.ytimg.com/vi/Mh4Kf7F5gJo/hqdefault.jpg', isShort: true, addedAt: now - 67000 },
      { id: 'ch-20-1', source: 'youtube', videoId: '5UXdsHCOhzY', url: 'https://www.youtube.com/watch?v=5UXdsHCOhzY', title: "【子供必見】絶対回した方がいい『面白すぎるガチャ10個』が神おもちゃすぎて一生遊べるww", channel: "ティアロ疾風伝", channelGroup: "てぃあろ疾風伝", duration: 0, thumbnail: 'https://i.ytimg.com/vi/5UXdsHCOhzY/hqdefault.jpg', isShort: false, addedAt: now - 66000 },
      { id: 'ch-20-2', source: 'youtube', videoId: 'E17hg6oqWfs', url: 'https://www.youtube.com/watch?v=E17hg6oqWfs', title: "【警告】遭遇したら終わり…街中にいる『危険な未確認生物』を探したら死にかけて一生のトラウマになった。", channel: "ティアロ疾風伝", channelGroup: "てぃあろ疾風伝", duration: 0, thumbnail: 'https://i.ytimg.com/vi/E17hg6oqWfs/hqdefault.jpg', isShort: false, addedAt: now - 65000 },
      { id: 'ch-20-3', source: 'youtube', videoId: '5UMVc5cedzU', url: 'https://www.youtube.com/shorts/5UMVc5cedzU', title: "ほとんどの子供が知らない『学校のヒミツ』…#shorts #ティアロ疾風伝 #学校 #雑学", channel: "ティアロ疾風伝", channelGroup: "てぃあろ疾風伝", duration: 0, thumbnail: 'https://i.ytimg.com/vi/5UMVc5cedzU/hqdefault.jpg', isShort: true, addedAt: now - 64000 },
      { id: 'ch-21-1', source: 'youtube', videoId: 'ascYbtE5YxU', url: 'https://www.youtube.com/watch?v=ascYbtE5YxU', title: "うわあああああああああああ！！！！！！！！！！", channel: "うごめ紀", channelGroup: "うごめき", duration: 0, thumbnail: 'https://i.ytimg.com/vi/ascYbtE5YxU/hqdefault.jpg', isShort: false, addedAt: now - 63000 },
      { id: 'ch-21-2', source: 'youtube', videoId: 'CDLys4fI0fs', url: 'https://www.youtube.com/watch?v=CDLys4fI0fs', title: "世界でいちばん臭い虫、やばすぎる", channel: "うごめ紀", channelGroup: "うごめき", duration: 0, thumbnail: 'https://i.ytimg.com/vi/CDLys4fI0fs/hqdefault.jpg', isShort: false, addedAt: now - 62000 },
      { id: 'ch-21-3', source: 'youtube', videoId: 'SIkveFwuA4Y', url: 'https://www.youtube.com/shorts/SIkveFwuA4Y', title: "アメリカで「素数ゼミ」の大爆音を聞いてきた", channel: "うごめ紀", channelGroup: "うごめき", duration: 0, thumbnail: 'https://i.ytimg.com/vi/SIkveFwuA4Y/hqdefault.jpg', isShort: true, addedAt: now - 61000 },
      { id: 'ch-22-1', source: 'youtube', videoId: 'urmOx4e9yx4', url: 'https://www.youtube.com/watch?v=urmOx4e9yx4', title: "【マイクラ映画】村人マン vs 闇のヒーロー『ブラッディエース』", channel: "やぎさん", channelGroup: "やぎさん", duration: 0, thumbnail: 'https://i.ytimg.com/vi/urmOx4e9yx4/hqdefault.jpg', isShort: false, addedAt: now - 60000 },
      { id: 'ch-22-2', source: 'youtube', videoId: 'PmMXU_1LovI', url: 'https://www.youtube.com/watch?v=PmMXU_1LovI', title: "【マイクラ映画】ガガピーと伝説のお宝を探す冒険に出た結果...", channel: "やぎさん", channelGroup: "やぎさん", duration: 0, thumbnail: 'https://i.ytimg.com/vi/PmMXU_1LovI/hqdefault.jpg', isShort: false, addedAt: now - 59000 },
      { id: 'ch-22-3', source: 'youtube', videoId: 'YJau5oex0Gw', url: 'https://www.youtube.com/shorts/YJau5oex0Gw', title: "村人マン vs ぺんらいと #マイクラ #マインクラフト", channel: "やぎさん", channelGroup: "やぎさん", duration: 0, thumbnail: 'https://i.ytimg.com/vi/YJau5oex0Gw/hqdefault.jpg', isShort: true, addedAt: now - 58000 },
      { id: 'ch-23-1', source: 'youtube', videoId: 'xA0t-oiuN40', url: 'https://www.youtube.com/watch?v=xA0t-oiuN40', title: "須藤近一の非日常 テーマソング 2023 合唱(サム・小笠原博士・ウニ・砂糖しお・ももな・煌神輝々) ver", channel: "サムのヘタレ英雄譚", channelGroup: "サムのヘタレ英雄", duration: 0, thumbnail: 'https://i.ytimg.com/vi/xA0t-oiuN40/hqdefault.jpg', isShort: false, addedAt: now - 57000 },
      { id: 'ch-23-2', source: 'youtube', videoId: 'rz1x-VdcWb8', url: 'https://www.youtube.com/watch?v=rz1x-VdcWb8', title: "自分のアニメイラストをAIに食わせた結果、神オープニングになった　須藤近一の非日常　OP オープニング", channel: "サムのヘタレ英雄譚", channelGroup: "サムのヘタレ英雄", duration: 0, thumbnail: 'https://i.ytimg.com/vi/rz1x-VdcWb8/hqdefault.jpg', isShort: false, addedAt: now - 56000 },
      { id: 'ch-23-3', source: 'youtube', videoId: 'ZUIRnUQ5oSo', url: 'https://www.youtube.com/shorts/ZUIRnUQ5oSo', title: "くらえナメクジ！", channel: "サムのヘタレ英雄譚", channelGroup: "サムのヘタレ英雄", duration: 0, thumbnail: 'https://i.ytimg.com/vi/ZUIRnUQ5oSo/hqdefault.jpg', isShort: true, addedAt: now - 55000 },
      { id: 'ch-24-1', source: 'youtube', videoId: '1kg7r-Sd8rU', url: 'https://www.youtube.com/watch?v=1kg7r-Sd8rU', title: "閉園後のトランポリンパークで遊んでみた...", channel: "けえ【島育ち】", channelGroup: "けえ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/1kg7r-Sd8rU/hqdefault.jpg', isShort: false, addedAt: now - 54000 },
      { id: 'ch-24-2', source: 'youtube', videoId: 'AfYO1-EBjVM', url: 'https://www.youtube.com/watch?v=AfYO1-EBjVM', title: "絶対に会ってはいけない未確認生物を10個調べてみた...", channel: "けえ【島育ち】", channelGroup: "けえ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/AfYO1-EBjVM/hqdefault.jpg', isShort: false, addedAt: now - 53000 },
      { id: 'ch-24-3', source: 'youtube', videoId: 'DJjbKiOYej0', url: 'https://www.youtube.com/shorts/DJjbKiOYej0', title: "超田舎者のバランス　#shorts", channel: "けえ【島育ち】", channelGroup: "けえ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/DJjbKiOYej0/hqdefault.jpg', isShort: true, addedAt: now - 52000 },
      { id: 'ch-25-1', source: 'youtube', videoId: 'AsPkIBCHwaw', url: 'https://www.youtube.com/watch?v=AsPkIBCHwaw', title: "イジメっ子の \"激レア卵\" を「削除チート」で全消去したら大号泣www", channel: "キャプテンしょーた", channelGroup: "キャプテンしょーた", duration: 0, thumbnail: 'https://i.ytimg.com/vi/AsPkIBCHwaw/hqdefault.jpg', isShort: false, addedAt: now - 51000 },
      { id: 'ch-25-2', source: 'youtube', videoId: 'Ohc1e5tpkZQ', url: 'https://www.youtube.com/watch?v=Ohc1e5tpkZQ', title: "僕のアカウントを盗んだ犯人へ。", channel: "キャプテンしょーた", channelGroup: "キャプテンしょーた", duration: 0, thumbnail: 'https://i.ytimg.com/vi/Ohc1e5tpkZQ/hqdefault.jpg', isShort: false, addedAt: now - 50000 },
      { id: 'ch-25-3', source: 'youtube', videoId: '6avNtJNoblQ', url: 'https://www.youtube.com/shorts/6avNtJNoblQ', title: "学校で女子がガチギレする瞬間…", channel: "キャプテンしょーた", channelGroup: "キャプテンしょーた", duration: 0, thumbnail: 'https://i.ytimg.com/vi/6avNtJNoblQ/hqdefault.jpg', isShort: true, addedAt: now - 49000 },
      { id: 'ch-26-1', source: 'youtube', videoId: '1bwEBYoJkSg', url: 'https://www.youtube.com/watch?v=1bwEBYoJkSg', title: "イジメてた陰キャが実はヤクザの息子で逆襲が始まった…【コント】", channel: "ぼっちの冒険", channelGroup: "ボッチの冒険", duration: 0, thumbnail: 'https://i.ytimg.com/vi/1bwEBYoJkSg/hqdefault.jpg', isShort: false, addedAt: now - 48000 },
      { id: 'ch-26-2', source: 'youtube', videoId: '0ePNIFcMMnc', url: 'https://www.youtube.com/watch?v=0ePNIFcMMnc', title: "パワハラした新人が実は潜入中の社長でヤバいことになるオジサン…【コント】", channel: "ぼっちの冒険", channelGroup: "ボッチの冒険", duration: 0, thumbnail: 'https://i.ytimg.com/vi/0ePNIFcMMnc/hqdefault.jpg', isShort: false, addedAt: now - 47000 },
      { id: 'ch-26-3', source: 'youtube', videoId: 'umQK_YdUctE', url: 'https://www.youtube.com/shorts/umQK_YdUctE', title: "時間帯別！コンビニの客層！", channel: "ぼっちの冒険", channelGroup: "ボッチの冒険", duration: 0, thumbnail: 'https://i.ytimg.com/vi/umQK_YdUctE/hqdefault.jpg', isShort: true, addedAt: now - 46000 },
      { id: 'ch-27-1', source: 'youtube', videoId: '9tOr-elOJRo', url: 'https://www.youtube.com/watch?v=9tOr-elOJRo', title: "【アニメ】タイムスリップしたら未来の日本がヤバすぎた", channel: "オムオムアニメ【コント】", channelGroup: "オムオムアニメ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/9tOr-elOJRo/hqdefault.jpg', isShort: false, addedAt: now - 45000 },
      { id: 'ch-27-2', source: 'youtube', videoId: '-0WiJtomvjY', url: 'https://www.youtube.com/watch?v=-0WiJtomvjY', title: "【アニメ】圧迫面接官だけど、応募者がすごすぎて圧迫できない", channel: "オムオムアニメ【コント】", channelGroup: "オムオムアニメ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/-0WiJtomvjY/hqdefault.jpg', isShort: false, addedAt: now - 44000 },
      { id: 'ch-27-3', source: 'youtube', videoId: 'e0Hw03b76Hs', url: 'https://www.youtube.com/shorts/e0Hw03b76Hs', title: "【アニメ】生まれ変わったら人類のレベル下がりすぎて無双できた", channel: "オムオムアニメ【コント】", channelGroup: "オムオムアニメ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/e0Hw03b76Hs/hqdefault.jpg', isShort: true, addedAt: now - 43000 },
      { id: 'ch-28-1', source: 'youtube', videoId: 'oMI0RddIcxg', url: 'https://www.youtube.com/watch?v=oMI0RddIcxg', title: "【暴露】Vtuberにえ〇ちな質問したらヤバすぎたｗｗ【10月総集編】", channel: "K1rq。【キラ】", channelGroup: "k1rpキラ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/oMI0RddIcxg/hqdefault.jpg', isShort: false, addedAt: now - 42000 },
      { id: 'ch-28-2', source: 'youtube', videoId: 't3OEbQ2Nt34', url: 'https://www.youtube.com/watch?v=t3OEbQ2Nt34', title: "【炎上!?】女性Vtuberが彼氏バレしました…【11月総集編】", channel: "K1rq。【キラ】", channelGroup: "k1rpキラ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/t3OEbQ2Nt34/hqdefault.jpg', isShort: false, addedAt: now - 41000 },
      { id: 'ch-28-3', source: 'youtube', videoId: 'SlrEgY3mqgs', url: 'https://www.youtube.com/shorts/SlrEgY3mqgs', title: "まさかの新メンバー加入…！？ #マイクラ #shorts", channel: "K1rq。【キラ】", channelGroup: "k1rpキラ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/SlrEgY3mqgs/hqdefault.jpg', isShort: true, addedAt: now - 40000 },
      { id: 'ch-29-1', source: 'youtube', videoId: 'yjP_Qp5aay0', url: 'https://www.youtube.com/watch?v=yjP_Qp5aay0', title: "翡翠のまち / そがいろ（cover）", channel: "そがいろ", channelGroup: "そがいろ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/yjP_Qp5aay0/hqdefault.jpg', isShort: false, addedAt: now - 39000 },
      { id: 'ch-29-2', source: 'youtube', videoId: '1zZDUkjMLb0', url: 'https://www.youtube.com/watch?v=1zZDUkjMLb0', title: "EYE  /  そがいろ×てんさいみゆち（cover）", channel: "そがいろ", channelGroup: "そがいろ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/1zZDUkjMLb0/hqdefault.jpg', isShort: false, addedAt: now - 38000 },
      { id: 'ch-29-3', source: 'youtube', videoId: 'H009rCzShRw', url: 'https://www.youtube.com/shorts/H009rCzShRw', title: "Q、VTuberにならないの？ #vtuber #shorts", channel: "そがいろ", channelGroup: "そがいろ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/H009rCzShRw/hqdefault.jpg', isShort: true, addedAt: now - 37000 },
      { id: 'ch-30-1', source: 'youtube', videoId: 'vCe8oeHuZAw', url: 'https://www.youtube.com/watch?v=vCe8oeHuZAw', title: "【ファンに言われたので】ほぅ耐久　マジ誰得なん？Part2", channel: "てんさいみゆち", channelGroup: "てんさいみゆち", duration: 0, thumbnail: 'https://i.ytimg.com/vi/vCe8oeHuZAw/hqdefault.jpg', isShort: false, addedAt: now - 36000 },
      { id: 'ch-30-2', source: 'youtube', videoId: '0NqWx8HPH70', url: 'https://www.youtube.com/watch?v=0NqWx8HPH70', title: "【ティザーPV / Teaser PV】新衣装 / てんさいみゆち / Tensaimiyuchi", channel: "てんさいみゆち", channelGroup: "てんさいみゆち", duration: 0, thumbnail: 'https://i.ytimg.com/vi/0NqWx8HPH70/hqdefault.jpg', isShort: false, addedAt: now - 35000 },
      { id: 'ch-30-3', source: 'youtube', videoId: 'JtNFYoF-xts', url: 'https://www.youtube.com/shorts/JtNFYoF-xts', title: "なぜ...第5弾 #vtuber #マイクラ #shorts", channel: "てんさいみゆち", channelGroup: "てんさいみゆち", duration: 0, thumbnail: 'https://i.ytimg.com/vi/JtNFYoF-xts/hqdefault.jpg', isShort: true, addedAt: now - 34000 },
      { id: 'ch-31-1', source: 'youtube', videoId: 'ZxBvuPUQv38', url: 'https://www.youtube.com/watch?v=ZxBvuPUQv38', title: "サマータイムレコード/歌ってみた【ちぃかま】", channel: "うわ様", channelGroup: "うわさま", duration: 0, thumbnail: 'https://i.ytimg.com/vi/ZxBvuPUQv38/hqdefault.jpg', isShort: false, addedAt: now - 33000 },
      { id: 'ch-31-2', source: 'youtube', videoId: 'TfkJwPQFO58', url: 'https://www.youtube.com/watch?v=TfkJwPQFO58', title: "アイデンティティ / うわ様 × K1rq。【歌ってみた】", channel: "うわ様", channelGroup: "うわさま", duration: 0, thumbnail: 'https://i.ytimg.com/vi/TfkJwPQFO58/hqdefault.jpg', isShort: false, addedAt: now - 32000 },
      { id: 'ch-31-3', source: 'youtube', videoId: 'D1gqN9-vnlU', url: 'https://www.youtube.com/shorts/D1gqN9-vnlU', title: "女性Vtuberに彼氏が…⁉︎ #マイクラ #Shorts #ゲーム実況 #マイクラアスレを広めよう #うわ様 #fyp", channel: "うわ様", channelGroup: "うわさま", duration: 0, thumbnail: 'https://i.ytimg.com/vi/D1gqN9-vnlU/hqdefault.jpg', isShort: true, addedAt: now - 31000 },
      { id: 'ch-32-1', source: 'youtube', videoId: 'lKOlLjzSIy8', url: 'https://www.youtube.com/watch?v=lKOlLjzSIy8', title: "【MV】プロメテウス/ニキ【すごいイケメン】", channel: "ニキ【すごいイケメン】", channelGroup: "ニキ「すごいイケメン」", duration: 0, thumbnail: 'https://i.ytimg.com/vi/lKOlLjzSIy8/hqdefault.jpg', isShort: false, addedAt: now - 30000 },
      { id: 'ch-32-2', source: 'youtube', videoId: 'Db-miulMJ1k', url: 'https://www.youtube.com/watch?v=Db-miulMJ1k', title: "【歌唱パートのみ】ニキ3DLIVE爆誕祭2026【生まれました】", channel: "ニキ【すごいイケメン】", channelGroup: "ニキ「すごいイケメン」", duration: 0, thumbnail: 'https://i.ytimg.com/vi/Db-miulMJ1k/hqdefault.jpg', isShort: false, addedAt: now - 29000 },
      { id: 'ch-32-3', source: 'youtube', videoId: 'fmZ0zviwdV4', url: 'https://www.youtube.com/shorts/fmZ0zviwdV4', title: "【YouTuberガチャ】低レアリティなの許せません", channel: "ニキ【すごいイケメン】", channelGroup: "ニキ「すごいイケメン」", duration: 0, thumbnail: 'https://i.ytimg.com/vi/fmZ0zviwdV4/hqdefault.jpg', isShort: true, addedAt: now - 28000 },
      { id: 'ch-33-1', source: 'youtube', videoId: '5gHLCfVCxYY', url: 'https://www.youtube.com/watch?v=5gHLCfVCxYY', title: "リミックスチャプター２！れじぇくん達VS金髪くんかみかぜで因縁の対決✊【フォートナイト】", channel: "かみかぜ", channelGroup: "かみかぜ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/5gHLCfVCxYY/hqdefault.jpg', isShort: false, addedAt: now - 27000 },
      { id: 'ch-33-2', source: 'youtube', videoId: 'IPwsF4ljNK0', url: 'https://www.youtube.com/watch?v=IPwsF4ljNK0', title: "荒らし大好きしにがみのスキンを勝手にコーディネート！わるぐち言ったらすぐにお仕置き…【まいくら・マインクラフト】", channel: "かみかぜ", channelGroup: "かみかぜ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/IPwsF4ljNK0/hqdefault.jpg', isShort: false, addedAt: now - 26000 },
      { id: 'ch-33-3', source: 'youtube', videoId: 'kiRY4u5_8Dg', url: 'https://www.youtube.com/shorts/kiRY4u5_8Dg', title: "【音量注意】ｱﾞｱﾞｱﾞｱﾞｱﾞｱﾞｱﾞｱﾞｱﾞｱﾞｱﾞｱﾞｱﾞ叫び方の違い", channel: "かみかぜ", channelGroup: "かみかぜ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/kiRY4u5_8Dg/hqdefault.jpg', isShort: true, addedAt: now - 25000 },
      { id: 'ch-34-1', source: 'youtube', videoId: 'QKw_ZJJeIyc', url: 'https://www.youtube.com/watch?v=QKw_ZJJeIyc', title: "【睡眠】睡眠してください【睡眠】", channel: "お馬さん", channelGroup: "お馬さん", duration: 0, thumbnail: 'https://i.ytimg.com/vi/QKw_ZJJeIyc/hqdefault.jpg', isShort: false, addedAt: now - 24000 },
      { id: 'ch-34-2', source: 'youtube', videoId: 'OH8otpiYam8', url: 'https://www.youtube.com/watch?v=OH8otpiYam8', title: "【日本少子化対策組合CM】「夕◯夕◯で、恋…したい♡」（非公式）", channel: "お馬さん", channelGroup: "お馬さん", duration: 0, thumbnail: 'https://i.ytimg.com/vi/OH8otpiYam8/hqdefault.jpg', isShort: false, addedAt: now - 23000 },
      { id: 'ch-34-3', source: 'youtube', videoId: 'EPA-83RwqzQ', url: 'https://www.youtube.com/shorts/EPA-83RwqzQ', title: "貧しい家庭のために募金活動してる人", channel: "お馬さん", channelGroup: "お馬さん", duration: 0, thumbnail: 'https://i.ytimg.com/vi/EPA-83RwqzQ/hqdefault.jpg', isShort: true, addedAt: now - 22000 },
      { id: 'ch-35-1', source: 'youtube', videoId: 'Ag4LeOYksN0', url: 'https://www.youtube.com/watch?v=Ag4LeOYksN0', title: "UNPARUNPA / GOAL IN MY HEART", channel: "ウンパルンパチューブ", channelGroup: "うんパるんパ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/Ag4LeOYksN0/hqdefault.jpg', isShort: false, addedAt: now - 21000 },
      { id: 'ch-35-2', source: 'youtube', videoId: 'DER5MldnWgs', url: 'https://www.youtube.com/watch?v=DER5MldnWgs', title: "ウンパ - なんすかWORLD 【OFFICIAL MUSIC VIDEO】", channel: "ウンパルンパチューブ", channelGroup: "うんパるんパ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/DER5MldnWgs/hqdefault.jpg', isShort: false, addedAt: now - 20000 },
      { id: 'ch-35-3', source: 'youtube', videoId: 'pUydxcGbZpA', url: 'https://www.youtube.com/shorts/pUydxcGbZpA', title: "【ウンパが三重高校とガチ1対1勝負】", channel: "ウンパルンパチューブ", channelGroup: "うんパるんパ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/pUydxcGbZpA/hqdefault.jpg', isShort: true, addedAt: now - 19000 },
      { id: 'ch-36-1', source: 'youtube', videoId: 'FKCEIHTJhOE', url: 'https://www.youtube.com/watch?v=FKCEIHTJhOE', title: "エイリアンを飼育してみた…", channel: "水ラーメン", channelGroup: "水ラーメン", duration: 0, thumbnail: 'https://i.ytimg.com/vi/FKCEIHTJhOE/hqdefault.jpg', isShort: false, addedAt: now - 18000 },
      { id: 'ch-36-2', source: 'youtube', videoId: 'm9cJKdy2mkg', url: 'https://www.youtube.com/watch?v=m9cJKdy2mkg', title: "スーパーで買ったシラスの中に化け物入ってた…", channel: "水ラーメン", channelGroup: "水ラーメン", duration: 0, thumbnail: 'https://i.ytimg.com/vi/m9cJKdy2mkg/hqdefault.jpg', isShort: false, addedAt: now - 17000 },
      { id: 'ch-36-3', source: 'youtube', videoId: '2b4W1qF2DVY', url: 'https://www.youtube.com/shorts/2b4W1qF2DVY', title: "エイリアンの卵を孵化させる", channel: "水ラーメン", channelGroup: "水ラーメン", duration: 0, thumbnail: 'https://i.ytimg.com/vi/2b4W1qF2DVY/hqdefault.jpg', isShort: true, addedAt: now - 16000 },
      { id: 'ch-37-1', source: 'youtube', videoId: 'goAYhHxsy3w', url: 'https://www.youtube.com/watch?v=goAYhHxsy3w', title: "ウサミンのお城編まとめ！【柊さん】", channel: "ハネハネ", channelGroup: "はねはね", duration: 0, thumbnail: 'https://i.ytimg.com/vi/goAYhHxsy3w/hqdefault.jpg', isShort: false, addedAt: now - 15000 },
      { id: 'ch-37-2', source: 'youtube', videoId: 'MvcaIm94_Rw', url: 'https://www.youtube.com/watch?v=MvcaIm94_Rw', title: "ヤバすぎる中二病シリーズ総集編！【ハネハネ コントまとめ】", channel: "ハネハネ", channelGroup: "はねはね", duration: 0, thumbnail: 'https://i.ytimg.com/vi/MvcaIm94_Rw/hqdefault.jpg', isShort: false, addedAt: now - 14000 },
      { id: 'ch-37-3', source: 'youtube', videoId: 'TorfnnOSFYs', url: 'https://www.youtube.com/shorts/TorfnnOSFYs', title: "やばいプレゼントを渡しまくるやつ", channel: "ハネハネ", channelGroup: "はねはね", duration: 0, thumbnail: 'https://i.ytimg.com/vi/TorfnnOSFYs/hqdefault.jpg', isShort: true, addedAt: now - 13000 },
      { id: 'ch-38-1', source: 'youtube', videoId: 'qGuj_gY-2x4', url: 'https://www.youtube.com/watch?v=qGuj_gY-2x4', title: "海外でしか発売されていない『正体不明のSwitchゲーム』に隠された\"真エンディング\"を見たらヤバすぎた…【File.BMR.01208】", channel: "ヒノ/hino", channelGroup: "ヒノ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/qGuj_gY-2x4/hqdefault.jpg', isShort: false, addedAt: now - 12000 },
      { id: 'ch-38-2', source: 'youtube', videoId: '1AN9AgUxEVo', url: 'https://www.youtube.com/watch?v=1AN9AgUxEVo', title: "SNSで話題の『人間に化けた怪物を見抜いて轢き殺すトロッコ問題ゲーム』が狂いすぎてるｗｗｗ【トロッコ確率1/256】", channel: "ヒノ/hino", channelGroup: "ヒノ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/1AN9AgUxEVo/hqdefault.jpg', isShort: false, addedAt: now - 11000 },
      { id: 'ch-38-3', source: 'youtube', videoId: 'hkuQUaJiM7o', url: 'https://www.youtube.com/shorts/hkuQUaJiM7o', title: "ロブロックスに大量発生中のGTA6のパクリゲー【ROBLOX】#shorts", channel: "ヒノ/hino", channelGroup: "ヒノ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/hkuQUaJiM7o/hqdefault.jpg', isShort: true, addedAt: now - 10000 },
      { id: 'ch-39-1', source: 'youtube', videoId: 'AEKw_8hHl28', url: 'https://www.youtube.com/watch?v=AEKw_8hHl28', title: "【新刊発売記念】謎の人物「ツチヤ ミハル」からの電話", channel: "雨穴", channelGroup: "雨穴", duration: 0, thumbnail: 'https://i.ytimg.com/vi/AEKw_8hHl28/hqdefault.jpg', isShort: false, addedAt: now - 9000 },
      { id: 'ch-39-2', source: 'youtube', videoId: 'JxPj9EUaQdQ', url: 'https://www.youtube.com/watch?v=JxPj9EUaQdQ', title: "「雨穴の変な世界展」をご案内します", channel: "雨穴", channelGroup: "雨穴", duration: 0, thumbnail: 'https://i.ytimg.com/vi/JxPj9EUaQdQ/hqdefault.jpg', isShort: false, addedAt: now - 8000 },
      { id: 'ch-39-3', source: 'youtube', videoId: 'M5xp7njRl-g', url: 'https://www.youtube.com/shorts/M5xp7njRl-g', title: "メジャーデビューしました　#レッツゴー怪奇組　♯雨穴", channel: "雨穴", channelGroup: "雨穴", duration: 0, thumbnail: 'https://i.ytimg.com/vi/M5xp7njRl-g/hqdefault.jpg', isShort: true, addedAt: now - 7000 },
      { id: 'ch-40-1', source: 'youtube', videoId: '_pRy208NxLo', url: 'https://www.youtube.com/watch?v=_pRy208NxLo', title: "【SAKAMOTO DAYS】飴玉で弾丸をそらす坂本は、どれくらい強いのか", channel: "物理エンジンくん", channelGroup: "物理エンジン君", duration: 0, thumbnail: 'https://i.ytimg.com/vi/_pRy208NxLo/hqdefault.jpg', isShort: false, addedAt: now - 6000 },
      { id: 'ch-40-2', source: 'youtube', videoId: 'tWFOyiYKWi4', url: 'https://www.youtube.com/watch?v=tWFOyiYKWi4', title: "重力ペンキを物理で再現してみた【ドラえもん】", channel: "物理エンジンくん", channelGroup: "物理エンジン君", duration: 0, thumbnail: 'https://i.ytimg.com/vi/tWFOyiYKWi4/hqdefault.jpg', isShort: false, addedAt: now - 5000 },
      { id: 'ch-40-3', source: 'youtube', videoId: 'm01unUcrj0M', url: 'https://www.youtube.com/shorts/m01unUcrj0M', title: "全人類80億人が海に入ると、海は溢れますか？  #Shorts", channel: "物理エンジンくん", channelGroup: "物理エンジン君", duration: 0, thumbnail: 'https://i.ytimg.com/vi/m01unUcrj0M/hqdefault.jpg', isShort: true, addedAt: now - 4000 },
      { id: 'ch-41-1', source: 'youtube', videoId: 'B3DxvvMcfYA', url: 'https://www.youtube.com/watch?v=B3DxvvMcfYA', title: "弱そうな優等生をいじめた不良たち…しかし、絶対に手を出してはいけない相手だった【映画紹介】", channel: "クイック・ドラマ", channelGroup: "クイックドラマ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/B3DxvvMcfYA/hqdefault.jpg', isShort: false, addedAt: now - 3000 },
      { id: 'ch-41-2', source: 'youtube', videoId: 'r-VTR9rddPQ', url: 'https://www.youtube.com/watch?v=r-VTR9rddPQ', title: "宇宙人の侵略で兵士が足りなくなり、高校生まで戦場に送り込まれた世界【映画紹介】", channel: "クイック・ドラマ", channelGroup: "クイックドラマ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/r-VTR9rddPQ/hqdefault.jpg', isShort: false, addedAt: now - 2000 },
      { id: 'ch-41-3', source: 'youtube', videoId: 'a_6GMfF9Jyo', url: 'https://www.youtube.com/shorts/a_6GMfF9Jyo', title: "転校生2人に復讐するため学校に乗り込んだ不良軍団、しかし喧嘩を売る相手を間違えた！【映画紹介】", channel: "クイック・ドラマ", channelGroup: "クイックドラマ", duration: 0, thumbnail: 'https://i.ytimg.com/vi/a_6GMfF9Jyo/hqdefault.jpg', isShort: true, addedAt: now - 1000 }
    ];
  }

  const defaultSettings = {
    apiKey: '',
    embedHost: 'https://www.youtube-nocookie.com',
    autoplay: true,
    shortsAutoAdvance: false,
    theme: 'dark',
    volume: 100,
    muted: false
  };

  const state = {
    library: [],
    queue: [],
    currentQueueIndex: -1,
    currentItem: null,
    currentPlayerMode: 'hidden', // hidden | watch | shorts | mini
    favorites: [],
    subscriptions: [],
    history: [],
    playlists: [],
    settings: { ...defaultSettings },
    repeatMode: 'off', // off | all | one
    activeView: 'home',
    homeFilter: 'all',
    channelFilter: 'all',
    subsSearch: '',
    searchResults: null, // { query, mode: 'api'|'local', items: [] }
    shortsFeed: [],
    shortsIndex: 0,
    theaterMode: false,
    dragQueueIndex: null,
    activeAddTab: 'url'
  };

  // DOM 参照ヘルパー
  const el = (id) => document.getElementById(id);

  // ===================================================
  // ユーティリティ
  // ===================================================
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function makeId(prefix = 'vid') {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function formatDuration(sec) {
    if (!Number.isFinite(sec) || sec <= 0) return '';
    const total = Math.floor(sec);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (h > 0) {
      return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function parseIsoDuration(iso) {
    if (!iso || typeof iso !== 'string') return 0;
    const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/i);
    if (!match) return 0;
    const h = parseInt(match[1] || '0', 10);
    const m = parseInt(match[2] || '0', 10);
    const s = parseInt(match[3] || '0', 10);
    return h * 3600 + m * 60 + s;
  }

  function formatTimeAgo(ts) {
    if (!ts) return '';
    const diff = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diff < 60) return 'たった今';
    if (diff < 3600) return `${Math.floor(diff / 60)}分前`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}時間前`;
    return `${Math.floor(diff / 86400)}日前`;
  }

  function getSourceLabel(source) {
    if (source === 'youtube') return 'YouTube';
    if (source === 'local') return 'ローカル';
    return 'MP4 URL';
  }

  function getSourceBadgeClass(source) {
    if (source === 'youtube') return 'badge-yt';
    if (source === 'local') return 'badge-local';
    return 'badge-mp4';
  }

  function playTestTone() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) throw new Error('Web Audio API 非対応');
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 440;
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
      setTimeout(() => ctx.close().catch(() => {}), 400);
      showToast('テスト音を再生しました。聞こえない場合はChrome/Edgeで http://localhost:8787/ を開くかPCの音量を確認してください', { duration: 5000 });
    } catch (err) {
      showToast(`テスト音エラー: ${err.message}`, { type: 'error' });
    }
  }

  function showToast(message, options = {}) {
    const container = el('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast${options.type === 'error' ? ' error' : ''}`;
    const span = document.createElement('span');
    span.textContent = message;
    toast.appendChild(span);

    if (options.actionLabel && typeof options.onAction === 'function') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = options.actionLabel;
      btn.addEventListener('click', () => {
        options.onAction();
        toast.remove();
      });
      toast.appendChild(btn);
    }

    container.appendChild(toast);
    const duration = options.duration || 3200;
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.25s';
      setTimeout(() => toast.remove(), 260);
    }, duration);
  }

  // ===================================================
  // 永続化 (localStorage)
  // ===================================================
  function sanitizeForStorage(item) {
    if (!item || item.source === 'local') return null;
    return {
      id: item.id,
      source: item.source,
      videoId: item.videoId || '',
      url: item.url || '',
      title: item.title || '',
      channel: item.channel || '',
      channelGroup: item.channelGroup || '',
      duration: item.duration || 0,
      thumbnail: item.thumbnail || '',
      isShort: Boolean(item.isShort),
      addedAt: item.addedAt || Date.now()
    };
  }

  function saveState() {
    try {
      const payload = {
        library: state.library.map(sanitizeForStorage).filter(Boolean),
        queue: state.queue.map(sanitizeForStorage).filter(Boolean),
        favorites: state.favorites,
        subscriptions: state.subscriptions,
        history: state.history
          .map((h) => {
            const clean = sanitizeForStorage(h.item);
            return clean ? { item: clean, watchedAt: h.watchedAt } : null;
          })
          .filter(Boolean)
          .slice(0, MAX_HISTORY),
        playlists: state.playlists.map((pl) => ({
          id: pl.id,
          name: pl.name,
          createdAt: pl.createdAt,
          items: (pl.items || []).map(sanitizeForStorage).filter(Boolean)
        })),
        settings: state.settings,
        repeatMode: state.repeatMode,
        sampleVersion: SAMPLE_CATALOG_VERSION
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      console.warn('状態の保存に失敗しました:', err);
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        state.library = createSampleVideos();
        state.subscriptions = getAllCatalogChannels().map((c) => c.name);
        return;
      }
      const data = JSON.parse(raw);
      state.library = Array.isArray(data.library) && data.library.length > 0
        ? data.library
        : createSampleVideos();
      state.queue = Array.isArray(data.queue) ? data.queue : [];
      state.favorites = Array.isArray(data.favorites) ? data.favorites : [];
      state.subscriptions = Array.isArray(data.subscriptions) ? data.subscriptions : [];
      state.history = Array.isArray(data.history) ? data.history : [];
      state.playlists = Array.isArray(data.playlists) ? data.playlists : [];
      state.settings = { ...defaultSettings, ...(data.settings || {}) };
      if (!Number.isFinite(Number(state.settings.volume))) state.settings.volume = 100;
      state.settings.volume = Math.max(0, Math.min(100, Number(state.settings.volume)));
      state.settings.muted = Boolean(state.settings.muted);
      if (['off', 'all', 'one'].includes(data.repeatMode)) {
        state.repeatMode = data.repeatMode;
      }
      // カタログ更新（v3: 指定41チャンネルのみに完全入替・他チャンネル削除）
      if ((data.sampleVersion || 1) < 3) {
        const samples = createSampleVideos();
        const allowedIds = new Set(samples.map((s) => s.id));
        const allowedVideoIds = new Set(samples.map((s) => s.videoId).filter(Boolean));
        const isAllowed = (it) =>
          it && (allowedIds.has(it.id) || (it.videoId && allowedVideoIds.has(it.videoId)));

        state.library = samples;
        state.queue = Array.isArray(data.queue) ? data.queue.filter(isAllowed) : [];
        state.favorites = Array.isArray(data.favorites)
          ? data.favorites.filter((fid) => allowedIds.has(fid))
          : [];
        state.history = Array.isArray(data.history)
          ? data.history.filter((h) => h && isAllowed(h.item))
          : [];
        state.playlists = Array.isArray(data.playlists)
          ? data.playlists
              .map((pl) => ({ ...pl, items: (pl.items || []).filter(isAllowed) }))
              .filter((pl) => pl.items.length > 0)
          : [];
        state.currentQueueIndex = -1;
        state.currentItem = null;
      }
      // v4: 41チャンネルをすべて自動登録 & 音量初期値を保証
      if ((data.sampleVersion || 1) < SAMPLE_CATALOG_VERSION) {
        const allNames = getAllCatalogChannels().map((c) => c.name);
        const merged = new Set([...state.subscriptions, ...allNames]);
        state.subscriptions = Array.from(merged);
        if (state.settings.volume === 0) state.settings.volume = 100;
        state.settings.muted = false;
        saveState();
      }
    } catch (err) {
      console.warn('状態の復元に失敗しました:', err);
      state.library = createSampleVideos();
      state.subscriptions = getAllCatalogChannels().map((c) => c.name);
    }
  }

  // ===================================================
  // URL / 動画ID パーサー
  // ===================================================
  function parseMediaInput(rawInput) {
    const raw = (rawInput || '').trim();
    if (!raw) return null;

    // 11文字の生YouTube動画ID
    if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) {
      return {
        source: 'youtube',
        videoId: raw,
        url: `https://www.youtube.com/watch?v=${raw}`,
        thumbnail: `https://i.ytimg.com/vi/${raw}/hqdefault.jpg`,
        isShort: false
      };
    }

    // URLとして解析
    let parsedUrl;
    try {
      parsedUrl = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    } catch {
      return null;
    }

    const host = parsedUrl.hostname.replace(/^www\./i, '').toLowerCase();
    const path = parsedUrl.pathname;

    // youtu.be
    if (host === 'youtu.be') {
      const id = path.split('/').filter(Boolean)[0];
      if (id && /^[a-zA-Z0-9_-]{11}$/.test(id)) {
        return {
          source: 'youtube',
          videoId: id,
          url: `https://www.youtube.com/watch?v=${id}`,
          thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
          isShort: false
        };
      }
    }

    // youtube.com / m.youtube.com / youtube-nocookie.com / music.youtube.com
    if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'music.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      let id = '';
      let isShort = false;

      if (parsedUrl.searchParams.has('v')) {
        id = parsedUrl.searchParams.get('v') || '';
      } else {
        const shortsMatch = path.match(/^\/shorts\/([a-zA-Z0-9_-]{11})/);
        const embedMatch = path.match(/^\/embed\/([a-zA-Z0-9_-]{11})/);
        const liveMatch = path.match(/^\/live\/([a-zA-Z0-9_-]{11})/);
        if (shortsMatch) {
          id = shortsMatch[1];
          isShort = true;
        } else if (embedMatch) {
          id = embedMatch[1];
        } else if (liveMatch) {
          id = liveMatch[1];
        }
      }

      if (id && /^[a-zA-Z0-9_-]{11}$/.test(id)) {
        return {
          source: 'youtube',
          videoId: id,
          url: isShort
            ? `https://www.youtube.com/shorts/${id}`
            : `https://www.youtube.com/watch?v=${id}`,
          thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
          isShort
        };
      }
    }

    // 直接動画URL (.mp4 / .webm / .ogg / .m4v / .mov)
    if (/^https?:\/\//i.test(raw)) {
      const lowerPath = path.toLowerCase();
      if (/\.(mp4|webm|ogg|ogv|m4v|mov)$/i.test(lowerPath)) {
        const fileName = decodeURIComponent(path.split('/').pop() || '動画URL');
        return {
          source: 'direct',
          videoId: '',
          url: parsedUrl.toString(),
          thumbnail: '',
          isShort: false,
          suggestedTitle: fileName
        };
      }
    }

    return null;
  }

  // YouTube oEmbed でタイトル・チャンネル名を自動補完（3秒タイムアウト）
  async function fetchYouTubeOEmbed(videoId) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    try {
      const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
      const res = await fetch(
        `https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`,
        { signal: controller.signal }
      );
      if (!res.ok) return null;
      const data = await res.json();
      return {
        title: data.title || '',
        channel: data.author_name || '',
        thumbnail: data.thumbnail_url || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
      };
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  // ===================================================
  // アイテム管理
  // ===================================================
  function findExistingItem(candidate) {
    if (candidate.source === 'youtube' && candidate.videoId) {
      return state.library.find(
        (item) => item.source === 'youtube' && item.videoId === candidate.videoId
      );
    }
    if (candidate.url) {
      return state.library.find((item) => item.url === candidate.url);
    }
    return null;
  }

  function ensureInLibrary(item) {
    const existing = findExistingItem(item);
    if (existing) {
      if (item.isShort && !existing.isShort) existing.isShort = true;
      return existing;
    }
    const normalized = {
      id: item.id || makeId(item.source),
      source: item.source,
      videoId: item.videoId || '',
      url: item.url || '',
      title: item.title || (item.source === 'youtube' ? `YouTube動画 (${item.videoId})` : '動画'),
      channel: item.channel || getSourceLabel(item.source),
      channelGroup: item.channelGroup || '',
      duration: item.duration || 0,
      thumbnail: item.thumbnail || (item.videoId ? `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg` : ''),
      isShort: Boolean(item.isShort),
      addedAt: item.addedAt || Date.now()
    };
    state.library.unshift(normalized);
    saveState();
    return normalized;
  }

  function recordHistory(item) {
    if (!item || item.source === 'local') return;
    state.history = state.history.filter((h) => h.item.id !== item.id);
    state.history.unshift({ item: sanitizeForStorage(item), watchedAt: Date.now() });
    if (state.history.length > MAX_HISTORY) {
      state.history.length = MAX_HISTORY;
    }
    saveState();
  }

  function toggleFavorite(item) {
    if (!item) return;
    const saved = ensureInLibrary(item);
    const idx = state.favorites.indexOf(saved.id);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      showToast('お気に入りから解除しました');
    } else {
      state.favorites.unshift(saved.id);
      showToast('お気に入りに追加しました');
    }
    saveState();
    renderAll();
  }

  function isFavorite(itemId) {
    return state.favorites.includes(itemId);
  }

  function getChannelKey(item) {
    if (!item) return '';
    return item.channelGroup || item.channel || getSourceLabel(item.source);
  }

  function getAllCatalogChannels() {
    const map = new Map();
    state.library.forEach((item) => {
      const name = getChannelKey(item);
      if (!name) return;
      if (!map.has(name)) {
        map.set(name, {
          name,
          displayName: item.channel || name,
          count: 0,
          shortsCount: 0,
          thumbnail: item.thumbnail || ''
        });
      }
      const entry = map.get(name);
      entry.count += 1;
      if (item.isShort) entry.shortsCount += 1;
      if (!entry.thumbnail && item.thumbnail) entry.thumbnail = item.thumbnail;
    });
    return Array.from(map.values());
  }

  function isSubscribed(channelName) {
    return Boolean(channelName) && state.subscriptions.includes(channelName);
  }

  function toggleSubscription(channelName) {
    if (!channelName) return;
    const idx = state.subscriptions.indexOf(channelName);
    if (idx >= 0) {
      state.subscriptions.splice(idx, 1);
      showToast(`「${channelName}」の登録を解除しました`);
    } else {
      state.subscriptions.push(channelName);
      showToast(`「${channelName}」をチャンネル登録しました`);
    }
    saveState();
    renderAll();
  }

  function subscribeAllCatalogChannels() {
    const allNames = getAllCatalogChannels().map((c) => c.name);
    const merged = new Set([...state.subscriptions, ...allNames]);
    state.subscriptions = Array.from(merged);
    saveState();
    renderAll();
    showToast(`${allNames.length}チャンネルをすべて登録しました`);
  }

  function openChannelVideos(channelName) {
    state.channelFilter = channelName || 'all';
    state.homeFilter = 'all';
    state.searchResults = null;
    setView('home');
  }

  // ===================================================
  // ハイブリッド再生エンジン (PlayerEngine)
  // ===================================================
  const PlayerEngine = {
    ytPlayer: null,
    ytApiPromise: null,
    ytReady: false,
    ytHostUsed: null,
    activeBackend: 'none', // none | yt-api | yt-iframe | html5
    pendingYtId: null,
    initSeq: 0,

    resetError() {
      el('player-error-overlay').classList.add('hidden');
      const ub = el('unmute-banner');
      if (ub) ub.classList.add('hidden');
    },

    applyAudioSettings() {
      const vol = Math.max(0, Math.min(100, Number(state.settings.volume ?? 100)));
      const muted = Boolean(state.settings.muted);
      const video = el('html5-player');
      try {
        video.volume = vol / 100;
        video.muted = muted;
      } catch {}

      if (this.ytPlayer && this.ytReady) {
        try {
          if (muted) {
            if (typeof this.ytPlayer.mute === 'function') this.ytPlayer.mute();
          } else {
            if (typeof this.ytPlayer.unMute === 'function') this.ytPlayer.unMute();
            if (typeof this.ytPlayer.setVolume === 'function') this.ytPlayer.setVolume(vol);
          }
        } catch {}
      }
    },

    checkMutedBanner() {
      const banner = el('unmute-banner');
      if (!banner) return;
      if (this.activeBackend === 'yt-api' && this.ytPlayer && this.ytReady) {
        try {
          const playerMuted = typeof this.ytPlayer.isMuted === 'function' ? this.ytPlayer.isMuted() : false;
          const playerVol = typeof this.ytPlayer.getVolume === 'function' ? this.ytPlayer.getVolume() : 100;
          banner.classList.toggle('hidden', !(playerMuted || playerVol === 0));
          return;
        } catch {}
      }
      if (this.activeBackend === 'html5') {
        const video = el('html5-player');
        banner.classList.toggle('hidden', !(video.muted || video.volume === 0));
        return;
      }
      banner.classList.add('hidden');
    },

    unmuteAndBoost() {
      state.settings.muted = false;
      if (!state.settings.volume || state.settings.volume <= 0) {
        state.settings.volume = 100;
      }
      this.applyAudioSettings();
      if (this.activeBackend === 'yt-api' && this.ytPlayer && this.ytReady) {
        try {
          this.ytPlayer.unMute();
          this.ytPlayer.setVolume(state.settings.volume);
          this.ytPlayer.playVideo();
        } catch {}
      } else if (this.activeBackend === 'html5') {
        const video = el('html5-player');
        video.muted = false;
        video.volume = state.settings.volume / 100;
        video.play().catch(() => {});
      }
      const banner = el('unmute-banner');
      if (banner) banner.classList.add('hidden');
      saveState();
      renderPlayerChrome();
      showToast(`音声をオンにしました（音量 ${state.settings.volume}%）`);
    },

    toggleMute() {
      if (state.settings.muted || state.settings.volume === 0) {
        this.unmuteAndBoost();
      } else {
        state.settings.muted = true;
        this.applyAudioSettings();
        saveState();
        renderPlayerChrome();
        showToast('ミュートにしました');
      }
    },

    setVolume(vol) {
      const clamped = Math.max(0, Math.min(100, Math.round(Number(vol))));
      state.settings.volume = clamped;
      state.settings.muted = clamped === 0;
      this.applyAudioSettings();
      const banner = el('unmute-banner');
      if (banner && !state.settings.muted) banner.classList.add('hidden');
      saveState();
      renderPlayerChrome();
    },

    showError(title, desc, item) {
      el('player-error-title').textContent = title;
      el('player-error-desc').textContent = desc;
      const extLink = el('error-open-ext');
      if (item && item.url && /^https?:\/\//i.test(item.url)) {
        extLink.href = item.url;
        extLink.classList.remove('hidden');
      } else {
        extLink.classList.add('hidden');
      }
      el('player-error-overlay').classList.remove('hidden');
    },

    hideAllSurfaces() {
      el('yt-player-container').classList.add('hidden');
      el('yt-fallback-iframe').classList.add('hidden');
      el('html5-player').classList.add('hidden');
    },

    stopAll() {
      this.activeBackend = 'none';
      this.pendingYtId = null;
      this.resetError();

      const video = el('html5-player');
      try {
        video.pause();
        video.removeAttribute('src');
        video.load();
      } catch {}

      const fallback = el('yt-fallback-iframe');
      fallback.src = 'about:blank';

      if (this.ytPlayer && this.ytReady && typeof this.ytPlayer.stopVideo === 'function') {
        try {
          this.ytPlayer.stopVideo();
        } catch {}
      }

      this.hideAllSurfaces();
    },

    loadYouTubeAPI() {
      if (window.YT && typeof window.YT.Player === 'function') {
        return Promise.resolve(window.YT);
      }
      if (this.ytApiPromise) return this.ytApiPromise;

      this.ytApiPromise = new Promise((resolve, reject) => {
        let settled = false;
        const timer = setTimeout(() => {
          if (!settled) {
            settled = true;
            reject(new Error('YouTube IFrame API の読み込みがタイムアウトしました'));
          }
        }, 5000);

        const prevCallback = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          if (typeof prevCallback === 'function') prevCallback();
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            resolve(window.YT);
          }
        };

        const existingScript = document.querySelector('script[data-yt-iframe-api="1"]');
        if (!existingScript) {
          const tag = document.createElement('script');
          tag.src = 'https://www.youtube.com/iframe_api';
          tag.async = true;
          tag.setAttribute('data-yt-iframe-api', '1');
          tag.onerror = () => {
            if (!settled) {
              settled = true;
              clearTimeout(timer);
              this.ytApiPromise = null;
              reject(new Error('YouTube IFrame API を取得できませんでした'));
            }
          };
          document.head.appendChild(tag);
        }
      });

      return this.ytApiPromise;
    },

    async playItem(item) {
      if (!item) return;
      this.initSeq += 1;
      const mySeq = this.initSeq;
      this.resetError();

      // 別バックエンドを停止
      const video = el('html5-player');
      const fallback = el('yt-fallback-iframe');

      if (item.source === 'direct' || item.source === 'local') {
        // YouTube停止
        if (this.ytPlayer && this.ytReady && typeof this.ytPlayer.stopVideo === 'function') {
          try {
            this.ytPlayer.stopVideo();
          } catch {}
        }
        fallback.src = 'about:blank';

        this.hideAllSurfaces();
        video.classList.remove('hidden');
        this.activeBackend = 'html5';

        const shouldLoop = state.currentPlayerMode === 'shorts' && !state.settings.shortsAutoAdvance;
        video.loop = shouldLoop || state.repeatMode === 'one';
        this.applyAudioSettings();
        video.src = item.url;
        video.load();
        try {
          await video.play();
        } catch {
          // 自動再生制限時はユーザーが再生ボタンを押せるようエラーオーバーレイは出さない
        }
        return;
      }

      // YouTube再生
      try {
        video.pause();
        video.removeAttribute('src');
        video.load();
      } catch {}

      this.hideAllSurfaces();
      const targetHost = state.settings.embedHost || 'https://www.youtube-nocookie.com';

      try {
        const YT = await this.loadYouTubeAPI();
        if (mySeq !== this.initSeq) return;

        el('yt-player-container').classList.remove('hidden');
        fallback.src = 'about:blank';
        this.activeBackend = 'yt-api';

        // ホストが変わっていたらプレイヤー再生成
        if (this.ytPlayer && this.ytHostUsed !== targetHost) {
          try {
            this.ytPlayer.destroy();
          } catch {}
          this.ytPlayer = null;
          this.ytReady = false;
        }

        if (this.ytPlayer && this.ytReady) {
          this.ytPlayer.loadVideoById(item.videoId);
          this.applyAudioSettings();
          setTimeout(() => this.checkMutedBanner(), 500);
          return;
        }

        this.pendingYtId = item.videoId;
        this.ytHostUsed = targetHost;

        // Error 153 対策：最初から referrerpolicy を付与した <iframe> を生成して YT.Player にアタッチする
        const container = el('yt-player-container');
        container.innerHTML = '';
        const params = new URLSearchParams({
          enablejsapi: '1',
          autoplay: '1',
          mute: state.settings.muted ? '1' : '0',
          rel: '0',
          playsinline: '1'
        });
        if (location.protocol === 'http:' || location.protocol === 'https:') {
          params.set('origin', location.origin);
          params.set('widget_referrer', location.href);
        }

        const iframe = document.createElement('iframe');
        iframe.id = 'yt-player-mount';
        iframe.title = item.title || 'YouTube 動画プレイヤー';
        iframe.width = '100%';
        iframe.height = '100%';
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
        iframe.allowFullscreen = true;
        iframe.src = `${targetHost}/embed/${encodeURIComponent(item.videoId)}?${params.toString()}`;
        container.appendChild(iframe);

        this.ytPlayer = new YT.Player(iframe, {
          events: {
            onReady: (ev) => {
              this.ytReady = true;
              this.applyAudioSettings();
              if (this.pendingYtId && this.pendingYtId !== item.videoId) {
                ev.target.loadVideoById(this.pendingYtId);
              } else {
                ev.target.playVideo();
              }
              setTimeout(() => this.checkMutedBanner(), 400);
              setTimeout(() => this.checkMutedBanner(), 1200);
            },
            onStateChange: (ev) => {
              if (ev.data === YT.PlayerState.PLAYING) {
                this.applyAudioSettings();
                setTimeout(() => this.checkMutedBanner(), 400);
                setTimeout(() => this.checkMutedBanner(), 1200);
              } else if (ev.data === YT.PlayerState.ENDED) {
                handlePlaybackEnded();
              }
            },
            onError: (ev) => {
              const code = ev.data;
              let desc = 'ネットワーク制限や埋め込み設定により再生できませんでした。';
              if (code === 153) {
                desc = location.protocol === 'file:'
                  ? 'file:// で直接開いているためYouTubeが再生を拒否しました（Error 153）。start.bat から http://localhost:8787/ で開くか、Webサーバー（https://）に公開して開いてください。'
                  : '埋め込み設定またはブラウザのプライバシー拡張機能によりリファラーが遮断されています（Error 153）。下の「📺 直接埋め込み」または設定の埋め込みホスト切替をお試しください。';
              } else if (code === 101 || code === 150) {
                desc = '投稿者が外部サイトでの埋め込み再生を無効にしています。';
              } else if (code === 100) {
                desc = 'この動画は削除されたか、非公開に設定されています。';
              } else if (code === 2) {
                desc = '動画IDが正しくありません。';
              }
              this.showError(`YouTube動画を再生できません (エラー ${code})`, desc, state.currentItem);
            }
          }
        });
      } catch {
        if (mySeq !== this.initSeq) return;
        // 直接iframeフォールバック
        this.playYouTubeFallback(item, targetHost);
      }
    },

    playYouTubeFallback(item, host) {
      this.hideAllSurfaces();
      const fallback = el('yt-fallback-iframe');
      fallback.referrerPolicy = 'strict-origin-when-cross-origin';
      fallback.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      fallback.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      fallback.classList.remove('hidden');
      this.activeBackend = 'yt-iframe';
      const loopParam =
        state.currentPlayerMode === 'shorts' && !state.settings.shortsAutoAdvance
          ? `&loop=1&playlist=${encodeURIComponent(item.videoId)}`
          : '';
      const originParam =
        location.protocol === 'http:' || location.protocol === 'https:'
          ? `&origin=${encodeURIComponent(location.origin)}&widget_referrer=${encodeURIComponent(location.href)}`
          : '';
      fallback.src = `${host}/embed/${encodeURIComponent(item.videoId)}?autoplay=1&mute=0&rel=0&playsinline=1${loopParam}${originParam}`;
      showToast('直接埋め込みモードで読み込みました');
    },

    togglePlayPause() {
      if (this.activeBackend === 'html5') {
        const video = el('html5-player');
        if (video.paused) video.play().catch(() => {});
        else video.pause();
      } else if (this.activeBackend === 'yt-api' && this.ytPlayer && this.ytReady) {
        try {
          const st = this.ytPlayer.getPlayerState();
          if (st === 1) this.ytPlayer.pauseVideo();
          else this.ytPlayer.playVideo();
        } catch {}
      }
    },

    seekToStart() {
      if (this.activeBackend === 'html5') {
        const video = el('html5-player');
        video.currentTime = 0;
        video.play().catch(() => {});
      } else if (this.activeBackend === 'yt-api' && this.ytPlayer && this.ytReady) {
        try {
          this.ytPlayer.seekTo(0, true);
          this.ytPlayer.playVideo();
        } catch {}
      }
    },

    updateHtml5LoopFlag() {
      const video = el('html5-player');
      const shouldLoop = state.currentPlayerMode === 'shorts' && !state.settings.shortsAutoAdvance;
      video.loop = shouldLoop || state.repeatMode === 'one';
    }
  };

  // ===================================================
  // 再生・キュー制御
  // ===================================================
  function handlePlaybackEnded() {
    if (!state.currentItem) return;

    // 1曲リピート
    if (state.repeatMode === 'one') {
      PlayerEngine.seekToStart();
      return;
    }

    // ショートビュー時
    if (state.activeView === 'shorts') {
      if (state.settings.shortsAutoAdvance) {
        navigateShort(1);
      } else {
        PlayerEngine.seekToStart();
      }
      return;
    }

    // 通常自動連続再生
    if (state.settings.autoplay) {
      playNextInQueue(true);
    }
  }

  function playNow(item, options = {}) {
    if (!item) return;
    const saved = ensureInLibrary(item);
    const desiredView = options.view || (saved.isShort && options.preferShorts !== false ? 'shorts' : 'watch');

    if (options.syncQueue !== false) {
      const existingIdx = state.queue.findIndex((q) => q.id === saved.id);
      if (existingIdx >= 0) {
        state.currentQueueIndex = existingIdx;
      } else {
        state.queue.push(saved);
        state.currentQueueIndex = state.queue.length - 1;
      }
    }

    state.currentItem = saved;
    recordHistory(saved);

    if (desiredView === 'shorts') {
      rebuildShortsFeed();
      const sIdx = state.shortsFeed.findIndex((s) => s.id === saved.id);
      if (sIdx >= 0) state.shortsIndex = sIdx;
      else {
        state.shortsFeed.unshift(saved);
        state.shortsIndex = 0;
      }
    }

    setView(desiredView, { skipAutoStartShort: true });
    PlayerEngine.playItem(saved);
    saveState();
    renderAll();
  }

  function addToQueue(item, silent = false) {
    if (!item) return;
    const saved = ensureInLibrary(item);
    state.queue.push(saved);
    saveState();
    renderAll();

    if (!silent) {
      if (!state.currentItem) {
        showToast(`「${saved.title}」をキューに追加しました`, {
          actionLabel: '今すぐ再生',
          onAction: () => playQueueIndex(state.queue.length - 1)
        });
      } else {
        showToast(`キューに追加: ${saved.title}`);
      }
    }
  }

  function playNext(item) {
    if (!item) return;
    const saved = ensureInLibrary(item);
    if (state.currentQueueIndex >= 0 && state.currentQueueIndex < state.queue.length) {
      state.queue.splice(state.currentQueueIndex + 1, 0, saved);
    } else {
      state.queue.unshift(saved);
      state.currentQueueIndex = state.currentItem ? 0 : -1;
    }
    saveState();
    renderAll();
    showToast(`次に再生へ追加: ${saved.title}`);
  }

  function playQueueIndex(index) {
    if (index < 0 || index >= state.queue.length) return;
    const item = state.queue[index];
    state.currentQueueIndex = index;
    state.currentItem = item;
    recordHistory(item);
    const targetView = state.activeView === 'shorts' && item.isShort ? 'shorts' : 'watch';
    setView(targetView, { skipAutoStartShort: true });
    PlayerEngine.playItem(item);
    saveState();
    renderAll();
  }

  function playNextInQueue(fromAuto = false) {
    if (state.queue.length === 0) return;
    let nextIdx = state.currentQueueIndex + 1;
    if (nextIdx >= state.queue.length) {
      if (state.repeatMode === 'all' || !fromAuto) {
        nextIdx = 0;
      } else {
        showToast('再生キューの最後に到達しました');
        return;
      }
    }
    playQueueIndex(nextIdx);
  }

  function playPrevInQueue() {
    if (state.queue.length === 0) return;
    let prevIdx = state.currentQueueIndex - 1;
    if (prevIdx < 0) prevIdx = state.queue.length - 1;
    playQueueIndex(prevIdx);
  }

  function removeQueueItem(index) {
    if (index < 0 || index >= state.queue.length) return;
    state.queue.splice(index, 1);
    if (index < state.currentQueueIndex) {
      state.currentQueueIndex -= 1;
    } else if (index === state.currentQueueIndex) {
      if (state.queue.length === 0) {
        state.currentQueueIndex = -1;
      } else {
        state.currentQueueIndex = Math.min(index, state.queue.length - 1);
      }
    }
    saveState();
    renderAll();
  }

  function moveQueueItem(fromIndex, toIndex) {
    if (
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= state.queue.length ||
      toIndex >= state.queue.length
    ) {
      return;
    }
    const [moved] = state.queue.splice(fromIndex, 1);
    state.queue.splice(toIndex, 0, moved);

    if (state.currentQueueIndex === fromIndex) {
      state.currentQueueIndex = toIndex;
    } else if (fromIndex < state.currentQueueIndex && toIndex >= state.currentQueueIndex) {
      state.currentQueueIndex -= 1;
    } else if (fromIndex > state.currentQueueIndex && toIndex <= state.currentQueueIndex) {
      state.currentQueueIndex += 1;
    }

    saveState();
    renderAll();
  }

  function shuffleQueue() {
    if (state.queue.length < 2) {
      showToast('シャッフルには2件以上の動画が必要です');
      return;
    }
    const current = state.currentQueueIndex >= 0 ? state.queue[state.currentQueueIndex] : null;
    const rest = state.queue.filter((_, idx) => idx !== state.currentQueueIndex);
    for (let i = rest.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rest[i], rest[j]] = [rest[j], rest[i]];
    }
    if (current) {
      state.queue = [current, ...rest];
      state.currentQueueIndex = 0;
    } else {
      state.queue = rest;
      state.currentQueueIndex = -1;
    }
    saveState();
    renderAll();
    showToast('キューをシャッフルしました');
  }

  function cycleRepeat() {
    const order = ['off', 'all', 'one'];
    const next = order[(order.indexOf(state.repeatMode) + 1) % order.length];
    state.repeatMode = next;
    PlayerEngine.updateHtml5LoopFlag();
    saveState();
    renderAll();
    const label = next === 'off' ? 'オフ' : next === 'all' ? '全曲リピート' : '1曲リピート';
    showToast(`リピート: ${label}`);
  }

  function clearQueue() {
    if (state.queue.length === 0) return;
    if (!confirm('再生キューをすべて消去しますか？')) return;
    state.queue = [];
    state.currentQueueIndex = -1;
    saveState();
    renderAll();
    showToast('再生キューをクリアしました');
  }

  function saveCurrentQueueAsPlaylist() {
    const saveable = state.queue.map(sanitizeForStorage).filter(Boolean);
    if (saveable.length === 0) {
      showToast('保存できる動画がキューにありません（※ローカル動画は対象外）', { type: 'error' });
      return;
    }
    const defaultName = `プレイリスト ${state.playlists.length + 1}`;
    const name = prompt('プレイリスト名を入力してください:', defaultName);
    if (!name || !name.trim()) return;
    state.playlists.unshift({
      id: makeId('pl'),
      name: name.trim(),
      items: saveable,
      createdAt: Date.now()
    });
    saveState();
    renderAll();
    showToast(`プレイリスト「${name.trim()}」を保存しました`);
  }

  function loadPlaylistToQueue(plId, autoplay = true) {
    const pl = state.playlists.find((p) => p.id === plId);
    if (!pl || !pl.items || pl.items.length === 0) return;
    state.queue = pl.items.map((it) => ({ ...it }));
    state.currentQueueIndex = -1;
    if (autoplay) {
      playQueueIndex(0);
    } else {
      saveState();
      renderAll();
    }
    showToast(`「${pl.name}」をキューに読み込みました`);
  }

  // ===================================================
  // ショートビュー制御
  // ===================================================
  function rebuildShortsFeed() {
    const map = new Map();
    [...state.library, ...state.queue].forEach((item) => {
      if (item && item.isShort && !map.has(item.id)) {
        map.set(item.id, item);
      }
    });
    state.shortsFeed = Array.from(map.values());
    if (state.shortsIndex >= state.shortsFeed.length) {
      state.shortsIndex = 0;
    }
  }

  function navigateShort(delta) {
    rebuildShortsFeed();
    if (state.shortsFeed.length === 0) return;
    state.shortsIndex = (state.shortsIndex + delta + state.shortsFeed.length) % state.shortsFeed.length;
    const item = state.shortsFeed[state.shortsIndex];
    state.currentItem = item;
    recordHistory(item);
    PlayerEngine.playItem(item);
    renderPlayerChrome();
  }

  // ===================================================
  // ビュー・プレイヤーシェルモード切替
  // ===================================================
  function setView(viewName, options = {}) {
    state.activeView = viewName;

    // サイドバーアクティブ表示
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    // 全パネルを一度非表示
    ['view-home', 'view-queue', 'view-subscriptions', 'view-favorites', 'view-history', 'view-local', 'view-shorts-empty'].forEach(
      (id) => el(id).classList.add('hidden')
    );

    const shell = el('player-shell');
    shell.classList.remove('mode-hidden', 'mode-watch', 'mode-shorts', 'mode-mini');

    if (viewName === 'watch') {
      if (state.currentItem) {
        state.currentPlayerMode = 'watch';
        shell.classList.add('mode-watch');
      } else if (state.queue.length > 0) {
        playQueueIndex(0);
        return;
      } else {
        state.currentPlayerMode = 'hidden';
        shell.classList.add('mode-hidden');
        el('view-home').classList.remove('hidden');
        showToast('まずはホームから動画を選択してください');
      }
    } else if (viewName === 'shorts') {
      rebuildShortsFeed();
      if (state.shortsFeed.length === 0) {
        state.currentPlayerMode = 'hidden';
        shell.classList.add('mode-hidden');
        el('view-shorts-empty').classList.remove('hidden');
      } else {
        state.currentPlayerMode = 'shorts';
        shell.classList.add('mode-shorts');
        if (!options.skipAutoStartShort) {
          const item = state.shortsFeed[state.shortsIndex] || state.shortsFeed[0];
          if (!state.currentItem || state.currentItem.id !== item.id) {
            state.currentItem = item;
            recordHistory(item);
            PlayerEngine.playItem(item);
          } else {
            PlayerEngine.updateHtml5LoopFlag();
          }
        }
      }
    } else {
      // 他ビューでは再生中ならミニプレイヤーを維持
      const targetPanel = `view-${viewName}`;
      if (el(targetPanel)) el(targetPanel).classList.remove('hidden');
      if (state.currentItem) {
        state.currentPlayerMode = 'mini';
        shell.classList.add('mode-mini');
      } else {
        state.currentPlayerMode = 'hidden';
        shell.classList.add('mode-hidden');
      }
    }

    PlayerEngine.updateHtml5LoopFlag();
    renderPlayerChrome();
    renderViewContents();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // ===================================================
  // ローカル動画ファイル処理（サムネイル＆縦横比自動判定）
  // ===================================================
  function probeLocalVideo(file, objectUrl) {
    return new Promise((resolve) => {
      const tempVideo = document.createElement('video');
      tempVideo.preload = 'metadata';
      tempVideo.muted = true;
      tempVideo.playsInline = true;
      let done = false;

      const finish = (meta) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        tempVideo.removeAttribute('src');
        resolve(meta);
      };

      const timer = setTimeout(() => {
        finish({ duration: 0, isShort: false, thumbnail: '' });
      }, 3000);

      tempVideo.onloadedmetadata = () => {
        const w = tempVideo.videoWidth || 0;
        const h = tempVideo.videoHeight || 0;
        const duration = Number.isFinite(tempVideo.duration) ? tempVideo.duration : 0;
        const isShort = h > w || (duration > 0 && duration <= 60 && h >= w * 0.9);
        const seekTarget = duration > 1 ? Math.min(1, duration * 0.15) : 0;
        try {
          tempVideo.currentTime = seekTarget;
        } catch {
          finish({ duration, isShort, thumbnail: '' });
        }

        tempVideo.onseeked = () => {
          let thumbnail = '';
          try {
            const canvas = document.createElement('canvas');
            const scale = Math.min(1, 480 / Math.max(w || 1, h || 1));
            canvas.width = Math.max(1, Math.round((w || 320) * scale));
            canvas.height = Math.max(1, Math.round((h || 180) * scale));
            const ctx = canvas.getContext('2d');
            if (ctx) {
              ctx.drawImage(tempVideo, 0, 0, canvas.width, canvas.height);
              thumbnail = canvas.toDataURL('image/jpeg', 0.72);
            }
          } catch {}
          finish({ duration, isShort, thumbnail });
        };
      };

      tempVideo.onerror = () => finish({ duration: 0, isShort: false, thumbnail: '' });
      tempVideo.src = objectUrl;
    });
  }

  async function handleLocalFiles(fileList, action = 'play') {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('video/') || /\.(mp4|webm|mov|ogg|m4v|mkv)$/i.test(f.name));
    if (files.length === 0) {
      showToast('動画ファイルを選択してください', { type: 'error' });
      return;
    }

    const addedItems = [];
    for (const file of files) {
      const objectUrl = URL.createObjectURL(file);
      const meta = await probeLocalVideo(file, objectUrl);
      const item = {
        id: makeId('local'),
        source: 'local',
        videoId: '',
        url: objectUrl,
        title: file.name.replace(/\.[^.]+$/, ''),
        channel: `ローカルファイル (${Math.max(1, Math.round(file.size / 1024 / 1024 * 10) / 10)} MB)`,
        duration: meta.duration,
        thumbnail: meta.thumbnail,
        isShort: meta.isShort,
        addedAt: Date.now()
      };
      state.library.unshift(item);
      addedItems.push(item);
    }

    closeModal('add-modal');
    if (action === 'play' && addedItems[0]) {
      addedItems.slice(1).forEach((it) => state.queue.push(it));
      playNow(addedItems[0]);
    } else if (action === 'queue') {
      addedItems.forEach((it) => state.queue.push(it));
      showToast(`${addedItems.length}件のローカル動画をキューに追加しました`);
    } else {
      showToast(`${addedItems.length}件のローカル動画をライブラリに追加しました`);
    }
    renderAll();
  }

  // ===================================================
  // 検索 (YouTube Data API v3 / ローカルフォールバック)
  // ===================================================
  async function runSearch(query, mode = 'all') {
    const q = (query || '').trim();
    if (!q) return;

    const apiKey = (state.settings.apiKey || '').trim();
    if (!apiKey) {
      const lower = q.toLowerCase();
      const matched = state.library.filter((item) => {
        if (mode === 'video' && item.isShort) return false;
        if (mode === 'shorts' && !item.isShort) return false;
        return (
          (item.title || '').toLowerCase().includes(lower) ||
          (item.channel || '').toLowerCase().includes(lower)
        );
      });
      state.searchResults = { query: q, mode: 'local', items: matched };
      setView('home');
      showToast(`APIキー未設定のためライブラリ内を検索しました（${matched.length}件）`);
      return;
    }

    try {
      const params = new URLSearchParams({
        part: 'snippet',
        type: 'video',
        maxResults: '16',
        q,
        key: apiKey
      });
      if (mode === 'shorts') {
        params.set('videoDuration', 'short');
      }

      const res = await fetch(`https://www.googleapis.com/youtube/v3/search?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        const msg = data?.error?.message || `HTTP ${res.status}`;
        throw new Error(msg);
      }

      const rawItems = Array.isArray(data.items) ? data.items : [];
      const ids = rawItems.map((it) => it?.id?.videoId).filter(Boolean);
      const durationMap = new Map();

      if (ids.length > 0) {
        const vParams = new URLSearchParams({
          part: 'contentDetails',
          id: ids.join(','),
          key: apiKey
        });
        const vRes = await fetch(`https://www.googleapis.com/youtube/v3/videos?${vParams.toString()}`);
        if (vRes.ok) {
          const vData = await vRes.json();
          (vData.items || []).forEach((v) => {
            durationMap.set(v.id, parseIsoDuration(v?.contentDetails?.duration));
          });
        }
      }

      const items = rawItems
        .map((it) => {
          const videoId = it?.id?.videoId;
          if (!videoId) return null;
          const title = it?.snippet?.title || 'YouTube動画';
          const channel = it?.snippet?.channelTitle || 'YouTube';
          const duration = durationMap.get(videoId) || 0;
          const isShort =
            mode === 'shorts' ||
            (duration > 0 && duration <= 60) ||
            /#shorts/i.test(title);
          return {
            id: `yt-${videoId}`,
            source: 'youtube',
            videoId,
            url: isShort
              ? `https://www.youtube.com/shorts/${videoId}`
              : `https://www.youtube.com/watch?v=${videoId}`,
            title,
            channel,
            duration,
            thumbnail:
              it?.snippet?.thumbnails?.medium?.url ||
              `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
            isShort,
            addedAt: Date.now()
          };
        })
        .filter(Boolean);

      state.searchResults = { query: q, mode: 'api', items };
      setView('home');
      showToast(`YouTube検索結果: ${items.length}件`);
    } catch (err) {
      showToast(`YouTube検索エラー: ${err.message}`, { type: 'error', duration: 4800 });
    }
  }

  // ===================================================
  // レンダリング
  // ===================================================
  function getFilteredLibrary() {
    const f = state.homeFilter;
    const ch = state.channelFilter;
    return state.library.filter((item) => {
      if (f === 'video' && item.isShort) return false;
      if (f === 'shorts' && !item.isShort) return false;
      if (f === 'youtube' && item.source !== 'youtube') return false;
      if (f === 'local_direct' && item.source !== 'local' && item.source !== 'direct') return false;
      if (ch && ch !== 'all') {
        const group = item.channelGroup || item.channel || '';
        if (group !== ch && item.channel !== ch) return false;
      }
      return true;
    });
  }

  function renderChannelFilterOptions() {
    const sel = el('home-channel-filter');
    if (!sel) return;
    const counts = new Map();
    state.library.forEach((item) => {
      const name = item.channelGroup || item.channel || 'その他';
      counts.set(name, (counts.get(name) || 0) + 1);
    });
    const prev = state.channelFilter;
    sel.innerHTML = '';
    const allOpt = document.createElement('option');
    allOpt.value = 'all';
    allOpt.textContent = `すべてのチャンネル (${counts.size})`;
    sel.appendChild(allOpt);
    counts.forEach((cnt, name) => {
      const opt = document.createElement('option');
      opt.value = name;
      opt.textContent = `${name} (${cnt})`;
      sel.appendChild(opt);
    });
    sel.value = counts.has(prev) ? prev : 'all';
    if (sel.value === 'all' && prev !== 'all') {
      state.channelFilter = 'all';
    }
  }

  function renderThumbHtml(item) {
    if (item.thumbnail) {
      return `<img src="${escapeHtml(item.thumbnail)}" alt="" loading="lazy">`;
    }
    const icon = item.source === 'local' ? '💾' : item.source === 'direct' ? '🎬' : '▶️';
    return `<div class="card-thumb-fallback"><span class="fallback-icon">${icon}</span><span>${escapeHtml(getSourceLabel(item.source))}</span></div>`;
  }

  function createVideoCardElement(item) {
    const card = document.createElement('article');
    card.className = 'video-card';
    const dur = formatDuration(item.duration);
    const fav = isFavorite(item.id);

    card.innerHTML = `
      <div class="card-thumb-wrap" data-role="play">
        ${renderThumbHtml(item)}
        <div class="card-badges-top">
          <span class="badge ${getSourceBadgeClass(item.source)}">${escapeHtml(getSourceLabel(item.source))}</span>
          ${item.isShort ? '<span class="badge badge-accent">ショート</span>' : ''}
        </div>
        ${dur ? `<span class="card-duration">${escapeHtml(dur)}</span>` : ''}
      </div>
      <div class="card-body">
        <h3 class="card-title" data-role="play">${escapeHtml(item.title)}</h3>
        <div class="card-channel">${escapeHtml(item.channel || getSourceLabel(item.source))}</div>
        <div class="card-actions">
          <button class="card-action-btn primary" data-role="play" type="button">▶ 再生</button>
          <button class="card-action-btn" data-role="queue" type="button">＋キュー</button>
          <button class="card-action-btn icon-only" data-role="next" type="button" title="次に再生">⏭</button>
          <button class="card-action-btn icon-only${fav ? ' fav-active' : ''}" data-role="fav" type="button" title="お気に入り">${fav ? '★' : '☆'}</button>
        </div>
      </div>
    `;

    card.querySelectorAll('[data-role="play"]').forEach((node) => {
      node.addEventListener('click', () => playNow(item));
    });
    card.querySelector('[data-role="queue"]').addEventListener('click', () => addToQueue(item));
    card.querySelector('[data-role="next"]').addEventListener('click', () => playNext(item));
    card.querySelector('[data-role="fav"]').addEventListener('click', () => toggleFavorite(item));

    return card;
  }

  function renderQueueList(container) {
    if (!container) return;
    container.innerHTML = '';

    if (state.queue.length === 0) {
      container.innerHTML = `<div class="queue-empty">キューは空です。<br>動画カードの「＋キュー」から追加してください。</div>`;
      return;
    }

    state.queue.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = `queue-item${idx === state.currentQueueIndex ? ' active' : ''}`;
      row.draggable = true;
      row.dataset.index = String(idx);

      row.innerHTML = `
        <span class="queue-drag-handle" title="ドラッグで並び替え">⋮⋮</span>
        <div class="queue-thumb-wrap${item.isShort ? ' is-short' : ''}" data-role="play">
          ${item.thumbnail ? `<img src="${escapeHtml(item.thumbnail)}" alt="">` : `<div class="card-thumb-fallback"><span>${item.source === 'local' ? '💾' : '🎬'}</span></div>`}
        </div>
        <div class="queue-info" data-role="play">
          <div class="queue-title">${idx === state.currentQueueIndex ? '▶ ' : ''}${escapeHtml(item.title)}</div>
          <div class="queue-meta">
            <span>${escapeHtml(getSourceLabel(item.source))}</span>
            ${item.isShort ? '<span>・ショート</span>' : ''}
            ${item.duration ? `<span>・${escapeHtml(formatDuration(item.duration))}</span>` : ''}
          </div>
        </div>
        <div class="queue-item-actions">
          <button class="queue-mini-btn" data-role="up" type="button" title="上へ" ${idx === 0 ? 'disabled' : ''}>▲</button>
          <button class="queue-mini-btn" data-role="down" type="button" title="下へ" ${idx === state.queue.length - 1 ? 'disabled' : ''}>▼</button>
          <button class="queue-mini-btn" data-role="del" type="button" title="削除">✕</button>
        </div>
      `;

      row.querySelectorAll('[data-role="play"]').forEach((node) => {
        node.addEventListener('click', () => playQueueIndex(idx));
      });
      row.querySelector('[data-role="up"]').addEventListener('click', () => moveQueueItem(idx, idx - 1));
      row.querySelector('[data-role="down"]').addEventListener('click', () => moveQueueItem(idx, idx + 1));
      row.querySelector('[data-role="del"]').addEventListener('click', () => removeQueueItem(idx));

      // Drag & Drop 並び替え
      row.addEventListener('dragstart', (ev) => {
        state.dragQueueIndex = idx;
        row.classList.add('dragging');
        ev.dataTransfer.effectAllowed = 'move';
        ev.dataTransfer.setData('text/plain', String(idx));
      });
      row.addEventListener('dragend', () => {
        state.dragQueueIndex = null;
        row.classList.remove('dragging');
        container.querySelectorAll('.drag-over').forEach((n) => n.classList.remove('drag-over'));
      });
      row.addEventListener('dragover', (ev) => {
        ev.preventDefault();
        if (state.dragQueueIndex !== null && state.dragQueueIndex !== idx) {
          row.classList.add('drag-over');
        }
      });
      row.addEventListener('dragleave', () => {
        row.classList.remove('drag-over');
      });
      row.addEventListener('drop', (ev) => {
        ev.preventDefault();
        row.classList.remove('drag-over');
        const from = state.dragQueueIndex !== null
          ? state.dragQueueIndex
          : parseInt(ev.dataTransfer.getData('text/plain'), 10);
        if (Number.isInteger(from)) {
          moveQueueItem(from, idx);
        }
      });

      container.appendChild(row);
    });
  }

  function renderSidebar() {
    el('nav-queue-count').textContent = String(state.queue.length);
    el('nav-fav-count').textContent = String(state.favorites.length);
    el('nav-subs-count').textContent = String(state.subscriptions.length);
    const shortsCount = state.library.filter((i) => i.isShort).length;
    el('nav-shorts-count').textContent = String(shortsCount);
    el('nav-playing-dot').classList.toggle('hidden', !state.currentItem);

    const hasApi = Boolean((state.settings.apiKey || '').trim());
    el('sidebar-api-dot').classList.toggle('connected', hasApi);
    el('sidebar-api-text').textContent = hasApi ? 'YouTube API接続済み' : 'YouTube API未設定';

    // 登録チャンネルクイックリスト
    const subWrap = el('sidebar-subscriptions');
    subWrap.innerHTML = '';
    const allChannels = getAllCatalogChannels();
    const subChannels = allChannels.filter((c) => isSubscribed(c.name));
    if (subChannels.length === 0) {
      subWrap.innerHTML = '<div class="muted" style="padding:4px 2px;">まだありません</div>';
    } else {
      subChannels.forEach((ch) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `sidebar-sub-btn${state.activeView === 'home' && state.channelFilter === ch.name ? ' active' : ''}`;
        btn.title = `${ch.name} (${ch.count}本)`;
        const avatar = ch.thumbnail
          ? `<img class="sidebar-sub-avatar" src="${escapeHtml(ch.thumbnail)}" alt="" loading="lazy">`
          : `<span class="sidebar-sub-avatar"></span>`;
        btn.innerHTML = `${avatar}<span class="sidebar-sub-name">${escapeHtml(ch.name)}</span>`;
        btn.addEventListener('click', () => openChannelVideos(ch.name));
        subWrap.appendChild(btn);
      });
    }

    const plWrap = el('sidebar-playlists');
    plWrap.innerHTML = '';
    if (state.playlists.length === 0) {
      plWrap.innerHTML = '<div class="muted" style="padding:4px 2px;">まだありません</div>';
    } else {
      state.playlists.forEach((pl) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sidebar-pl-btn';
        btn.innerHTML = `<span class="sidebar-pl-name">📂 ${escapeHtml(pl.name)}</span><span class="muted">${(pl.items || []).length}</span>`;
        btn.addEventListener('click', () => loadPlaylistToQueue(pl.id, true));
        plWrap.appendChild(btn);
      });
    }
  }

  function renderPlayerChrome() {
    const item = state.currentItem;
    const shell = el('player-shell');
    shell.classList.toggle('theater', state.theaterMode && state.currentPlayerMode === 'watch');

    if (!item) return;

    // ミニプレイヤー
    el('mini-title').textContent = item.title;

    // 通常プレイヤーバー
    el('watch-title').textContent = item.title;
    el('watch-channel').textContent = item.channel || getSourceLabel(item.source);
    const srcBadge = el('watch-source-badge');
    srcBadge.textContent = getSourceLabel(item.source);
    srcBadge.className = `badge ${getSourceBadgeClass(item.source)}`;
    el('watch-type-badge').classList.toggle('hidden', !item.isShort);
    const durBadge = el('watch-duration-badge');
    const durText = formatDuration(item.duration);
    durBadge.textContent = durText;
    durBadge.classList.toggle('hidden', !durText);

    const fav = isFavorite(item.id);
    const chKey = getChannelKey(item);
    const sub = isSubscribed(chKey);
    const watchSubBtn = el('watch-sub-btn');
    watchSubBtn.textContent = sub ? '✓ 登録済み' : '＋ チャンネル登録';
    watchSubBtn.classList.toggle('is-active', sub);

    const isMuted = Boolean(state.settings.muted) || Number(state.settings.volume) === 0;
    const watchMuteBtn = el('watch-mute-btn');
    watchMuteBtn.textContent = isMuted ? '🔇' : Number(state.settings.volume) < 50 ? '🔉' : '🔊';
    watchMuteBtn.classList.toggle('is-active', isMuted);
    el('watch-volume-slider').value = String(isMuted ? 0 : state.settings.volume);

    el('watch-fav-btn').textContent = fav ? '★ お気に入り済み' : '☆ お気に入り';
    el('watch-fav-btn').classList.toggle('is-active', fav);
    el('watch-autoplay-btn').textContent = `自動連続: ${state.settings.autoplay ? 'ON' : 'OFF'}`;
    el('watch-autoplay-btn').classList.toggle('is-active', state.settings.autoplay);

    // ライブキューヘッダー
    const posText = state.currentQueueIndex >= 0 ? `${state.currentQueueIndex + 1} / ` : '';
    el('watch-queue-subtitle').textContent = `${posText}${state.queue.length}件`;
    const repBtn = el('wq-repeat-btn');
    repBtn.textContent = state.repeatMode === 'one' ? '🔂' : state.repeatMode === 'all' ? '🔁' : '➡️';
    repBtn.classList.toggle('is-active', state.repeatMode !== 'off');

    // ショートオーバーレイ＆レール
    el('shorts-title').textContent = item.title;
    el('shorts-channel').textContent = item.channel || getSourceLabel(item.source);
    const sBadge = el('shorts-source-badge');
    sBadge.textContent = getSourceLabel(item.source);
    sBadge.className = `badge ${getSourceBadgeClass(item.source)}`;
    el('shorts-counter').textContent = `${Math.max(1, state.shortsIndex + 1)} / ${Math.max(1, state.shortsFeed.length)}`;
    el('shorts-fav-icon').textContent = fav ? '★' : '☆';
    el('shorts-fav-btn').classList.toggle('is-active', fav);
    el('shorts-mute-icon').textContent = isMuted ? '🔇' : '🔊';
    el('shorts-mute-label').textContent = isMuted ? 'ミュート中' : '音声ON';
    el('shorts-mute-btn').classList.toggle('is-active', isMuted);
    el('shorts-sub-icon').textContent = sub ? '✓' : '＋';
    el('shorts-sub-label').textContent = sub ? '登録済み' : '登録';
    el('shorts-sub-btn').classList.toggle('is-active', sub);

    const autoAdv = state.settings.shortsAutoAdvance;
    el('shorts-autoadvance-icon').textContent = autoAdv ? '⏭' : '🔁';
    el('shorts-autoadvance-label').textContent = autoAdv ? '自動送り' : 'ループ';
    el('shorts-autoadvance-btn').classList.toggle('is-active', autoAdv);

    renderQueueList(el('watch-queue-list'));
  }

  function renderViewContents() {
    // ホーム：検索結果
    const searchSec = el('search-results-section');
    if (state.searchResults) {
      searchSec.classList.remove('hidden');
      const sr = state.searchResults;
      el('search-results-title').textContent = `「${sr.query}」の検索結果`;
      el('search-results-meta').textContent = sr.mode === 'api'
        ? `YouTube Data API 検索（${sr.items.length}件）`
        : `ローカルライブラリ内検索（${sr.items.length}件）※APIキーを設定するとYouTube全体を検索できます`;
      el('search-open-settings').classList.toggle('hidden', sr.mode === 'api');

      const sGrid = el('search-results-grid');
      sGrid.innerHTML = '';
      if (sr.items.length === 0) {
        sGrid.innerHTML = '<div class="muted">一致する動画が見つかりませんでした。</div>';
      } else {
        sr.items.forEach((it) => sGrid.appendChild(createVideoCardElement(it)));
      }
    } else {
      searchSec.classList.add('hidden');
    }

    // ホーム：フィルタチップ＆チャンネル選択＆ライブラリグリッド
    document.querySelectorAll('#home-filter-chips .chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.filter === state.homeFilter);
    });
    renderChannelFilterOptions();
    const filtered = getFilteredLibrary();
    el('library-count').textContent = `${filtered.length}本`;
    const libGrid = el('library-grid');
    libGrid.innerHTML = '';
    if (filtered.length === 0) {
      libGrid.innerHTML = '<div class="muted">この条件の動画はまだありません。「＋ 動画を追加」から追加できます。</div>';
    } else {
      filtered.forEach((it) => libGrid.appendChild(createVideoCardElement(it)));
    }

    // キューページ
    el('queue-view-meta').textContent = `${state.queue.length}件の動画が並んでいます`;
    el('qv-repeat-btn').textContent =
      `リピート: ${state.repeatMode === 'one' ? '1曲' : state.repeatMode === 'all' ? '全曲' : 'オフ'}`;
    renderQueueList(el('queue-page-list'));

    const qPl = el('queue-playlists-list');
    qPl.innerHTML = '';
    if (state.playlists.length === 0) {
      qPl.innerHTML = '<div class="muted">保存済みプレイリストはまだありません。</div>';
    } else {
      state.playlists.forEach((pl) => {
        const row = document.createElement('div');
        row.className = 'playlist-row';
        row.innerHTML = `
          <div class="playlist-row-info">
            <div class="playlist-row-title">${escapeHtml(pl.name)}</div>
            <div class="muted">${(pl.items || []).length}件</div>
          </div>
          <div class="playlist-row-actions">
            <button class="btn btn-secondary btn-sm" data-role="load" type="button">再生</button>
            <button class="queue-mini-btn" data-role="del" type="button" title="削除">✕</button>
          </div>
        `;
        row.querySelector('[data-role="load"]').addEventListener('click', () => loadPlaylistToQueue(pl.id, true));
        row.querySelector('[data-role="del"]').addEventListener('click', () => {
          if (!confirm(`プレイリスト「${pl.name}」を削除しますか？`)) return;
          state.playlists = state.playlists.filter((p) => p.id !== pl.id);
          saveState();
          renderAll();
        });
        qPl.appendChild(row);
      });
    }

    const qSug = el('queue-suggestions-list');
    qSug.innerHTML = '';
    state.library.slice(0, 6).forEach((it) => {
      const row = document.createElement('div');
      row.className = 'suggestion-row';
      row.innerHTML = `
        <div class="suggestion-info">
          <div class="suggestion-title">${escapeHtml(it.title)}</div>
          <div class="muted">${escapeHtml(getSourceLabel(it.source))}</div>
        </div>
        <button class="btn btn-ghost btn-sm" type="button">＋</button>
      `;
      row.querySelector('button').addEventListener('click', () => addToQueue(it));
      qSug.appendChild(row);
    });

    // 登録チャンネルページ
    const allChs = getAllCatalogChannels();
    const subCount = allChs.filter((c) => isSubscribed(c.name)).length;
    el('subs-meta').textContent = `${subCount} / ${allChs.length} チャンネル登録済み`;
    const qSub = (state.subsSearch || '').trim().toLowerCase();
    const filteredChs = allChs.filter((c) => {
      if (!qSub) return true;
      return c.name.toLowerCase().includes(qSub) || c.displayName.toLowerCase().includes(qSub);
    });
    const subsGrid = el('subscriptions-grid');
    subsGrid.innerHTML = '';
    if (filteredChs.length === 0) {
      subsGrid.innerHTML = '<div class="muted">一致するチャンネルがありません。</div>';
    } else {
      filteredChs.forEach((ch) => {
        const sub = isSubscribed(ch.name);
        const card = document.createElement('div');
        card.className = 'sub-card';
        const avatar = ch.thumbnail
          ? `<img class="sub-avatar" src="${escapeHtml(ch.thumbnail)}" alt="" loading="lazy">`
          : `<div class="sub-avatar"></div>`;
        card.innerHTML = `
          <div class="sub-card-head" data-role="open">
            ${avatar}
            <div class="sub-card-meta">
              <div class="sub-card-name">${escapeHtml(ch.name)}</div>
              <div class="sub-card-sub">${escapeHtml(ch.displayName)} ・ 動画${ch.count}本 (ショート${ch.shortsCount})</div>
            </div>
          </div>
          <div class="sub-card-actions">
            <button class="btn btn-secondary btn-sm" data-role="open" type="button">動画を見る</button>
            <button class="btn ${sub ? 'btn-ghost is-active' : 'btn-primary'} btn-sm" data-role="toggle" type="button">${sub ? '✓ 登録済み' : '＋ 登録'}</button>
          </div>
        `;
        card.querySelectorAll('[data-role="open"]').forEach((n) => n.addEventListener('click', () => openChannelVideos(ch.name)));
        card.querySelector('[data-role="toggle"]').addEventListener('click', () => toggleSubscription(ch.name));
        subsGrid.appendChild(card);
      });
    }

    // お気に入り
    const favItems = state.library.filter((it) => state.favorites.includes(it.id));
    el('favorites-meta').textContent = `${favItems.length}本`;
    const favGrid = el('favorites-grid');
    favGrid.innerHTML = '';
    if (favItems.length === 0) {
      favGrid.innerHTML = '<div class="muted">お気に入り動画はまだありません。</div>';
    } else {
      favItems.forEach((it) => favGrid.appendChild(createVideoCardElement(it)));
    }

    // 履歴
    el('history-meta').textContent = `${state.history.length}件`;
    const histList = el('history-list');
    histList.innerHTML = '';
    if (state.history.length === 0) {
      histList.innerHTML = '<div class="muted">視聴履歴はまだありません。</div>';
    } else {
      state.history.forEach((entry) => {
        const it = entry.item;
        const row = document.createElement('div');
        row.className = 'history-row';
        row.innerHTML = `
          <div class="history-thumb" data-role="play">
            ${renderThumbHtml(it)}
          </div>
          <div class="history-info" data-role="play">
            <div class="history-title">${escapeHtml(it.title)}</div>
            <div class="muted">${escapeHtml(it.channel || getSourceLabel(it.source))} ・ ${escapeHtml(formatTimeAgo(entry.watchedAt))}</div>
          </div>
          <div class="history-actions">
            <button class="btn btn-secondary btn-sm" data-role="play" type="button">再生</button>
            <button class="btn btn-ghost btn-sm" data-role="queue" type="button">＋キュー</button>
          </div>
        `;
        row.querySelectorAll('[data-role="play"]').forEach((n) => n.addEventListener('click', () => playNow(it)));
        row.querySelector('[data-role="queue"]').addEventListener('click', () => addToQueue(it));
        histList.appendChild(row);
      });
    }

    // ローカル・MP4
    const localDirect = state.library.filter((it) => it.source === 'local' || it.source === 'direct');
    el('local-list-count').textContent = `${localDirect.length}本`;
    const localGrid = el('local-grid');
    localGrid.innerHTML = '';
    if (localDirect.length === 0) {
      localGrid.innerHTML = '<div class="muted">ローカル動画・直接MP4 URLはまだありません。</div>';
    } else {
      localDirect.forEach((it) => localGrid.appendChild(createVideoCardElement(it)));
    }
  }

  function renderAll() {
    renderSidebar();
    renderPlayerChrome();
    renderViewContents();
  }

  // ===================================================
  // テーマ・モーダル制御
  // ===================================================
  function applyTheme(theme) {
    const resolved = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', resolved);
    state.settings.theme = resolved;
    el('theme-icon-dark').classList.toggle('hidden', resolved === 'light');
    el('theme-icon-light').classList.toggle('hidden', resolved !== 'light');
  }

  function openModal(id) {
    el(id).classList.remove('hidden');
  }

  function closeModal(id) {
    el(id).classList.add('hidden');
  }

  function switchAddTab(tab) {
    state.activeAddTab = tab;
    document.querySelectorAll('.modal-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });
    el('add-tab-url').classList.toggle('hidden', tab !== 'url');
    el('add-tab-file').classList.toggle('hidden', tab !== 'file');
  }

  function updateAddUrlPreview() {
    const raw = el('add-url-input').value.trim();
    const preview = el('add-url-preview');
    if (!raw) {
      preview.classList.add('hidden');
      return;
    }
    const parsed = parseMediaInput(raw);
    preview.classList.remove('hidden');
    if (!parsed) {
      preview.classList.add('invalid');
      preview.textContent = '有効な YouTube URL・11文字動画ID・または MP4/WebM 等の直接URLを入力してください。';
      return;
    }
    preview.classList.remove('invalid');
    const shortAuto = parsed.isShort;
    if (shortAuto) {
      el('add-is-short-checkbox').checked = true;
    }
    preview.innerHTML = `
      <span class="badge ${getSourceBadgeClass(parsed.source)}">${escapeHtml(getSourceLabel(parsed.source))}</span>
      <span>${parsed.source === 'youtube' ? `動画ID: <code>${escapeHtml(parsed.videoId)}</code>` : '直接動画URLを検出しました'}</span>
      ${shortAuto ? '<span class="badge badge-accent">ショート自動判定</span>' : ''}
    `;
  }

  async function submitAddUrl(action) {
    const raw = el('add-url-input').value.trim();
    const parsed = parseMediaInput(raw);
    if (!parsed) {
      showToast('有効なURLまたは動画IDを入力してください', { type: 'error' });
      return;
    }
    const manualTitle = el('add-title-input').value.trim();
    const isShort = el('add-is-short-checkbox').checked || parsed.isShort;

    let title = manualTitle || parsed.suggestedTitle || (parsed.source === 'youtube' ? `YouTube動画 (${parsed.videoId})` : '直接動画');
    let channel = getSourceLabel(parsed.source);
    let thumbnail = parsed.thumbnail || '';

    const item = ensureInLibrary({
      id: makeId(parsed.source),
      source: parsed.source,
      videoId: parsed.videoId,
      url: parsed.url,
      title,
      channel,
      thumbnail,
      isShort
    });

    el('add-url-input').value = '';
    el('add-title-input').value = '';
    el('add-is-short-checkbox').checked = false;
    el('add-url-preview').classList.add('hidden');
    closeModal('add-modal');

    if (action === 'play') {
      playNow(item);
    } else if (action === 'queue') {
      addToQueue(item);
    } else if (action === 'next') {
      playNext(item);
    } else {
      showToast(`ライブラリに保存しました: ${item.title}`);
      renderAll();
    }

    // YouTubeタイトル自動補完（非同期で後から反映）
    if (parsed.source === 'youtube' && !manualTitle) {
      const meta = await fetchYouTubeOEmbed(parsed.videoId);
      if (meta && meta.title) {
        item.title = meta.title;
        item.channel = meta.channel || 'YouTube';
        if (meta.thumbnail) item.thumbnail = meta.thumbnail;
        // キュー・履歴の同一IDにも反映
        state.queue.forEach((q) => {
          if (q.id === item.id) {
            q.title = item.title;
            q.channel = item.channel;
            q.thumbnail = item.thumbnail;
          }
        });
        saveState();
        renderAll();
      }
    }
  }

  function populateSettingsModal() {
    el('settings-api-key').value = state.settings.apiKey || '';
    el('settings-embed-host').value = state.settings.embedHost || 'https://www.youtube-nocookie.com';
    el('settings-autoplay').checked = Boolean(state.settings.autoplay);
    el('settings-shorts-autoadvance').checked = Boolean(state.settings.shortsAutoAdvance);
    el('settings-api-result').classList.add('hidden');
  }

  function saveSettingsFromModal() {
    state.settings.apiKey = el('settings-api-key').value.trim();
    state.settings.embedHost = el('settings-embed-host').value;
    state.settings.autoplay = el('settings-autoplay').checked;
    state.settings.shortsAutoAdvance = el('settings-shorts-autoadvance').checked;
    PlayerEngine.updateHtml5LoopFlag();
    saveState();
    renderAll();
    closeModal('settings-modal');
    showToast('設定を保存しました');
  }

  function restoreSamples() {
    const samples = createSampleVideos();
    let count = 0;
    samples.forEach((s) => {
      if (!findExistingItem(s)) {
        state.library.push(s);
        count += 1;
      }
    });
    saveState();
    renderAll();
    showToast(count > 0 ? `サンプル動画を ${count} 本復元しました` : 'サンプル動画はすでにすべて登録済みです');
  }

  function bindDropzone(zoneEl, inputEl, getAction) {
    zoneEl.addEventListener('click', () => inputEl.click());
    zoneEl.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        inputEl.click();
      }
    });
    inputEl.addEventListener('change', () => {
      if (inputEl.files && inputEl.files.length > 0) {
        handleLocalFiles(inputEl.files, getAction());
        inputEl.value = '';
      }
    });
    zoneEl.addEventListener('dragover', (ev) => {
      ev.preventDefault();
      zoneEl.classList.add('drag-over');
    });
    zoneEl.addEventListener('dragleave', () => {
      zoneEl.classList.remove('drag-over');
    });
    zoneEl.addEventListener('drop', (ev) => {
      ev.preventDefault();
      zoneEl.classList.remove('drag-over');
      if (ev.dataTransfer?.files?.length) {
        handleLocalFiles(ev.dataTransfer.files, getAction());
      }
    });
  }

  // ===================================================
  // イベント配線
  // ===================================================
  function bindEvents() {
    // file:// バナー
    if (location.protocol === 'file:') {
      el('protocol-banner').classList.remove('hidden');
    }
    el('protocol-banner-close').addEventListener('click', () => {
      el('protocol-banner').classList.add('hidden');
    });

    // ヘッダー
    el('sidebar-toggle').addEventListener('click', () => {
      el('app-body').classList.toggle('sidebar-collapsed');
    });
    el('brand-link').addEventListener('click', (ev) => {
      ev.preventDefault();
      setView('home');
    });
    el('theme-toggle').addEventListener('click', () => {
      applyTheme(state.settings.theme === 'dark' ? 'light' : 'dark');
      saveState();
    });
    el('open-add-modal').addEventListener('click', () => {
      switchAddTab('url');
      openModal('add-modal');
      setTimeout(() => el('add-url-input').focus(), 40);
    });
    el('open-settings-modal').addEventListener('click', () => {
      populateSettingsModal();
      openModal('settings-modal');
    });

    // 統合入力フォーム（URL追加 or 検索）
    const omniInput = el('omni-input');
    omniInput.addEventListener('input', () => {
      el('omni-clear').classList.toggle('hidden', !omniInput.value);
    });
    el('omni-clear').addEventListener('click', () => {
      omniInput.value = '';
      el('omni-clear').classList.add('hidden');
      state.searchResults = null;
      renderViewContents();
      omniInput.focus();
    });
    el('omni-form').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const raw = omniInput.value.trim();
      if (!raw) return;
      const parsed = parseMediaInput(raw);
      if (parsed) {
        const item = ensureInLibrary({
          id: makeId(parsed.source),
          source: parsed.source,
          videoId: parsed.videoId,
          url: parsed.url,
          title: parsed.suggestedTitle || (parsed.source === 'youtube' ? `YouTube動画 (${parsed.videoId})` : '直接動画'),
          channel: getSourceLabel(parsed.source),
          thumbnail: parsed.thumbnail || '',
          isShort: parsed.isShort
        });
        omniInput.value = '';
        el('omni-clear').classList.add('hidden');
        playNow(item);
        if (parsed.source === 'youtube') {
          const meta = await fetchYouTubeOEmbed(parsed.videoId);
          if (meta && meta.title) {
            item.title = meta.title;
            item.channel = meta.channel || 'YouTube';
            if (meta.thumbnail) item.thumbnail = meta.thumbnail;
            saveState();
            renderAll();
          }
        }
      } else {
        await runSearch(raw, el('omni-mode').value);
      }
    });

    // サイドバーナビ
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => setView(btn.dataset.view));
    });
    el('sidebar-open-subs').addEventListener('click', () => setView('subscriptions'));
    el('sidebar-save-queue').addEventListener('click', saveCurrentQueueAsPlaylist);

    // ミュート解除バナー
    el('unmute-banner').addEventListener('click', () => PlayerEngine.unmuteAndBoost());

    // 登録チャンネルページ
    el('subs-search-input').addEventListener('input', (ev) => {
      state.subsSearch = ev.target.value || '';
      renderViewContents();
    });
    el('subs-subscribe-all-btn').addEventListener('click', subscribeAllCatalogChannels);

    // HTML5動画イベント
    const videoEl = el('html5-player');
    videoEl.addEventListener('ended', handlePlaybackEnded);
    videoEl.addEventListener('error', () => {
      if (PlayerEngine.activeBackend === 'html5' && state.currentItem) {
        PlayerEngine.showError(
          '動画ファイルを再生できませんでした',
          'URLが無効、またはネットワーク環境からアクセスできない可能性があります。',
          state.currentItem
        );
      }
    });

    // エラーオーバーレイボタン
    el('error-retry-btn').addEventListener('click', () => {
      if (state.currentItem) PlayerEngine.playItem(state.currentItem);
    });
    el('error-next-btn').addEventListener('click', () => playNextInQueue(false));

    // ミニプレイヤー
    el('mini-prev-btn').addEventListener('click', playPrevInQueue);
    el('mini-next-btn').addEventListener('click', () => playNextInQueue(false));
    el('mini-expand-btn').addEventListener('click', () => {
      setView(state.currentItem?.isShort ? 'shorts' : 'watch');
    });
    el('mini-close-btn').addEventListener('click', () => {
      PlayerEngine.stopAll();
      state.currentItem = null;
      setView(state.activeView);
      renderSidebar();
    });

    // 通常プレイヤー操作バー
    el('watch-prev-btn').addEventListener('click', playPrevInQueue);
    el('watch-next-btn').addEventListener('click', () => playNextInQueue(false));
    el('watch-sub-btn').addEventListener('click', () => toggleSubscription(getChannelKey(state.currentItem)));
    el('watch-mute-btn').addEventListener('click', () => PlayerEngine.toggleMute());
    el('watch-volume-slider').addEventListener('input', (ev) => PlayerEngine.setVolume(ev.target.value));
    el('watch-audio-test-btn').addEventListener('click', () => playTestTone());
    el('watch-direct-iframe-btn').addEventListener('click', () => {
      if (!state.currentItem || state.currentItem.source !== 'youtube') {
        showToast('YouTube動画の再生中に使えます');
        return;
      }
      PlayerEngine.playYouTubeFallback(state.currentItem, state.settings.embedHost || 'https://www.youtube-nocookie.com');
    });
    el('watch-fav-btn').addEventListener('click', () => toggleFavorite(state.currentItem));
    el('watch-add-queue-btn').addEventListener('click', () => addToQueue(state.currentItem));
    el('watch-autoplay-btn').addEventListener('click', () => {
      state.settings.autoplay = !state.settings.autoplay;
      saveState();
      renderPlayerChrome();
    });
    el('watch-toggle-short-btn').addEventListener('click', () => {
      if (!state.currentItem) return;
      state.currentItem.isShort = true;
      setView('shorts', { skipAutoStartShort: true });
      rebuildShortsFeed();
      const idx = state.shortsFeed.findIndex((s) => s.id === state.currentItem.id);
      if (idx >= 0) state.shortsIndex = idx;
      renderAll();
    });
    el('watch-theater-btn').addEventListener('click', () => {
      state.theaterMode = !state.theaterMode;
      renderPlayerChrome();
    });
    el('watch-copy-url-btn').addEventListener('click', async () => {
      if (!state.currentItem?.url) return;
      try {
        await navigator.clipboard.writeText(state.currentItem.url);
        showToast('動画URLをコピーしました');
      } catch {
        prompt('動画URLをコピーしてください:', state.currentItem.url);
      }
    });

    // ライブキューパネルツール
    el('wq-shuffle-btn').addEventListener('click', shuffleQueue);
    el('wq-repeat-btn').addEventListener('click', cycleRepeat);
    el('wq-save-btn').addEventListener('click', saveCurrentQueueAsPlaylist);
    el('wq-clear-btn').addEventListener('click', clearQueue);

    // ショート専用レール
    el('shorts-prev-btn').addEventListener('click', () => navigateShort(-1));
    el('shorts-next-btn').addEventListener('click', () => navigateShort(1));
    el('shorts-fav-btn').addEventListener('click', () => toggleFavorite(state.currentItem));
    el('shorts-mute-btn').addEventListener('click', () => PlayerEngine.toggleMute());
    el('shorts-sub-btn').addEventListener('click', () => toggleSubscription(getChannelKey(state.currentItem)));
    el('shorts-queue-btn').addEventListener('click', () => addToQueue(state.currentItem));
    el('shorts-playnext-btn').addEventListener('click', () => playNext(state.currentItem));
    el('shorts-autoadvance-btn').addEventListener('click', () => {
      state.settings.shortsAutoAdvance = !state.settings.shortsAutoAdvance;
      PlayerEngine.updateHtml5LoopFlag();
      saveState();
      renderPlayerChrome();
      showToast(state.settings.shortsAutoAdvance ? 'ショート終了時: 次へ自動送り' : 'ショート終了時: ループ再生');
    });
    el('shorts-open-watch-btn').addEventListener('click', () => {
      setView('watch');
    });

    // ショート画面ホイール切替（デバウンス）
    let wheelLock = false;
    el('player-shell').addEventListener('wheel', (ev) => {
      if (state.currentPlayerMode !== 'shorts') return;
      if (Math.abs(ev.deltaY) < 40 || wheelLock) return;
      wheelLock = true;
      navigateShort(ev.deltaY > 0 ? 1 : -1);
      setTimeout(() => { wheelLock = false; }, 550);
    }, { passive: true });

    // ショート空状態
    el('shorts-empty-add').addEventListener('click', () => {
      switchAddTab('url');
      el('add-is-short-checkbox').checked = true;
      openModal('add-modal');
    });
    el('shorts-empty-restore').addEventListener('click', restoreSamples);

    // ホームフィルタ＆検索操作
    document.querySelectorAll('#home-filter-chips .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.homeFilter = chip.dataset.filter;
        renderViewContents();
      });
    });
    el('home-channel-filter').addEventListener('change', (ev) => {
      state.channelFilter = ev.target.value || 'all';
      renderViewContents();
    });
    el('home-quick-local').addEventListener('click', () => {
      switchAddTab('file');
      openModal('add-modal');
    });
    el('home-add-all-queue').addEventListener('click', () => {
      const items = getFilteredLibrary();
      if (items.length === 0) return;
      items.forEach((it) => state.queue.push(it));
      saveState();
      renderAll();
      showToast(`${items.length}本の動画をキューに追加しました`);
    });
    el('search-clear-btn').addEventListener('click', () => {
      state.searchResults = null;
      renderViewContents();
    });
    el('search-open-settings').addEventListener('click', () => {
      populateSettingsModal();
      openModal('settings-modal');
    });

    // キューページボタン
    el('qv-play-first-btn').addEventListener('click', () => {
      if (state.queue.length > 0) playQueueIndex(0);
      else showToast('キューが空です');
    });
    el('qv-shuffle-btn').addEventListener('click', shuffleQueue);
    el('qv-repeat-btn').addEventListener('click', cycleRepeat);
    el('qv-save-playlist-btn').addEventListener('click', saveCurrentQueueAsPlaylist);
    el('qv-clear-btn').addEventListener('click', clearQueue);

    // お気に入り / 履歴
    el('favorites-queue-all').addEventListener('click', () => {
      const favs = state.library.filter((it) => state.favorites.includes(it.id));
      if (favs.length === 0) return;
      favs.forEach((it) => state.queue.push(it));
      saveState();
      renderAll();
      showToast(`お気に入り ${favs.length}本をキューに追加しました`);
    });
    el('history-clear-btn').addEventListener('click', () => {
      if (state.history.length === 0) return;
      if (!confirm('視聴履歴をクリアしますか？')) return;
      state.history = [];
      saveState();
      renderAll();
    });

    // ローカル・MP4ビュー
    bindDropzone(el('local-dropzone'), el('local-file-input'), () => 'play');
    el('direct-url-form').addEventListener('submit', (ev) => {
      ev.preventDefault();
      const url = el('direct-url-input').value.trim();
      if (!/^https?:\/\//i.test(url)) {
        showToast('http:// または https:// で始まるURLを入力してください', { type: 'error' });
        return;
      }
      const title = el('direct-title-input').value.trim() || decodeURIComponent(url.split('/').pop() || '直接MP4動画');
      const isShort = el('direct-is-short').checked;
      const item = ensureInLibrary({
        id: makeId('direct'),
        source: 'direct',
        videoId: '',
        url,
        title,
        channel: 'MP4 / WebM URL',
        thumbnail: '',
        isShort
      });
      el('direct-url-input').value = '';
      el('direct-title-input').value = '';
      el('direct-is-short').checked = false;
      playNow(item);
    });

    // 動画追加モーダル
    el('add-modal-close').addEventListener('click', () => closeModal('add-modal'));
    el('add-modal').addEventListener('click', (ev) => {
      if (ev.target === el('add-modal')) closeModal('add-modal');
    });
    document.querySelectorAll('.modal-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchAddTab(btn.dataset.tab));
    });
    el('add-url-input').addEventListener('input', updateAddUrlPreview);
    el('add-action-play').addEventListener('click', () => submitAddUrl('play'));
    el('add-action-queue').addEventListener('click', () => submitAddUrl('queue'));
    el('add-action-next').addEventListener('click', () => submitAddUrl('next'));
    el('add-action-save').addEventListener('click', () => submitAddUrl('save'));

    bindDropzone(el('modal-dropzone'), el('modal-file-input'), () => {
      const checked = document.querySelector('input[name="modal-file-action"]:checked');
      return checked ? checked.value : 'play';
    });

    // 設定モーダル
    el('settings-modal-close').addEventListener('click', () => closeModal('settings-modal'));
    el('settings-modal').addEventListener('click', (ev) => {
      if (ev.target === el('settings-modal')) closeModal('settings-modal');
    });
    el('settings-api-toggle').addEventListener('click', () => {
      const input = el('settings-api-key');
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      el('settings-api-toggle').textContent = show ? '隠す' : '表示';
    });
    el('settings-api-clear').addEventListener('click', () => {
      el('settings-api-key').value = '';
      el('settings-api-result').classList.add('hidden');
    });
    el('settings-api-test').addEventListener('click', async () => {
      const key = el('settings-api-key').value.trim();
      const resultEl = el('settings-api-result');
      resultEl.classList.remove('hidden', 'ok', 'err');
      if (!key) {
        resultEl.classList.add('err');
        resultEl.textContent = 'APIキーを入力してください。';
        return;
      }
      resultEl.textContent = '接続テスト中...';
      try {
        const res = await fetch(
          `https://www.googleapis.com/youtube/v3/videos?part=id&id=M7lc1UVf-VE&key=${encodeURIComponent(key)}`
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
        resultEl.classList.add('ok');
        resultEl.textContent = '接続成功！YouTube Data API v3 で検索できます。';
      } catch (err) {
        resultEl.classList.add('err');
        resultEl.textContent = `接続失敗: ${err.message}`;
      }
    });
    el('settings-save-btn').addEventListener('click', saveSettingsFromModal);

    // JSONエクスポート / インポート / 復元 / 初期化
    el('settings-export-btn').addEventListener('click', () => {
      saveState();
      const raw = localStorage.getItem(STORAGE_KEY) || '{}';
      const blob = new Blob([raw], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `tubequeue-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('JSONバックアップをダウンロードしました');
    });
    el('settings-import-input').addEventListener('change', async (ev) => {
      const file = ev.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const data = JSON.parse(text);
        if (!data || typeof data !== 'object') throw new Error('形式が不正です');
        if (Array.isArray(data.library)) state.library = data.library;
        if (Array.isArray(data.queue)) state.queue = data.queue;
        if (Array.isArray(data.favorites)) state.favorites = data.favorites;
        if (Array.isArray(data.history)) state.history = data.history;
        if (Array.isArray(data.playlists)) state.playlists = data.playlists;
        if (data.settings) state.settings = { ...defaultSettings, ...data.settings };
        applyTheme(state.settings.theme);
        saveState();
        renderAll();
        populateSettingsModal();
        showToast('バックアップデータを復元しました');
      } catch (err) {
        showToast(`インポート失敗: ${err.message}`, { type: 'error' });
      } finally {
        ev.target.value = '';
      }
    });
    el('settings-restore-samples-btn').addEventListener('click', restoreSamples);
    el('settings-reset-btn').addEventListener('click', () => {
      if (!confirm('保存されているライブラリ・キュー・履歴・設定をすべて初期化しますか？')) return;
      localStorage.removeItem(STORAGE_KEY);
      PlayerEngine.stopAll();
      state.library = createSampleVideos();
      state.subscriptions = getAllCatalogChannels().map((c) => c.name);
      state.queue = [];
      state.currentQueueIndex = -1;
      state.currentItem = null;
      state.favorites = [];
      state.history = [];
      state.playlists = [];
      state.settings = { ...defaultSettings };
      state.repeatMode = 'off';
      state.searchResults = null;
      applyTheme('dark');
      setView('home');
      renderAll();
      closeModal('settings-modal');
      showToast('データを初期化しました');
    });

    // キーボードショートカット
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        closeModal('add-modal');
        closeModal('settings-modal');
        return;
      }

      const tag = (ev.target && ev.target.tagName) ? ev.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || ev.target?.isContentEditable) {
        return;
      }

      if ((ev.key === ' ' || ev.key.toLowerCase() === 'k') && state.currentItem) {
        ev.preventDefault();
        PlayerEngine.togglePlayPause();
      } else if (ev.shiftKey && ev.key.toLowerCase() === 'n') {
        ev.preventDefault();
        playNextInQueue(false);
      } else if (ev.shiftKey && ev.key.toLowerCase() === 'p') {
        ev.preventDefault();
        playPrevInQueue();
      } else if (state.currentPlayerMode === 'shorts' && ev.key === 'ArrowDown') {
        ev.preventDefault();
        navigateShort(1);
      } else if (state.currentPlayerMode === 'shorts' && ev.key === 'ArrowUp') {
        ev.preventDefault();
        navigateShort(-1);
      } else if (ev.key.toLowerCase() === 'm' && state.currentItem) {
        ev.preventDefault();
        PlayerEngine.toggleMute();
      } else if (ev.key.toLowerCase() === 't' && state.currentPlayerMode === 'watch') {
        state.theaterMode = !state.theaterMode;
        renderPlayerChrome();
      }
    });
  }

  // 初期化
  function init() {
    loadState();
    applyTheme(state.settings.theme);
    bindEvents();
    setView('home');
    renderAll();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
