const a=require('node:assert/strict'),W=require('../src/world.js'),vm=require('node:vm'),fs=require('node:fs')
const prior=require('./tool-fixture.cjs')
const source=fs.readFileSync(require.resolve('../src/game.js'),'utf8')
function fixture(world){
  let s=W.start();s.seed=4321
  for(const id of ['shack','bench','workshop','spindle','carpenter','loom','artisan','furnace','copperPick','lining','ironRod']){
    prior(s,id);Object.assign(s,W.price(s,id));a.equal(W.need(s,id),'',id);W.craft(s,id)
  }
  for(const k of W.items)if(!(k in W.vessels))s[k]=0
  if(world===2){s.spikeWon=true;s=W.parse(JSON.stringify(s));W.switchWorld(s)}
  outer:for(let x=100;x<187;x++)for(let y=-180;y<=180;y++){
    if(W.tile(s,x,y).k==='iceHole'&&W.tile(s,x-1,y).k==='ice'){
      s.x=x-1;s.y=y;s.seen[s.x+','+y]=true;s.seen[x+','+y]=true;break outer
    }
  }
  s.hp=W.health(s);s.st=W.cap(s)
  a(W.fishingSpot(s,1,0))
  return s
}
function setup(world,roll,reduced,viewport){
  const s=fixture(world),live={},saves=[],scenes=[],sprites=[],labels=[],calls=[]
  let tween
  const mockW={...W,act:(s,k,x,y)=>W.act(s,k,x,y,()=>roll)}
  const Field=vm.runInNewContext(source.slice(0,source.indexOf('const game=new Phaser.Game'))+';state=fixture;Field',{
    fixture:s,World:mockW,Phaser:{Scene:class{}},document:{querySelector:()=>live},
    localStorage:{getItem:()=>null,setItem:(k,v)=>saves.push(W.parse(v))},
    window:{matchMedia:()=>({matches:reduced})}
  })
  function object(data={}){
    return new Proxy(data,{get(o,k){
      if(k in o)return o[k]
      return (...args)=>{calls.push([k,...args]);if(k==='setPosition'){o.x=args[0];o.y=args[1]}if(k==='setAlpha')o.alpha=args[0];return o.self}
    },set:(o,k,v)=>(o[k]=v,true)})
  }
  function visual(data){
    const o=object(data);o.self=o;return o
  }
  const f=new Field(),[w,h]=viewport,u=Math.min(w/5,h/5,100)
  const hero=visual({x:w/2,y:h*.55})
  Object.assign(f,{w,h,pose:{hero,cx:w/2,cy:h*.55,stride:u,depth:u*.69},face:1,route:[],hold:null,
    scene:{start:id=>scenes.push(id)},time:{now:0},textures:{exists:()=>false},
    add:{image(x,y,key,frame){const o=visual({x,y,key,frame});sprites.push(o);return o},graphics:()=>visual({})},
    sprite(x,y,frame,size){return this.add.image(x,y,'atlas',String(frame))},
    label(x,y,text){const o=visual({x,y,text});labels.push(o);return o},
    tweens:{killTweensOf(){},addCounter(t){tween=t}},redraw:Field.prototype.redraw
  })
  return {f,s,saves,scenes,sprites,labels,calls,live,get tween(){return tween}}
}
for(const viewport of [[270,430],[480,228],[1280,800]])for(const [world,roll,expected,frame] of [[1,.1,'frostfin',4],[1,.75,'fiber','6'],[2,.1,'negaFrostfin',5]]){
  const t=setup(world,roll,false,viewport),{f,s}=t
  s.skill.fishing=12
  const st=s.st,oldX=s.x,oldY=s.y
  f.target(1,0)
  a(f.casting);a.equal(s.skill.fishing,13);a.equal(s.st,st-W.fishingCost(s));a.equal(t.saves.length,1)
  a.equal(t.saves[0][expected],expected==='fiber'?2:1)
  a.equal(t.saves[0].skill.fishing,13)
  const rod=t.sprites[0],item=t.sprites[1]
  a.equal(rod.key,'iceFishing');a.equal(rod.frame,2)
  a.equal(item.frame,frame);a.equal(item.alpha,0)
  a(t.labels[0].text.startsWith(expected==='fiber'?'+2':'+1'))
  a.equal(t.tween.duration,600)
  for(let j=0;j<=10;j++){
    f.target(1,0);f.keypress('e');f.action('fish',1,0);f.walk([1,0]);f.update(j*10)
    t.tween.onUpdate({getValue:()=>j/10})
  }
  a.equal(t.saves.length,1);a.equal(s.x,oldX);a.equal(s.y,oldY);a.equal(s.skill.fishing,13)
  a.equal(item.alpha,1);a(item.y<f.pose.cy)
  a(t.calls.some(c=>c[0]==='strokeEllipse'),'splash')
  a(t.calls.some(c=>c[0]==='setAngle'&&Math.abs(c[1])>0),'rod swings')
  t.tween.onComplete();a(!f.casting)
  s.st=W.cap(s);s.hp=W.health(s);f.target(1,0);a.equal(s.skill.fishing,14)
}
const reduced=setup(1,.75,true,[270,430]);reduced.f.action('fish',1,0)
a.equal(reduced.sprites[1].alpha,1);a(!reduced.tween.onUpdate);a(reduced.f.casting)
reduced.tween.onComplete();a(!reduced.f.casting)
const boss=setup(2,0,false,[480,228]);boss.f.action('fish',1,0)
a(boss.f.casting&&boss.s.fight&&boss.s.fishFight);a.equal(boss.saves.length,1);a.equal(boss.scenes.length,0)
boss.f.action('fish',1,0);a.equal(boss.saves.length,1)
boss.tween.onComplete();a.deepEqual(boss.scenes,['Battle'])
const resize=setup(2,0,false,[480,228]);resize.f.action('fish',1,0)
resize.f.redraw();a(!resize.f.casting);a.deepEqual(resize.scenes,['Battle'])
const blocked=setup(1,.1,false,[270,430]);blocked.s.st=0;blocked.f.action('fish',1,0)
a(!blocked.f.casting);a.equal(blocked.s.skill.fishing,0);a.equal(blocked.sprites.length,0)
console.log('Real Field cast and catch scene handlers, all three viewport sizes, rapid-input guard, save-before-motion, reduced-motion, boss reveal and resize passed')
