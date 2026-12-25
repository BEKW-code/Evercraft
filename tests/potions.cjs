const ensurePrior=require('./tool-fixture.cjs')
const W=require('../src/world.js'),a=require('node:assert/strict')
const round=s=>W.parse(JSON.stringify(s))
const s=W.start()
s.seed=4321
for(const id of ['shack','bench','workshop','spindle','carpenter','loom','artisan','furnace','copperPick','lining','ironPick','craftHouse','chest','copperFlask','alchemy']){
  ensurePrior(s,id)
  Object.assign(s,W.price(s,id))
  a.equal(W.need(s,id),'',id)
  W.act(s,id)
}
const old=structuredClone(s)
for(const b of [old,...old.chests])for(const id of W.potions)delete b[id]
a.deepEqual(round(old),s)
a.throws(()=>round({...s,manaPotion:-1}))
for(const [id,k,j] of [['healthPotion','berries','mushrooms'],['manaPotion','cloudberries','roots']]){
  a.deepEqual(W.price(s,id),{[k]:250,[j]:250,copperFlask:20})
  s[k]=250;s[j]=250;s.copperFlask=19
  a.equal(W.maxCraft(s,id),0)
  a.match(W.craft(s,id),/20 sips/)
  a.equal(s[k],250)
  s.copperFlask=20
  a.match(W.need({...s,alchemy:false},id),/Alchemy/)
  a.equal(W.maxCraft(s,id),1)
  a.match(W.craft(s,id),/\+1/)
  a.equal(s.copperFlask,0)
  a.equal(s[k]+s[j],0)
  a.equal(s[id],1)
  a.deepEqual(round(s),s)
}
s.hp=W.health(s)
const t=s.turn
W.act(s,'healthPotion')
a.equal(s.turn,t)
s.hp=10
W.act(s,'healthPotion')
a.equal(s.hp,85)
a.equal(s.healthPotion,0)
s.mp=0
W.act(s,'manaPotion')
a.equal(s.mp,50)
s.healthPotion=s.manaPotion=1
outer:for(let x=96;x<192;x++)for(let y=0;y<96;y++)if(W.tile(s,x,y).k==='frostBloom'){
  s.x=x;s.y=y;s.seen[x+','+y]=true;break outer
}
a.equal(W.tile(s).k,'frostBloom')
a.match(W.act(s,'gather',0,0),/strike first/)
const hit=W.opponent(s).damage
s.hp=20
const turn=s.turn
W.act(s,'healthPotion')
a.equal(s.hp,95-hit)
a.equal(s.turn,turn+1)
a.deepEqual(round(s),s)
W.act(s,'healthPotion')
a.equal(s.turn,turn+1)
W.act(s,'manaPotion')
a.equal(s.turn,turn+2)
a.equal(s.mp,100)
a.equal(s.manaPotion,0)
console.log('Potion checks passed')

// Test the actual Phaser scene handlers with rendering stubbed.
const source=require('node:fs').readFileSync(require.resolve('../src/game.js'),'utf8')
const live={}
const Battle=require('node:vm').runInNewContext(source.slice(0,source.indexOf('const game=new Phaser.Game'))+';state=fixture;Battle',{
  World:W,fixture:s,Phaser:{Scene:class{}},document:{querySelector:()=>live},localStorage:{getItem:()=>null,setItem(){}}
})
for(const [w,h] of [[270,430],[480,228],[1280,800]]){
  const b=new Battle(),noop=()=>{},buttons={}
  Object.assign(b,{w,h,reduced:true,redraw(){this.draw()},backdrop:noop,panel:noop,label:noop,creature:noop,sprite:noop,
    add:{rectangle:()=>({setOrigin:noop}),ellipse:noop},
    button(x,y,width,height,label,click){
      a(x-width/2>=0&&x+width/2<=w&&y+height/2<=h)
      buttons[label]=click
    }})
  s.healthPotion=2;s.manaPotion=0;s.hp=20;s.mp=10
  const before=s.turn
  b.draw()
  const tap=label=>buttons[Object.keys(buttons).find(k=>k.endsWith(label))]
  a.equal(tap('MP ×0'),null)
  b.keypress('2')
  a.equal(s.turn,before)
  tap('HP ×2')()
  a.equal(s.healthPotion,1)
  a.equal(s.hp,95-hit)
  a.equal(s.turn,before+1)
  b.keypress('1')
  a.equal(s.healthPotion,0)
  a.equal(s.turn,before+2)
  s.hp=90;s.manaPotion=1;s.healthPotion=1
  b.draw()
  tap('MP ×1')()
  a.equal(s.mp,60)
  a.equal(s.healthPotion,1)
  a.equal(s.hp,90-hit)
  s.hp=W.health(s)
  b.draw()
  a.equal(tap('HP ×1'),null)
  b.keypress('1')
  a.equal(s.turn,before+3)
}
for(const [stat,base,boost] of [['hp','healthPotion',90],['mp','manaPotion',80]]){
  W.potions.push('testStrong')
  W.potionEffects.testStrong={stat,power:boost}
  s.hp=90;s[stat]=5;s[base]=2;s.testStrong=1
  a.equal(W.potionChoice(s,stat).count,3)
  W.act(s,base)
  a.equal(s[stat],5+boost-(stat==='hp'?hit:0))
  a.equal(s.testStrong,0)
  a.equal(s[base],2)
  a.equal(W.potionChoice(s,stat).best,base)
  s.chests[0].testStrong=3
  a.equal(W.potionChoice(s,stat).best,base)
  W.potions.pop()
  delete W.potionEffects.testStrong
}
console.log('Direct combat controls and strongest carried potions passed')
