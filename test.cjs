const vm=require('node:vm'),assert=require('node:assert/strict');
const b=vm.runInNewContext(require('node:fs').readFileSync('dist/facts.js','utf8')+';birthday');
const {parse,stats,iso,subtractYears,cards}=b;
assert.equal(parse('2025-02-29'),null);
assert.equal(subtractYears(parse('2024-02-29'),25),null);
assert.equal(stats(parse('2000-02-29'),parse('2025-02-28')).age,24);
assert.equal(stats(parse('2000-02-29'),parse('2025-03-01')).age,25);
assert.equal(stats(parse('2000-02-29'),parse('2024-02-29')).days,8766);
assert.equal(stats(parse('2000-01-01'),parse('2024-01-01')).days,8766);
assert.equal(stats(parse('2000-01-01'),parse('2002-09-27')).days,1000);
assert.equal(stats(parse('2000-01-01'),parse('2002-09-27')).left,1000);
for(let i=1;i<=150;i++){
 const t=parse('2026-12-21'), d=subtractYears(t,i);
 const s=stats(d,t);assert.equal(s.age,i);assert.ok(s.isBirthday);
 assert.equal(parse(s.goalDate)-d,s.goal);
 assert.equal(s.days+s.left,s.goal);
 for(let [name,msg,icon] of cards(s,0)){
   assert.ok(name&&msg&&!/NaN|undefined/.test(msg));
   assert.ok(require('node:fs').existsSync('dist/'+icon+'.svg'));
 }
}
console.log('All ages, leap days and milestones passed.');
const list=vm.runInNewContext(require('node:fs').readFileSync('dist/years.js','utf8')+';yearbook');
for(let year=1971;year<=2025;year++){
 const row=list(year);
 assert.equal(row.length,year>=1984?4:year>=1980?3:year>=1978?2:1);
 for(const [label,name,url,file] of row){
   assert.ok(label&&name&&url.startsWith('https://'));
   assert.ok(require('node:fs').existsSync('dist/'+file+'.svg'));
 }
}
console.log('All yearbook rows passed');
