const ensurePrior=require('./tool-fixture.cjs')
const W=require('../src/world.js'), a=require('node:assert/strict')
const round=s=>W.parse(JSON.stringify(s))
function fixture(world){
  let s=W.start();s.seed=4321
  function give(id){ensurePrior(s,id);Object.assign(s,W.price(s,id));a.equal(W.need(s,id),'',id);W.craft(s,id)}
  for(const id of ['shack','bench','workshop','spindle','carpenter','loom','artisan','furnace','copperPick','copperSickle','copperShovel','lining','ironPick','ironAxe','ironSickle','ironShovel','ironKnife','ironHammer'])give(id)
  for(const id of W.items)if(!(id in W.vessels))s[id]=0
  if(world===2){
    s.spikeWon=true;s=round(s)
    for(const id of ['silverPick','goldPick','goldSickle','platinumPick','platinumAxe','platinumKnife','platinumHammer','platinumShovel','heatLining'])give(id)
    for(const id of W.items)if(!(id in W.vessels))s[id]=0
    s.mantle.iron=100
    W.switchWorld(s)
  }
  s.xp=W.threshold(100);s.stats.hp=300;s.hp=W.health(s);s.st=W.cap(s)
  return round(s)
}
function locate(s,k,z){
  const lo=[1,48,192,96][z],hi=[46,93,250,190][z]
  for(let x=lo;x<=hi;x++)for(let y=0;y<=42;y++){
    const t=W.tile(s,x,y)
    if(t.k===k&&t.zone===z&&!t.hive){
      Object.assign(s,{x,y});s.seen[x+','+y]=true;return
    }
  }
  throw Error(k+' '+z)
}
for(const world of [1,2]){
  const base=fixture(world),cases=Object.keys(W.drops).map(k=>[k,({wheat:2,copperOre:world===2?0:1,ironOre:world===2?0:3})[k]??0])
  if(world===2)cases.push(['silverOre',1],['goldOre',3],['platinumOre',2])
  for(const z of [1,3,2])cases.push(['tree',z],['food',z])
  for(const [k,z] of cases){
    let s=round(base);locate(s,k,z)
    const item=W.dropFor(k)[0],id=item==='food'?(world===2?W.negaCrops[z]:W.crops[z]):item
    const bonus=(world===2?10:2)+2*[0,1,3,2][z]
    const before=s[id]
    a.match(W.act(s,'gather',0,0,()=>0),/Mimic/)
    s=round(s)
    let note
    for(let i=0;s.fight&&i<100;i++)note=W.act(s,'attack')
    a(!s.fight,k+' fight still on')
    a.match(note,/Loot:/)
    a(s[id]-before>=bonus,k+' missing bonus')
    if(k==='tree'){a.equal(s[id]-before,bonus);a.equal(W.strikesLeft(s),W.treeChops(z)-1)}
    a.deepEqual(round(s),s)
  }
}
// Full pack during pit victory: ore survives as pending loot across save/reload.
let s=fixture(1);s.stones=5
const pos='95,0';s.x=94;s.y=0;s.seen['94,0']=s.seen[pos]=true;s.cleared['94,0']=true
for(const id of W.items)if(!(id in W.vessels)&&id!=='copperOre'&&id!=='stones'&&W.usedSlots(s)<W.slots(s))s[id]=1
a.equal(W.usedSlots(s),W.slots(s));W.equip(s,'ironShovel')
a.match(W.act(s,'move',1,0,()=>0),/Sand Worm/)
s=round(s)
let note
while(s.fight)note=W.act(s,'attack')
a.match(note,/Loot waiting/);a.equal(s.stones,8);a.deepEqual(s.combatSpoils,{copperOre:3})
s=round(s);a(!W.canClaimSpoils(s));a.throws(()=>round({...s,combatSpoils:{flask:1}}))
const free=W.items.find(id=>id!=='stones'&&!(id in W.vessels)&&s[id]>0)
s[free]=0;a(W.canClaimSpoils(s))
a.match(W.act(s,'gather'),/Loot:.*3 Copper ore/)
a.equal(s.copperOre,3);a(!s.combatSpoils);a.deepEqual(round(s),s)
console.log('Every ordinary mimic resource + regional scaling, first-chop loot, and persistent full-pack worm spoils passed.')
