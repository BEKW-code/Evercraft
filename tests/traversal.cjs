const ensurePrior=require('./tool-fixture.cjs')
const W=require('../src/world.js'),assert=require('node:assert/strict')
const reload=s=>W.parse(JSON.stringify(s))
let s=W.start()
s.seed=4321
const move=()=>W.act(s,'move',1,0,()=>1)
function at(x,y=0){
  s.x=x;s.y=y;s.seen[x+','+y]=true
}
function make(id){
  at(0)
  ensurePrior(s,id)
  Object.assign(s,W.price(s,id))
  assert.equal(W.need(s,id),'')
  W.craft(s,id)
  s=reload(s)
}
for(const [r,k] of [[47,'thorns'],[94,'thorns'],[95,'quicksand'],[191,'iceWall']]){
  for(let i=-r;i<=r;i++) for(const [x,y] of [[i,r],[i,-r],[r,i],[-r,i]])
    assert.equal(W.tile(s,x,y).k,k)
}
for(const [x,land] of [[0,'Meadow'],[48,'Forest'],[96,'Tundra'],[192,'Windlands']])
  assert.equal(W.tile(s,x,0).biome,land)
assert.deepEqual(W.price(s,'lining'),{cloth:60,thread:40,copper:6,parts2:4})
for(const id of ['shack','bench','workshop','spindle','carpenter','loom','artisan','furnace','copperPick','copperSickle','copperShovel']) make(id)
W.equip(s,'copperShovel')
at(93)
s.stones=3
assert.match(move(),/Cut/)
assert.equal(move(),'')
assert.match(move(),/Filled/)
assert.equal(move(),'')
assert.match(move(),/cold/)
make('lining')
at(95)
assert.equal(move(),'')
assert.equal(W.tile(s).zone,3)
at(190)
assert.match(move(),/iron pick/)
make('ironPick')
at(190)
assert.match(move(),/breached/)
s=reload(s)
assert.equal(move(),'')
assert.equal(move(),'')
assert.equal(W.tile(s).biome,'Windlands')
at(114,2)
assert.match(move(),/10 HP/)
assert.equal(s.hp,90)
s.hp=1
assert.match(move(),/Home/)
assert(W.home(s)&&s.hp===1)
make('ironSickle')
at(114,2)
const thread=s.thread
assert.match(move(),/Cut/)
assert.equal(s.thread,thread+2)
assert.equal(W.tile(reload(s),115,2).k!=='thorns',true)
let start
for(let x=115;x<180;x+=16) for(let y=5;y<90;y+=16)
  if(W.tile(s,x+1,y).k==='ice'&&W.tile(s,x,y).k==='ground') start=[x,y]
assert(start)
at(...start)
assert.match(move(),/Slid/)
assert.equal(s.x,start[0]+8)
make('cleats')
at(...start)
assert.equal(move(),'')
assert.equal(s.x,start[0]+1)
assert.equal(W.tile(reload(s)).k,'ice')
const old={...s,terrainVersion:1,insulated:false}
delete old.cleats
assert(W.home(reload(old)))
assert.throws(()=>reload({...s,cleats:2}))
assert.throws(()=>reload({...s,terrainVersion:3}))
assert.equal(W.title('cloudberries'),'Snowberries')
console.log('Borders, winter damage, iron tools, save migration and traction passed')

for(const [item,lo,hi] of [['copperOre',48,94],['ironOre',96,190]]){
  let found=false
  for(let x=lo;x<hi&&!found;x++) for(let y=0;y<48;y++){
    if(W.tile(s,x,y).k!==item) continue
    at(x,y)
    found=true
    break
  }
  assert(found)
  s.hp=100
  s.stones=s[item]=0
  const packed=reload(s)
  for(const id of W.items){
    if(W.usedSlots(packed)>=W.slots(packed)-1) break
    if(id!==item&&id!=='stones'&&!(id in W.vessels)) packed[id]=1
  }
  const before=structuredClone(packed)
  assert.match(W.act(packed,'gather',0,0,()=>0),/room for ore/)
  assert.deepEqual(packed,before)
  assert.match(W.act(s,'gather',0,0,()=>0),/Mimic/)
  assert(!s.stones&&!s[item])
  s=reload(s)
  while(s.fight) W.act(s,'attack')
  assert.equal(s.stones,1)
  assert(s[item]>0)
}
console.log('Full packs and two-stack mimic rewards passed')

const previous=W.start()
previous.terrainVersion=1
delete previous.cleats
previous.highlandHoney=7
previous.cloudberries=11
assert.deepEqual(W.honeys,['meadowHoney','forestHoney','highlandHoney','tundraHoney'])
const migrated=reload(previous)
assert.equal(migrated.highlandHoney,7)
assert.equal(migrated.cloudberries,11)
assert.equal(migrated.terrainVersion,2)
assert.equal(migrated.cleats,false)

