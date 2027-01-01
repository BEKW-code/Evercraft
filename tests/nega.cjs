const ensurePrior=require('./tool-fixture.cjs')
const W=require('../src/world.js'),a=require('node:assert/strict')
const round=s=>W.parse(JSON.stringify(s))
let s=W.start()
s.seed=4321
const atHome=()=>{if(s.world===2){a.match(W.act(s,'recall'),/Home/)}else{s.x=s.y=0}W.act(s,'rest')}
const give=id=>{ensurePrior(s,id);Object.assign(s,W.price(s,id));a.equal(W.need(s,id),'',id);W.act(s,id);s=round(s)}
const make=id=>{a.equal(W.need(s,id),'',id);W.act(s,id);s=round(s)}
const coords=[[-46,46],[48,93],[192,250],[96,190]]
function locate(kind,zone){
  const [lo,hi]=coords[zone]
  for(let x=lo;x<=hi;x++)for(let y=-46;y<=46;y++){
    const t=W.tile(s,x,y)
    if(t.k===kind&&t.zone===zone&&!t.wait&&!t.hive){
      s.x=x;s.y=y;s.seen[x+','+y]=true
      return x+','+y
    }
  }
  throw Error('No '+kind+' in '+zone)
}
a.match(W.act(s,'portal'),/Defeat Spike/)
a.match(W.act(s,'mantle','wood'),/Defeat Spike/)
for(const id of ['shack','bench','workshop','spindle','carpenter','loom','artisan','furnace','copperPick','copperSickle','copperShovel','lining','ironPick','ironAxe','ironSickle','craftHouse','campfire','pot','alchemy','enchant','chest']) give(id)
for(const k of W.items) if(!(k in W.vessels))s[k]=0
for(const k of W.guardianParts)s[k]=1
make('guardianAmulet')
s.xp=W.threshold(8);s.stats={hp:8,st:8,mp:8};W.act(s,'rest')
const worldOneHome=structuredClone(s.seen)
const spike=locate('unicornGrace',0)
a.match(W.act(s,'gather'),/Spike/)
for(let i=0;i<1000&&s.fight;i++) W.act(s,'attack')
a(s.spikeWon&&s.mantle&&!s.fight)
a(s.unicornGrace===1)
a.equal(W.opponent(s).damage,0) // original Spike immunity remains intact
a(!W.carried(s).includes(s.outfit)&&!W.carried(s).includes('lining'))
s=round(s);atHome();s=round(s)
const worldOneUsed=structuredClone(s.used),worldOneSeen=structuredClone(s.seen)
a(worldOneUsed[spike]>s.day)
a.deepEqual(W.items.filter(id=>!(id in W.vessels)&&!W.mantlePaths[id]),[])
a.equal(W.mantleCost(s,'wood'),24)
s.wood=10;s.chests[0].wood=14
const hp=W.health(s)
a.match(W.act(s,'mantle','wood'),/Lv|enchantment/)
a.equal(W.health(s),hp+5);a.equal(s.wood,0);a.equal(s.chests[0].wood,0)
a.equal(W.mantleCost(s,'wood'),96);a.equal(s.mantle.wood,1)
a.match(W.act(s,'mantle','wood'),/Need 96/)
a.match(W.act(s,'mantle','unicornGrace'),/enchantment/)
s=round(s)
a.match(W.act(s,'portal'),/Nega World/)
a.equal(s.world,2);a.equal(W.tile(s).biome,'Nether Meadow');a(!W.home(s))
a.deepEqual(s.otherWorld.used,worldOneUsed);a.deepEqual(s.otherWorld.seen,worldOneSeen)
s=round(s)
const x=locate('copperOre',0)
const unprepared=round(s)
unprepared.hp=Math.floor(W.health(unprepared)/2)
a.match(W.act(unprepared,'gather',0,0,()=>0),/Nega/)
while(unprepared.fight) W.act(unprepared,'attack')
a.equal(unprepared.world,1,'Half-health unprepared expedition should fail and return')
const before=s.hp
W.act(s,'gather',0,0,()=>1)
a(s.hp<before);a(s.copperOre>0);a.equal(s.mined[x],1)
s=round(s)
locate('ironOre',0)
W.act(s,'gather',0,0,()=>1);a(s.ironOre>0)
const negaUsed=structuredClone(s.used),negaMined=structuredClone(s.mined)
atHome();s=round(s)
a.equal(s.world,1);a.deepEqual(s.used,worldOneUsed);a.deepEqual(s.otherWorld.mined,negaMined)
a.deepEqual(s.otherWorld.used,negaUsed)
// Tainted water does damage; filtration requires and consumes charcoal.
W.act(s,'portal')
for(let i=0;i<3;i++)W.act(s,'move',1,0)
a(W.near(s));s.st-=20
const prior=s.hp
a.match(W.act(s,'drink'),/Tainted/);a(s.hp<prior)
s.flask=0;s.charcoal=0
a.match(W.act(s,'fill','flask'),/charcoal/)
s.charcoal=1;a.match(W.act(s,'fill','flask'),/Filled/)
a.equal(s.flask,3);a.equal(s.charcoal,0)
locate('food',0);W.act(s,'gather',0,0,()=>1)
a(s.bileberries>0)
s.nextMeal=0;s.st-=1;const poison=s.hp
a.match(W.act(s,'eat','bileberries'),/Toxic/);a(s.hp<poison)
atHome();s=round(s)
give('nightJam')
s.hp-=80;s.nextMeal=0
const hurt=s.hp
W.act(s,'eat','nightJam');a.equal(s.hp-hurt,55)
// The test supplies World One resources, but all Nega mining/refining is earned.
for(const id of ['iron','copper','stones','wood','fiber','sticks','cloth']){
  for(let i=0;i<3;i++){
    s[id]=W.mantleCost(s,id)
    a.match(W.act(s,'mantle',id),/enchantment/)
  }
}
atHome();s=round(s)
const armor=W.mantleBonus(s,'armor')
a(armor>20)
for(const [index,metal] of W.negaMetals.entries()){
  if(index===2)give('heatLining') // environmental access fixture; higher pick ore still earned
  const ore=metal+'Ore',zone=[1,3,2][index],pick=metal+'Pick'
  const ingots=W.price(s,pick)[metal],cost=W.price(s,metal)[ore]*ingots
  let visits=0
  while(s[ore]<cost){
    if(s.world!==2)W.act(s,'portal')
    const pos=locate(ore,zone)
    while(!W.tile(s).wait&&W.tile(s).k===ore&&s.st>=2&&s.hp>30) {
      a.match(W.act(s,'gather',0,0,()=>1),/^\+/);s=round(s)
    }
    a(s.mined[pos]>0)
    atHome()
    a(++visits<40,metal+' mining progressed too slowly')
  }
  const before=s[ore]
  s.charcoal=W.price(s,metal).charcoal*ingots
  a.equal(W.need(s,metal,ingots),'',metal)
  W.craft(s,metal,ingots)
  a(s[ore]<before)
  for(const [k,n] of Object.entries(W.price(s,pick)))if(k!==metal)s[k]=n
  make(pick)
  a(s[pick])
  console.log(metal+' pick earned through '+visits+' deposits')
}
// All progression picks remain usable and map state does not cross worlds.
W.act(s,'portal');locate('platinumOre',2)
a.equal(W.gatherTool(s,'platinumOre'),'platinumPick')
s.hp=1
a.match(W.act(s,'gather',0,0,()=>0),/Nega/)
a.match(W.act(s,'attack'),/Home/)
a.equal(s.world,1);a.equal(s.hp,1);a(s.platinumPick)
s=round(s);W.act(s,'rest')
W.act(s,'portal');locate('galeFeather',2)
a.equal(W.opponent(s).name,'Howl Talon')
a(W.opponent(s).damage>0)
a.match(W.act(s,'gather'),/Howl Talon/);s=round(s)
a.match(W.act(s,'recall'),/Home/)
a.equal(s.world,1);s=round(s)
// Prepared guardian run: supplied upgrade materials fund actual Mantle upgrades;
// the player has earned all metal tools through Nega deposits above.
for(const id of ['silver','gold','platinum','iron','copper']){
  for(let i=0;i<7;i++){s[id]=W.mantleCost(s,id);a.match(W.act(s,'mantle',id),/enchantment/)}
}
for(const id of ['sticks','parts3','wood']){
  for(let i=0;i<6;i++){s[id]=W.mantleCost(s,id);a.match(W.act(s,'mantle',id),/enchantment/)}
}
for(const [kind,zone,reward] of [['glowCap',1,'rotHeart'],['frostBloom',3,'glassHeart'],['galeFeather',2,'howlCore'],['unicornGrace',0,'negaGrace']]){
  atHome();W.act(s,'portal');locate(kind,zone)
  const before=s[reward],foe=W.opponent(s)
  if(kind==='unicornGrace')a(foe.damage!==0,'World One amulet must not nullify Nega Spike')
  a.match(W.act(s,'gather'),new RegExp(foe.name))
  s=round(s)
  for(let i=0;i<1000&&s.fight;i++)W.act(s,'attack')
  a.equal(s.world,2,foe.name+' prepared encounter returned to home')
  a.equal(s[reward],before+1)
  a(!s.fight)
  s=round(s)
  console.log(foe.name+' defeated, remaining HP '+s.hp)
}
a(s.negaWon);atHome()
s=round(s)
// Impossible or corrupted entries must not import.
a.throws(()=>round({...s,mantle:{nonexistent:1}}))
a.throws(()=>round({...s,mantle:{wood:-1}}))
a.throws(()=>round({...s,otherWorld:{seen:{}}}))
console.log('Spike victory, Mantle, portal, independent maps, hostile food/water, equipment and silver/gold/platinum progression passed')
