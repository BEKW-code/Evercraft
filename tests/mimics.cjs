const W=require('../src/world.js'),assert=require('node:assert/strict')
function locate(k,z=0){
  const s=W.start()
  s.seed=4321
  if(W.guardians[k]){
    const start=({unicornGrace:-46,glowCap:48,frostBloom:96,galeFeather:192})[k]
    for(let x=start;x<start+(k==='unicornGrace'?93:64);x++) for(let y=-46;y<160;y++)
      if(W.tile(s,x,y).k===k){s.seen[x+','+y]=true;return Object.assign(s,{x,y})}
    throw Error(k)
  }
  for(let x=z===2?192:z*48;x<(z===2?240:(z+1)*48);x++) for(let y=0;y<48;y++){
    if(W.tile(s,x,y).k===k){s.seen[x+','+y]=true;return Object.assign(s,{x,y})}
  }
  throw Error(k)
}
const roll=(s,r=0)=>W.act(s,'gather',0,0,()=>r)
const round=s=>W.parse(JSON.stringify(s))
const base=locate('stick')
let count=0
for(let i=0;i<10000;i++){
  const s=structuredClone(base)
  roll(s,i/10000)
  if(s.fight) count++
}
assert.equal(count,125)
assert(roll(structuredClone(base),.012499).includes("Mimic"))
assert(!roll(structuredClone(base),.0125).includes('Mimic'))
const tree=locate('tree')
tree.tool='Hammer'
assert.match(roll(tree),/axe/)
assert(!tree.fight)
tree.tool='Hatchet'
assert.match(roll(tree),/Ent/)
assert.equal(tree.wood,0)
W.act(tree,'attack')
assert.equal(round(tree).fight,14)
assert.throws(()=>round({...tree,fight:1000}))
assert.equal(W.act(tree,'move',1,0),'Fight, eat or recall')
const before=tree.hp
while(tree.fight) W.act(tree,'attack')
assert.equal(tree.hp,before-2*W.opponent(tree).damage)
assert.equal(tree.wood,0)
assert.equal(tree.skill.wood,0)
assert.equal(tree.turn,4)
assert.equal(W.strikesLeft(round(tree)),1)
roll(tree,1)
assert.equal(tree.wood,3)
assert.equal(tree.skill.wood,1)
assert.equal(W.tile(round(tree)).wait,14)
const sad=structuredClone(base)
roll(sad)
sad.hp=1
const bag=W.carried(sad)
W.act(sad,'attack')
assert(W.home(round(sad))&&!sad.fight&&sad.hp===1)
assert.deepEqual(W.carried(sad),bag)
const hungry=structuredClone(base)
roll(hungry)
hungry.hp=30
hungry.bread=1
W.act(hungry,'eat')
assert.equal(hungry.hp,60-W.opponent(hungry).damage)
assert.equal(hungry.bread,0)
W.act(hungry,'eat')
assert.equal(hungry.hp,60-W.opponent(hungry).damage)
hungry.mp=79
W.act(hungry,'recall')
assert(hungry.fight)
hungry.mp=80
W.act(hungry,'recall')
assert(W.home(hungry)&&!hungry.fight&&!hungry.mp)
let last=0
for(let z=0;z<4;z++){
  const s=locate('tree',z)
  const d=W.opponent(s).damage
  assert(d>last)
  last=d
  s.insulated=true
  const hit=5+z*5+Math.floor(Math.max(s.x,s.y)/12)
  assert.equal(W.opponent(s).damage,Math.round(1.35*Math.max(1,hit-W.opponent(s).defense)))
  s.ironAxe=true
  assert.equal(W.opponent(s).attack,20)
  s.chests.push({gear:['ironAxe']})
  assert.equal(W.opponent(s).attack,5)
}
const src=require('node:fs').readFileSync(require.resolve('../src/game.js'),'utf8')
const image=new Proxy({x:20,y:80},{get:(o,k)=>o[k]??(()=>image)})
for(const k of [...Object.keys(W.drops),...W.rarePlants]){
  const s=locate(k,({wheat:2,copperOre:1,ironOre:3})[k])
  Object.assign(s,{axe:true,copperPick:true,copperSickle:true,insulated:true})
  assert.match(roll(s),/Mimic|Spike|Gale Talon|Mycelial Monarch|Winter Widow/)
  const Battle=require('node:vm').runInNewContext(src.slice(0,src.indexOf('const game=new Phaser.Game'))+';state=fixture;Battle',
    {fixture:s,World:W,document:{querySelector:()=>({})},localStorage:{getItem(){},setItem(){}},Phaser:{Scene:class{}},window:{matchMedia:()=>({matches:false})}})
  for(const [w,h] of [[270,540],[480,228],[1280,800]]){
    const b=new Battle(),tweens=[]
    Object.assign(b,{w,h,add:image,backdrop(){},panel(){},label(){},button(x,y,a,d){assert(x>=a/2&&x+a/2<=w&&y+d/2<=h)},
      tweens:{killAll(){},add(t){tweens.push(t)}},redraw(){this.draw()},time:{delayedCall(){}}})
    b.create()
    assert(tweens.length>=(W.opponent(s).boss?2:4))
    if(w===1280){
      b.keypress('e')
      assert(tweens.some(t=>t.delay===260))
    }
  }
}
console.log('Mimic rolls, combat, saves and scene handlers passed')
