// Original grid artwork. Export the static layers as compact horizontal SVG runs.
import {writeFileSync} from 'node:fs';
let a,w,h;
const ink='#272338',red='#ff4f60',cream='#fffdf1',sun='#ffe352';
function start(width,height){w=width;h=height;a=Array.from({length:h},()=>Array(w).fill(null))}
function rect(x,y,b,d,c){for(let j=Math.max(0,y);j<Math.min(h,y+d);j++)a[j].fill(c,Math.max(0,x),Math.max(0,x+b))}
function span(mid,y,widths,c){widths.forEach((v,i)=>rect(mid-(v>>1),y+i,v,1,c))}
function ellipse(x,y,rx,ry,c){for(let i=-ry;i<=ry;i++){let b=Math.round(rx*Math.sqrt(1-(i/(ry+.13))**2));rect(x-b,y+i,2*b,1,c)}}
function stamp(x,y,lines,palette){lines.forEach((r,j)=>[...r].forEach((v,i)=>{if(palette[v])rect(x+i,y+j,1,1,palette[v])}))}
function svg(name){let paths=new Map();a.forEach((row,y)=>{for(let i=0;i<w;){let x=i,c=row[i++];while(i<w&&row[i]===c)i++;if(c)paths.set(c,(paths.get(c)||'')+'M'+x+' '+y+'h'+(i-x)+'v1H'+x+'Z')}})
writeFileSync('dist/'+name+'.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" shape-rendering="crispEdges">'+[...paths].map(([c,d])=>'<path fill="'+c+'" d="'+d+'"/>').join('')+'</svg>')}
const heart=['..###...###..','.krrrk.krrrk.','krrrrrkrrrrrk','krwwrrrrrrrrk','krwrrrrrrrrrk','krrrrrrrrrrdk','.krrrrrrrrdk.','..krrrrrrdk..','...krrrrdk...','....krrdk....','.....kdk.....','......k......'];
start(13,12);stamp(0,0,heart,{'#':ink,k:ink,r:red,w:'#fff3e6',d:'#d82c4b'});svg('heart');
const letters={
A:['00111100','01111110','11100111','11000011','11000011','11111111','11111111','11000011','11000011','11000011'],
g:['0111011','1111111','1100011','1100011','1100011','1111111','0111111','0000011','1111111','0111110'],
e:['0111110','1111111','1100011','1111111','1100000','1111111','0111110'],
I:['111111','111111','001100','001100','001100','001100','001100','001100','111111','111111'],
n:['1101110','1111111','1110011','1100011','1100011','1100011','1100011'],
c:['0111110','1111111','1100011','1100000','1100011','1111111','0111110'],
r:['110111','111111','111000','110000','110000','110000','110000'],
m:['110110110','111111111','110111011','110010011','110010011','110010011','110010011'],
t:['011000','011000','111111','111111','011000','011000','011000','011011','011111','001110']};
let width=0;let word=[...'Age Increment'].map(ch=>{let x=width;width+=ch===' '?4:letters[ch][0].length+1;return {ch,x}});
start(width-1,14);for(let offset of [1,0])for(let {ch,x} of word)if(ch!==' ')stamp(x,(letters[ch].length==7||ch=='g'?3:0)+offset,letters[ch],{1:offset?'#ff987d':ink});svg('title');
start(18,13);stamp(0,0,['.............kkk..','............kyyk..','...........kyyyk..','...kkkk...kyyyyk..','...kyyk....kkyyk..','.kkkyykkk...kyyk..','kyyyyyyyyk..kyyk..','kyyyyyyyyk..kyyk..','.kkkyykkk...kyyk..','...kyyk...kkkyykkk','...kkkk...kyyyyyyk','..........kooooook','...........kkkkkk.'],{k:ink,y:sun,o:'#ffa62b'});svg('bonus');
start(60,56);
const pink='#ff9bb0',deep='#e95476',shade='#ffccd1',vanilla='#ffda87';
ellipse(30,49,29,6,ink);ellipse(30,49,27,4,'#8d9bc6');ellipse(30,48,27,4,'#dfeaff');
ellipse(30,47,26,4,'#fff');ellipse(30,47,24,3,'#beaecb');
rect(7,26,46,20,ink);ellipse(30,45,23,5,ink);
rect(9,25,42,20,pink);ellipse(30,44,21,4,pink);
for(let x=9;x<=50;x++){
 const f=Math.floor(3.8*((x-29.5)/21)**2);
 const edge=x<=11||x>=48;
 rect(x,29,1,17-f,edge?'#f37592':'#ff9bb0');
 rect(x,33-f,1,3,edge?'#fca0a9':'#ffced0');
 rect(x,39-f,1,1,deep);rect(x,40-f,1,3,edge?'#ed9b67':vanilla);rect(x,43-f,1,2,edge?'#ffacaa':cream);
 rect(x,45-f,1,2,edge?'#db5572':'#f4778c')
}
ellipse(30,25,24,7,ink);
for(let [x,r] of [[10,5],[18,5],[26,5],[34,5],[42,5],[50,5]]){
 let y=x<15||x>45?26:x<22||x>38?28:29;
 ellipse(x,y,r,4,ink);rect(x-r,y-2,r*2,2,ink);
}
for(let x of [10,18,26,34,42,50]){
 let y=x<15||x>45?26:x<22||x>38?28:29;
 ellipse(x,y,4,3,shade);ellipse(x,y-1,4,3,cream)
}
ellipse(30,25,22,5,cream);rect(7,25,46,2,cream);
for(let [x,y,c] of [[12,26,red],[19,25,sun],[26,27,'#ff8291'],[34,26,'#4dc9ba'],[39,28,red],[45,26,sun],[22,23,'#52caab'],[36,22,pink]])rect(x,y,2,1,c);
function berry(x,y){
 stamp(x,y,['....k.k....','..kkgkgkk..','..kgggggk..','...kgrgk...','..krrrrrk..','.krrwrrrdk.','.krwrrrrdk.','krwrryrrrdk','krryrrrrydk','krrrrryrddk','.kdddddddk.','..kkkkkkk..'],{k:ink,g:'#65c473',r:red,d:'#db3555',w:cream,y:'#ffd79a'})
}
berry(10,13);berry(39,13);
rect(26,11,8,13,ink);rect(27,12,6,11,'#ff7376');rect(28,12,4,11,'#ff9794');
for(let x=27;x<=32;x++)for(let y=12;y<=22;y++)if((x+y)%6<3)rect(x,y,1,1,x===32?shade:cream);
stamp(25,0,['....kk....','...koyk...','...koyyk..','..koyyyok.','.koyyyyok.','.koyywyyoK','koyywwyyok','koywwwwyok','koywwwwyok','.kooyyyok.','..kooook..','...kkkk...'],{k:ink,K:ink,o:'#ff8b32',y:sun,w:cream});
for(let x of [20,37]){rect(x,34,3,5,ink);rect(x,34,1,1,cream)}
rect(15,38,4,2,'#ff5078');rect(41,38,4,2,'#ff5078');
rect(26,36,2,2,ink);rect(32,36,2,2,ink);rect(27,38,6,1,ink);rect(28,39,4,1,ink);
svg('cake');
start(240,74);
let seed=923;function rnd(n){seed=(seed*16807)%2147483647;return Math.floor(seed/2147483647*n)}
rect(0,0,w,h,'#91dcff');rect(0,23,w,16,'#a2e4ff');rect(0,39,w,20,'#b9efff');
function cloud(x,y,s){
 const sky=a.map(row=>[...row]);
 for(let [dy,c] of [[2,'#78c9ef'],[1,'#d9f4ff'],[0,'#fffeef']]){
 const p=(n)=>Math.round(n*s);
 for(let [dx,r] of [[-14,4],[-8,7],[0,11],[9,7],[15,4]])ellipse(x+p(dx),y+dy,p(r),p(r),c)
 rect(x-p(19),y+dy,2*p(19),p(3),c)

 }
 for(let j=y+Math.round(3*s);j<=y+15;j++)a[j]=sky[j];
 rect(x-Math.round(17*s),y+Math.round(3*s)+1,Math.round(34*s),1,'#e2f9ff')
}
cloud(25,18,1.05);cloud(71,12,.51);cloud(202,19,.92);cloud(236,7,.48);
rect(48,20,7,1,cream);rect(177,21,4,1,cream);
for(let i=0;i<16;i++)ellipse(rnd(248),48+rnd(4),12+rnd(12),7+rnd(7),'#ddfaff');
for(let [x,r,t,c,d] of [[49,23,32,'#65cfbf','#91e1be'],[178,18,38,'#5acac2','#88e5cf'],[8,24,26,'#55c5ac','#89e5af'],[218,28,30,'#51c3ab','#8ce1a3'],[75,14,45,'#60cab3','#94e5b7'],[244,23,39,'#65ccaa','#86e6a6']]){
 ellipse(x,t+r,r,r,c);ellipse(x-4,t+r+1,r-5,r,d);rect(x-r+6,t+7,2,4,'#c4f4bb');rect(x-r+10,t+5,2,3,'#c4f4bb')
}
for(let i=0;i<26;i++){let x=i*10,y=55+rnd(4)-Math.round(Math.abs(120-x)/15);ellipse(x,y+4,10,8,'#41b294');ellipse(x,y+4,9,7,'#76d984');ellipse(x-3,y+2,5,4,'#a2ea77')}
rect(0,58,w,16,'#52ba6b');rect(0,59,w,15,'#b7ec66');rect(0,61,w,13,'#94df63');rect(0,69,w,5,'#73d167');
for(let i=0;i<130;i++){
 let x=rnd(w),y=60+rnd(14);rect(x,y,rnd(4)+1,1,['#c9f776','#78c957','#58b963','#a8e467'][rnd(4)])
}
for(let x of [6,18,39,59,84,151,181,204,228]){
 const y=63+rnd(10);stamp(x,y-5,['...g...','.g.g.g.','..ggg..'],{g:'#37a968'})
}
for(let [x,y,c] of [[9,59,cream],[27,63,'#ff829d'],[48,56,sun],[68,64,cream],[82,60,sun],[160,62,cream],[174,56,'#ff8090'],[195,62,sun],[213,58,cream],[232,62,'#ff8090']]){
 stamp(x,y,['..ff..','.ffff.','ffyyff','ffyyff','.ffff.','g.ff.g','.gggg.','..gg..'],{f:c,y:c===sun?'#ff9144':'#ffc43c',g:'#2a9d66'})
}
svg('meadow');
const colors={k:ink,r:'#f45949',b:'#ad3945',o:'#f79b37',y:sun,w:cream,g:'#61d995',a:'#60c7f7',v:'#9c7aec',d:'#6651aa'};
function icon(name,rows){
 start(rows[0].length,rows.length);stamp(0,0,rows,colors);svg(name)
}
icon('chest',[
'...kkkkkkkkkkkkkk...',
'..kyyyyyyyyyyyyyyk..',
'.kyykoorrrrrrookyyk.',
'.kyokrrrrrrrrrrkoyk.',
'kyyokbbbbbbbbbbkoyyk',
'kyyokrrkkkkkkrrkoyyk',
'kkkkkkkyyyyyykkkkkkk',
'kyyyyykyywwyykyyyyyk',
'koooookyykkyykoooook',
'kkkkkkkyykkyykkkkkkk',
'kyokrrkoooooo krrkoyk'.replace(' ',''),
'kyokrrrkkkkkkrrrkoyk',
'kyokrrrrrrrrrrrrkoyk',
'kyokbbbbbbbbbbbbkoyk',
'kyyyyyyyyyyyyyyyyyyk',
'kookooooooooooookook',
'.kkkkkkkkkkkkkkkkkk.'
]);
icon('flag',[
'..kk.............',
'.kyyk............',
'..kkk............',
'..kwkkkkkk.......',
'..kwkrrrrrkkkkkk.',
'..kwkrwwwrrrrrrk.',
'..kwkrwwrrrrrbk..',
'..kwkrrrrrrrbbbk.',
'..kwkkkkkkbbbbbbk',
'..kwk.....kkkkkk.',
'..kwk............',
'..kwk............',
'..kwk............',
'.kkkkk...........',
'kkkkkkk..........']);
icon('planet',[
'........kkkkkk........',
'......kkwwaaaakk......',
'.....kwaaaaaaaavk..kk.',
'....kwwaaavvvvaavkkyyk',
'....kaaaavvvvaaakyooyk',
'...kaaaavvaaaakyooykk.',
'...kaaaaaaaakyooykk...',
'...kvaaaakkyyoykkvk...',
'...kvakkyooyykkvvdk...',
'..kkkyooyykkkvvvvdk...',
'.kyoooykkkvvvvdddk....',
'kyooykkvvvvvdddddk....',
'kyykk.kvvvddddddk.....',
'.kk....kkdddddkk......',
'.........kkkkk........']);
icon('quest',[
'...........kkkkk',
'..........kwwwak',
'.........kwwwakk',
'........kwwwakk.',
'.......kwwwakk..',
'.kk...kwwwakk...',
'.kykkkwwwakk....',
'.koykwwwakk.....',
'..koykwakk......',
'...koykkk.......',
'..kbkoyyk.......',
'.kbbrkkok.......',
'kykbk..kk.......',
'koyk............',
'.kk.............']);
icon('medal',[
'.kkkkkk..kkkkkk.',
'.krrrbkkkkvaadk.',
'.krrrbkkkvvaadk.',
'..krrrbkkvaadk..',
'..kbbbbkvvdddk..',
'...kkkkyykkkk...',
'...kkyyyyyykk...',
'..kyywwyyyyyok..',
'.kywwyyyyyyyyok.',
'.kywyyykkyyyyok.',
'.kyyykkkkkkyyok.',
'.kyyyokkkkoyyok.',
'.kyyykkookkyyok.',
'..kooyyyyyyook..',
'...kkooooookk...',
'.....kkkkkk.....'
]);
icon('pad',[
'....kkkkkkkk....',
'...kwwwwwwwwk...',
'.kkwwwwwwwwwwkk.',
'.kwwwkwwwwwwwwk.',
'kwwwkkkwwwwwrw wk'.replace(' ',''),
'kwwwwkwwwwgwwwwk',
'kwaaaaaaaaaaaawk',
'kavvvkkkkkkvvvak',
'kvvvk......kvvvk',
'.kkk........kkk.'
]);
icon('globe',[
'....kkkkk....','..kkagggakk..','.kaaggggaaak.','.kaaggggaaak.','kgaaagaaaaaak','kgggaaaaggggk','kggggaagggggk','kagggaaagggak','kaagaavaaagak','.kaaavvvaaak.','.kvvvvvvvvvk.','..kkvvvvvkk..','....kkkkk....'
]);
icon('film',[
'.kkkkkkkkkkkkk.','kwkkkkkkkkkkkwk','kkkyyyyyyyyykkk','kwkyoooooooykwk','kkkrrrrrrrrrkkk','kwkkkkkkkkkkkwk','kkkaaaaaaaaakkk','kwkaawwwaaaakwk','kkkaaaaaaaaakkk','kwkkkkkkkkkkkwk','.kkkkkkkkkkkkk.'
]);
icon('talk',[
'.kkkkkkkkkkkkk.','kyyyyyyyyyyyyyk','kywwwwwwwwwwwyk','kyyyyyyyyyyyyyk','kyyrryyrryyrryk','kyyrryyrryyrryk','kyyyyyyyyyyyyyk','koooooooooooook','.kkkkyykkkkkkk.','....kyk........','....kk.........'
]);
icon('capsule',[
'.....kkkkkk.....','...kkwwwwwwkk...','..kwwwwaaaaaak..','.kwaawwwaaaaavk.','.kawwwwaaaaaavk.','kaawwaaaayyyavvk','kaaaaaaagyggyvvk','kvaaaayggggggvvk','kkkkkkkkkkkkkkkk','krrrwwwwwwwwrrrk','krrrwwrrrrrrrrbk','.krrrrrrrrrrrbk.','.krrrrrrrrrbbbk.','..krrrrrrbbbbk..','...kkbbbbbbkk...','.....kkkkkk.....'
]);
icon('disk',[
'kkkkkkkkkkkkk..','kvkwwwwwwawkvk.','kvkwwwwwwawkvvk','kvkwwwwwwawkvvk','kvkaaaaaaaakvvk','kvkkkkkkkkkkvvk','kvvvvvvvvvvvvvk','kvvkkkkkkkkkvvk','kvkwwwwwwwwwkvk','kvkwwaaaaawwkvk','kvkwwwwwwwwwkvk','kdkwwaaaaawwkvk','kdkwwwwwwwwwkdk','kkkkkkkkkkkkkkk'
]);
import {readFileSync} from 'node:fs';
const sky=['#91dcff','#a2e4ff','#b9efff','#ddfaff','#fffeef','#e2f9ff','#65cfbf','#91e1be','#55c5ac','#89e5af','#5acac2','#88e5cf','#51c3ab','#8ce1a3','#60cab3','#94e5b7','#65ccaa','#86e6a6','#c4f4bb','#41b294','#76d984','#a2ea77','#52ba6b','#b7ec66','#94df63','#73d167','#c9f776','#78c957','#58b963','#a8e467'];
const dusk=['#fe9e91','#ffb489','#ffd993','#ffe0b1','#fff6cc','#ffcb9b','#bd83a7','#d69798','#c17893','#ed9184','#ba7095','#de8c87','#c17893','#ed9184','#ba7095','#de8c87','#ba7095','#de8c87','#ffd19e','#924f7e','#cc716b','#ffaf66','#a46363','#ffc560','#f49950','#e58456','#ffd485','#e77751','#c8624e','#ffb567'];
const night=['#29295c','#373172','#554687','#8f80bd','#a299dd','#b291d8','#393e75','#575998','#414085','#5f569d','#464584','#6460a2','#463987','#6855a5','#393e75','#575998','#393e75','#575998','#9e98da','#25305e','#385e84','#589b9b','#235283','#61a99c','#428a8b','#35667f','#88c3ad','#427578','#336a78','#5d9094'];
for(const [name,palette] of [['dusk',dusk],['night',night]]){
  let scene=readFileSync('dist/meadow.svg','utf8');
  sky.forEach((c,i)=>{scene=scene.replaceAll(c,palette[i])});
  writeFileSync('dist/'+name+'.svg',scene);
}
