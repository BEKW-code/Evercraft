const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const W=require('../src/world.js'),ensurePrior=require('./tool-fixture.cjs')
const round=s=>W.parse(JSON.stringify(s)),clone=structuredClone
const make=(s,id)=>{ensurePrior(s,id);Object.assign(s,W.price(s,id));assert.equal(W.need(s,id),'',id);W.craft(s,id)}
const clear=s=>{for(const k of W.items)if(!(k in W.vessels))s[k]=0}
const home=W.start()
assert.match(W.need(home,'deliveryBox'),/Artisan/)
for(const id of ['shack','bench','workshop','spindle','carpenter','loom','artisan'])make(home,id)
assert.match(W.need(home,'deliveryBox'),/furnace/i)
for(const id of ['furnace','copperPick','lining','chest','campfire','pot','apiary'])make(home,id)
clear(home)
const base=round(home),bill={iron:100,parts3:50,masonry3:50,lumber:40}
assert.deepEqual(W.price(base,'deliveryBox'),bill)
const thrift=clone(base);thrift.perks.thrift=2
assert.deepEqual(W.price(thrift,'deliveryBox'),{iron:98,parts3:48,masonry3:48,lumber:38})
assert.equal(W.tradeMax(base,'meadowHoney','sticks'),0)
assert.match(W.tradeOrder(base,'meadowHoney','sticks',1),/home/)
for(const [id,n] of Object.entries(bill)){base[id]=n-1;base.chests[0][id]=1}
assert.equal(W.need(base,'deliveryBox'),'')
W.craft(base,'deliveryBox')
assert(base.deliveryBox&&Object.keys(bill).every(id=>W.stock(base,id)===0))
assert.equal(W.need(base,'deliveryBox'),'Owned')
assert.deepEqual(round(base),base)
// Rates, regional locks, invalid goods and multiple currencies; exact approved bill.
const expected=[
  [12,8,{berries:8}],[18,12,{mushrooms:8,copperOre:3}],[24,16,{cloudberries:8,ironOre:4}],
  [30,20,{wheat:10,roots:8,ironOre:4}],[36,24,{bileberries:12,copperOre:3,ironOre:4}],
  [48,32,{lungcaps:12,silverOre:5}],[60,40,{glassberries:12,goldOre:6}],
  [72,48,{gripRoots:12,wheat:15,platinumOre:7}]]
W.tradeHoneys.forEach((h,i)=>{
  const [sticks,wood,regional]=expected[i]
  assert.deepEqual(W.tradeRates[h],{sticks,wood,stones:wood,fiber:wood,...regional})
  for(const id of ['negaGrace','guardianAmulet','iron','healthPotion','parts3','purifiedHoney','meadowHoney','__proto__'])assert.equal(W.tradeRate(h,id),0)
})
assert.equal(W.tradeRate('forestHoney','goldOre'),0)
assert.equal(W.tradeRate('meadowHoney','mushrooms'),0)
assert.equal(W.tradeRate('ashHoney','glassberries'),0)
let s=round(base)
s.meadowHoney=2;s.chests[0].meadowHoney=3;s.forestHoney=2
const oldDay=s.day
assert.equal(W.tradeMax(s,'meadowHoney','sticks'),5)
assert.match(W.tradeOrder(s,'meadowHoney','sticks',3),/Ordered 36/)
assert.equal(s.meadowHoney,0);assert.equal(s.chests[0].meadowHoney,2);assert.equal(s.sticks,0)
assert.match(W.tradeOrder(s,'forestHoney','mushrooms',2),/Ordered 16/)
assert.match(W.tradeOrder(s,'meadowHoney','berries',2),/Ordered 16/)
assert.deepEqual(s.delivery,{pending:{sticks:36,mushrooms:16,berries:16},ready:{}})
const snap=JSON.stringify(s)
for(const [h,id,n] of [['meadowHoney','sticks',1],['forestHoney','goldOre',1],['bad','wood',1],['meadowHoney','wood',0],['meadowHoney','wood',-1],['meadowHoney','wood',1.5]])W.tradeOrder(s,h,id,n)
assert.equal(JSON.stringify(s),snap)
assert.match(W.tradeCollect(s,'sticks'),/No delivery/)
s=round(s);assert.equal(s.day,oldDay)
s.x=1;s.y=0;s.seen['1,0']=true;s.st=0
assert.match(W.act(s,'rest'),/Field camp/)
assert.equal(s.day,oldDay);assert.deepEqual(s.delivery.ready,{})
assert.match(W.tradeCollect(s,'sticks'),/at home/)
s.x=s.y=0
assert.match(W.act(s,'rest'),/Delivery ready/)
assert.equal(s.day,oldDay+1)
assert.deepEqual(s.delivery,{pending:{},ready:{sticks:36,mushrooms:16,berries:16}})
s=round(s);assert.match(W.tradeCollect(s,'sticks'),/Collected 36/)
assert.equal(s.sticks,36);assert(!s.delivery.ready.sticks)
assert.match(W.tradeCollect(s,'sticks'),/No delivery/)
s.meadowHoney=1;W.tradeOrder(s,'meadowHoney','berries',1)
assert.equal(s.delivery.ready.berries,16);assert.equal(s.delivery.pending.berries,8)
W.act(s,'rest');assert.equal(s.delivery.ready.berries,24)
const packed=round(s);packed.berries=0
for(const id of W.items){if(W.usedSlots(packed)>=W.slots(packed))break;if(id!=='berries'&&!(id in W.vessels))packed[id]=1}
const before=JSON.stringify(packed)
assert.match(W.tradeCollect(packed,'berries'),/Pack full/)
assert.equal(JSON.stringify(packed),before)
packed.berries=Number.MAX_SAFE_INTEGER-3;assert.match(W.tradeCollect(packed,'berries'),/Collected 3/)
assert.equal(packed.delivery.ready.berries,21);assert.equal(packed.berries,Number.MAX_SAFE_INTEGER)
s.ashHoney=1;s.delivery.ready.wood=Number.MAX_SAFE_INTEGER-1
assert.equal(W.tradeMax(s,'ashHoney','wood'),0)
assert.doesNotThrow(()=>round(s))
for(const d of [{pending:{wood:-1},ready:{}},{pending:{healthPotion:1},ready:{}},{pending:{wood:1},ready:{wood:Number.MAX_SAFE_INTEGER}},{pending:[],ready:{}},{pending:{wood:1},ready:{},extra:0}])assert.throws(()=>round({...s,delivery:d}))
assert.throws(()=>round({...s,deliveryBox:false}))
// Migration from real old schema fields: retain pooled Ash honey and per-colony ready jars.
let old=round(base);old.spikeWon=true;old=round(old);make(old,'apiarySilver');make(old,'apiaryGold')
old.ashHoney=27;old.chests[0].ashHoney=12;old.colonies[5]={queens:2,stored:9,progress:13}
delete old.tradeVersion;delete old.deliveryBox;delete old.delivery
for(const bag of [old,...old.chests])for(const h of W.negaHoneys.slice(1))delete bag[h]
let nega=round(old)
assert.equal(nega.ashHoney,27);assert.equal(nega.chests[0].ashHoney,12)
assert.equal(nega.deliveryBox,false);assert.deepEqual(nega.delivery,{pending:{},ready:{}})
assert.deepEqual(nega.colonies[5],{queens:2,stored:9,progress:13})
assert.equal(nega.rotwoodHoney,0)
W.craft(nega,'ashForestCollect');assert.equal(nega.rotwoodHoney,9);assert.equal(nega.ashHoney,27)
assert.deepEqual(round(nega),nega)
for(const h of W.negaHoneys){
  const cooking=round(nega);clear(cooking);for(const b of cooking.chests)for(const k of W.negaHoneys)b[k]=0
  cooking[h]=100;const price=W.price(cooking,'purifiedHoney')
  assert(Object.hasOwn(price,h));Object.assign(cooking,price)
  assert.equal(W.need(cooking,'purifiedHoney'),'');W.craft(cooking,'purifiedHoney')
  assert.equal(cooking.purifiedHoney,2);assert.equal(cooking[h],0)
  assert(W.toxicFoods.includes(h)&&W.mantlePaths[h])
}
// Harvest actual non-queen hives in each Nega biome; direct sting and the usual
// exposure, while World One values stay unchanged and food remains useful.
make(nega,'heatLining');make(nega,'ironAxe')
clear(nega);nega.xp=W.threshold(40);nega.stats.hp=90;nega.hp=W.health(nega);nega.st=W.cap(nega)
assert.match(W.act(nega,'portal'),/Nega/)
const zones=[[1,46],[48,93],[192,245],[96,190]]
for(let z=0;z<4;z++){
  let pos
  const [lo,hi]=zones[z]
  for(let x=lo;x<=hi&&!pos;x++)for(let y=-32;y<=32;y++){const t=W.tile(nega,x,y);if(t.hive&&t.zone===z){pos=[x,y];break}}
  assert(pos);[nega.x,nega.y]=pos;nega.seen[pos.join(',')]=true
  nega.hp=W.health(nega);nega.st=W.cap(nega)
  for(let i=0;W.strikesLeft(nega)>1;i++){assert(i<8);assert.match(W.act(nega,'gather',0,0,()=>1),/Chop/)}
  const hp=nega.hp,honey=W.negaHoneys[z],before=nega[honey]
  const sting=[45,75,150,110][z]
  assert.equal(W.hiveFor(nega,z).sting,sting)
  assert.match(W.act(nega,'gather',0,0,()=>1),new RegExp('−'+sting+' HP'))
  assert.equal(nega.hp,hp-sting-4);assert.equal(nega[honey],before+1)
  const after=nega.hp;nega.purifiedHoney=1;nega.nextMeal=0
  W.act(nega,'eat','purifiedHoney');assert(nega.hp>after)
}
assert.deepEqual(W.bees.map(b=>b.sting),[0,8,18,34])
assert.deepEqual(round(nega),nega)
// Real scene handlers at portrait and landscape sizes. Verify hitboxes and actual orders.
const source=fs.readFileSync(require.resolve('../src/game.js'),'utf8')
const state=round(base),snapshots=[]
const {Exchange}=vm.runInNewContext(source.slice(0,source.indexOf('const game=new Phaser.Game'))+';state=fixture;({Exchange})',{
  fixture:state,World:W,document:{querySelector:()=>({})},localStorage:{getItem(){},setItem(k,v){snapshots.push(v)}},Phaser:{Scene:class{}}
})
const image=new Proxy({},{get:()=>()=>image})
for(const [w,h] of [[270,430],[270,540],[480,228],[1280,800]]){
  Object.assign(state,round(base));state.meadowHoney=20
  const boxes=[],labels=[],buttons=[]
  function zone(x,y,a,b){
    assert(a>0&&b>0&&x-a/2>=0&&x+a/2<=w&&y-b/2>=0&&y+b/2<=h,JSON.stringify({w,h,x,y,a,b}))
    for(const t of boxes)assert(Math.abs(t.x-x)>=(a+t.a)/2-.01||Math.abs(t.y-y)>=(b+t.b)/2-.01,'Overlap '+JSON.stringify({w,h,x,y,a,b,t}))
    boxes.push({x,y,a,b});return image
  }
  const e=new Exchange()
  Object.assign(e,{w,h,p:h>w,add:{image:()=>image,graphics:()=>image,zone},sprite:()=>image,
    button(x,y,a,b,label,fn){buttons.push(label);return fn?zone(x,y,a,b):image},
    label(x,y,v){labels.push(v)},panel(){},backdrop(){},time:{delayedCall(){}},
    redraw(){boxes.length=labels.length=buttons.length=0;e.draw()}})
  e.create();assert(labels.includes('Clover honey'))
  e.shortcuts[1]();e.shortcuts.x();assert(buttons.includes('Order 60 for 5 jars'))
  e.shortcuts.Enter();assert.equal(state.delivery.pending.sticks,60)
  assert.equal(state.meadowHoney,15)
  assert.equal(JSON.parse(snapshots.at(-1)).delivery.pending.sticks,60)
  e.shortcuts.d();assert(labels.some(x=>String(x).includes('Ready 0 • Ordered 60')))
  W.act(state,'rest');e.redraw();e.shortcuts[1]();assert.equal(state.sticks,60)
  assert.deepEqual(state.delivery,{pending:{},ready:{}})
  e.shortcuts.o();for(let i=0;i<8;i++){e.shortcuts[']']();let c=0;while(e.shortcuts.ArrowRight){e.shortcuts.ArrowRight();if(!e.chunk)break;assert(++c<10)}}
}
console.log('Exchange rates, construction/Thrift, no free or instant goods, split stock, overnight queues, migration, regional honey cooking and stings, save validation and UI at four viewport sizes passed')
