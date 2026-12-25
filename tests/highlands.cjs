const ensurePrior=require('./tool-fixture.cjs')
const W=require('./peace.cjs'),assert=require('node:assert/strict')
const s=W.start()
require('./journey.cjs')(s)
s.x=s.y=0
for(const k of W.items) if(!(k in W.vessels)) s[k]=0
function craft(id){
  ensurePrior(s,id)
  Object.assign(s,W.price(s,id))
  assert.equal(W.need(s,id),'')
  W.act(s,id)
}
craft('chest')
craft('furnace')
craft('copperPick')
const old=JSON.parse(JSON.stringify(s))
old.version=8
old.hand='copperPick'
delete old.wheat
delete old.chests[0].wheat
delete old.skill.wheat
delete old.copperSickle
delete old.ironSickle
const migrated=W.parse(JSON.stringify(old))
assert.deepEqual(migrated,s)
assert.match(W.transfer(migrated,0,'copperPick',true),/Stored/)
const home=()=>{s.x=s.y=0}
function patch(){
  for(let x=192;x<240;x++) for(let y=0;y<96;y++){
    if(W.tile(s,x,y).k!=='wheat') continue
    s.x=x;s.y=y;s.seen[x+','+y]=true
    return
  }
  assert.fail('No wheat')
}
s.st=20
patch()
assert.match(W.act(s,'gather'),/sickle/)
assert.equal(s.st,20)
home()
craft('copperSickle')
patch()
assert.match(W.act(s,'gather'),/^\+3 Wheat/)
assert.equal(W.tile(s).wait,5)
s.day+=5
home()
craft('ironSickle')
assert.equal(W.gatherTool(s,'wheat'),'ironSickle')
assert.match(W.transfer(s,0,'ironSickle',true),/Stored/)
assert.equal(W.gatherTool(s,'wheat'),'')
assert.match(W.transfer(s,0,'ironSickle',false),/Took/)
patch()
assert.match(W.act(s,'gather'),/^\+5 Wheat/)
home()
assert.match(W.transfer(s,0,'wheat',true,true),/Stored/)
assert.equal(W.parse(JSON.stringify(s)).chests[0].wheat,8)
assert(!W.meals.includes('wheat'))
console.log('Highland wheat, sickles and migration passed')
