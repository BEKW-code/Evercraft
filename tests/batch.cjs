const assert=require('node:assert/strict'), W=require('../src/world.js')
const s=W.start()
Object.assign(s,W.price(s,'chest'))
W.act(s,'chest')
s.sticks=9
s.chests[0].sticks=33
assert.equal(W.maxCraft(s,'kindling'),10)
const before=structuredClone(s)
for(const n of [0,1.5,-2,11,Infinity]) W.craft(s,'kindling',n)
W.craft(s,'chest',5)
assert.deepEqual(s,before)
W.craft(s,'kindling',10)
assert.equal(s.sticks,0)
assert.equal(s.chests[0].sticks,2)
assert.deepEqual(W.parse(JSON.stringify(s)),s)
for(const id of W.refined.filter(id=>![...W.potions,...W.negaMeals,...W.negaBakes,...W.negaMetals,'negaGrilledFish','negaFishsticks'].includes(id))){
  const a=W.start()
  for(const gate of ['campfire','pot','bench','carpenter','workshop','furnace','loom','artisan','oven','millstone','craftHouse','spindle']) a[gate]=true
  a.perks.thrift=1
  for(const [k,n] of Object.entries(W.price(a,id))) a[k]=n*10
  assert.equal(W.maxCraft(a,id),10,id)
  const b=structuredClone(a)
  for(let i=0;i<10;i++) W.act(a,id)
  W.craft(b,id,10)
  assert.deepEqual(a,b,id)
}
console.log('Batch parity, storage, invalid input and persistence passed')
