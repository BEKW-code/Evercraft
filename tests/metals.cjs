const ensurePrior=require('./tool-fixture.cjs')
const W=require('./peace.cjs'),assert=require('node:assert/strict')
const journey=require('./journey.cjs')
let s=W.start()
journey(s)
const reload=()=>{s=W.parse(JSON.stringify(s))}
function find(k,start){
  for(let x=start;x<start+48;x++) for(let y=-40;y<=40;y++){
    if(W.tile(s,x,y).k===k&&!W.tile(s,x,y).wait){s.x=x;s.y=y;s.seen[x+','+y]=true;return}
  }
  throw Error('Missing '+k)
}
function make(id){
  s.x=s.y=0
  ensurePrior(s,id)
  for(const [k,n] of Object.entries(W.price(s,id))){
    if(!/^(iron|copper)/.test(k)) s[k]=n
  }
  assert.equal(W.need(s,id),'',id)
  W.act(s,id)
  reload()
}
function mine(k,start,amount){
  find(k,start)
  const pos=s.x+','+s.y
  s.st=80
  for(let i=1;i<=W.mineStrikes(k);i++){
    const before=s[k],stones=s.stones
    W.act(s,'gather')
    assert.equal(s.stones,stones+1)
    assert.equal(s[k]-before,amount+Math.floor((s.skill[k]-1)/12))
    reload()
    assert.equal(s.mined[pos],i)
    W.act(s,'rest')
  }
  for(let i=0;i<100;i++) W.act(s,'rest')
  reload()
  assert.equal(W.tile(s).k,'ground')
  assert.equal(s.used[pos],-1)
}
for(const id of ['brocade','thread','kindling','cloth','lumber','cut','parts','masonry','charcoal']) s[id]=0
make('furnace')
assert(s.rooms.workshop.includes('furnace'))
make('drill')
for(let i=0;i<4;i++) mine('copperOre',48,5)
for(let i=0;i<16;i++) make('copper')
s.x=143
assert.match(W.act(s,'move',1,0),/cold/)
make('lining')
find('ironOre',144)
assert.match(W.act(s,'gather'),/copper pick/)
make('copperPick')
assert.equal(W.gatherTool(s,'deposit'),'copperPick')
for(let i=0;i<4;i++) mine('ironOre',144,2)
for(let i=0;i<8;i++) make('iron')
make('ironPick')
mine('copperOre',48,9)
for(const metal of ['copper','iron']){
  for(const tool of ['Axe','Knife']){
    s[metal]=8
    make(metal+tool)
    const type=tool==='Axe'?'tree':'fiber'
    assert.equal(W.gatherTool(s,type),metal+tool)
    find(type,0)
    const bonus=Math.floor(s.skill[W.drops[type][0]]/12)
    if(type==='tree') W.act(s,'gather')
    assert.match(W.act(s,'gather'),new RegExp('^\\+'+((metal==='iron'?9:6)+bonus)+' '))
  }
}
assert.throws(()=>W.parse(JSON.stringify({...s,furnace:false})))
console.log('Metals passed')
s.x=s.y=0
Object.assign(s,W.price(s,'chest'))
W.act(s,'chest')
assert(!s.pick&&!s.drill&&!s.copperPick)
assert.match(W.transfer(s,0,'ironPick',true),/Stored/)
reload()
assert.equal(W.gatherTool(s,'ironOre'),'')
assert.match(W.transfer(s,0,'ironPick',false),/Took/)
assert.equal(W.gatherTool(s,'ironOre'),'ironPick')

