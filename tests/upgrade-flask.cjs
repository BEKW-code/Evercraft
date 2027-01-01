const W=require('../src/world.js'),a=require('node:assert/strict')
const round=s=>W.parse(JSON.stringify(s))
function make(s,id){
  Object.assign(s,W.price(s,id))
  a.equal(W.need(s,id),'',id)
  W.craft(s,id)
}
const s=W.start()
s.seed=4321;s.tool='Shovel'
for(const id of ['shack','bench','workshop','spindle','carpenter','loom','artisan','furnace','chest'])make(s,id)
const before=JSON.stringify(s)
a.match(W.craft(s,'copperPick'),/Fine pick/)
a.equal(JSON.stringify(s),before)
for(const type of ['Pick','Axe','Knife','Sickle','Hammer','Shovel','Hoe']){
  const chain=W.toolChains[type]
  for(const id of chain.filter(id=>!W.advancedTools.includes(id))){
    const prior=W.previousTool(id)
    a(W.toolRecipes(s).includes(id),id+' next')
    if(prior){
      a.equal(W.batchPrice(s,id,1)[prior],1)
      Object.assign(s,W.price(s,id))
      const k=Object.keys(W.price(s,id))[0]
      s[k]--
      const snapshot=JSON.stringify(s)
      a.match(W.craft(s,id),/Short/)
      a.equal(JSON.stringify(s),snapshot,'failed upgrade cannot consume predecessor')
      if(type==='Axe'&&id==='steel') a.match(W.transfer(s,0,prior,true),/Stored/)
    }
    if(type==='Shovel'&&id==='ironShovel') a.match(W.equip(s,prior),/equipped/)
    make(s,id)
    if(prior){
      a.equal(s[prior],false)
      a(!W.carried(s).includes(prior))
      a(!s.chests.some(c=>c.gear.includes(prior)))
      a.match(W.need(s,prior),/Obsolete/)
    }
    a(!W.toolRecipes(s).includes(id))
    a.deepEqual(round(s),s)
  }
}
a.equal(s.shovelHeld,'ironShovel')
a(!W.carried(s).includes('Shovel'))
a.equal(W.gatherTool(s,'tree'),'ironAxe')
a.equal(W.gatherTool(s,'ironOre'),'ironPick')
a.equal(W.gatherTool(s,'thorns'),'ironSickle')
a.equal(W.gatherTool(s,'food'),'ironShovel')
a.match(W.need(s,'magicFlask'),/Nega/)
// Legacy duplicate equipment in pack and chests; keep highest and promote
// stored best when the obsolete lower tool was carried. Keep unrelated gear.
const old=structuredClone(s)
delete old.toolVersion;delete old.retiredStarter
old.steel=old.axe=old.copperAxe=true
old.copperPick=old.drill=true
old.copperShovel=true;old.shovelHeld='copperShovel'
old.chests[0].gear=['ironAxe','drill']
for(const b of [old,...old.chests])delete b.magicFlask
const migrated=round(old)
a(migrated.ironAxe&&migrated.ironPick&&migrated.ironShovel)
a(!migrated.steel&&!migrated.axe&&!migrated.copperAxe&&!migrated.drill&&!migrated.copperPick&&!migrated.copperShovel)
a.equal(migrated.shovelHeld,'ironShovel')
a.equal(migrated.chests[0].gear.length,0)
a(W.carried(migrated).includes('ironAxe'))
a.equal(migrated.magicFlask,null)
a.deepEqual(round(migrated),migrated)
W.equip(migrated,'ironShovel') // put away
W.transfer(migrated,0,'ironShovel',true)
a.equal(round(migrated).chests[0].gear[0],'ironShovel','stored highest stays stored')
// Exercise legitimate post-Spike state through the existing portal/mantle
// migration on a supplied victory fixture.
const legacy=structuredClone(s)
legacy.spikeWon=true
let v=round(legacy)
for(const metal of W.negaMetals){
  for(const type of Object.keys(W.toolChains).filter(t=>!['Cleats','Rod'].includes(t))){
    const id=metal+type
    a(W.toolRecipes(v).includes(id))
    make(v,id)
    a(!v[W.previousTool(id)])
    a.deepEqual(round(v),v)
  }
  a.equal(W.gatherTool(v,'ironOre'),metal+'Pick')
  a.equal(W.gatherTool(v,'tree'),metal+'Axe')
}
a.deepEqual(W.toolRecipes(v),['cleats','ironRod'])
make(v,'cleats')
a.deepEqual(W.toolRecipes(v),['goldCleats','ironRod'])
for(const id of ['canteen','copperFlask','ironFlask'])make(v,id)
const bill={silver:250,gold:150,platinum:100,parts3:50}
a.deepEqual(W.price(v,'magicFlask'),bill)
a.deepEqual(W.price({...v,perks:{thrift:999}},'magicFlask'),bill)
Object.assign(v,bill);v.gold--
const short=JSON.stringify(v)
a.match(W.craft(v,'magicFlask'),/Short 1/)
a.equal(JSON.stringify(v),short)
v.chests[0].gold=1
a.match(W.craft(v,'magicFlask'),/Fill at a pond/)
a.deepEqual([v.silver,v.gold,v.platinum,v.parts3,v.chests[0].gold,v.magicFlask],[0,0,0,0,0,0])
a.equal(W.need(v,'magicFlask'),'Owned')
a.deepEqual(round(v),v)
a.match(W.act(v,'portal'),/Nega/)
for(let i=0;i<3;i++)W.act(v,'move',1,0,()=>1)
a(W.near(v))
v.charcoal=0;v.st=0
const hp=v.hp
a.match(W.act(v,'drink'),/Purified/)
a.equal(v.hp,hp)
a.equal(v.st,20)
a.match(W.act(v,'fill','ironFlask'),/All carried vessels/)
a.deepEqual([v.magicFlask,v.ironFlask,v.copperFlask,v.canteen,v.flask,v.charcoal],[100,50,20,6,3,0])
a.equal(W.sips(v),179)
a.match(W.act(v,'fill','magicFlask'),/Already full/)
a.deepEqual(round(v),v)
W.act(v,'move',-1,0,()=>1)
v.st=0
a.match(W.act(v,'drink','magicFlask'),/Magic Flask/)
a.equal(v.magicFlask,99)
a.equal(v.st,20)
v.mp=100;W.act(v,'recall')
a(W.home(v))
a.match(W.transfer(v,0,'magicFlask',true),/Stored/)
a.equal(W.need(v,'magicFlask'),'Owned')
a.equal(round(v).chests[0].magicFlask,99)
a.match(W.act(v,'portal'),/Nega/)
for(let i=0;i<3;i++)W.act(v,'move',1,0,()=>1)
v.copperFlask=0;v.st=0;v.charcoal=0
a.match(W.act(v,'fill','copperFlask'),/charcoal/)
a.match(W.act(v,'drink'),/Tainted/)
console.log('All 7 tool chains, exact predecessor consumption, storage migration, highest-tier gates, equipped shovel, next-only recipes and Magic Flask tested')
