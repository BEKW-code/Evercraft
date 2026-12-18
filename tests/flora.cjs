const W=require('../src/world.js'),assert=require('node:assert/strict')
const s=W.start(),reload=v=>W.parse(JSON.stringify(v))
s.seed=4321
Object.assign(s,W.price(s,'chest'))
W.act(s,'chest')
delete s.floraVersion
for(const bag of [s,...s.chests]) for(const k of W.rarePlants) delete bag[k]
const fresh=reload(s)
assert.equal(fresh.chests[0].frostBloom,0)
assert.throws(()=>reload({...fresh,glowCap:-1}))
const found=[]
for(let x=-320;x<=320;x++) for(let y=-320;y<=320;y++){
  const t=W.tile(fresh,x,y)
  if(!W.rarePlants.includes(t.k)) continue
  assert.equal(t.zone,({unicornGrace:0,glowCap:1,galeFeather:2,frostBloom:3})[t.k])
  for(const p of found) assert(Math.max(Math.abs(x-p.x),Math.abs(y-p.y))>=15)
  found.push({x,y,k:t.k})
}
for(const id of W.rarePlants){
  const sites=found.filter(p=>p.k===id)
  if(id==="unicornGrace") assert.equal(sites.length,1)
  console.log(id,sites.length)
  assert(sites.length>0&&sites.length<100)
  const {x,y}=sites[0],v=reload(fresh)
  Object.assign(v,{x,y,lining:true,insulated:true})
  v.seen[x+','+y]=true
  assert.equal(W.tile(reload(v)).k,id)
  const packed=reload(v)
  for(const k of W.items) if(!W.rarePlants.includes(k)&&!(k in W.vessels)&&W.usedSlots(packed)<W.slots(packed)) packed[k]=1
  assert.equal(W.usedSlots(packed),W.slots(packed))
  const before=JSON.stringify(packed)
  W.act(packed,'gather')
  assert.equal(JSON.stringify(packed),before)
  W.act(v,'gather',0,0,()=>assert.fail('No random drop'))
  if(['unicornGrace','galeFeather'].includes(id)){
    const pos=x+','+y
    assert.equal(v.fight,id==='unicornGrace'?10000:1800)
    assert.equal(v[id],0)
    assert.throws(()=>reload({...v,fight:v.fight+1}))
    const lost=reload(v)
    lost.hp=1
    W.act(lost,'attack')
    assert(W.home(lost)&&reload(lost).undefeated[pos])
    assert.equal(W.tile(lost,x,y).wait,0)
    const retreat=reload(v)
    retreat.mp=80
    W.act(retreat,'recall')
    assert(W.home(retreat)&&reload(retreat).undefeated[pos])
    v.xp=W.threshold(100)
    v.stats.hp=280
    v.hp=W.health(v)-1
    v.berryBread=1
    const base=W.opponent(v).attack
    W.act(v,'eat')
    assert.equal(W.opponent(reload(v)).attack,base*2)
    for(let i=0;i<12&&v.fight;i++) W.act(v,'attack')
    assert(!v.fight&&!v.undefeated)
    assert.equal(!!v.spikeWon,id==='unicornGrace')
  }
  assert.equal(v[id],1)
  const delay=W.tile(reload(v)).wait
  if(['unicornGrace','galeFeather'].includes(id)) assert(delay>=30&&delay<=50)
  else assert.equal(delay,30)
  v.day+=delay-1
  assert.equal(W.tile(v).wait,1)
  v.x=v.y=0
  W.act(v,"rest")
  if(id==="unicornGrace") assert.notEqual(W.tile(reload(v),x,y).k,id)
  assert.equal(W.tile(v).wait,0)
  v.x=v.y=0
  W.transfer(v,0,id,true,true)
  assert.equal(reload(v).chests[0][id],1)
}
// Simulate independent worlds without altering the live random stream.
let adjacent=false
const sites=new Set()
for(let seed=1;seed<=30000&&!adjacent;seed++){
  const world={...fresh,seed}
  for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1]]){
    if(W.tile(world,x,y).k==='unicornGrace') adjacent=true
  }
  if(seed<=10){
    for(let x=-46;x<=46;x++) for(let y=-46;y<=46;y++)
      if(W.tile(world,x,y).k==='unicornGrace') sites.add(x+','+y)
  }
}
assert(adjacent&&sites.size>1)
