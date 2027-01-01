const ensurePrior=require('./tool-fixture.cjs')
const W=require('../src/world.js'),assert=require('node:assert/strict')
const round=s=>W.parse(JSON.stringify(s))
const clear=s=>{for(const k of W.items)if(!(k in W.vessels))s[k]=0}
function make(s,id){
  ensurePrior(s,id)
  Object.assign(s,W.price(s,id))
  assert.equal(W.need(s,id),'',id)
  W.craft(s,id)
}
function locate(s,z,hive=true){
  const [lo,hi]=[[-46,46],[48,93],[192,245],[96,190]][z]
  for(let x=lo;x<=hi;x++)for(let y=-46;y<=46;y++){
    const t=W.tile(s,x,y)
    if(t.zone===z&&t.k==='tree'&&t.hive===hive&&!t.wait){
      s.x=x;s.y=y;s.seen[x+','+y]=true
      return x+','+y
    }
  }
  assert.fail('No hive')
}
function lastChop(s){
  while(W.strikesLeft(s)>1)assert.match(W.act(s,'gather',0,0,()=>1),/^Chop •/)
}
function queen(s){
  lastChop(s)
  let rolls=0
  const note=W.act(s,'gather',0,0,()=>rolls++===0?1:.029)
  assert.match(note,/Queen/);assert(s.queenFight&&s.fight)
  assert.equal(rolls,2)
}
function fight(s){
  let n=0
  while(s.fight){W.act(s,'attack');assert(++n<500)}
  return n
}
// Early fight: a starter Hatchet cannot win without preparation; a stone axe
// wins at full health but loses at half health. No free queen on discovery.
let starter=W.start();starter.seed=4321;starter.tool='Hatchet'
locate(starter,0);queen(starter)
assert.equal(starter.colonies[0].queens,0)
assert.equal(W.opponent(starter).name,'Clover Queen')
starter=round(starter)
fight(starter);assert(W.home(starter));assert.equal(starter.hp,1)
assert.equal(starter.colonies[0].queens,0);assert.equal(Object.keys(starter.queenSites).length,1)
const site=Object.keys(starter.queenSites)[0]
let prepared=round(starter)
make(prepared,'axe');W.act(prepared,'rest')
;[prepared.x,prepared.y]=site.split(',').map(Number)
assert.match(W.act(prepared,'gather',0,0,()=>1),/Clover Queen/)
assert(prepared.queenFight)
let half=round(prepared);half.hp=50;fight(half)
assert(W.home(half)&&half.hp===1);assert.equal(half.colonies[0].queens,0)
fight(prepared);assert.equal(prepared.colonies[0].queens,1)
assert(prepared.hp>0&&!W.home(prepared));assert.equal(prepared.meadowHoney,1)
assert.equal(W.tile(prepared).wait,14);assert(!prepared.queenSites)
prepared=round(prepared)
// Setup supplies are fixtures, but station progression uses actual recipes.
let base=W.start();base.seed=4321;base.tool='Hatchet'
for(const id of ['shack','bench','workshop','spindle','carpenter','loom','artisan','furnace','copperPick','lining','ironPick','ironAxe','craftHouse','campfire','pot','oven','millstone','chest','apiary'])make(base,id)
clear(base)
base=round(base)
const old=structuredClone(base)
delete old.apiaryVersion;delete old.apiarySilver;delete old.apiaryGold
old.colonies=[0,old.day,null,null]
for(const bag of [old,...old.chests])for(const id of W.negaBakes)delete bag[id]
const migrated=round(old)
assert.deepEqual(migrated.colonies.slice(0,3),[{queens:1,stored:1,progress:0},{queens:1,stored:0,progress:0},{queens:0,stored:0,progress:0}])
assert.equal(migrated.ashCake,0)
const v11=structuredClone(base);v11.version=11;delete v11.apiary;delete v11.colonies;delete v11.apiaryVersion
for(const b of [v11,...v11.chests])for(const id of W.honeys)delete b[id]
assert.equal(round(v11).colonies.length,8)
// World One: ordinary hive, boundary roll, mimic precedence, no duplicate queen.
for(let z=0;z<4;z++){
  let s=round(base),id=W.honeys[z],pos=locate(s,z)
  s.hp=W.health(s)
  lastChop(s)
  const ordinary=round(s)
  let rolls=0
  W.act(ordinary,'gather',0,0,()=>rolls++===0?1:.03)
  assert.equal(ordinary.colonies[z].queens,0)
  assert.equal(ordinary[id],1)
  const ent=round(s);assert.match(W.act(ent,'gather',0,0,()=>0),/Ent/)
  assert(!ent.queenFight);ent.fight=1;W.act(ent,'attack');assert.equal(ent[id],0)
  const packed=round(s)
  for(const k of W.items){
    if(W.usedSlots(packed)>=W.slots(packed)-1)break
    if(k!=='wood'&&k!=='sticks'&&!(k in W.vessels)&&!W.honeys.includes(k))packed[k]=1
  }
  const snapshot=structuredClone(packed);assert.match(W.act(packed,'gather',0,0,()=>1),/space/);assert.deepEqual(packed,snapshot)
  queen(s);s=round(s)
  // Test a prepared victory with actual gear/stats (no one-hit fixture).
  s.xp=W.threshold(30);s.stats.hp=65;s.hp=W.health(s)
  fight(s);assert.equal(s.colonies[z].queens,1);assert.equal(s[id],1);assert.equal(W.tile(s).wait,14)
  assert.match(W.act(s,'gather',0,0,()=>1),/Returns/)
  s.day+=14
  assert(W.tile(s).hive);s.st=W.cap(s);s.hp=W.health(s)
  queen(s);fight(s)
  assert.equal(s.colonies[z].queens,2);assert.equal(s[id],2)
  assert.equal(W.colonyCap(s.colonies[z]),20);assert.deepEqual(round(s),s)
}
// Successful movement only, no time/rest, blocked movement, or idle accumulation.
let s=round(base);s.colonies[0].queens=2;s.colonies[1].queens=1
const walk=n=>{
  for(let i=0;i<n;i++){
    if(s.st<=2)s.st=W.cap(s) // fixture replenishes stamina, not production
    const x=s.x,dx=x===0?1:-1
    assert.equal(W.act(s,'move',dx,0,()=>1),'')
  }
}
W.act(s,'rest');W.act(s,'move',0,0,()=>1)
assert.equal(s.colonies[0].stored,0)
walk(39);assert.equal(s.colonies[0].stored,0);assert.equal(s.colonies[0].progress,39)
s=round(s);walk(1);assert.equal(s.colonies[0].stored,2);assert.equal(s.colonies[1].stored,1)
walk(600);assert.equal(s.colonies[0].stored,20);assert.equal(s.colonies[0].progress,0)
assert.equal(s.colonies[1].stored,10);s=round(s);assert(W.home(s))
assert.match(W.craft(s,'meadowHoney'),/\+20/);assert.equal(s.meadowHoney,20);assert.equal(s.colonies[0].stored,0)
assert.match(W.need(s,'meadowHoney'),/Explore/)
W.transfer(s,0,'meadowHoney',true,true);assert.equal(round(s).chests[0].meadowHoney,20)
assert.throws(()=>round({...s,colonies:s.colonies.map((c,i)=>i===0?{...c,stored:999}:c)}))
// All Nega species, independent map persistence, two upgrade gates, separate Nega honey.
s=round(base);s.spikeWon=true;s=round(s)
make(s,'heatLining')
s.xp=W.threshold(40);s.stats.hp=90;s.hp=W.health(s)
s.mantle={wood:50,iron:60,sticks:40};s.hp=W.health(s)
s=round(s)
assert.match(W.act(s,'portal'),/Nega/)
for(let z=0;z<4;z++){
  s.st=W.cap(s);s.hp=W.health(s);locate(s,z);queen(s);s=round(s)
  if(z===0){
    const pos=s.x+','+s.y
    assert.match(W.act(s,'recall'),/Home/);s=round(s)
    assert(W.act(s,'portal').includes('Nega'))
    ;[s.x,s.y]=pos.split(',').map(Number)
    assert.match(W.act(s,'gather',0,0,()=>1),/Ash Queen/)
  }
  fight(s);assert.equal(s.colonies[4+z].queens,1);assert(!s.queenFight);assert.equal(s.world,2)
}
assert.deepEqual(W.negaHoneys.map(h=>s[h]),[1,1,1,1]);s.mp=W.mana(s);W.act(s,'recall');s=round(s)
assert.match(W.need(s,'ashMeadowCollect'),/Silver apiary/)
walk(40);assert.equal(s.colonies[4].stored,0)
make(s,'apiarySilver');assert.match(W.need(s,'ashTundraCollect'),/Gold apiary/)
walk(40);assert.equal(s.colonies[4].stored,1);assert.equal(s.colonies[5].stored,1);assert.equal(s.colonies[6].stored,0)
make(s,'apiaryGold');walk(40)
assert.equal(s.colonies[4].stored,2);assert.equal(s.colonies[7].stored,1)
const before=s.ashHoney,beforeGlass=s.glassfrostHoney
W.craft(s,'ashMeadowCollect');W.craft(s,'ashTundraCollect')
assert.equal(s.ashHoney,before+2);assert.equal(s.glassfrostHoney,beforeGlass+1);assert.deepEqual(round(s),s)
// Cook and Bake recipes use existing production chains; no alchemy gate.
for(let i=0;i<W.negaMeals.length;i++){
  let b=round(base);b.spikeWon=true;b=round(b)
  const meal=W.negaMeals[i],bake=W.negaBakes[i]
  assert.equal(W.recipes[meal][3],'pot');assert.equal(W.recipes[bake][3],'oven')
  make(b,meal);assert.equal(b[meal],2)
  make(b,bake);assert.equal(b[bake],2)
  assert(W.nutrition[bake][0]>W.nutrition[meal][0])
  assert.equal(round(b)[bake],2)
}
console.log('Queen difficulty, repeat battles, eight colonies, capped movement production, housing, save migration, and Nega food chains passed')
