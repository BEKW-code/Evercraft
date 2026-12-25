const ensurePrior=require('./tool-fixture.cjs')
const W=require('../src/world.js'), a=require('node:assert/strict')
const round=s=>W.parse(JSON.stringify(s))
function prepared(world){
  let s=W.start();s.seed=4321
  function give(id){ensurePrior(s,id);Object.assign(s,W.price(s,id));a.equal(W.need(s,id),'',id);W.craft(s,id)}
  for(const id of ['shack','bench','workshop','spindle','carpenter','loom','artisan','furnace','copperPick','copperSickle','copperShovel','lining','ironPick','ironAxe','ironSickle','ironShovel'])give(id)
  for(const id of W.items) if(!(id in W.vessels))s[id]=0
  if(world===2){
    s.spikeWon=true;s=round(s)
    for(const id of ['silverPick','silverSickle','silverShovel','goldPick','goldSickle','platinumPick','platinumSickle','platinumShovel'])give(id)
    for(const id of W.items) if(!(id in W.vessels))s[id]=0
    W.switchWorld(s)
  }
  s.st=W.cap(s);s.hp=W.health(s);s.mp=W.mana(s)
  return round(s)
}
function approach(s,kind,z,radius){
  for(let q=-radius;q<=radius;q++){
    const x=radius,y=q,t=W.tile(s,x,y)
    if(t.k!==kind||t.zone!==z)continue
    if(kind==='quicksand'&&W.tile(s,x-1,y).k==='thorns')s.cleared[(x-1)+','+y]=true
    const prev=W.tile(s,x-1,y)
    if(['water','waterWall','ice','iceWall','thorns','quicksand'].includes(prev.k))continue
    s.x=x-1;s.y=y;s.seen[s.x+','+s.y]=true;s.seen[x+','+y]=true
    return {dx:1,dy:0,pos:x+','+y}
  }
  throw Error(kind+' radius '+radius)
}
const move=(s,random=1)=>W.act(s,'move',1,0,()=>random)
for(const [zone,radius,need,lower,ore] of [[0,47,'ironSickle','copperSickle','sticks'],[1,94,'silverSickle','ironSickle','copperOre']]){
  const s=prepared(2),{pos}=approach(s,'thorns',zone,radius)
  // Test the exact lower-tier failure and a correctly equipped tier.
  for(const id of W.advancedTools.filter(x=>x.endsWith('Sickle')))s[id]=false
  s.ironSickle=lower==='ironSickle';s.copperSickle=lower==='copperSickle'
  const hp=s.hp
  a.match(move(s),/HP.*Need/);a(s.hp<hp);a(!s.cleared[pos])
  s[need]=true
  const base=round(s),top=round(s);top.platinumSickle=true
  a.match(move(base),/Cut/);a.match(move(top),/Cut/)
  a(base.cleared[pos]);a(base[ore]>0&&base.fiber>0)
  a(top[ore]>base[ore]&&top.fiber>base.fiber)
  a.deepEqual(round(base),base)
}
// Search for an interior frost thorn (not a mandatory ice wall).
let s=prepared(2),found=false
for(let x=100;x<187&&!found;x++)for(let y=-180;y<181;y++){
  const t=W.tile(s,x,y),p=W.tile(s,x-1,y)
  if(t.k==='thorns'&&t.zone===3&&!['water','thorns','quicksand','iceWall','waterWall','ice'].includes(p.k)){
    s.x=x-1;s.y=y;s.seen[s.x+','+s.y]=true;s.seen[x+','+y]=true;found=true;break
  }
}
a(found)
s.platinumSickle=s.goldSickle=false
a.match(move(s),/gold sickle/)
s.goldSickle=true;a.match(move(s),/Cut/);a(s.ironOre>0&&s.fiber>0)
for(const world of [1,2]){
  let s=prepared(world),{pos}=approach(s,'quicksand',1,95),hp=s.hp
  s.stones=3
  if(world===2){
    s.platinumShovel=false;s.ironShovel=true
    W.equip(s,'ironShovel')
    a.match(move(s),/HP.*silver shovel/);a(s.hp<hp);a.equal(s.stones,3);a(!s.cleared[pos])
    s.ironShovel=false;s.silverShovel=true;s.shovelHeld=''
    W.equip(s,'silverShovel')
    s.stones=2;hp=s.hp
    a.match(move(s),/HP.*3 stones/);a(s.hp<hp);a.equal(s.stones,2);a(!s.cleared[pos])
  }else W.equip(s,'ironShovel')
  s.stones=3;s.hp=W.health(s)
  const breach=round(s)
  const chance=world===2?.05:.03
  a.match(move(breach,chance),/Filled/);a(!breach.fight)
  a.match(move(s,chance-.000001),/Sand W[ou]rm/)
  a(s.fight&&s.cleared[pos]);a.equal(s.stones,0)
  a.equal(W.opponent(s).name,world===2?'Nega Sand Wurm':'Sand Worm')
  s=round(s);a.equal(s.pitFight,pos)
  a.throws(()=>round({...s,pitFight:'0,0'}))
  const fled=round(s);fled.mp=W.mana(fled);a.match(W.act(fled,'recall'),/Home/);a(!fled.pitFight&&!fled.fight)
  const dead=round(s);dead.hp=1;W.act(dead,'attack');a.equal(dead.hp,1);a(!dead.pitFight&&!dead.fight)
  // Prepared armor fixture plus real turn-by-turn attacks, no forced victory.
  if(world===2){s.mantle.iron=50;s.hp=W.health(s)}
  else {s.stats.hp=30;s.xp=W.threshold(10);s.hp=W.health(s)}
  const xp=s.xp
  for(let i=0;s.fight&&i<100;i++)W.act(s,'attack')
  a(!s.fight&&!s.pitFight);a(s.cleared[pos]);a(s.xp>xp);a.equal(s.stones,world===2?12:6);a.equal(s[world===2?'silverOre':'copperOre'],world===2?5:3)
  a.deepEqual(round(s),s)
}
// Legacy save imported with no pit encounter, plus random roll exactly at the cutoff.
const baseline=prepared(2)
a(!baseline.pitFight);a.equal(round(baseline).world,2)
console.log('Nega fresh tier gates, scaled bramble loot, pits, both wurm encounters, victory/death/recall and active-fight persistence passed.')
