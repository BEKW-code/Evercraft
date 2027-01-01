const assert=require('node:assert/strict')
const W=require('./peace.cjs')
const s=W.start()
s.seed=4321
s.tool='Shovel'
function find(k,zone=0){
  for(let y=0;y<220;y++) for(let x=0;x<220;x++){
    const t=W.tile(s,x,y)
    if(t.k===k&&t.zone===zone) return {x,y}
  }
  throw Error(k)
}
const here=k=>Object.assign(s,find(k))
const act=(...args)=>W.act(s,...args)
for(let i=0;i<4;i++) assert(find('food',i))
here('stone')
act('gather')
s.turn+=1000
s.day+=100
assert.equal(W.tile(s).k,'ground')
act('gather')
assert.equal(s.stones,1)
assert.equal(W.tile(W.parse(JSON.stringify({...s,x:0,y:0})),s.x,s.y).k,'ground')
here('deposit')
assert.match(act('gather'),/pick/)
Object.assign(s,W.price(s,'pick'))
act('pick')
assert(s.pick)
assert.equal(s.sticks+s.stones+s.fiber,0)
for(let i=0;i<5;i++){
  act("gather")
  assert.equal(W.parse(JSON.stringify({...s,x:0,y:0})).mined[s.x+","+s.y],i+1)
}
assert.equal(s.stones,15)
assert.equal(W.tile(s).k,'ground')
here('tree')
s.tool='Hatchet'
act('gather')
act('gather')
assert.equal(W.tile(s).wait,14)
s.turn+=2000
assert.equal(W.tile(s).wait,14)
s.day+=14
assert.equal(W.tile(s).wait,0)
here('food')
act('gather')
assert.equal(W.tile(s).wait,4)
s.day+=4
assert.equal(W.tile(s).wait,0)
here('fiber')
act('gather')
assert.equal(W.tile(s).wait,5)
assert.equal(W.level(s),0)
s.st=1
act('eat')
const food=s.berries
act('eat')
assert.equal(s.berries,food)
s.st=0
act('rest')
assert.equal(s.st,12)
Object.assign(s,{x:0,y:0})
act('rest')
assert.equal(s.day,120)
assert.equal(s.st,W.cap(s))
const water=find('water')
s.x=water.x-1
s.y=water.y
s.st--
const before=s.flask
act('drink')
assert.equal(s.flask,before)
assert.equal(s.st,W.cap(s))
act('move',1,0)
assert.equal(s.x,water.x-1)
s.x=95
s.y=0
while(W.tile(s,96,s.y).k!=="ground") s.y++
act('move',1,0)
assert.equal(s.x,95)
s.wood=2
s.fiber=5
s.lining=s.insulated=true
act('move',1,0)
assert.equal(s.x,96)
assert.deepEqual(W.parse(JSON.stringify(s)),s)
const old={x:0,y:0,hp:100,st:100,mp:100,xp:3,seed:321,food:3,water:1,sticks:2,stones:2,turn:10,used:{'1,2':true},outfit:'BDUs',tool:'Hammer'}
assert.throws(()=>W.parse(JSON.stringify(old)))
for(const patch of [{version:3},{used:{bad:2}},{berries:-1},{x:null},{knife:3},{skill:[]},{day:0}]){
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
s.hp=W.health(s)
assert.equal(act('eat'),'HP and stamina full')
s.st=10
s.berries=5
s.nextMeal=0
act('eat')
act('eat')
assert.equal(s.berries,4)
s.nextMeal=Date.now()-1
act('eat')
assert.equal(s.berries,3)
Object.assign(s,{wood:700,sticks:800,fiber:800,stones:800})
assert.match(act('workshop'),/shack/)
act('chest')
act('chest')
for(const id of ['wood','sticks','fiber']) W.transfer(s,0,id,true,true)
assert.equal(s.wood,0)
assert.match(W.transfer(s,0,'stones',true,true),/Stored/)
W.transfer(s,0,'stones',false,true)
W.transfer(s,1,'stones',true,true)
assert.equal(s.stones,0)
W.transfer(s,1,'stones',false,false)
assert.equal(s.stones,1)
const beforeWood=W.stock(s,'wood')
act('bench')
assert.equal(W.stock(s,'wood'),beforeWood-80)
act('shack')
assert.match(act('workshop'),/Lumber/)
for(const id of ['lumber','parts','masonry','thread','cloth','cut','kindling','charcoal','brocade']) s[id]=500
act('workshop')
assert.match(act('steel'),/Artisan/)
assert.match(act('artisan'),/Loom/)
for(const id of W.upgrades) act(id)
Object.assign(s,W.price(s,'axe'));if(!s.axe)act('axe')
act('steel')
assert(s.workshop&&s.bench&&s.shack&&s.steel)
assert.equal(W.gatherTool(s,'tree'),'steel')
W.equip(s,'steel')
assert.equal(W.gatherTool(s,'tree'),'steel')
for(const id of W.outfits) act(id)
W.equip(s,'BDUs')
if(!s.worn) W.equip(s,'BDUs')
assert.equal(W.cap(s),135)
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
for(const patch of [{chests:[{}]},{seen:{}},{wardrobe:[]},{hand:'unknown'}]) assert.throws(()=>W.parse(JSON.stringify({...s,...patch})))
console.log('Homestead tests passed')
const camp=W.start()
Object.assign(camp,{berries:0,sticks:500,stones:500,fiber:500,wood:500})
const doAtHome=id=>W.act(camp,id)
assert.match(doAtHome('straw'),/shack/)
doAtHome('shack')
assert.match(doAtHome('quilt'),/first/)
for(const id of ['lumber','parts','masonry','thread','cloth','cut','kindling','charcoal','brocade']) camp[id]=500
for(const id of ['bench','workshop',...W.upgrades]) doAtHome(id)
for(const [i,id] of W.beds.entries()){
  doAtHome(id)
  assert.equal(W.bedRank(camp),i+1)
  doAtHome('rest')
  assert.equal(camp.rested,[10,25,45][i])
  assert.equal(camp.st,W.cap(camp))
}
camp.xp=W.threshold(1)
assert.equal(W.points(camp),3)
for(const id of ['hp','st','mp']) W.spend(camp,id)
assert.equal(W.points(camp),0)
assert.equal(W.health(camp),105)
W.spend(camp,'hp')
assert.equal(camp.stats.hp,1)
for(const id of [...W.decor,'rug']) doAtHome(id)
const full=JSON.stringify(camp)
assert.match(doAtHome('lamp'),/store/)
assert.equal(full,JSON.stringify(camp))
doAtHome('cottage')
assert(W.swap(camp,'shack',0,8))
assert.equal(camp.rooms.shack[8],'quilt')
assert(W.swap(camp,'workshop',2,5))
assert.equal(camp.rooms.workshop[5],'loom')
assert.deepEqual(W.parse(JSON.stringify(camp)),camp)
camp.xp=W.threshold(5)
assert.equal(W.perks(camp),1)
W.spend(camp,'thrift')
assert.equal(W.price(camp,'axe').sticks,20)
assert.equal(W.price(camp,'axe').fiber,20)
assert.equal(W.perks(camp),0)
for(const patch of [{rooms:null},{stats:{hp:20,mp:0,st:0}},{perks:{focus:2,thrift:0,harvest:0}},{rested:46},{mined:null},{loom:false},{cloth:-1}]){
  assert.throws(()=>W.parse(JSON.stringify({...camp,...patch})))
}
const learner=W.start()
learner.seed=s.seed
Object.assign(learner,find('food'))
for(let i=0;i<20;i++){W.act(learner,'gather');learner.day+=4}
assert.equal(learner.skill.food,20)
assert.equal(learner.xp,0)
assert.equal(W.level(learner),0)
assert.equal(W.level({xp:29}),0)
assert.equal(W.level({xp:30}),1)
assert.equal(W.level({xp:W.threshold(1000)}),1000)
console.log('Room and advancement tests passed')

const rich=W.start()
Object.assign(rich,{sticks:500,stones:500,wood:500,fiber:500})
for(const id of ['shack','bench']) W.act(rich,id)
assert(rich.shack&&rich.bench)
for(const id of ['workshop','spindle','carpenter','loom','artisan','steel','quilt']){
  const before=JSON.stringify(rich)
  W.act(rich,id)
  assert.equal(JSON.stringify(rich),before,id+' cannot skip refinement')
}

// A mixed harvesting route never requires opening Gear, even with empty hands.
const auto=W.start()
Object.assign(auto,{seed:s.seed,tool:'Hammer',axe:true,pick:true,knife:true})
for(const [kind,item,tool,n] of [
  ['tree','wood','axe',3],['deposit','stones','pick',3],['fiber','fiber','knife',3],
  ['stone','stones','Hammer',2],['tree','wood','steel',5],['deposit','stones','drill',5],
  ['fiber','fiber','shears',5],['food','berries','Shovel',1]
]){
  if(tool==='steel') Object.assign(auto,{steel:true,drill:true,shears:true})
  if(tool==='Shovel') auto.tool=tool
  Object.assign(auto,find(kind))
  auto.used={}
  const before=auto[item],hand=auto.hand,turn=auto.turn
  assert.equal(W.gatherTool(auto,kind),tool)
  for(let i=0;i<(kind==='tree'?2:1);i++) W.act(auto,'gather')
  assert.equal(auto[item]-before,n)
  assert.equal(auto.hand,hand)
  assert.equal(auto.turn,turn+(kind==='tree'?2:1))
}
for(const [id,[,bill]] of Object.entries(W.recipes)){
  for(const [k,n] of Object.entries(bill)) assert.equal(W.price(auto,id)[k],(['goldCleats','ironRod','magicRod'].includes(id)?1:id==='deliveryBox'||id==='beekeeperSuit'||id==='magicFlask'||id==='heatLining'||id==='guardianAmulet'||W.potions.includes(id)||id===k+'Flask'&&['iron','copper'].includes(k)?1:W.structures.includes(id)||id==='lining'&&['cloth','thread'].includes(k)?20:W.nutrition[id]?4:2)*n*(['axe','pick','knife','sickle'].includes(id)?10:W.implementsList.includes(id)&&!['cleats','goldCleats','ironRod','magicRod'].includes(id)?2:1),id)
}
console.log('Automatic tools and tier pricing passed')
assert.deepEqual(W.structures,['shack','bench','chest','workshop'])
for(const thrift of [0,1,5,10]){
  const test=W.start()
  test.perks.thrift=thrift
  for(const id of W.structures) for(const [k,n] of Object.entries(W.recipes[id][1])){
    const previous=2*Math.max(1,n-thrift)
    assert.equal(W.price(test,id)[k],10*previous)
  }
}

