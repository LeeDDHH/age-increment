'use strict';
const birthday = (() => {
  const DAY = 86400000;
  const fmt = n => n.toLocaleString('ja-JP');
  const iso = day => new Date(day * DAY).toISOString().slice(0,10);
  function dayOf(year,month,day){
    return Date.UTC(year,month-1,day) / DAY;
  }
  function parse(value){
    if(!/^\d{4}-\d\d-\d\d$/.test(value))return null;
    const day=dayOf(...value.split('-').map(Number));
    return iso(day)===value?day:null;
  }
  function today(){
    const d=new Date();
    return dayOf(d.getFullYear(),d.getMonth()+1,d.getDate());
  }
  function subtractYears(day,n){
    const [y,m,d]=iso(day).split('-').map(Number);
    return parse([y-n,String(m).padStart(2,'0'),String(d).padStart(2,'0')].join('-'));
  }
  function stats(birth,end){
    const from=iso(birth),to=iso(end);
    const age=Number(to.slice(0,4))-Number(from.slice(0,4))-Number(to.slice(5)<from.slice(5));
    const days=end-birth;
    const goal=(Math.floor(days/1000)+1)*1000;
    return {age,days,goal,left:goal-days,goalDate:iso(birth+goal),birth,end,
      isBirthday:to.slice(5)===from.slice(5)};
  }
  const stories={
    1:'1は、素数でも合成数でもない唯一の正の整数。',
    7:'7は、1週間の日数と同じ数。英語の曜日の頭文字を順番に並べると、月曜日からMTWTFSS！',
    10:'両手の指で表せる数は、二進法なら0から1,023までの1,024通り。',
    12:'12歳。1年ごとに時計の短針を1時間進めると、ちょうど一周！',
    16:'16歳を16進数で書くと「10歳」。また二桁！',
    17:'17は、俳句の五・七・五を合わせた音の数。誕生日の一句、募集中。',
    18:'18歳。ひと月に1枚ずつ写真を撮っていたら、もう216枚のアルバムに。',
    19:'19は20歳になる前の最後の素数。次の素数の誕生日は4年後！',
    20:'20歳の20は、正二十面体の面の数。正三角形を20枚集めると作れる！',
    21:'21は1から6までの合計。サイコロの全ての面の目を足しても21！',
    22:'22歳は、11歳以来のゾロ目。次のゾロ目は11年後の33歳！',
    23:'23歳。あと9年で数字がひっくり返って32歳に！',
    24:'24は1×2×3×4。4つの違う味のケーキを食べる順番も24通り！',
    25:'25歳でちょうど四半世紀！ 1年を1マスにすると、5×5のビンゴカードが全部埋まる。',
    26:'26歳で、英語のアルファベットがAからZまで1年に1文字ずつ揃った！',
    27:'27は3×3×3。1年を積み木1個にすると、きれいな立方体が完成！',
    28:'28は、自分以外の正の約数を全部足すと元に戻る「完全数」。1＋2＋4＋7＋14＝28！',
    29:'29歳は20代最後の素数。次は31歳で、差が2の「双子素数」！',
    30:'30歳で360か月。毎月1度ずつ回っていたら、30歳の誕生日でちょうど一周！',
    31:'31は二進数で「11111」。明日からも全ビット立てていこう。',
    32:'32歳を16進数で書くと「20歳」。もう一度、二十歳になりました！',
    33:'33歳。1年をレコードの1回転にすると、毎分33と1/3回転のLPで約59秒。',
    34:'34はフィボナッチ数。13歳と21歳の自分を足すと今の自分に！',
    35:'35歳は、生まれてからちょうど420か月。毎月1本映画を観ていたら420本！',
    36:'36は6×6で、1から8までを足しても36。四角にも三角にも並べられる！',
    37:'37に3を掛けると111、6を掛けると222、9を掛けると333。ゾロ目を作れる年齢です。',
    38:'38歳は19歳のちょうど2倍。19歳の自分が2人いれば、今の自分のできあがり！',
    39:'39歳。語呂合わせで「サンキュー」の年。いつもありがとう！',
    40:'40はローマ数字で「XL」。服のサイズみたいな年齢になりました！',
    41:'41は、2＋3＋5＋7＋11＋13。最初の6個の素数を足した数！',
    42:'42は、2個のサイコロの全ての面の目を足した数。6×7でも42！',
    43:'43は14番目の素数。ひとつ前の41とは、差が2の「双子素数」！',
    44:'44歳。4歳、14歳、24歳、34歳、44歳。末尾が4の誕生日はこれで5回目！',
    45:'45は1から9までの合計。1年1個の積み木で、9段の三角形が完成！',
    48:'48歳を16進数で書くと「30歳」。30代、もう一周いきます！',
    49:'49はラッキーセブンの2乗。7×7で、ダブルラッキーの年！',
    50:'50はローマ数字で「L」。アルファベット1文字で年齢を名乗れる年！',
    52:'52歳。1年に1枚ずつで、ジョーカーを除くトランプがひと組揃った！',
    60:'60は1、2、3、4、5、6のどれでも割り切れる最小の正の整数！',
    64:'64は8の2乗で、4の3乗で、2の6乗。チェス盤のマス目の数でもある！',
    75:'75は、1から9までの奇数を足した数の3倍。3×（1＋3＋5＋7＋9）＝75！',
    81:'81は9×9。将棋盤のマス目に1年ずつ置くと、ぴったり埋まる！',
    100:'100歳で、ついに1世紀。年齢も初めての3桁に！'
  };
  function trivia(n){
    if(stories[n])return stories[n];
    const root=Math.sqrt(n);
    if(Number.isInteger(root))return n+'は'+root+'の2乗。1年に1枚ずつ集めた写真が、'+root+'×'+root+'の正方形に並ぶ年！';
    if(n%11===0 && n<100)return n+'歳、ゾロ目の年！ 1桁ずつ足すと'+(2*n/11)+'になる年。';
    const divs=Array.from({length:n},(_,i)=>i+1).filter(i=>n%i===0);
    if(divs.length===2)return n+'は1と自分自身でしか割り切れない素数。1年1枚の写真を長方形に並べるなら、1列だけ！';
    return n+'年分の写真を1年1枚ずつ並べると、'+divs[1]+'列×'+n/divs[1]+'段のアルバムに。全部で'+fmt(n*12)+'か月分！';
  }
  const quests=[
    '今まで降りたことのない駅で、行きつけにしたい店をひとつ見つける。',
    '来年の自分に手紙を書く。開封日は次の誕生日！',
    'いつかやりたかったことを、今週末の予定にひとつ入れる。',
    '毎月の最初の日曜日に1枚、同じ場所で写真を撮る。',
    '好きな人に好きな曲を1曲ずつ聞いて、今年のプレイリストを作る。',
    '子どもの頃の好物だけを集めて、夢の誕生日プレートを作る。',
    '自分の名前と同じ頭文字で始まる街を旅する。',
    '今年初めてできたことを、次の誕生日までに10個集める。'
  ];
  function cards(s,q){
    const quest=['今年のクエスト','今年のクエストは「'+quests[q].slice(0,-1)+'」！','quest'];
    if(!s)return [quest];
    const {age:n,birth,days,goal,left,goalDate}=s;
    const weekday='日月火水木金土'[new Date(birth*DAY).getUTCDay()];
    const candles=n*(n+1)/2;
    const [year,month,date]=goalDate.split('-').map(Number);
    const facts=[
      [n+'歳の豆知識',trivia(n),'chest'],
      ['宇宙での年齢','火星なら約'+(days/687).toFixed(1)+'歳、太陽のすぐ近くの水星なら約'+(days/88).toFixed(1)+'歳！','planet'],
      ['次の記念日','生まれてから'+fmt(goal)+'日になるのは'+year+'年'+month+'月'+date+'日。あと'+left+'日！','flag'],
      ['ケーキの記録','毎年、年齢と同じ本数のろうそくを吹き消していたら、今までで合計'+fmt(candles)+'本！','cake'],
      ['生まれた曜日','生まれたのは'+weekday+'曜日。生まれた日を含めて、今日までに'+fmt(Math.floor(days/7)+1)+'回の'+weekday+'曜日を迎えました。','flag'],
      quest
    ];
    facts.splice(4,0,['プログラマー年齢',n+'歳を二進数で書くと「'+n.toString(2)+'歳」。16進数なら「0x'+n.toString(16).toUpperCase()+'歳」！','chest']);
    const seconds=days*86400;
    const nextBillion=Math.floor(seconds/1e9)+1;
    const until=Math.ceil((nextBillion*1e9-seconds)/86400);
    facts.splice(3,0,['人生の秒数','生まれてから約'+(seconds/1e8).toFixed(2)+'億秒。人生の'+nextBillion*10+'億秒記念日まで、あと約'+fmt(until)+'日！','chest']);
    return facts;
  }
  return {stats,parse,subtractYears,today,iso,fmt,cards,questCount:quests.length};
})();
