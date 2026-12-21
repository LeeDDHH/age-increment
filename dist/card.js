'use strict';
(()=>{
  const dialog=get('cardDialog'),out=get('previewImage'),save=get('saveImage');
  const canvas=document.createElement('canvas');
  canvas.width=1200;canvas.height=900;
  const ctx=canvas.getContext('2d'), ink='#272338', ivory='#fffbed';
  const art={}, palettes=[['meadow','#ffde69'],['dusk','#ffb287'],['night','#c9bbff']];
  let color=0, loaded, file, png, sequence=0;
  function load(){
    return Promise.all('meadow dusk night cake bonus medal heart pad globe film talk disk capsule chest title'.split(' ').map(id=>new Promise((ok,fail)=>{
      const img=art[id]=new Image();
      img.onload=ok;img.onerror=fail;img.src=id+'.svg';
    })));
  }
  function box(x,y,w,h,fill,r=0,border=0){
    ctx.fillStyle=fill;ctx.beginPath();
    if(r && ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);
    ctx.fill();
    if(border){ctx.strokeStyle=ink;ctx.lineWidth=border;ctx.stroke()}
  }
  function write(value,x,y,size,width,align='left',fill=ink){
    const str=String(value);
    ctx.font='bold '+size+'px "Hiragino Sans","Yu Gothic",Arial,"Noto Sans CJK JP",sans-serif';
    ctx.textBaseline='middle';ctx.textAlign=align;ctx.fillStyle=fill;
    ctx.fillText(str,x,y,width);
  }
  function sprite(id,x,y,w,h){
    const img=art[id];ctx.drawImage(img,x,y,w,h||Math.round(w*img.height/img.width));
  }
  function paint(){
    const [scene,tint]=palettes[color];
    ctx.imageSmoothingEnabled=false;
    box(0,0,1200,900,ink);
    box(10,10,1180,880,ivory);
    sprite(scene,10,10,1180,364);
    for(let i=0;i<56;i++){
      const x=20+((i*731)%1150),y=19+((i*163)%247);
      if(color===2){box(x,y,5,5,'#ffffc3')}
      else if(i%3===0){box(x,y,10,15,[tint,'#ff4764','#fff','#9585fe'][i%4])}
    }
    box(95,315,312,17,'#28223850',8);
    sprite('cake',106,52,295);
    sprite('bonus',332,49,87);
    box(455,54,685,253,ink,22);
    box(449,46,685,253,ivory,22,7);
    const person=get('nickname').value.trim();
    write(person||(outsideBirthday()?'AGE INCREMENT':'HAPPY BIRTHDAY!'),792,100,42,620,'center','#a43453');
    write(s?'Lv. '+s.age:'age++',792,188,100,596,'center');
    write(s&&withDays.checked?'生まれてから '+fmt(s.days)+' 日':outsideBirthday()?'MY STATUS':'誕生日おめでとう！',792,258,34,615,'center');
    box(10,372,1180,100,tint);box(10,370,1180,6,ink);box(10,468,1180,6,ink);
    ctx.save();ctx.filter='hue-rotate('+((s?.age||0)*29%360)+'deg)';sprite('medal',57,385,70);ctx.restore();
    write('実績解除！',148,424,32,178);write(badge,330,424,45,805);
    const symbol={year:'pad',release:'disk',fact:'chest',roll:'capsule'}[mode];
    sprite(symbol,62,499,48,42);
    write(topic.heading,130,521,36,988);
    if(mode==='fact'){
      const chars=Array.from(topic.text);
      const count=Math.ceil(chars.length/28);
      for(let i=0;i<count;i++)write(chars.slice(28*i,i*28+28).join(''),64,667+(i-(count-1)/2)*61,38,1060);
    }else if(mode==='year'){
      topic.rows.forEach(([label,value],i)=>{
        const x=62+(i%2)*551,y=594+Math.floor(i/2)*111;
        if(rows[i])sprite(rows[i][3],x,y-15,33,30);
        write(label,x+46,y,27,455,'left','#745163');
        write(value,x,y+48,36,511);
      });
    }else if(mode==='release'){
      topic.rows.forEach(([label,value],i)=>{
        const y=605+i*67;
        box(62,y-25,191,50,['#c2f3d8','#c8e6ff','#ffd6cf'][i],7);
        write(label,157,y,26,176,'center');write(value,275,y,32,850);
      });
    }else{
      topic.rows.forEach(([label,value],i)=>{
        const x=65+(i%2)*550,y=606+Math.floor(i/2)*68;
        write(label,x,y,32,340);
        write(value,x+484,y,40,110,'right',i===5?'#cc324d':ink);
      });
    }
    box(55,801,1090,4,ink);
    sprite('heart',61,832,39);
    sprite('title',114,824,298);
    write('#AgeIncrement',1132,849,32,520,'right');
    const tick=++sequence;
    canvas.toBlob(blob=>{
      if(tick!==sequence)return;
      if(!blob){get('cardError').textContent='画像を生成できませんでした。';return}
      if(file)URL.revokeObjectURL(file);
      png=blob;file=URL.createObjectURL(blob);
      out.src=file;
      save.href=file;
      save.removeAttribute('aria-disabled');
    },'image/png');
  }
  const swatches=[...dialog.querySelectorAll('[data-color]')];
  async function refresh(){
    swatches.forEach((b,i)=>b.setAttribute('aria-pressed',i===color));
    png=null;get('copyImage').textContent='画像をコピー';
    save.removeAttribute('href');save.setAttribute('aria-disabled','true');
    get('cardError').textContent='';
    try{await (loaded??=load());paint()}catch{
      loaded=null;get('cardError').textContent='画像を作れませんでした。背景を選んで再度お試しください。';
    }
  }
  get('createCard').onclick=()=>{out.removeAttribute('src');dialog.showModal();refresh()};
  get('copyImage').hidden=!(window.ClipboardItem && navigator.clipboard?.write);
  get('copyImage').onclick=async()=>{
    if(!png)return;
    try{
      await navigator.clipboard.write([new ClipboardItem({'image/png':png})]);
      get('copyImage').textContent='コピーしました';
    }catch{get('cardError').textContent='コピーできませんでした。画像の長押しや右クリックで保存できます。'}
  };
  get('nickname').oninput=refresh;
  swatches.forEach((b,i)=>b.onclick=()=>{color=i;refresh()});
})();
