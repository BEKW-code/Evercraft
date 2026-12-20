const W=require('../src/world.js'),a=require('node:assert/strict')
const round=s=>W.parse(JSON.stringify(s))
const s=W.start()
s.seed=4321
for(const id of ['shack','bench','workshop','spindle','carpenter','loom','artisan','furnace','copperPick','lining','ironPick','craftHouse','chest','copperFlask','alchemy']){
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
  s.healthPotion=1;s.hp=20
  const before=s.turn
  b.draw()
  buttons['P Use potion']()
  buttons.Back()
  a.equal(s.turn,before)
  b.keypress('p')
  a.match(live.textContent,/HP \+75/)
  buttons['1 HP +75 ×1']()
  a.equal(s.hp,95-hit)
  a.equal(s.turn,before+1)
}
console.log('Combat controls passed')
