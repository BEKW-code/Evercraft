// Run the real scene handlers with drawing primitives stubbed out.
const W=require('../src/world.js'), assert=require('node:assert/strict')
const source=require('node:fs').readFileSync(require.resolve('../src/game.js'),'utf8')
const s=W.start()
const {Craft,Bag,sections}=require('node:vm').runInNewContext(
  source.slice(0,source.indexOf('const game=new Phaser.Game'))+';state=fixture;({Craft,Bag,sections})',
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
