const assert=require('node:assert/strict')
const W=require('./peace.cjs')
const round=s=>W.parse(JSON.stringify(s))
const fresh=()=>Object.assign(W.start(),{seed:4321,outfit:'BDUs',wardrobe:['BDUs','Overalls'],st:10,mp:10})
const s=fresh()
function locate(s,match){
  for(let y=0;y<220;y++) for(let x=0;x<220;x++){
    Object.assign(s,{x,y})
    if(match(W.tile(s))) return
  }
  throw Error('Tile not found')
}
for(const [zone,id] of W.crops.entries()){
  locate(s,t=>t.k==='food'&&t.zone===zone)
  const before=s[id]
  W.act(s,'gather')
  assert(s[id]>before)
  const count=s[id]
  s.nextMeal=0
  s.st=1
  W.act(s,'eat',id)
  assert.equal(s[id],count-1)
}
const bag=fresh()
Object.assign(bag,{wood:500,sticks:500,stones:500,fiber:500})
for(const k of ['bench','chest','canteen']) W.act(bag,k)
assert.equal(bag.canteen,0)
assert.equal(W.usedSlots(bag),7)
locate(bag,t=>t.k==='ground'&&W.near(bag))
W.act(bag,'fill','canteen')
assert.equal(bag.canteen,6)
const n=W.sips(bag)
W.act(bag,'drink')
assert.equal(W.sips(bag),n)
locate(bag,t=>t.k==='ground'&&!W.near(bag))
W.act(bag,'drink','canteen')
assert.equal(bag.canteen,5)
W.act(bag,'fill','canteen')
assert.equal(bag.canteen,5)
bag.x=bag.y=0
for(const k of ['flask','canteen']) W.transfer(bag,0,k,true,false)
assert.equal(W.sips(bag),0)
assert.equal(W.need(bag,'canteen'),'Owned')
assert.deepEqual(round(bag),bag)
locate(bag,t=>t.k==='ground'&&W.near(bag))
assert.match(W.act(bag,'fill'),/container/)
bag.st=1
W.act(bag,'drink')
assert.equal(bag.st,21)
bag.x=bag.y=0
W.transfer(bag,0,'canteen',false,true)
assert.equal(bag.canteen,5)
for(const k of W.items){
  if(W.usedSlots(bag)===16) break
  if(!['flask','copperFlask','ironFlask','magicFlask','kindling','roots'].includes(k)&&!W.has(bag,k)) bag[k]=1
}
assert.equal(W.usedSlots(bag),16)
assert.match(W.transfer(bag,0,'flask',false,true),/full/)
const before=JSON.stringify(bag)
assert.match(W.act(bag,'kindling'),/full/)
assert.equal(JSON.stringify(bag),before)
bag.sticks=4
W.act(bag,'kindling')
assert.equal(bag.kindling,2)
locate(bag,t=>t.k==='stick')
const snapshot=JSON.stringify(bag)
assert.match(W.act(bag,'gather'),/full/)
assert.equal(JSON.stringify(bag),snapshot)
W.equip(bag,'Overalls')
W.act(bag,'gather')
bag.x=bag.y=0
W.transfer(bag,0,'flask',false,true)
assert.equal(W.usedSlots(bag),18)
assert.match(W.equip(bag,'BDUs'),/Free/)
assert.deepEqual(round(bag),bag)
for(const patch of [{flask:4},{canteen:7},{water:1},{flask:null},{worn:false},{roots:-1}]){
  assert.throws(()=>round({...bag,...patch}))
}
const legacy=fresh()
Object.assign(legacy,W.price(legacy,'chest'))
W.act(legacy,'chest')
legacy.version=4
delete legacy.fishVersion;delete legacy.goldCleats;delete legacy.ironRod;delete legacy.magicRod;delete legacy.tradeVersion;delete legacy.deliveryBox;delete legacy.delivery
legacy.hand=legacy.tool
for(const b of [legacy,...legacy.chests]){
  for(const id of [...W.meals,'flask','canteen']) delete b[id]
  b.water=1
  b.food=3
}
const upgraded=round(legacy)
assert.equal(upgraded.flask,2)
assert.equal(upgraded.rations,3)
assert.equal(upgraded.chests[0].rations,3)
assert.deepEqual(round(upgraded),upgraded)
console.log('Inventory tests passed')
