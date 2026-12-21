'use strict';
const get = id => document.getElementById(id);
const age = get('age'), hide = get('hide'), draft = get('draft');
const minus = get('minus'), plus = get('plus'), copy = get('copy'), post = get('post');
const templates = [
  n => 'age++; 🎂\n' + (n ? n+'歳になりました！' : '本日、誕生日を迎えました！')+'今年もよろしくお願いします！',
  n => '🎉 Age Increment! '+(n ? (n-1)+' → '+n : '+1'),
  n => '【リリースノート】\n'+(n ? '本日、私のバージョンが '+n+'.0 になりました。' : '本日、私のメジャーアップデートを行いました。')+'\n引き続きよろしくお願いします！',
  n => 'レベルアップ！ 🎮\n'+(n ? 'Lv.'+n+' になりました！' : 'レベルが1上がりました！')+' 新しい一年も楽しみます。',
  n => (n ? '今日で'+n+'歳になりました。' : '今日は誕生日。')+'🎈\nいつもありがとう！また一年よろしくね。'
];
let selected=0, last=25, timer;

function notify(message) {
  const toast=get('toast');
  clearTimeout(timer);
  toast.textContent=message;
  toast.classList.add('visible');
  timer=setTimeout(()=>toast.classList.remove('visible'),2400);
}
function number(){
  return /^[0-9]{1,3}$/.test(age.value) && +age.value>0 && +age.value<=150 ? +age.value : null;
}
const {today,iso,parse,subtractYears,stats,fmt,cards,questCount}=birthday;
const dialog=get('dateDialog'),dob=get('dob'),withDays=get('withDays'),withFact=get('withFact');
let birthdayDay=null, s=null, currentFact='', index=0, quest=Math.floor(Math.random()*questCount);
const edits=new Map();
const modes=[...document.querySelectorAll('[data-mode]')];
let mode='year', year, rows=[], badge, topic={}, release=[], trial=null, prize=null;
const withBadge=get('withBadge');
const rollKey='age-increment-draw-'+iso(today());
try{prize=JSON.parse(sessionStorage.getItem(rollKey))}catch{}
const titles={
  1:'はじめの一歩',2:'二刀流の見習い',3:'三つ星シェフ',5:'片手の魔法使い',7:'ラッキーセブン',10:'二桁デビュー',12:'ひと回りの旅人',15:'十五夜の月うさぎ',16:'16進数の十代',17:'五七五の詩人',18:'冒険の新星',19:'十代のエース',
  20:'二十歳の勇者',21:'ブラックジャック',22:'ダブルピース',23:'素数の挑戦者',24:'24時間の時使い',25:'四半世紀の冒険者',26:'AからZの収集家',27:'キューブマスター',28:'完全数の使い手',29:'肉の日の守護者',
  30:'三十路の開拓者',31:'5ビット全点灯',32:'5ビット突破',33:'ゾロ目コレクター',34:'フィボナッチの継承者',35:'五七のリズム職人',36:'六角ダイスの達人',37:'サウナの賢者',38:'ミツバチ隊長',39:'サンキューマスター',40:'ローマ数字でXL',42:'宇宙の答えを知る者',45:'三角数の魔法使い',49:'ダブルラッキー',50:'半世紀の冒険者',52:'トランプの達人',60:'干支を巡りし者',64:'64bit対応',75:'プラチナの冒険者',77:'幸運の七並べ',81:'将棋盤の守護者',88:'ダブル八福神',99:'ダブルナイン',100:'三桁の伝説',111:'トリプルワン',128:'7ビットの限界突破',150:'百五十の星を集めし者'
};
function titleFor(n){
  if(!n)return 'ひみつの冒険者';
  if(titles[n])return titles[n];
  if(n<100 && n%11===0)return 'ゾロ目の達人・'+n;
  if(Number.isInteger(Math.sqrt(n)))return Math.sqrt(n)+'×'+Math.sqrt(n)+'の建築家';
  return ['星読みの旅人','宝箱の発見者','おやつの守護者','空飛ぶ探検家','夜空の案内人','虹色の錬金術師','風の配達人','休日の魔法使い'][n%8]+' Lv.'+n;
}
const changes=[
 ['自分にご褒美を贈れるようになりました','初めての店に一人で入れるようになりました','何もしない休日を予定に入れられます','気になる街で途中下車できるようになりました','好きなものを最後まで取っておけます','「今日はここまで」を実装しました'],
 ['昼寝からの復帰が少し速くなりました','ケーキの切り分け精度が向上しました','落ち込んだ日の回復速度が上がりました','好きなことへの集中力が上がりました','おいしい店を見つける精度が向上しました','小さな幸せを検出しやすくなりました'],
 ['休日だけ時間が倍速で進みます','あと5分が30分になることがあります','冷蔵庫を開けた理由を忘れます','積んだ本が自動で増え続けます','動画をもう1本だけで止められません','猫を見かけると目的地を忘れます']
];
const badges=['新機能','改善','既知の不具合'];
function shuffleNotes(){
  release=changes.map((pool,i)=>{
    const list=pool.filter(line=>line!==release[i]);
    return list[Math.floor(Math.random()*list.length)];
  });
}
shuffleNotes();
function el(tag,txt,cls){
  const node=document.createElement(tag);
  if(txt!=null)node.textContent=txt;
  if(cls)node.className=cls;
  return node;
}
function makeRoll(){
  const seed=Math.random();
  const rank=seed<.08?'SSR':seed<.38?'SR':'R';
  const joke=['おやつ運','二度寝力','猫との遭遇率','推しへの愛','食欲','寄り道力'][Math.floor(Math.random()*6)];
  return {rank, values:['ひらめき','行動力','集中力','発見運','運のよさ',joke].map((k,i)=>[k,i===5?({SSR:999,SR:777,R:321})[rank]:Math.floor(35+Math.random()*66)])};
}
function activeDraw(){return outsideBirthday()?trial:prize}
function play(){
  if(activeDraw())return;
  if(outsideBirthday())trial=makeRoll();
  else{
    prize=makeRoll();
    try{sessionStorage.setItem(rollKey,JSON.stringify(prize))}catch{}
  }
  render();
  celebrate();
  if(!reduced.matches){
    [...get('attributes').children].forEach((node,i)=>node.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{delay:i*75,duration:220,fill:'backwards'}));
  }
}
function paintBonus(valid,graphic){
  get('bonusArea').hidden=get('award').hidden=!valid;
  if(!valid)return;
  badge=titleFor(s?.age);
  const oldTitle=get('awardName').textContent;
  get('awardName').textContent=badge;
  if(oldTitle && badge!==oldTitle && !reduced.matches && get('medal').animate){
    get('medal').animate([{transform:'rotate(-18deg) scale(.72)'},{transform:'rotate(12deg) scale(1.25)'},{transform:'rotate(0deg) scale(1)'}],{duration:390});
  }
  get('medal').style.setProperty('--tone',((s?.age||0)*29%360)+'deg');
  year=s?Number(iso(s.birth).slice(0,4)):null;
  rows=year?yearbook(year):[];
  modes[0].hidden=!s;
  if(!s && mode==='year')mode='fact';
  modes.forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
  for(const name of ['year','release','roll','fact'])get(name==='fact'?'fun':name+'Panel').hidden=mode!==name;
  const facts=rows.map(([label,value])=>[label,value]);
  get('yearTitle').textContent=year?year+'年、私と同い年':'';
  get('items').replaceChildren();
  get('links').replaceChildren();
  for(const [label,value,url,img] of rows){
    const item=el('div',null,'yearItem');
    const image=el('img');image.src=img+'.svg';image.alt='';
    item.append(image,el('span',label),el('b',value));get('items').append(item);
    const a=el('a',label+'「'+value+'」');
    a.href=url;a.target='_blank';a.rel='noopener noreferrer';get('links').append(a);
  }
  get('sources').hidden=!rows.length;
  if(!rows.length && s){
    get('items').append(el('div','この年の作品はまだ未収録です。代わりに、生まれた曜日をどうぞ。'));
    const w='日月火水木金土'[new Date(s.birth*86400000).getUTCDay()]+'曜日';
    get('items').append(el('b',w));facts.push(['生まれた曜日',w]);
    get('yearTitle').textContent=year+'年生まれ';
  }
  get('changes').replaceChildren();
  release.forEach((line,i)=>{
    const item=el('div',null,'change');item.append(el('b',badges[i]),el('span',line));get('changes').append(item);
  });
  const result=activeDraw(),test=outsideBirthday();
  get('rank').textContent=result?result.rank:'';
  get('rollTitle').textContent=test?'ガチャのお試し':'誕生日限定ガチャ';
  get('rollIntro').textContent=test?'誕生日以外もお試しできます。':'今日の分はこのタブで1回だけ引けます。';
  get('lottery').hidden=!!result;
  get('attributes').replaceChildren();
  if(result){
    for(const [name,value] of result.values){
      const item=el('div',name);item.append(el('b',value));get('attributes').append(item);
    }
  }
  const version=s?'v'+s.age+'.0.0':'新バージョン';
  const options={
    year:{label:'同い年',heading:get('yearTitle').textContent,rows:facts,
      text:rows.length?year+'年生まれ。'+rows.filter(r=>r[0]!=='新語・流行語'&&r[0]!=='ネット史').map(r=>'「'+r[1]+'」').join('、')+'と同い年！'+(rows[3]?'当時の流行語は「'+rows[3][1]+'」。':''):'生まれたのは'+facts[0]?.[1]+'！'},
    release:{label:'リリース',heading:version+' リリースノート',rows:release.map((v,i)=>[badges[i],v]),
      text:version+' リリースノート\n'+release.map((v,i)=>badges[i]+'｜'+v).join('\n')},
    fact:{label:graphic==='quest'?'クエスト':'豆知識',heading:get('kind').textContent,text:currentFact,rows:[]},
    roll:{label:'ガチャ',heading:get('rollTitle').textContent+'  '+(result?.rank||''),rows:result?.values||[],
      text:result?'【'+get('rollTitle').textContent+' '+result.rank+'】\n'+result.values.map(([k,v])=>k+' '+v).join(' / '):''}
  };
  topic=options[mode];
  get('extraLabel').textContent=topic.label;
  get('topicOption').hidden=!topic.text;
  get('createCard').disabled=!topic.text;
  get('createCard').title=topic.text?'選んだネタでカードを作る':'先にガチャを引いてください';
}
modes.forEach(b=>b.onclick=()=>{mode=b.dataset.mode;render()});
get('sources').onclick=()=>get('sourceDialog').showModal();
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
get('reroll').onclick=()=>{shuffleNotes();render();celebrate()};
get('draw').onclick=play;
withBadge.onchange=()=>render();


function outsideBirthday(){
  return birthdayDay!==null && !stats(birthdayDay,today()).isBirthday;
}
function key(){
  return [selected,hide.checked?(outsideBirthday()?'privateToday':'private'):s?.birth,s?.end].join('/');
}
function hiddenToday(){return hide.checked && outsideBirthday()}
function extras(){
  const lines=[];
  if(s && withDays.checked)lines.push('生まれてから'+fmt(s.days)+'日！');
  if(withBadge.checked)lines.push('🏅 実績解除「'+badge+'」');
  if(withFact.checked && topic.text)lines.push(...topic.text.split('\n'));
  return lines;
}
function message(){
  const entry=edits.get(key());
  const base=mode==='release' && withFact.checked && selected===0?'age++; 🎂':hiddenToday()?['🎂 今年の記録','🎉 今年も楽しみます！','【近況報告】今日も元気に稼働中です。','🎮 ただいま経験値をためています！','🎈 いつもありがとう！'][selected]:s && !s.isBirthday?[
    'age = '+s.age+'; 🎂','🎉 '+s.age+'歳の記録','【近況報告】ただいまバージョン '+s.age+'.0 です。',
    '🎮 ただいま Lv.'+s.age+'！','🎈 '+s.age+'歳。いつもありがとう！'
  ][selected]:templates[selected](s?.age);
  let lines=entry ? entry.text.split('\n') : [base,'#AgeIncrement'];
  const add=extras();
  if(entry){
    if(JSON.stringify(entry.extras)===JSON.stringify(add))return entry.text;
    lines=lines.filter(line=>!entry.extras.includes(line));
  }
  let i=lines.indexOf('#AgeIncrement');
  lines.splice(i===-1?lines.length:i,0,...add.filter(line=>!lines.includes(line)));
  return lines.join('\n');
}
function display(){
  const hidden=hide.checked, end=today();
  const birth=hidden||!number()?null:birthdayDay??subtractYears(end,number());
  s=birth===null?null:stats(birth,end);
  get('scoreLabel').textContent=hidden?'年齢はひみつ':s?'生まれてから':'年齢を入力';
  const before=get('days').textContent;
  get('days').textContent=hidden?'age++':s?fmt(s.days):'—';
  if(before && before!==get('days').textContent && !reduced.matches && get('days').animate){
    get('days').animate([{transform:'translateY(4px) scale(.95)'},{transform:'translateY(-2px) scale(1.06)'},{transform:'none'}],{duration:225});
  }
  get('unit').textContent=s?'日':'';
  get('milestone').textContent=hiddenToday()?'今年も楽しもう！':hidden?'誕生日おめでとう！':s?
    fmt(s.goal)+'日まで あと'+s.left+'日':'生年月日でも計算できます';
  get('basis').textContent=birthdayDay===null?'今日が誕生日として計算':'生年月日から今日までを計算';
  get('pickLabel').textContent=birthdayDay===null?'生年月日を指定':'設定を変更';
  get('dateBar').hidden=hidden;
  get('dayOption').hidden=!s;
  get('fun').hidden=!s&&!hidden;
  document.querySelector('.extras').hidden=!s&&!hidden;
  const facts=cards(s,quest);
  if(index>=facts.length)index=0;
  const [title,fact,graphic]=facts[index];
  get('kind').textContent=title;
  get('fact').textContent=currentFact=fact;
  get('icon').src=graphic+'.svg';
  get('aboutSpace').hidden=graphic!=='planet';
  get('nextLabel').textContent=hidden?'引き直す':'別のネタ';
  paintBonus(!!s||hidden,graphic);
}
function resetAgeMode(){
  birthdayDay=null;
  index=0;
}
get('again').onclick=()=>{
  index=(index+1)%cards(s,quest).length;
  quest=(quest+1+Math.floor(Math.random()*(questCount-1)))%questCount;
  render();
  if(!reduced.matches && get('icon').animate){
    get('icon').animate([{transform:'rotate(-15deg) scale(.65)'},{transform:'rotate(9deg) scale(1.18)'},{transform:'none'}],{duration:320});
  }
  celebrate();
};
withFact.onchange=withDays.onchange=()=>render();
get('pick').onclick=()=>{
  const end=today();
  get('dateError').textContent='';
  get('resetDate').hidden=birthdayDay===null;
  dob.value=iso(birthdayDay??subtractYears(end,number()||last)??(end-365*last));
  dialog.showModal();
};
get('cancel').onclick=()=>dialog.close();
dialog.onclose=()=>{dob.value=''};
get('resetDate').onclick=()=>{
  resetAgeMode();age.value=last;dialog.close();render();
};
get('birthdayForm').onsubmit=e=>{
  e.preventDefault();
  const d=parse(dob.value),end=today();
  if(d===null || stats(d,end).age<1 || stats(d,end).age>150){
    get('dateError').textContent='満年齢が1〜150歳になる生年月日を入力してください。';
    return;
  }
  birthdayDay=d;
  index=0;
  age.value=stats(d,end).age;
  dialog.close();
  render();
  celebrate();
};
function resize(){
  draft.style.height='auto';
  draft.style.height=Math.min(draft.scrollHeight+4,320)+'px';
}
function sync(){
  const message=draft.value, valid=hide.checked || !!s;
  get('warning').textContent=valid?'':number()?'この年には2月29日がありません。生年月日を指定してください。':'1〜150の整数で年齢を入力してください。';
  age.setAttribute('aria-invalid',String(!valid));
  const weight=Array.from(message).reduce((sum,c)=>sum+(c.codePointAt(0)>4351?2:1),0);
  if(valid && weight>280)get('warning').textContent='長めの投稿です。Xの投稿画面で文字数を確認してください。';
  const ok=valid && message.trim().length>0;
  if(ok){
    const url=new URL('https://twitter.com/intent/tweet');
    url.searchParams.set('text',message);
    post.href=url.href;
  } else post.removeAttribute('href');
  post.setAttribute('aria-disabled',String(!ok));
  copy.disabled=!ok;
  resize();
}
function render(){
  const n=number();
  if(n) last=n;
  age.disabled=hide.checked;
  age.classList.toggle('wide',!hide.checked && age.value.length>=3);
  if(n && !hide.checked)age.setAttribute('aria-valuenow',n);
  else age.removeAttribute('aria-valuenow');
  minus.disabled=hide.checked || n===1;
  plus.disabled=hide.checked || n===150;
  document.querySelector('.stepper').classList.toggle('masked',hide.checked);
  display();
  draft.disabled=!hide.checked && !s;
  draft.value=draft.disabled?'':message();
  sync();
}
function step(by){
  resetAgeMode();
  age.value=Math.min(150,Math.max(1,(number()||last)+by));
  render();
  if(by>0)celebrate();
}
minus.onclick=()=>step(-1);
plus.onclick=()=>step(1);
age.onfocus=()=>age.select();
age.oninput=e=>{
  if(e.isComposing)return;
  resetAgeMode();
  age.value=age.value.normalize('NFKC').trim();
  render();
};
age.oncompositionend=()=>age.oninput({});
age.onblur=()=>{
  if(number()){age.value=number();render()}
};
age.onkeydown=e=>{
  if(e.key==='Enter')age.blur();
  if(['ArrowUp','ArrowDown'].includes(e.key)){
    e.preventDefault();
    step(e.key==='ArrowUp'?1:-1);
  }
};
hide.onchange=()=>{
  index=0;
  age.value=hide.checked?'??':last;
  if(!hide.checked && mode==='fact')mode='year';
  render();
};
get('shuffle').onclick=()=>{
  selected=(selected+1)%templates.length;
  render();
  celebrate();
};
get('edit').onclick=()=>{
  if(draft.disabled){age.focus();return}
  draft.focus();
  const end=draft.value.indexOf('\n#AgeIncrement');
  const offset=end===-1?draft.value.length:end;
  draft.setSelectionRange(offset,offset);
};
draft.oninput=()=>{
  edits.set(key(),{text:draft.value,extras:extras()});
  sync();
};
copy.onclick=async()=>{
  try{
    await navigator.clipboard.writeText(draft.value);
  }catch{
    draft.focus(); draft.select();
    try{
      if(!document.execCommand('copy'))throw new Error();
    }catch{return notify('選択した文章を手動でコピーしてください')}
  }
  notify('投稿文をコピーしました！');
  celebrate();
};
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
function celebrate(){
  if(reduced.matches || !Element.prototype.animate)return;
  document.querySelector('.cake').animate([
    {transform:'translateY(0)'},{transform:'translateY(-9%)',offset:.45},{transform:'translateY(0)'}
  ],{duration:330,easing:'ease-out'});
  document.querySelector('.bonus').animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(-9px)'},{opacity:1,transform:'translateY(0)'}],{duration:420});
}
[[30,40,0],[36,19,1],[39,33,2],[33,57,3],[62,45,1],[68,29,0],[65,59,2],[73,14,3],[24,25,2],[71,48,1],[46,10,0],[20,47,3],[53,19,1],[79,41,2]].forEach(([x,y,c],i)=>{
  const bit=document.createElement('i');
  bit.style.cssText='left:'+x+'%;top:'+y+'%;width:'+(i%3===0?1.45:.85)+'%;height:'+(i%3===0?2.7:4.5)+'%;background:'+['#ff6375','#fff167','#fffefa','#8f77ee'][c]+';rotate:'+(i*47)+'deg;animation-delay:-'+i*.31+'s';
  get('confetti').append(bit);
});
window.addEventListener('resize',resize);
age.value=last;
hide.checked=false;
render();
