const W=require('../src/world.js'),a=require('node:assert/strict'),vm=require('node:vm')
const source=require('node:fs').readFileSync(require.resolve('../src/game.js'),'utf8')
const s=W.start();s.spikeWon=true;s.mantle={};s.sticks=1000
const {Mantle,Menu,Bag,material,gearImage}=vm.runInNewContext(
 source.slice(0,source.indexOf('const game=new Phaser.Game'))+';state=fixture;({Mantle,Menu,Bag,material,gearImage})',
 {fixture:s,World:W,document:{querySelector:()=>({})},localStorage:{getItem(){},setItem(){}},Phaser:{Scene:class{}}})
const img=new Proxy({},{get:()=>()=>img})
for(const [w,h] of [[270,430],[270,540],[480,228],[1280,800]]){
 const boxes=[]
 function zone(x,y,b,c){
   a(b>0&&c>0&&x-b/2>=0&&x+b/2<=w&&y-c/2>=0&&y+c/2<=h,'out of bounds')
   for(const t of boxes)a(Math.abs(t.x-x)>=(b+t.b)/2-.01||Math.abs(t.y-y)>=(c+t.c)/2-.01,'overlap')
   boxes.push({x,y,b,c})
   return img
 }
 function scene(Type){
   const o=new Type()
   Object.assign(o,{w,h,p:h>w,add:{image:()=>img,graphics:()=>img,zone},button:zone,
     panel(){},label(){},sprite(){return img},backdrop(){},time:{delayedCall(){}},
     scene:{start(){}},redraw(){boxes.length=0;o.draw()}})
   o.create()
   return o
 }
 const m=scene(Mantle)
 const prev=s.mantle.sticks||0
 m.shortcuts[1]()
 a.equal(s.mantle.sticks,prev+1)
 for(let j=0;j<40;j++){m.shortcuts.ArrowRight();if(!m.chunk)break;a(j<39)}
 m.shortcuts.h()
 a(m.heldOnly)
 boxes.length=0;scene(Menu)
 boxes.length=0;const b=scene(Bag);b.shortcuts.g()
}
const artScene={add:{image:()=>img,graphics:()=>img},sprite:()=>img}
for(const k of [...W.negaOre,...W.negaMetals,...W.toxicFoods,...W.negaMeals,...W.negaRewards])a(material(artScene,k,0,0,48))
for(const k of W.advancedTools)a(gearImage(artScene,k,0,0,48))
console.log('Mantle and portal menu geometry, touch/keyboard upgrade handlers and Nega sprite routes passed')
