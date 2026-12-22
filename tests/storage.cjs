const W=require('../src/world.js'),assert=require('node:assert/strict')
const round=s=>W.parse(JSON.stringify(s))
let s=W.start()
for(let i=0;i<2;i++){
  Object.assign(s,W.price(s,'chest'))
  W.act(s,'chest')
}
s.version=7
s.hand=s.tool
for(const box of s.chests) delete box.gear
s.chests[0].wood=3
s=round(s)
assert.equal(s.version,12)
assert.equal(s.chests[0].wood,3)
const [a,b]=s.chests
Object.assign(s,{sticks:10,stones:10,fiber:10,wood:1})
Object.assign(a,{sticks:20,stones:20,fiber:10})
Object.assign(b,{sticks:20,stones:20,fiber:10})
const hand=s.hand
s.x=1
assert.match(W.need(s,'knife'),/Short/)
s.x=0
assert.equal(W.need(s,'knife'),'')
assert.equal(s.hand,hand)
W.act(s,'knife')
assert(s.knife)
assert.deepEqual([s.stones,a.stones,b.stones],[0,0,10])
assert.deepEqual([s.sticks,a.sticks,b.sticks],[0,10,20])
Object.assign(s,{pick:true,axe:true})
assert.match(W.equip(s,'axe'),/automatic/)
for(const k of W.items){
  if(W.usedSlots(s)===W.slots(s)) break
  if(!(k in W.vessels)) s[k]=1
}
assert.equal(W.usedSlots(s),W.slots(s))
assert.match(W.transfer(s,1,'axe',true),/Stored/)
assert.match(W.transfer(s,1,'axe',false),/Took/)
assert.match(W.transfer(s,1,'pick',true),/Stored/)
assert.equal(W.gatherTool(s,'deposit'),'')
assert.equal(W.gatherTool(round(s),'tree'),'axe')
assert.match(W.transfer(s,1,'pick',false),/Took/)
assert.equal(W.gatherTool(s,'deposit'),'pick')
assert.match(W.transfer(s,1,'pick',true),/Stored/)
for(const k of W.items){
  if(W.occupied(b)===10) break
  if(W.has(s,k)) W.transfer(s,1,k,true,true)
}
assert.equal(W.occupied(round(s).chests[1]),10)
assert.match(W.transfer(s,1,'knife',true),/full/)
assert.match(W.transfer(s,1,'sticks',true,true),/Stored|None/)
a.gear.push('pick')
assert.throws(()=>round(s))
a.gear.pop()
assert.match(W.discard(s,'knife'),/Discarded/)
assert.equal(round(s).knife,false)
console.log('Storage and on-site crafting passed')

