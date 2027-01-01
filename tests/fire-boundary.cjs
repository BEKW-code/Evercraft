const W=require('../src/world.js'), a=require('node:assert/strict')
const fs=require('node:fs'), vm=require('node:vm')
const ensurePrior=require('./tool-fixture.cjs')
const round=s=>W.parse(JSON.stringify(s))
const copy=s=>structuredClone(s)
const bill={silver:150,gold:100,parts3:50}
const moves=(s,dx,dy)=>W.act(s,'move',dx,dy,()=>1)
const move=(s,dx=1,dy=0)=>moves(s,dx,dy)
const put=(s,x,y)=>{s.x=x;s.y=y;s.seen[x+','+y]=true}
const clear=s=>{for(const k of W.items)if(!(k in W.vessels))s[k]=0}
function make(s,id){
  ensurePrior(s,id)
  Object.assign(s,W.price(s,id));a.equal(W.need(s,id),'',id)
  W.craft(s,id)
}
const stable=t=>!['water','waterWall','fireWall','iceWall','ice','thorns','quicksand'].includes(t.k)
let base=W.start();base.seed=4321
a.equal(base.flameLimit,256);a.equal(base.heatLining,false)
a.match(W.need(base,'heatLining'),/Unlock Nega/)
for(const id of ['shack','bench','workshop','spindle','carpenter','loom','artisan','furnace','copperPick','lining','ironPick','chest'])make(base,id)
clear(base)
a.match(W.need(base,'heatLining'),/Unlock Nega/)
base.spikeWon=true;base=round(base)
make(base,'silverPick');make(base,'goldPick')
clear(base);base=round(base)
// Bill is exact, non-stackable, and consumes pack then storage.
a.deepEqual(W.price(base,'heatLining'),bill)
a.deepEqual(W.price({...base,perks:{...base.perks,thrift:100}},'heatLining'),bill)
a.match(W.need({...base,artisan:false},'heatLining'),/Artisan/)
a.match(W.need({...base,furnace:false},'heatLining'),/furnace/)
const s=copy(base)
s.silver=100;s.chests[0].silver=50;s.gold=99;s.chests[0].parts3=50
const missing=copy(s)
a.match(W.craft(s,'heatLining'),/Short 1 Gold/);a.deepEqual(s,missing)
s.gold=100;s.chests[0].gold=1
const stats=[W.health(s),W.cap(s),W.mana(s),...Object.keys(W.mantleStats).map(k=>W.mantleBonus(s,k))]
a.equal(W.need(s,'heatLining'),'');a.match(W.craft(s,'heatLining'),/lining|Level/i)
a(s.heatLining);a.equal(s.silver,0);a.equal(s.gold,0);a.equal(s.chests[0].gold,1)
a.equal(s.chests[0].silver,0);a.equal(s.chests[0].parts3,0)
a.deepEqual([W.health(s),W.cap(s),W.mana(s),...Object.keys(W.mantleStats).map(k=>W.mantleBonus(s,k))],stats)
a.equal(W.need(s,'heatLining'),'Owned');a.match(W.need(s,'heatLining',2),/Invalid batch/)
a(!W.carried(s).includes('heatLining'));a.match(W.equip(s,'heatLining'),/unavailable/i)
a.deepEqual(round(s),s)
function nega(state){const v=copy(state);a.match(W.switchWorld(v),/Nega/);v.st=W.cap(v);v.hp=W.health(v);return v}
const blocked=nega(base), ready=nega(s)
// Ash Tundra's gold supply remains reachable; no circular heat-gate dependency.
a.equal(W.tile(blocked,190,0).zone,3)
let ashGold=false
for(let x=100;x<188&&!ashGold;x++)for(let y=-40;y<=40;y++)if(W.tile(blocked,x,y).k==='goldOre'){ashGold=true;break}
a(ashGold)
// Shatter Wall still requires gold; heat is checked on the next regional entry.
let y=0
while(y<190&&(!stable(W.tile(blocked,190,y))||!stable(W.tile(blocked,192,y))))y++
a(y<190)
put(blocked,190,y)
a.match(move(blocked),/Shatter Wall breached/)
a.equal(blocked.x,190);a(blocked.cleared['191,'+y])
a.equal(move(blocked),'');a.equal(blocked.x,191)
const before=copy(blocked)
a.match(move(blocked),/Too hot.*heat-resistant lining/);a.deepEqual(blocked,before)
put(ready,190,y);a.match(move(ready),/Shatter Wall breached/);move(ready)
a.equal(move(ready),'');a.equal(ready.x,192);a.equal(W.tile(ready).biome,'Howling Barrens')
a.deepEqual(round(ready),ready)
const noGold=nega(base);noGold.goldPick=false;noGold.silverPick=true;put(noGold,190,y)
a.match(move(noGold),/Need gold pick/);a.equal(noGold.x,190)
// All four cardinal edges, corner cells, and beyond-the-wall coordinates.
for(const [x,y,dx,dy] of [[255,0,1,0],[-255,0,-1,0],[0,255,0,1],[0,-255,0,-1],[255,255,1,0]]){
  const v=nega(s);put(v,x,y)
  a.equal(W.tile(v,x+dx,y+dy).k,'fireWall')
  const snapshot=copy(v)
  a.match(moves(v,dx,dy),/Wall of Flame/);a.deepEqual(v,snapshot)
}
a.equal(W.tile(ready,300,300).k,'fireWall')
a.equal(W.tile(base,256,0).k,'waterWall');a.equal(W.tile(base,400,1).k,'waterWall')
a.notEqual(W.tile(ready,255,0).k,'fireWall')
// Waygates cannot bypass the heat prerequisite or be placed on the boundary.
let gateX=193;while(!stable(W.tile(blocked,gateX,0)))gateX++
let nearX=189;while(!stable(W.tile(blocked,nearX,0)))nearX--
put(blocked,nearX,0);blocked.seen[gateX+',0']=true
blocked.gates=[{x:nearX,y:0,name:'Ash'},{x:gateX,y:0,name:'Barrens'}]
const gateBefore=copy(blocked)
a.match(W.waygate(blocked,1),/Too hot/);a.deepEqual(blocked,gateBefore)
put(ready,nearX,0);ready.seen[gateX+',0']=true;ready.gates=copy(blocked.gates)
a.match(W.waygate(ready,1),/Arrived/);a.equal(ready.x,gateX)
put(ready,256,0);a.match(W.waygate(ready,'Outside'),/stable land/)
ready.gates.push({x:256,y:0,name:'Outside'});a.throws(()=>round(ready))
// Old expedition far beyond the default wall: preserve known coordinates,
// active resource/battle, inventories and turn. Grandfather this expedition only.
const legacy=nega(base);legacy.flameLimit=400
let far=290;while(W.tile(legacy,far,0).k!=='stone')far++
put(legacy,far,0);legacy.seen[(far+5)+',0']=true
a.match(W.act(legacy,'gather',0,0,()=>0),/Mimic/)
const fight=legacy.fight;delete legacy.heatLining;delete legacy.flameLimit
const migrated=round(legacy)
a.equal(migrated.flameLimit,far+6);a.equal(migrated.heatLining,false);a.equal(migrated.heatExpedition,true)
a.equal(migrated.x,far);a.equal(migrated.fight,fight);a.equal(migrated.turn,legacy.turn)
a.deepEqual(round(migrated),migrated)
a.match(W.act(migrated,'recall'),/Home/);a(!migrated.heatExpedition);a.equal(migrated.world,1)
a.equal(migrated.flameLimit,far+6);a.deepEqual(round(migrated),migrated)
W.switchWorld(migrated);put(migrated,191,y);migrated.cleared['191,'+y]=true
a.match(move(migrated),/Too hot/)
const inactive=copy(base);inactive.otherWorld={seen:{'0,0':true,'310,0':true},used:{},mined:{},cleared:{},oldTiles:{},spikeCycle:0}
delete inactive.heatLining;delete inactive.flameLimit
a.equal(round(inactive).flameLimit,311)
const oldHome=W.start();delete oldHome.heatLining;delete oldHome.flameLimit
a.equal(round(oldHome).flameLimit,256);a.equal(round(oldHome).heatLining,false)
a.throws(()=>round({...base,heatLining:'yes'}));a.throws(()=>round({...base,heatLining:true,spikeWon:undefined,mantle:undefined}))
a.throws(()=>round({...base,flameLimit:255}))
// Real UI routing, standalone art and offline manifest.
const code=fs.readFileSync(require.resolve('../src/game.js'),'utf8')
const {gearImage,sections,Field,setFixture}=vm.runInNewContext(code.slice(0,code.indexOf('const game=new Phaser.Game'))+';({gearImage,sections,Field,setFixture:s=>{state=s}})',{
  document:{querySelector:()=>({}),addEventListener(){}},window:{addEventListener(){},matchMedia:()=>({matches:true})},localStorage:{getItem:()=>null},World:W,Phaser:{Scene:class{}}})
const scene={add:{image:(x,y,key,frame)=>({setDisplaySize:()=>[key,frame]})}}
a.deepEqual(gearImage(scene,'heatLining',0,0,48),['heatLining',undefined])
a(sections.find(x=>x[0]==='Gear')[1].includes('heatLining'))
for(const name of ['fireWall','heatLining']){
  a(fs.existsSync(require('node:path').join(__dirname,'../assets/'+name+'.webp')))
  a(fs.readFileSync(require.resolve('../sw.js'),'utf8').includes('assets/'+name+'.webp'))
}
// Run the real Field draw, capturing the wall texture at gameplay sizes.
const sprite=new Proxy({x:0,y:0},{get:(o,k)=>k in o?o[k]:(...args)=>sprite})
for(const [w,h] of [[270,430],[480,228],[1280,800]])for(const [world,texture] of [[1,'surf'],[2,'fireWall']]){
  for(const [x,y] of [[255,0],[-255,0],[0,255],[0,-255]]){
    const v=world===2?nega(s):copy(base);put(v,x,y);setFixture(v)
    const used=[],field=new Field()
    const images=(x,y,key,frame)=>{used.push(key);return sprite}
    Object.assign(field,{w,h,p:h>w,add:new Proxy({image:images},{get:(o,k)=>o[k]||(()=>sprite)}),
      label(){return sprite},panel(){},button(){},backdrop(){return sprite},pond(){},obstacle(){},
      tweens:{add(){},addCounter(){}},motes:[],message:''})
    field.draw()
    a(used.includes(texture),world+' '+w+'x'+h+' '+x+','+y)
    a(!used.includes(texture==='surf'?'fireWall':'surf'))
  }
}
console.log('Fire boundary: four-sided wall, corner, gold pick and heat gate, exact split-chest bill, no stat bonus, Waygate, old active/inactive exploration, save migration, Gear icon/cache passed.')
