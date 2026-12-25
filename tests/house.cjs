const ensurePrior=require('./tool-fixture.cjs')
const W=require('../src/world.js'),assert=require('node:assert/strict')
const round=s=>W.parse(JSON.stringify(s))
const s=W.start()
require('./journey.cjs')(s)
s.x=s.y=0
for(const k of W.items) if(!(k in W.vessels)) s[k]=0
function make(id){
  ensurePrior(s,id)
  Object.assign(s,W.price(s,id))
  assert.equal(W.need(s,id),'',id)
  W.act(s,id)
  assert.deepEqual(round(s),s)
}
make('chest')
make('furnace')
make('copperPick')
s.chests[0].wheat=20
const old=structuredClone(s)
old.version=9
for(const bag of [old,...old.chests]) for(const k of ['bread','berryBread','grain']) delete bag[k]
for(const k of ['craftHouse',...W.houseStations]) delete old[k]
assert.deepEqual(round(old),s)
const expected={
  craftHouse:{parts3:30,masonry3:30,lumber:20,iron:10,brocade:6},
  millstone:{iron:50,masonry3:96,parts3:48},
  oven:{masonry3:24,parts3:12,iron:8,charcoal:20},
  alchemy:{parts3:18,masonry3:12,iron:10,brocade:8},
  enchant:{parts3:30,masonry3:30,iron:16,brocade:12}
}
for(const id of W.houseStations) assert.match(W.need(s,id),/Craft House/)
assert.match(W.need(s,'grain'),/Millstone/)
assert.match(W.need(s,'bread'),/Oven/)
for(const [id,bill] of Object.entries(expected)){
  assert.deepEqual(W.price(s,id),bill)
  Object.assign(s,bill)
  s.iron--
  const before=structuredClone(s)
  assert.match(W.act(s,id),/Short/)
  assert.deepEqual(s,before)
  make(id)
  for(const k in bill) assert.equal(s[k],0)
  assert.equal(W.need(s,id),'Owned')
}
assert.equal(s.rooms.workshop.length,9)
assert.match(W.discard(s,'copperPick'),/Discarded/)
assert.deepEqual(round(s),s)
assert(W.swap(s,'workshop',s.rooms.workshop.indexOf('oven'),8))
assert.deepEqual(round(s),s)
assert.throws(()=>round({...s,oven:false}))
assert.throws(()=>round({...s,craftHouse:false}))
W.craft(s,'grain',5)
assert.equal(s.grain,20)
assert.equal(s.chests[0].wheat,0)
Object.assign(s,{jam:4,kindling:8})
W.act(s,'bread')
W.act(s,'berryBread')
assert.equal(s.bread,2)
assert.equal(s.berryBread,2)
assert.equal(s.grain,4)
assert.deepEqual(round(s),s)
make('campfire')
make('pot')
for(const id of ['jam','jelly','stew']) make(id)
make('snowPie')
assert.equal(s.jelly,0)
make('jelly')
for(const [id,hp,st] of [['jam',15,20],['jelly',20,25],['stew',20,27],['bread',30,35],['berryBread',40,45],['snowPie',50,60]]){
  s.nextMeal=s.hp=s.st=0
  W.act(s,'eat',id)
  assert.deepEqual([s.hp,s.st,s[id]],[hp,st,1])
  assert.match(W.act(s,'eat',id),/Digesting/)
}
s.nextMeal=0
s.hp=W.health(s)-5
s.st=W.cap(s)
W.act(s,'eat')
assert.equal(s.snowPie,0)
assert.equal(s.hp,W.health(s))
assert.equal(W.act(s,'eat','bread'),'HP and stamina full')
assert.equal(s.bread,1)
assert.deepEqual(round(s),s)
console.log('Craft House bills, stations, migration, grain, baking and meal recovery passed')
assert.equal(W.price({...s,perks:{thrift:8}},'millstone').iron,50)
assert.equal(s.rooms.workshop.filter(Boolean).length,9)
assert.throws(()=>round({...s,millstone:false}))
assert.equal(W.price(s,'berryBread').jam,4)
assert.equal(W.price(s,'snowPie').jelly,4)
