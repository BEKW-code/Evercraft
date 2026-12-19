const W=require('../src/world.js'),a=require('node:assert/strict')
const round=s=>W.parse(JSON.stringify(s))
const s=W.start()
const make=id=>{
  Object.assign(s,W.price(s,id))
  a.equal(W.need(s,id),'',id)
  W.act(s,id)
  a.deepEqual(round(s),s)
}
// Build stations through their normal prerequisites, with supplied materials.
for(const id of ['shack','bench','workshop','spindle','carpenter','loom','artisan','furnace','copperPick','copperAxe','lining','ironPick','ironAxe','craftHouse','enchant','chest']) make(id)
for(const k of W.items) if(!(k in W.vessels)) s[k]=0
function locate(v,id){
  const [lo,hi]=({glowCap:[48,94],frostBloom:[96,191],galeFeather:[192,320],unicornGrace:[0,47]})[id]
  for(let x=-hi+1;x<hi;x++)for(let y=-hi+1;y<hi;y++){
    if(Math.max(Math.abs(x),Math.abs(y))<lo||W.tile(v,x,y).k!==id)continue
    v.x=x;v.y=y;v.seen[x+','+y]=true
    return x+','+y
  }
  a.fail('Missing guardian '+id)
}
const bill=W.price(s,'guardianAmulet')
a.deepEqual(bill,{mycelialHeart:1,winterHeart:1,galeCore:1})
a.deepEqual(W.price({...s,perks:{thrift:99}},'guardianAmulet'),bill)
a.match(W.need(s,'guardianAmulet'),/Short/)
for(const [id,lv,tool] of [['glowCap',2,'copperAxe'],['frostBloom',4,'ironAxe'],['galeFeather',10,'ironAxe']]){
  // Actual equipment, deliberately modest stats for the tier.
  s.x=s.y=0
  s.xp=W.threshold(lv);s.stats.hp=lv*3;s.stats.st=s.stats.mp=0
  W.act(s,'rest')
  if(tool==='copperAxe'){
    for(const k of ['ironPick','ironAxe']) W.transfer(s,0,k,true)
  }else for(const k of ['ironPick','ironAxe']) if(!W.carried(s).includes(k)) W.transfer(s,0,k,false)
  s.snowPie=5 // carried prepared meals, not food injected during combat
  const pos=locate(s,id),g=W.guardians[id]
  a.equal(W.opponent(s).max,g.max)
  a.equal(W.opponent(s).damage>0,true)
  const stock=s[g.drop]
  a.match(W.act(s,'gather'),new RegExp(g.name))
  a.equal(s[g.drop],stock)
  a.equal(s.fight,g.max)
  a.deepEqual(round(s),s)
  const lost=round(s);lost.hp=1
  W.act(lost,'attack')
  a(W.home(lost)&&round(lost).undefeated[pos]);a.equal(lost[g.drop],stock)
  const escaped=round(s)
  W.act(escaped,'recall')
  a(round(escaped).undefeated[pos])
  // Preparation matters: no iron two-shot at ordinary OR extreme level.
  if(id==='frostBloom'){
    for(const lv of [4,20,100,1000]){
      const probe={...s,xp:W.threshold(lv),feastUntil:s.turn+20}
      a(Math.ceil(g.max/W.opponent(probe).attack)>=4)
    }
    const half=round(s);half.hp=Math.floor(W.health(half)/2)
    for(let i=0;i<30&&half.fight;i++)W.act(half,'attack')
    a(W.home(half)&&half.undefeated[pos]&&!half[g.drop], 'Half-health unprepared iron assault must fail at level 4')
  }
  // Prepared characters eat before the first strike; high damage requires HP investment.
  W.act(s,'recall')
  s.st-=1
  W.act(s,'eat')
  locate(s,id)
  W.act(s,'gather')
  let strikes=0
  // Advance the clock by actual cooldown intervals; no infinite food.
  const realNow=Date.now;let now=realNow()
  try{
    Date.now=()=>now
    for(let i=0;i<100&&s.fight;i++){
      now+=4000
      if(s.snowPie&&s.hp<=W.health(s)-50) W.act(s,'eat')
      else {W.act(s,'attack');strikes++}
    }
  }finally{Date.now=realNow}
  a(strikes>=4, g.name+' must require several strikes')
  console.log(g.name+': '+strikes+' strikes, '+s.hp+' HP left')
  a(!s.fight&&s.hp>1);a.equal(s[g.drop],stock+1)
  a.equal(s[id],1);a(!s.undefeated?.[pos])
  a(W.tile(s).wait>=30&&W.tile(s).wait<=50)
  a.deepEqual(round(s),s)
  a.match(W.act(s,'gather'),/Returns/)
  s.x=s.y=0
  W.transfer(s,0,g.drop,true,true)
  a.equal(s.chests[0][g.drop],1)
}
a.equal(W.need(s,'guardianAmulet'),'')
W.act(s,'guardianAmulet')
a(s.guardianAmulet&&s.amuletWorn)
a(W.equipped(s,'guardianAmulet'))
for(const k of W.guardianParts)a.equal(W.stock(s,k),0)
a.match(W.need(s,'guardianAmulet'),/Owned/)
a.deepEqual(round(s),s)
a.match(W.transfer(s,0,'guardianAmulet',true),/Unequip/)
W.equip(s,'guardianAmulet')
W.transfer(s,0,'guardianAmulet',true)
a(!W.carried(s).includes('guardianAmulet'));a.deepEqual(round(s),s)
a.match(W.equip(s,'guardianAmulet'),/chest/)
W.transfer(s,0,'guardianAmulet',false)
W.equip(s,'guardianAmulet')
const pos=locate(s,'unicornGrace')
a.equal(W.opponent(s).damage,0)
a.equal(W.opponent({...s,amuletWorn:false}).damage,995)
a.match(W.act(s,'gather'),/Spike/)
const hp=s.hp
W.act(s,'attack')
a.equal(s.hp,hp)
a.equal(round(s).fight,s.fight)
for(let i=0;i<500&&s.fight;i++) W.act(s,'attack')
a(s.spikeWon&&s.unicornGrace===1&&!s.fight&&!s.undefeated?.[pos])
a.equal(s.hp,hp)
a.deepEqual(round(s),s)
const v=round(s)
locate(v,'glowCap')
a.equal(W.opponent(v).damage,W.opponent({...v,amuletWorn:false}).damage)
for(const patch of [{guardianAmulet:false},{enchant:false},{guardianVersion:3}]){
  a.throws(()=>round({...s,...patch}))
}
// The amulet is neither an ordinary attack tool nor a general damage shield.
for(const kind of ['food','stick','tree']){
  for(let x=1;x<46;x++)for(let y=1;y<46;y++){
    if(W.tile(v,x,y).k!==kind)continue
    Object.assign(v,{x,y})
    a.deepEqual(W.opponent(v),W.opponent({...v,amuletWorn:false,guardianAmulet:false}))
    break
  }
}
console.log('Guardian victories, exact key components, pooled crafting, amulet equipment and Spike immunity passed')
const legacy=W.start()
locate(legacy,'galeFeather')
for(const k of W.items)if(!(k in W.vessels)&&!W.guardianParts.includes(k)&&k!=='galeFeather'&&W.usedSlots(legacy)<W.slots(legacy)-1)legacy[k]=1
// Do not require any tools for this old save fixture, only make its metal stock valid.
for(const k of ['iron','ironOre']) legacy[k]=0
for(const k of ['sticks','fiber']) legacy[k]=1
while(W.usedSlots(legacy)<W.slots(legacy)-1){
  const k=W.items.find(k=>!(k in W.vessels)&&!legacy[k]&&!W.guardianParts.includes(k)&&!['galeFeather','iron','ironOre'].includes(k))
  legacy[k]=1
}
const legacyPos=legacy.x+','+legacy.y
legacy.fight=3;legacy.undefeated={[legacyPos]:true}
for(const k of ['guardianVersion','guardianAmulet','amuletWorn',...W.guardianParts])delete legacy[k]
const active=round(legacy)
a.equal(active.fight,1)
a.match(W.act(active,'attack'),/Make room/)
a.equal(round(active).pendingGuardian,legacyPos)
a.equal(active.galeFeather,0)
active.sticks=active.fiber=0
a.match(W.act(active,'gather'),/Gale Core/)
a.equal(active.galeCore,1);a.equal(active.galeFeather,1)
a(!active.pendingGuardian&&!active.undefeated)
a.deepEqual(round(active),active)

// v0.0.26 active battle migrates proportionally; pending rewards and other saves unchanged.
const prior=W.start()
const priorPos=locate(prior,'galeFeather')
prior.guardianVersion=1;prior.fight=300;prior.undefeated={[priorPos]:true}
const migrated=round(prior)
a.equal(migrated.guardianVersion,2);a.equal(migrated.fight,180)
a.deepEqual(round(migrated),migrated)
