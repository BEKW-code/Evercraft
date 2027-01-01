// Run the real scene handlers with drawing primitives stubbed out.
const W=require('../src/world.js'), assert=require('node:assert/strict')
const source=require('node:fs').readFileSync(require.resolve('../src/game.js'),'utf8')
const s=W.start()
const {Craft,Bag,Interior,sections}=require('node:vm').runInNewContext(
  source.slice(0,source.indexOf('const game=new Phaser.Game'))+';state=fixture;({Craft,Bag,Interior,sections})',
  {fixture:s,World:W,document:{querySelector:()=>({})},localStorage:{getItem(){},setItem(){}},Phaser:{Scene:class{}}})
const image=new Proxy({},{get:()=>()=>image})
for(const [w,h] of [[270,540],[480,228],[1280,800]]){
  const boxes=[]
  function zone(x,y,a,b){
    assert(a>0&&b>0&&x-a/2>=0&&x+a/2<=w&&y-b/2>=0&&y+b/2<=h)
    for(const t of boxes) assert(Math.abs(t.x-x)>=(a+t.a)/2-.01||Math.abs(t.y-y)>=(b+t.b)/2-.01,'overlap')
    boxes.push({x,y,a,b})
    return image
  }
  function scene(Type){
    const o=new Type()
    Object.assign(o,{w,h,p:h>w,add:{image:()=>image,graphics:()=>image,zone},button:zone,
      panel(){},label(){},backdrop(){},time:{delayedCall(){}},redraw(){boxes.length=0;o.draw()}})
    o.create()
    return o
  }
  Object.assign(s,{sticks:89,kindling:0,flask:0})
  const bag=scene(Bag)
  assert(bag.list.includes('flask')&&!bag.list.includes('kindling'))
  const c=scene(Craft)
  for(let i=0;i<sections.length;i++){
    assert.equal(c.page,i)
    for(let j=0;c.shortcuts.ArrowRight;j++){
      assert(j<21)
      c.shortcuts.ArrowRight()
      if(!c.chunk) break
    }
    c.shortcuts.Tab()
  }
  c.shortcuts.u()
  for(const key of ['x','b','v']){c.shortcuts[key]();c.shortcuts[1]()}
  assert.equal(s.kindling,44)
  assert.equal(s.sticks,1)
  assert.equal(c.batch,1)
}
console.log('Menu geometry, navigation and crafting handlers passed')
const build=sections.find(([name])=>name==='Build')[1]
assert(!sections.some(([name])=>name==='Shop'))
for(const id of [...W.upgrades,'craftHouse',...W.houseStations]) assert(build.includes(id))
const room=new Interior()
room.room='workshop'
s.rooms.workshop=['oven','alchemy','enchant']
room.redraw=()=>{}
room.open=page=>assert.deepEqual([...sections[page][1]],['bread','berryBread','snowPie',...W.fishBakes,...W.negaBakes])
room.use(0)
room.open=page=>assert.deepEqual([...sections[page][1]],[...W.potions])
room.use(1)
room.open=page=>assert(sections[page][1].includes('guardianAmulet'))
room.use(2)
// Enchantment table opens Gear.
console.log('Merged build menu and station interaction passed')
for(const [w,h] of [[270,430],[480,228],[1280,800]]){
  Object.assign(s,{halfST:false,jelly:2,berries:5,st:0,nextMeal:0})
  const bag=new Bag(),labels=[]
  Object.assign(bag,{w,h,p:h>w,add:image,button(){},panel(){},label(x,y,str){labels.push(str)},time:{delayedCall(){}},redraw(){this.draw()}})
  bag.create()
  bag.shortcuts.f()
  assert.equal(bag.list[0],'jelly')
  assert(bag.list.includes('berries')&&labels.includes('Eat'))
  bag.shortcuts[1]()
  assert.deepEqual([s.jelly,s.berries,s.st],[1,5,25])
  bag.shortcuts[1]()
  assert.equal(s.jelly,1)
  s.nextMeal=0
  bag.shortcuts[bag.list.indexOf('berries')+1]()
  assert.deepEqual([s.jelly,s.berries,s.st],[1,4,37])
}
s.rooms.workshop.push('millstone')
room.open=page=>assert(sections[page][1].includes('grain'))
room.use(3)
assert.deepEqual([...sections.find(([name])=>name==='Alchemy')[1]],[...W.potions])
assert([...W.fishDishes,...W.negaMeals].every(id=>sections.find(([name])=>name==='Cook')[1].includes(id)))
assert(W.negaBakes.every(id=>sections.find(([name])=>name==='Bake')[1].includes(id)))
assert(W.apiaryCollections.every(id=>sections.find(([name])=>name==='Apiary')[1].includes(id)))
// Render the actual next-upgrade and magic vessel cards at compact sizes.
for(const [w,h] of [[270,430],[480,228],[1280,800]]){
  const v=W.start()
  v.spikeWon=true
  v.mantle={}
  // Draw from the same mutable fixture used by the VM scenes.
  Object.assign(s,v)
  for(const chain of Object.values(W.toolChains))s[chain.at(-1)]=true
  const c=new Craft(),labels=[]
  Object.assign(c,{w,h,p:h>w,add:{image:()=>image,graphics:()=>image,zone:()=>image},
    button(){},panel(){},label(x,y,str){labels.push(str)},backdrop(){},time:{delayedCall(){}},redraw(){this.draw()}})
  c.create()
  assert(labels.includes('All available tools forged'))
  c.shortcuts.g()
  // Navigate every page; check that the new recipe can be found.
  for(let i=0;i<10&&c.shortcuts.ArrowRight;i++){
    c.shortcuts.ArrowRight()
    if(!c.chunk)break
  }
  assert(labels.some(t=>t.startsWith('Magic Flask')))
  assert(labels.some(t=>t.startsWith('Heat-resistant lining')))
  assert(labels.includes('0/250')&&labels.includes('0/150')&&labels.includes('0/100')&&labels.includes('0/50'))
}
console.log('Next-upgrade empty state, Magic Flask and heat lining cards at compact/wide viewports passed')
