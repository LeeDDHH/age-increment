'use strict';
const yearbook=(()=>{
  const games={
    1978:'スペースインベーダー',1979:'ギャラクシアン',1980:'パックマン',1981:'ドンキーコング',1982:'ドンキーコングJR.',1983:'マリオブラザーズ',1984:'ドルアーガの塔',1985:'スーパーマリオブラザーズ',1986:'ドラゴンクエスト',1987:'ファイナルファンタジー',1988:'スーパーマリオブラザーズ3',1989:'MOTHER',
    1990:'スーパーマリオワールド',1991:'ぷよぷよ',1992:'星のカービィ',1993:'ゼルダの伝説 夢をみる島',1994:'スーパードンキーコング',1995:'クロノ・トリガー',1996:'ポケットモンスター 赤・緑',1997:'ファイナルファンタジーVII',1998:'ゼルダの伝説 時のオカリナ',1999:'大乱闘スマッシュブラザーズ（N64）',
    2000:'ゼルダの伝説 ムジュラの仮面',2001:'どうぶつの森',2002:'キングダム ハーツ',2003:'マリオカート ダブルダッシュ!!',2004:'モンスターハンター',2005:'龍が如く',2006:'リズム天国',2007:'スーパーマリオギャラクシー',2008:'ペルソナ4',2009:'トモダチコレクション',
    2010:'ゼノブレイド',2011:'スーパーマリオ 3Dランド',2012:'パズル＆ドラゴンズ',2013:'妖怪ウォッチ',2014:'グランブルーファンタジー',2015:'スプラトゥーン',2016:'Pokémon GO',2017:'スーパーマリオ オデッセイ',2018:'Among Us',2019:'Apex Legends',
    2020:'原神',2021:'ウマ娘 プリティーダービー',2022:'星のカービィ ディスカバリー',2023:'8番出口',2024:'ゼンレスゾーンゼロ',2025:'ドンキーコング バナンザ'
  };
  const net={
    1980:'イーサネット規格の公開',1981:'BITNET 運用開始',1982:'欧州でEUnetが始動',1983:'DNSの仕様発表',1984:'JUNET 運用開始',1985:'初の .com 登録',1986:'.jp の日本への委任',1987:'学術情報ネットワーク始動',1988:'WIDEプロジェクト発足',1989:'HTMLの構想',1990:'検索エンジン Archie',1991:'世界初のWebサイト',1992:'日本初のWebサイト',1993:'Webブラウザ Mosaic',
    1994:'Yahoo!（米国）',1995:'Amazon.com',1996:'Yahoo! JAPAN',1997:'goo',1998:'Lycos Japan',1999:'Yahoo!オークション',
    2000:'Google検索（日本語版）',2001:'Wikipedia',2002:'はてなアンテナ',2003:'Skype',2004:'mixi',2005:'YouTube',2006:'Twitter（現X）',2007:'pixiv',2008:'Dropbox（正式版）',2009:'WhatsApp',
    2010:'Instagram',2011:'LINE',2012:'STORES',2013:'メルカリ',2014:'note',2015:'Discord',2016:'ABEMA',2017:'Slack（日本語版）',2018:'YouTube Music（日本）',2019:'PayPayフリマ',
    2020:'Clubhouse',2021:'YouTube ショート（日本）',2022:'ChatGPT',2023:'Threads',2024:'Sora.com',2025:'Codex（クラウド版）'
  };
  const films={
    1971:'ルパン三世 PART1',1972:'ど根性ガエル',1973:'エースをねらえ！',1974:'はじめ人間ギャートルズ',1975:'ガンバの冒険',1976:'花の係長',1977:'ルパン三世 PART2',1978:'宝島',1979:'ベルサイユのばら',
    1980:'ドラえもん のび太の恐竜',1981:'じゃりン子チエ',1982:'スペースコブラ',1983:'キャッツ・アイ',1984:'風の谷のナウシカ',1985:'おねがい！サミアどん',1986:'天空の城ラピュタ',1987:'ドラえもん のび太と竜の騎士',1988:'となりのトトロ',1989:'魔女の宅急便',
    1990:'ドラえもん のび太とアニマル惑星',1991:'おもひでぽろぽろ',1992:'紅の豚',1993:'海がきこえる',1994:'平成狸合戦ぽんぽこ',1995:'耳をすませば',1996:'ドラゴンボールGT',1997:'もののけ姫',1998:'ドラえもん のび太の南海大冒険',1999:'ホーホケキョ となりの山田くん',
    2000:'名探偵コナン 瞳の中の暗殺者',2001:'千と千尋の神隠し',2002:'猫の恩返し',2003:'名探偵コナン 迷宮の十字路',2004:'ハウルの動く城',2005:'名探偵コナン 水平線上の陰謀',2006:'ゲド戦記',2007:'ヱヴァンゲリヲン新劇場版：序',2008:'崖の上のポニョ',2009:'名探偵コナン 漆黒の追跡者',
    2010:'借りぐらしのアリエッティ',2011:'コクリコ坂から',2012:'ドラえもん のび太と奇跡の島',2013:'風立ちぬ',2014:'思い出のマーニー',2015:'名探偵コナン 業火の向日葵',2016:'レッドタートル ある島の物語',2017:'名探偵コナン から紅の恋歌',2018:'名探偵コナン ゼロの執行人',2019:'名探偵コナン 紺青の拳',
    2020:'ドラえもん のび太の新恐竜',2021:'アーヤと魔女（劇場版）',2022:'名探偵コナン ハロウィンの花嫁',2023:'君たちはどう生きるか',2024:'名探偵コナン 100万ドルの五稜星',2025:'名探偵コナン 隻眼の残像'
  };
  const words={
    1984:'オシンドローム',1985:'分衆',1986:'新人類',1987:'マルサ',1988:'今宵はここまでに',1989:'オバタリアン',
    1990:'ファジィ',1991:'じゃ、あ〜りませんか',1992:'うれしいような、かなしいような',1993:'Jリーグ',1994:'すったもんだがありました',1995:'NOMO',1996:'自分で自分をほめたい',1997:'失楽園',1998:'ハマの大魔神',1999:'雑草魂',
    2000:'IT革命',2001:'ブロードバンド',2002:'タマちゃん',2003:'なんでだろ〜',2004:'チョー気持ちいい',2005:'想定内（外）',2006:'イナバウアー',2007:'ハニカミ王子',2008:'アラフォー',2009:'政権交代',
    2010:'ゲゲゲの〜',2011:'なでしこジャパン',2012:'ワイルドだろぉ',2013:'今でしょ！',2014:'ダメよ〜ダメダメ',2015:'トリプルスリー',2016:'神ってる',2017:'インスタ映え',2018:'そだねー',2019:'ONE TEAM',
    2020:'3密',2021:'リアル二刀流',2022:'村神様',2023:'アレ（A.R.E.）',2024:'ふてほど',2025:'働いて働いて働いて働いて働いてまいります'
  };
  const netLinks={
  "1999": "https://www.lycorp.co.jp/news/archive/Y/ja/ja19990928_A.pdf#page=1",
  "2002": "https://hatena.co.jp/press/release/entry/2002/05/28/174329",
  "2007": "https://www.pixiv.co.jp/news/press-release/article/751/",
  "2009": "https://blog.whatsapp.com/whats-app-status/",
  "2010": "https://about.fb.com/ja/news/2020/10/birthday/",
  "2012": "https://officialmag.stores.jp/entry/kaigyou/itemfree",
  "2014": "https://note.jp/n/n4fa6941cd63b",
  "2015": "https://discord.com/blog/how-discord-is-bringing-people-together",
  "2016": "https://times.abema.tv/visions/articles/-/10191571",
  "2019": "https://www.lycorp.co.jp/ja/company/history/yahoo/",
  "2021": "https://blog.youtube/intl/ja-jp/news-and-events/2021_07_youtubeshorts/",
  "2022": "https://openai.com/index/chatgpt/",
  "2023": "https://about.fb.com/news/2023/07/introducing-threads-new-app-text-sharing/",
  "2024": "https://openai.com/ja-JP/index/sora-is-here/",
  "2025": "https://openai.com/index/introducing-codex/"
};
  const gameLinks={1978:'https://taito.co.jp/taitomilestones/vol_05',1979:'https://funfare.bandainamcoent.co.jp/7116/',1980:'https://funfare.bandainamcoent.co.jp/7116/',1983:'https://www.nintendo.com/jp/titles/50010000014232.html',1984:'https://game.watch.impress.co.jp/docs/kikaku/1606911.html',1993:'https://game.watch.impress.co.jp/docs/news/1207850.html',1994:'https://game.watch.impress.co.jp/docs/kikaku/1642140.html',1997:'https://jp.finalfantasy.com/topics/583',1998:'https://game.watch.impress.co.jp/docs/kikaku/1548189.html',2025:'https://www.nintendo.com/jp/games/switch2/aaaca/index.html'};
  function filmSource(y){
    if(y===1996)return 'https://lineup.toei-anim.co.jp/ja/tv/dragongt/staff/';
    if(y===2007)return 'https://www.khara.co.jp/2020/10/04/eva25th/';
    if(films[y]?.startsWith('ドラえもん'))return 'https://doraeiga.com/2025/45thmatsuri/';
    if(y<1984||y===1985||films[y]?.startsWith('名探偵コナン')){
      let d=10*Math.floor(y/10);
      return 'https://www.tms-e.co.jp/alltitles/'+d+'-01-01/-/'+(d+9)+'-12-31/format/'+(d<1990?'tv/':'movie/')+([2000,2003].includes(y)?'page/2/':'');
    }
    return 'https://www.ghibli.jp/chronology/';
  }
  return y=>[
    ['ゲーム',games[y],gameLinks[y]||'https://www.doyaken.net/timeline/game','pad'],
    [y<1994?'ネット史':'Webサービス',net[y],netLinks[y]||'https://www.nic.ad.jp/timeline/anchor.html','globe'],
    ['映画・アニメ',films[y],filmSource(y),'film'],
    ['新語・流行語',words[y],y===2001?'https://www.rbbtoday.com/article/2001/12/05/5689.html':y<=2015?'https://www.daily.co.jp/gossip/record/vogue.shtml':'https://www.nendai-ryuukou.com/article/007.html','talk']
  ].filter(row=>row[1]);
})();
