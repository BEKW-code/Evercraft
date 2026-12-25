const W=require('../src/world.js'), assert=require('node:assert/strict')
const round=s=>W.parse(JSON.stringify(s))
for(const [zone,kind] of [[0,'thorns'],[1,'thorns'],[1,'quicksand']]){
  let s=W.start()
  s.tool='Shovel'
  s.seed=671
  let dx,dy
  search: for(let y=-95;y<96;y++) for(let x=-95;x<96;x++){
    const t=W.tile(s,x,y)
    if(t.zone!==zone||t.k!==kind) continue
    for(const [i,j] of [[1,0],[0,1],[-1,0],[0,-1]]){
      if(W.tile(s,x-i,y-j).k!=='ground'||W.tile(s,x-i,y-j).zone!==zone) continue
      dx=i;dy=j;s.x=x-i;s.y=y-j
      s.seen[s.x+','+s.y]=s.seen[x+','+y]=true
      break search
    }
  }
  assert(dx||dy)
  const x=s.x+dx,y=s.y+dy
  const old={...s,x,y}
  for(const k of ['terrainVersion','sickle','cleared','shovelHeld']) delete old[k]
  assert.notEqual(W.tile(round(old)).k,kind)
  const move=()=>W.act(s,'move',dx,dy,()=>1)
  const before=structuredClone(s)
  assert.match(move(),/sickle|Equip copper shovel/)
  if(zone&&kind==='thorns'){
    before.hp-=4
    before.turn++
  }
  assert.deepEqual(s,before)
  function make(id){
    s.x=s.y=0
    Object.assign(s,W.price(s,id))
    assert.equal(W.need(s,id),'')
    W.craft(s,id)
    s.x=x-dx;s.y=y-dy
  }
  if(zone) for(const id of ['shack','bench','workshop','furnace']) make(id)
  if(kind==='thorns'){
    Object.assign(s,W.price(s,'sickle'))
    W.act(s,'sickle')
    assert(s.sickle&&(zone||!s.bench&&!s.furnace))
    assert.equal(W.gatherTool(s,'thorns'),'sickle')
    assert.equal(W.gatherTool(s,'wheat'),'')
    if(zone){
      assert.match(move(),/copper sickle/)
      make('copperSickle')
    }
    s=round(s)
    assert.match(move(),/Cut/)
    assert.deepEqual([s.sticks,s.fiber],[1,2])
  }else{
    W.equip(s,'Shovel')
    s.stones=3
    assert.match(move(),/copper shovel/)
    make('copperShovel')
    assert.equal(s.shovelHeld,'copperShovel') // equipped shovel upgrades in place
    s.stones=2
    assert.match(move(),/3 stones/)
    assert.equal(s.stones,2)
    s.stones=3
    s=round(s)
    assert.match(move(),/Filled/)
    assert.equal(s.stones,0)
  }
  s.day+=100
  s=round(s)
  assert.notEqual(W.tile(s,x,y).k,kind)
  assert.equal(move(),'')
  assert.deepEqual([s.x,s.y],[x,y])
  assert.deepEqual(round(s),s)
  assert.throws(()=>round({...s,cleared:{'0,0':true}}))
}
console.log('Stone sickle, forest pits, old saves and permanent paths passed')

