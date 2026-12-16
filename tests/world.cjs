const assert=require('node:assert/strict')
const W=require('../src/world.js')
const s=W.start()
s.seed=4321
function find(k,zone=0){
  for(let y=0;y<60;y++) for(let x=0;x<60;x++){
    const t=W.tile(s,x,y)
    if(t.k===k&&t.zone===zone) return {x,y}
  }
  throw Error(k)
}
const here=k=>Object.assign(s,find(k))
const act=(...args)=>W.act(s,...args)
for(let i=0;i<4;i++) assert(find('food',i))
here('stick')
act('gather')
act('gather')
assert.equal(s.sticks,1)
s.turn+=40
act('gather')
assert.equal(s.sticks,2)
here('stone')
for(let i=0;i<4;i++){act('gather');s.turn+=80}
act('pick')
assert(!s.pick)
here('fiber')
act('gather')
act('pick')
assert(s.pick)
assert.equal(s.sticks+s.stones+s.fiber,0)
here('stone')
act('gather')
assert.equal(s.stones,3)
s.turn+=80
act('gather')
assert.equal(s.stones,7)
s.turn+=80
act('gather')
assert.equal(W.level(s),1)
s.st=1
act('eat')
const food=s.food
act('eat')
assert.equal(s.food,food)
s.st=0
act('rest')
assert.equal(s.st,12)
Object.assign(s,{x:0,y:0})
act('rest')
assert.equal(s.day,2)
assert.equal(s.st,W.cap(s))
const water=find('water')
s.x=water.x-1
s.y=water.y
s.st--
const before=s.water
act('drink')
assert.equal(s.water,before)
assert.equal(s.st,W.cap(s))
act('move',1,0)
assert.equal(s.x,water.x-1)
s.x=35
s.y=0
while(W.tile(s,36,s.y).k==='water') s.y++
act('move',1,0)
assert.equal(s.x,35)
s.wood=2
s.fiber=5
act('lining')
act('move',1,0)
assert.equal(s.x,36)
assert.deepEqual(W.parse(JSON.stringify(s)),s)
const old={x:0,y:0,hp:100,st:100,mp:100,xp:3,seed:321,food:3,water:1,sticks:2,stones:2,turn:10,used:{'1,2':true},outfit:'BDUs',tool:'Hammer'}
assert.equal(W.parse(JSON.stringify(old)).used['1,2'],50)
for(const patch of [{version:2},{used:{bad:2}},{food:-1},{x:null},{knife:3},{skill:[]},{day:0}]){
  assert.throws(()=>W.parse(JSON.stringify({...s,...patch})))
}
console.log('World tests passed')
