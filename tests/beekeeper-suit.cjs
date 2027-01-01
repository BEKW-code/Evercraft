const W=require('../src/world.js'),a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),prior=require('./tool-fixture.cjs')
const round=s=>W.parse(JSON.stringify(s)),copy=s=>structuredClone(s)
const id='beekeeperSuit',bill={thread:2500,brocade:500,silver:250,gold:150,platinum:100,parts3:50}
function build(s,key){
  prior(s,key);Object.assign(s,W.price(s,key));a.equal(W.need(s,key),'',key);W.craft(s,key)
}
const clear=s=>{for(const k of W.items)if(!(k in W.vessels))s[k]=0}
let base=W.start();base.seed=4321;base.tool='Hatchet'
a.equal(base[id],false);a.match(W.need(base,id),/Unlock Nega/)
for(const k of ['shack','bench','workshop','spindle','carpenter','loom','artisan','furnace','copperPick','lining','ironPick','ironAxe','chest'])build(base,k)
clear(base);a.match(W.need(base,id),/Unlock Nega/)
base.spikeWon=true;base=round(base);build(base,'heatLining');clear(base)
base.xp=W.threshold(40);base.stats.hp=90;base.hp=W.health(base)
base=round(base)
a.deepEqual(W.price(base,id),bill)
a.deepEqual(W.price({...base,perks:{...base.perks,thrift:3}},id),Object.fromEntries(Object.entries(bill).map(([k,n])=>[k,n-3])))
a.match(W.need({...base,artisan:false},id),/Artisan/i)
a.match(W.need({...base,furnace:false},id),/furnace/i)
const absent=copy(base);delete absent[id]
a.deepEqual(round(absent),base)
a.throws(()=>round({...base,[id]:'yes'}))
a.throws(()=>round({...W.start(),[id]:true}))
let s=round(base)
for(const [k,n] of Object.entries(bill)){s[k]=Math.floor(n/2);s.chests[0][k]=n-s[k]}
s.chests[0].brocade--
const short=copy(s);a.match(W.craft(s,id),/Short 1/);a.deepEqual(s,short)
s.chests[0].brocade++
const health=W.health(s),cap=W.cap(s),slots=W.slots(s),stats=copy(s.mantle),turn=s.turn
a.equal(W.need(s,id), '')
a.match(W.craft(s,id),/Beekeeper|Level/)
a(s[id]);a.equal(s.turn,turn+1)
for(const k of Object.keys(bill))a.equal(W.stock(s,k),0,k)
a.deepEqual(s.mantle,stats);a.equal(W.health(s),health);a.equal(W.cap(s),cap);a.equal(W.slots(s),slots)
a(!W.carried(s).includes(id));a(!W.items.includes(id))
const installed=copy(s);a.equal(W.craft(s,id),'Owned');a.deepEqual(s,installed);a.equal(W.craft(s,id,2),'Invalid batch')
s=round(s);a.deepEqual(round(s),s)
W.switchWorld(s);a(s[id]);a.match(W.need(s,id),/Return/);W.switchWorld(s);a(s[id])
function locate(s,z){
  const [lo,hi]=[[-46,46],[48,93],[192,245],[96,190]][z]
  for(let x=lo;x<=hi;x++)for(let y=-46;y<=46;y++){
    const t=W.tile(s,x,y)
    if(t.zone===z&&t.k==='tree'&&t.hive&&!t.wait){
      s.x=x;s.y=y;s.seen[x+','+y]=true;return
    }
  }
  a.fail('No hive '+z)
}
function last(s){
  s.st=W.cap(s);s.hp=W.health(s)
  while(W.strikesLeft(s)>1)a.match(W.act(s,'gather',0,0,()=>1),/^Chop/)
  s.hp=W.health(s)
}
for(const world of [1,2])for(let z=0;z<4;z++){
  const old=round(base)
  if(world===2)W.switchWorld(old)
  locate(old,z);last(old)
  const suited=round({...old,[id]:true}),naked=round(old),hp=old.hp
  const raw=(world===1?[0,8,18,34]:[45,75,150,110])[z]
  a.equal(W.hiveFor(naked,z).sting,raw)
  a.equal(W.hiveFor(suited,z).sting,0);a(W.hiveFor(suited,z).protected)
  const honey=(world===2?W.negaHoneys:W.honeys)[z]
  a.match(W.act(naked,'gather',0,0,()=>1),/\+1/)
  a.match(W.act(suited,'gather',0,0,()=>1),/Suit protected/)
  a.equal(hp-naked.hp,raw+(world===2?4:0))
  a.equal(hp-suited.hp,world===2?4:0)
  a.equal(naked[honey],suited[honey]);a.equal(suited[honey],1)
  a.equal(naked.wood,suited.wood);a.equal(naked.sticks,suited.sticks);a.equal(naked.turn,suited.turn)
  a.deepEqual(naked.colonies,suited.colonies);a.deepEqual(round(suited),suited)
  // Same rare queen roll, same foe stats, same retaliation, same loot and colony.
  const q1=round(old),q2=round({...old,[id]:true})
  for(const q of [q1,q2]){
    let rolls=0
    a.match(W.act(q,'gather',0,0,()=>rolls++===0?1:.029),/Queen/)
    a.equal(rolls,2);a(q.queenFight);a.deepEqual(round(q),q)
  }
  a.deepEqual(W.opponent(q1),W.opponent(q2))
  a.equal(W.act(q1,'attack'),W.act(q2,'attack'))
  a.equal(q1.hp,q2.hp);a.equal(q1.fight,q2.fight)
  if(q1.fight){
    for(const q of [q1,q2]){q.mantle.iron=100;q.mantle.sticks=70;q.hp=W.health(q)}
    for(let i=0;q1.fight&&i<500;i++){
      a.equal(W.act(q1,'attack'),W.act(q2,'attack'));a.equal(q1.hp,q2.hp);a.equal(q1.fight,q2.fight)
    }
    a(!q1.fight&&!q2.fight)
  }
  a.equal(q2.colonies[(world-1)*4+z].queens,1);a.deepEqual(q1.colonies,q2.colonies)
  a.equal(q1[honey],q2[honey])
  // Mimics remain separate, with exactly identical attacks.
  const m1=round(old),m2=round({...old,[id]:true})
  for(const m of [m1,m2])a.match(W.act(m,'gather',0,0,()=>0),/Ent/)
  a.deepEqual(W.opponent(m1),W.opponent(m2))
  a.equal(W.act(m1,'attack'),W.act(m2,'attack'));a.equal(m1.hp,m2.hp)
}
console.log('Exact split-chest bill, Thrift, gates, atomicity, permanent save migration, eight hive species, Nega exposure, mimic and queen combat equality passed')
// Real UI routing: six ingredient slots stay inside their card, and suit state
// appears in the Mantle status. Check compact mobile and desktop viewports.
const source=fs.readFileSync(require.resolve('../src/game.js'),'utf8'),live={}
const {Craft,Mantle,Field,gearImage,sections,setFixture}=vm.runInNewContext(source.slice(0,source.indexOf('const game=new Phaser.Game'))+';({Craft,Mantle,Field,gearImage,sections,setFixture:s=>{state=s}})',{
  document:{querySelector:()=>live},window:{matchMedia:()=>({matches:true})},localStorage:{getItem:()=>null,setItem(){}},World:W,Phaser:{Scene:class{}}
})
a(sections.find(x=>x[0]==='Gear')[1].includes(id))
a(fs.existsSync(require('node:path').join(__dirname,'../assets/beekeeperSuit.webp')))
a(fs.readFileSync(require.resolve('../sw.js'),'utf8').includes('assets/beekeeperSuit.webp'))
a(source.includes("'heatLining','beekeeperSuit','healthPotion'"))
a.deepEqual(gearImage({add:{image:(x,y,key,frame)=>({setDisplaySize:()=>[key,frame]})}},id,0,0,48),[id,undefined])
const sprite=new Proxy({x:0,y:0},{get:(o,k)=>k in o?o[k]:(...args)=>sprite})
function ui(Type,w,h){
  const c=new Type(),labels=[],panels=[],images=[],buttons=[]
  Object.assign(c,{w,h,p:h>w,add:new Proxy({image:(x,y,key)=>{images.push({x,y,key});return sprite}},{get:(o,k)=>o[k]||(()=>sprite)}),
    label(x,y,text){labels.push({x,y,text:String(text)});return sprite},panel(x,y,w,h){panels.push({x,y,w,h})},button(x,y,w,h,text){buttons.push(text)},
    backdrop(){return sprite},time:{now:0,delayedCall(){}},tweens:{add(){},addCounter(){}},redraw(){labels.length=panels.length=images.length=buttons.length=0;this.draw()},pond(){},obstacle(){},motes:[],message:''})
  return {c,labels,panels,images,buttons}
}
for(const [w,h] of [[270,430],[480,228],[1280,800]]){
  setFixture(base)
  const {c,labels,panels,images}=ui(Craft,w,h);c.create();c.shortcuts.g()
  for(let k=0;!images.some(i=>i.key===id)&&k<12;k++)c.shortcuts.ArrowRight()
  const icon=images.find(i=>i.key===id);a(icon)
  const card=panels.filter(p=>Math.abs(icon.x-p.x)<p.w/2&&Math.abs(icon.y-p.y)<p.h/2&&labels.some(l=>l.text.startsWith('Beekeeper')&&Math.abs(l.y-p.y)<p.h/2&&Math.abs(l.x-p.x)<p.w/2)).sort((a,b)=>a.w*a.h-b.w*b.h)[0]
  a(card)
  const costLabels=labels.filter(l=>Object.values(bill).some(n=>l.text==='0/'+n)&&Math.abs(l.y-card.y)<card.h/2&&Math.abs(l.x-card.x)<card.w/2)
  a.equal(costLabels.length,6);a.equal(new Set(costLabels.map(l=>l.y)).size,3)
  const owned=round({...base,[id]:true});setFixture(owned)
  const m=ui(Mantle,w,h);m.c.create();a(m.labels.some(l=>l.text.includes('Bee suit ✓')))
  const v=round(owned);W.switchWorld(v);locate(v,3);last(v);setFixture(v)
  const f=ui(Field,w,h);f.c.draw()
  a(f.labels.some(l=>l.text.includes('Suit protected')));a(f.buttons.includes('Chop + honey'));a(!f.buttons.some(t=>t.includes('Chop −')))
}
console.log('Actual Gear/Mantle/Field handlers: six visible bill amounts, suit art, installed status, safe hive controls at three viewport sizes passed')
