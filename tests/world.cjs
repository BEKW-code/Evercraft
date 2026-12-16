const assert=require('node:assert/strict')
const W=require('../src/world.js')
const s=W.start()
s.seed=4321
s.hand=''
function find(k,zone=0){
  for(let y=0;y<160;y++) for(let x=0;x<160;x++){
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
s.x=143
s.y=0
while(W.tile(s,144,s.y).k==='water') s.y++
act('move',1,0)
assert.equal(s.x,143)
s.wood=2
s.fiber=5
act('lining')
act('move',1,0)
assert.equal(s.x,144)
assert.deepEqual(W.parse(JSON.stringify(s)),s)
const old={x:0,y:0,hp:100,st:100,mp:100,xp:3,seed:321,food:3,water:1,sticks:2,stones:2,turn:10,used:{'1,2':true},outfit:'BDUs',tool:'Hammer'}
assert.equal(W.parse(JSON.stringify(old)).used['1,2'],50)
for(const patch of [{version:3},{used:{bad:2}},{food:-1},{x:null},{knife:3},{skill:[]},{day:0}]){
  assert.throws(()=>W.parse(JSON.stringify({...s,...patch})))
}
console.log('World tests passed')
assert.equal(W.equip(s,'lining'),'Too cold to remove')
const prev=s.mp
act('recall')
assert(W.home(s))
assert.equal(s.mp,prev-80)
assert.equal(act('recall'),'Already home')
assert.equal(s.mp,prev-80)
s.st=W.cap(s)
s.hp=10
assert.equal(act('eat'),'Stamina full')
s.st=10
s.food=5
s.nextMeal=0
act('eat')
act('eat')
assert.equal(s.food,4)
s.nextMeal=Date.now()-1
act('eat')
assert.equal(s.food,3)
Object.assign(s,{wood:70,sticks:80,fiber:80,stones:80})
assert.match(act('workshop'),/shack/)
act('chest')
act('chest')
for(const id of ['wood','sticks','fiber']) W.transfer(s,0,id,true,true)
assert.equal(s.wood,0)
assert.match(W.transfer(s,0,'stones',true,true),/full/)
W.transfer(s,1,'stones',true,true)
assert.equal(s.stones,0)
W.transfer(s,1,'stones',false,false)
assert.equal(s.stones,1)
const beforeWood=W.stock(s,'wood')
act('bench')
assert.equal(W.stock(s,'wood'),beforeWood-3)
act('shack')
act('workshop')
act('steel')
assert(s.workshop&&s.bench&&s.shack&&s.steel)
assert.equal(s.hand,'steel')
W.equip(s,'steel')
assert.equal(s.hand,'')
for(const id of W.outfits) act(id)
W.equip(s,'BDUs')
if(!s.worn) W.equip(s,'BDUs')
assert.equal(W.cap(s),135+W.level(s)*2)
act('rest')
assert.equal(s.st,W.cap(s))
assert.deepEqual(W.parse(JSON.stringify(s)),s)
const count=Object.keys(s.seen).length
for(let i=0;i<8;i++) act('move',1,0)
assert(Object.keys(s.seen).length>count)
s.mp=79
assert.equal(act('recall'),'Need 80 mana')
assert(!W.home(s))
assert.match(W.transfer(s,0,'wood',false,true),/Return/)
const legacy={...old,version:1,used:{},skill:s.skill,day:4,knife:true,pick:true,axe:false,lining:true,fiber:2,wood:3,fullUntil:25}
const migrated=W.parse(JSON.stringify(legacy))
assert(migrated.insulated&&migrated.knife&&migrated.pick&&migrated.version===2)
for(const patch of [{chests:[{}]},{seen:{}},{wardrobe:[]},{hand:'unknown'}]) assert.throws(()=>W.parse(JSON.stringify({...s,...patch})))
console.log('Homestead tests passed')
