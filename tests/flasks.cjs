const ensurePrior=require('./tool-fixture.cjs')
const W=require('../src/world.js'),assert=require('node:assert/strict')
const round=s=>W.parse(JSON.stringify(s))
const s=W.start()
require('./journey.cjs')(s)
s.x=s.y=0
for(const k of W.items) if(!(k in W.vessels)) s[k]=0
for(const id of ['chest','furnace','copperPick','canteen']){
  ensurePrior(s,id)
  Object.assign(s,W.price(s,id))
  assert.equal(W.need(s,id),'')
  W.act(s,id)
}
s.canteen=4
const old=structuredClone(s)
old.version=10
for(const bag of [old,...old.chests]){
  delete bag.copperFlask
  delete bag.ironFlask
}
assert.deepEqual(round(old),s)
for(const [id,limit,metal,amount,parts,n] of [
  ['copperFlask',20,'copper',250,'parts2',20],
  ['ironFlask',50,'iron',500,'parts3',50]
]){
  assert.deepEqual(W.price(s,id),{[metal]:amount,[parts]:n})
  s[metal]=amount-1
  s[parts]=n
  assert.match(W.act(s,id),/Short 1/)
  assert.equal(s[parts],n)
  s.chests[0][metal]=1
  assert.match(W.act(s,id),/Fill at a pond/)
  assert.deepEqual([s[metal],s[parts],s.chests[0][metal],s[id]],[0,0,0,0])
  assert.equal(W.need(s,id),'Owned')
  for(let i=0;i<3;i++) W.act(s,'move',1,0)
  W.act(s,'fill',id)
  assert.equal(s[id],limit)
  for(let i=0;i<3;i++) W.act(s,'move',-1,0)
  W.transfer(s,0,id,true,true)
  assert.equal(W.need(s,id),'Owned')
  assert.equal(round(s).chests[0][id],limit)
  assert.throws(()=>round({...s,[id]:0}))
  W.transfer(s,0,id,false,false)
  assert.throws(()=>round({...s,[id]:limit+1}))
  for(let i=limit;i>0;i--){
    s.st=0
    W.act(s,'drink',id)
    assert.equal(s.st,20)
    assert.equal(s[id],i-1)
  }
  assert.match(W.act(s,'drink',id),/Empty/)
  assert.equal(round(s)[id],0)
}
console.log('Flask bills, migration, storage, capacity and 70 drinks passed')
