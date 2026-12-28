const W=require('../src/world.js'),a=require('node:assert/strict')
const round=s=>W.parse(JSON.stringify(s))
let s=W.start()
s.seed=4321
const make=id=>{Object.assign(s,W.price(s,id));a.equal(W.need(s,id),'',id);W.craft(s,id)}
for(const id of ['shack','bench','workshop','spindle','carpenter','loom','artisan','furnace','chest'])make(id)
a.equal(W.healStatus(s).unlocked,false)
a.match(W.act(s,'heal'),/Magic Flask/)
s.spikeWon=true
s=round(s)
make('magicFlask')
a(W.healStatus(s).unlocked)
a.equal(s.magicFlask,0)
const old=structuredClone(s)
delete old.healVersion;delete old.healTurns
a.deepEqual(round(old),s)
a.match(W.transfer(s,0,'magicFlask',true),/Stored/)
a(W.healStatus(s).unlocked)
a.equal(s.magicFlask,null)
a.throws(()=>round({...s,healTurns:5}))
s.mantle.wood=300
a(W.health(s)>=600)
a.equal(round({...s,healVersion:1,healTurns:3}).healTurns,4)
a.equal(round({...s,healVersion:1,healTurns:2}).healTurns,3)
s.hp=10;s.mp=29
const blocked=s.turn
a.match(W.act(s,'heal'),/30 MP/)
a.equal(s.turn,blocked)
s.mp=100
s.hp=10
a.match(W.act(s,'heal'),/Heal \+250 HP/)
a.equal(s.hp,260);a.equal(s.mp,70);a.equal(s.healTurns,4)
a.deepEqual(round(s),s)
const before=s.turn
a.match(W.act(s,'heal'),/pending/)
a.equal(s.turn,before)
a.equal(s.healTurns,4)
a.match(W.act(s,'move',0,0),/One step/)
a.equal(s.healTurns,4)
const move=(dx,dy)=>W.act(s,'move',dx,dy,()=>1)
move(1,0)
a.equal(s.hp,510);a.equal(s.healTurns,3)
a.match(W.act(s,'heal'),/Cooldown 3/)
move(-1,0)
a.equal(s.healTurns,2)
move(1,0)
a.equal(s.healTurns,1)
move(-1,0)
a.equal(s.healTurns,0);a(W.healStatus(s).enabled)
a.deepEqual(round(s),s)
// Generated ordinary encounter; 250 HP on the cast, then 250 before the next retaliation.
s=round(s);s.hp=15;s.mp=100
outer:for(let x=1;x<40;x++)for(let y=0;y<40;y++){
  const t=W.tile(s,x,y)
  if(t.k==='stick'&&!t.wait){s.x=x;s.y=y;s.seen[x+','+y]=true;break outer}
}
a.equal(W.tile(s).k,'stick')
a.match(W.act(s,'gather',0,0,()=>0),/Mimic/)
const hit=W.opponent(s).damage
const enemy=s.fight,turn=s.turn
a.match(W.act(s,'heal'),/Heal \+250 HP/)
a.equal(s.hp,265-hit);a.equal(s.mp,70);a.equal(s.fight,enemy);a.equal(s.turn,turn+1);a.equal(s.healTurns,4)
a.deepEqual(round(s),s)
a.match(W.act(s,'heal'),/pending/)
a.equal(s.turn,turn+1)
const hp=s.hp
a.match(W.act(s,'attack'),/Heal \+/)
a.equal(s.hp,Math.min(W.health(s),hp+250)-hit)
a.equal(s.healTurns,3)
a.equal(s.turn,turn+2)
a.match(W.act(s,'heal'),/Cooldown 3/)
a.equal(s.turn,turn+2)
for(let i=2;i>=0;i--){
  W.act(s,'attack')
  a.equal(s.healTurns,i)
}
a(W.healStatus(s).enabled)
a.equal(W.recallCost,80)
a.equal(W.potionEffects.healthPotion.power,250)
a.equal(W.potionEffects.manaPotion.power,50)
// Exercise real Battle scene controls on narrow touch screens and desktop.
const source=require('node:fs').readFileSync(require.resolve('../src/game.js'),'utf8')
const live={}
const Battle=require('node:vm').runInNewContext(source.slice(0,source.indexOf('const game=new Phaser.Game'))+';state=fixture;Battle',{
  World:W,fixture:s,Phaser:{Scene:class{}},document:{querySelector:()=>live},localStorage:{getItem:()=>null,setItem(){}}
})
for(const [w,h] of [[270,430],[480,228],[1280,800]]){
  s.fight=enemy;s.hp=10;s.mp=100;s.healTurns=0
  const b=new Battle(),noop=()=>{},buttons={}
  Object.assign(b,{w,h,reduced:true,redraw(){this.draw()},backdrop:noop,panel:noop,label:noop,creature:noop,sprite:noop,
    add:{rectangle:()=>({setOrigin:noop}),ellipse:noop},
    button(x,y,width,height,label,click){
      a(x-width/2>=-.01&&x+width/2<=w+.01&&y-height/2>=0&&y+height/2<=h)
      buttons[label]=click
    }})
  b.draw()
  const tap=label=>buttons[Object.keys(buttons).find(k=>k.endsWith(label))]
  tap('Heal 30 MP')()
  a.equal(s.healTurns,4);a.equal(s.mp,70);a.equal(tap('Heal +250'),null)
  b.keypress('3')
  a.equal(s.healTurns,4);a.equal(s.mp,70)
  b.keypress('e')
  a.equal(s.healTurns,3);a.equal(tap('Heal CD 3'),null)
  a.match(live.textContent,/cooldown 3 turns/)
  s.healTurns=0;s.hp=10
  b.keypress('3')
  a.equal(s.healTurns,4);a.equal(s.mp,40)
}
console.log('Heal: unlock, storage, migration, 30 MP, two 250 HP pulses, three cooldown turns, combat timing, and touch/keyboard controls passed')
