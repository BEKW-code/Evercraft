const W=require('../src/world.js'),assert=require('node:assert/strict')
const round=s=>W.parse(JSON.stringify(s))
const base=W.start()
require('./journey.cjs')(base)
base.x=base.y=0
for(const k of W.items) if(!(k in W.vessels)) base[k]=0
function make(s,id){
  Object.assign(s,W.price(s,id))
  assert.equal(W.need(s,id),'')
  W.craft(s,id)
}
make(base,'chest')
make(base,'lining')
const old=structuredClone(base)
old.version=11
delete old.colonies
delete old.apiary
for(const b of [old,...old.chests]) for(const k of W.honeys) delete b[k]
assert.deepEqual(round(old),base)
function locate(s,z){
  for(let x=z===2?192:z*48;x<(z===2?240:z*48+48);x++) for(let y=-47;y<=47;y++){
    if(W.tile(s,x,y).hive){
      s.x=x;s.y=y;s.seen[x+','+y]=true
      return
    }
  }
  assert.fail('No hive')
}
const chop=(s,r=.019)=>{
  let result=W.act(s,'gather',0,0,()=>r)
  while(result.startsWith('Chop •')) result=W.act(s,'gather',0,0,()=>r)
  return result
}
for(let z=0;z<4;z++){
  const s=round(base),id=W.honeys[z],damage=[0,8,18,34][z]
  s.st=80;s.hp=100
  locate(s,z)
  const fail=round(s)
  fail.st=0
  assert.match(chop(fail),/tired/)
  assert.equal(fail.hp,100)
  const packed=round(s)
  for(const k of W.items){
    if(W.usedSlots(packed)>=W.slots(packed)-1) break
    if(k!=='wood'&&!(k in W.vessels)&&!W.honeys.includes(k)) packed[k]=1
  }
  const snapshot=structuredClone(packed)
  assert.match(chop(packed),/space/)
  assert.deepEqual(packed,snapshot)
  const ordinary=round(s)
  chop(ordinary,.02)
  assert.equal(ordinary.colonies[z],null)
  assert.equal(ordinary[id],1)
  const low=round(s)
  low.hp=1
  chop(low)
  assert.equal(W.home(round(low)),z>0)
  assert.equal(low.hp,1)
  const ent=round(s)
  for(let i=1;i<W.treeChops(z);i++) W.act(ent,'gather',0,0,()=>1)
  chop(ent,0)
  assert(ent.fight)
  ent.fight=1
  W.act(ent,'attack')
  assert.equal(ent.hp,100)
  assert.equal(ent[id],0)
  assert.match(chop(s),/Queen/)
  assert.equal(s.hp,100-damage)
  assert.equal(s[id],1)
  assert(s.wood>0&&!W.tile(s).hive)
  assert.equal(W.tile(s).wait,14)
  assert.match(chop(s),/Returns/)
  assert.equal(s.hp,100-damage)
  const regrown=round(s)
  regrown.day+=14
  assert(W.tile(regrown).hive)
  const {x,y}=s
  s.x=s.y=0
  assert.equal(W.need(s,id),'Build Apiary first')
  make(s,'apiary')
  W.craft(s,id)
  assert.equal(s[id],2)
  assert.equal(W.need(round(s),id),'Ready tomorrow')
  W.act(s,'rest')
  W.craft(s,id)
  assert.equal(s[id],3)
  W.transfer(s,0,id,true,true)
  assert.equal(round(s).chests[0][id],3)
  W.transfer(s,0,id,false,true)
  s.hp=s.st=1
  W.act(s,'eat',id)
  assert.deepEqual([s.hp-1,s.st-1],W.bees[z].food.map(n=>Math.floor(n/2)))
  assert.equal(s[id],2)
  assert.throws(()=>round({...s,colonies:[null,-1,null,null]}))
}
console.log('Hives, stings, Ent precedence, queens, production, honey, storage and migration passed')
