const W=require('../src/world.js'),a=require('node:assert/strict')
const stone=['axe','pick','knife','sickle']
const fine=['steel','drill','shears']
const metals=['copper','iron','silver','gold','platinum'].flatMap(m=>['Pick','Axe','Knife','Hammer','Shovel','Hoe','Sickle'].map(t=>m+t))
for(const thrift of [0,1,2,5,10]){
  const s=W.start();s.perks.thrift=thrift
  for(const id of [...stone,...fine,...metals]){
    const multiplier=stone.includes(id)?10:2
    const prior=Object.fromEntries(Object.entries(W.recipes[id][1]).map(([k,n])=>[k,2*Math.max(1,n-thrift)*multiplier]))
    a.deepEqual(W.price(s,id),prior,id+' at Thrift '+thrift)
  }
  for(const id of ['cleats','copper','iron','silver','furnace','lining','shack','kindling','pot','copperFlask','ironFlask']){
    const prior=Object.fromEntries(Object.entries(W.recipes[id][1]).map(([k,n])=>[k,id===k+'Flask'?n:(W.structures.includes(id)||id==='lining'&&['cloth','thread'].includes(k)?20:2)*Math.max(1,n-thrift)]))
    a.deepEqual(W.price(s,id),prior,id+' unchanged')
  }
}
const s=W.start();s.seed=4321;s.tool='Hatchet'
Object.assign(s,{sticks:4,stones:8,fiber:2})
a.match(W.craft(s,'pick'),/Short/)
a(!s.pick)
function give(id){Object.assign(s,W.price(s,id));a.equal(W.need(s,id),'',id);W.craft(s,id);a(s[id])}
give('pick')
function locate(kind,lo,hi){
  for(let x=lo;x<=hi;x++)for(let y=0;y<=40;y++) if(W.tile(s,x,y).k===kind){
    Object.assign(s,{x,y});s.seen[x+','+y]=true;return
  }
  throw Error(kind)
}
locate('deposit',1,46)
a.equal(W.gatherTool(s,'deposit'),'pick')
a.match(W.act(s,'gather',0,0,()=>1),/^\+3/)
locate('copperOre',48,93)
const before=JSON.stringify(s)
a.equal(W.gatherTool(s,'copperOre'),'')
a.match(W.act(s,'gather',0,0,()=>0),/Need fine pick/)
a.equal(JSON.stringify(s),before,'blocked action cannot spend stamina, roll a mimic or deplete ore')
s.x=s.y=0
for(const id of ['shack','bench','workshop','spindle','carpenter','loom','artisan','drill','furnace'])give(id)
locate('copperOre',48,93)
a.equal(W.gatherTool(s,'copperOre'),'drill')
const ore=s.copperOre
a.match(W.act(s,'gather',0,0,()=>1),/^\+5/)
a.equal(s.copperOre,ore+5)
a.deepEqual(W.parse(JSON.stringify(s)),s)
s.x=s.y=0
give('copperPick')
locate('copperOre',48,93)
a.equal(W.gatherTool(s,'copperOre'),'copperPick')
a.match(W.act(s,'gather',0,0,()=>1),/^\+6/)
s.x=s.y=0;give('ironPick')
a.equal(W.gatherTool(s,'copperOre'),'ironPick')
a.deepEqual(W.parse(JSON.stringify(s)),s)
console.log('42 tool price schedules, unchanged non-tools, crude/fine/metal copper gate and save round-trip passed')
