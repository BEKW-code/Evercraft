const W=require('../src/world.js'), a=require('node:assert/strict'), prior=require('./tool-fixture.cjs')
const round=s=>W.parse(JSON.stringify(s))
function build(s,id){
  prior(s,id);Object.assign(s,W.price(s,id))
  a.equal(W.need(s,id),'',id);W.craft(s,id)
}
function clear(s){for(const id of W.items)if(!(id in W.vessels))s[id]=0}
function prepared(world){
  let s=W.start();s.seed=4321
  for(const id of ['shack','bench','workshop','spindle','carpenter','loom','artisan','furnace','copperPick','lining','ironPick','ironAxe','cleats','ironRod'])build(s,id)
  clear(s)
  if(world===2){s.spikeWon=true;s=round(s);W.switchWorld(s)}
  s.st=W.cap(s);s.hp=W.health(s);s.mp=W.mana(s)
  return round(s)
}
function approach(s){
  for(let x=100;x<187;x++)for(let y=-180;y<=180;y++){
    if(W.tile(s,x,y).k!=='iceHole'||W.tile(s,x-1,y).k!=='ice'||W.tile(s,x-2,y).k!=='ice')continue
    s.x=x-2;s.y=y
    for(let p=x-2;p<=x;p++)s.seen[p+','+y]=true
    s.turn=1
    return x
  }
  throw Error('No horizontal slide into a hole')
}
const move=s=>W.act(s,'move',1,0,()=>1)
const fish=(s,r)=>W.act(s,'fish',1,0,()=>r)
for(const world of [1,2]){
  const s=prepared(world),x=approach(s),max=s.hp,damage=world===1?50:90
  a.equal(W.traction(s),world===1)
  if(world===1){a.equal(move(s),'');a.equal(s.x,x-1);a.equal(s.hp,max)}
  else {a.match(move(s),/90 HP/);a.equal(s.x,x-1);a.equal(s.hp,max-90)}
  s.hp=max
  a.match(move(s),new RegExp(damage+' HP'));a.equal(s.hp,max-damage);a.equal(s.x,x-1)
  s.hp=max;s.st=W.cap(s)
  if(world===1){const slip=round(s);slip.x=x-2;slip.cleats=false;a.match(move(slip),/50 HP/);a.equal(slip.x,x-1)}
  a.equal(W.fishingSpot(s),x+','+s.y)
  const id=W.fishRaw[world-1],salvage=world===1?'cloudberries':'glassberries',cost=world===1?15:20
  const empty=round(s);empty.ironRod=false
  a.match(W.act(empty,'fish',1,0,()=>{throw Error('random despite no gear')}),/rod/i)
  const tired=round(s);tired.st=cost-1
  a.match(W.act(tired,'fish',1,0,()=>{throw Error('random despite no stamina')}),/stamina/)
  for(const [r,item] of [[.01,id],[.799999,id],[.801,'sticks'],[.851,'wood'],[.901,'fiber'],[.951,salvage]]){
    const c=round(s);a.match(fish(c,r),/\+1/);a.equal(c[item],s[item]+1);a.equal(c.st,s.st-cost);a.equal(c.turn,s.turn+1);a.deepEqual(round(c),c)
  }
  const battle=round(s);a.match(fish(battle,.009999),/Frostmaw/)
  a.equal(battle.fight,world===1?360:1000);a.equal(battle.st,s.st-cost);a.equal(battle[id],0)
  a.equal(W.opponent(battle).damage,world===1?39:132-(battle.worn?2:0))
  let b=round(battle)
  a.throws(()=>round({...b,fishFight:'0,0'}))
  const flee=round(b);flee.mp=W.mana(flee);a.match(W.act(flee,'recall'),/Home/);a(!flee.fishFight&&!flee.fight)
  const dead=round(b);dead.hp=1;W.act(dead,'attack');a.equal(dead.hp,1);a(!dead.fishFight&&!dead.fight)
  if(world===2){b.mantle.iron=80;b.hp=W.health(b)}
  else {b.stats.hp=90;b.xp=W.threshold(30);b.hp=W.health(b)}
  for(let i=0;b.fight&&i<200;i++)W.act(b,'attack')
  a(!b.fight&&!b.fishFight);a.equal(b[id],15)
  a.deepEqual(round(b),b)
  const packed=round(s)
  for(const k of W.items){
    if(W.usedSlots(packed)>=W.slots(packed))break
    if(!(k in W.vessels)&&k!==id&&!W.fishItems.includes(k))packed[k]=1
  }
  a.equal(W.usedSlots(packed),W.slots(packed))
  a.match(W.act(packed,'fish',1,0,()=>{throw Error('random despite no pack space')}),/pack|room/i)
  // A fight may finish with a full pack; it reserves rather than destroys the reward.
  const loot=round(battle)
  if(world===2)loot.mantle.iron=80
  else {loot.stats.hp=90;loot.xp=W.threshold(30)}
  loot.hp=W.health(loot)
  for(const k of W.items){
    if(W.usedSlots(loot)>=W.slots(loot))break
    if(!(k in W.vessels)&&k!==id&&!W.fishItems.includes(k))loot[k]=1
  }
  for(let i=0;loot.fight&&i<200;i++)W.act(loot,'attack')
  a.equal(loot[id],0);a.equal(loot.combatSpoils[id],15)
  const saved=round(loot)
  const discard=W.items.find(k=>saved[k]===1&&!(k in W.vessels))
  saved[discard]=0
  W.act(saved,'gather');a.equal(saved[id],15);a(!saved.combatSpoils)
  const legacy=round(s)
  delete legacy.fishVersion;for(const k of ['goldCleats','ironRod','magicRod',...W.fishItems])delete legacy[k]
  const migrated=round(legacy);a.equal(migrated.ironRod,false);a.equal(migrated.cleats,true);a.equal(migrated[id],0);a.equal(migrated.hp,s.hp)
}
let s=prepared(1)
s.spikeWon=true;s=round(s)
a.deepEqual(W.price(s,'goldCleats'),{silver:100,gold:75,parts3:25})
a.deepEqual(W.price(s,'magicRod'),{silver:250,gold:150,platinum:100,parts3:50})
build(s,'goldCleats');build(s,'magicRod');clear(s)
a(!s.cleats&&!s.ironRod);a(s.goldCleats&&s.magicRod);a.deepEqual(round(s),s)
W.switchWorld(s);a(W.traction(s))
const x=approach(s);a.equal(move(s),'');a.equal(s.x,x-1)
for(const r of [.01,.8,.99999]){
  const b=round(s);b.st=W.cap(b);a.match(fish(b,r),/\+1/);a.equal(b.negaFrostfin,1);a.equal(b.st,W.cap(b)-20)
}
a.match(fish(round(s),.009999),/Nega Frostmaw/)
a.deepEqual(W.nutrition.grilledFish,W.nutrition.jelly)
a.deepEqual(W.nutrition.negaGrilledFish,W.nutrition.glassJelly)
a.deepEqual(W.nutrition.fishsticks,W.nutrition.snowPie)
a.deepEqual(W.nutrition.negaFishsticks,W.nutrition.glassPie)
a(W.toxicFoods.includes('negaFrostfin'))
console.log('Both ice hazards, traction tiers, all fishing outcomes, boss victory/death/recall, fish nutrition and legacy migration passed')
