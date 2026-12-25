const ensurePrior=require('./tool-fixture.cjs')
const W=require('../src/world.js'),assert=require('node:assert/strict')
const reload=s=>W.parse(JSON.stringify(s))
const ranges=[[0,46],[48,93],[192,239],[96,190]]
function locate(s,kind,zone){
  const [lo,hi]=ranges[zone]
  for(let x=lo;x<=hi;x++)for(let y=0;y<=40;y++){
    const t=W.tile(s,x,y)
    if(t.k===kind&&t.zone===zone&&!t.wait&&!t.hive){
      Object.assign(s,{x,y});s.seen[x+','+y]=true
      return x+','+y
    }
  }
  throw Error('No '+kind+' in '+zone)
}
const s=W.start()
s.seed=4321;s.tool='Hatchet'
for(const id of ['shack','bench','workshop','spindle','carpenter','loom','artisan','furnace','copperPick','lining','ironPick']){
  ensurePrior(s,id)
  Object.assign(s,W.price(s,id));assert.equal(W.need(s,id),'',id);W.act(s,id)
}
for(const k of W.items)if(!(k in W.vessels))s[k]=0
for(const [zone,chops] of [[0,2],[1,3],[3,4],[2,5]]){
  let v=reload(s),pos=locate(v,'tree',zone),before=v.wood,skill=v.skill.wood,rolls=0
  assert.equal(W.strikesLeft(v),chops)
  for(let i=1;i<=chops;i++){
    W.act(v,'gather',0,0,()=>{rolls++;return 1})
    if(i<chops){
      assert.equal(v.wood,before);assert.equal(v.chops[pos],i)
      assert.equal(v.skill.wood,skill)
      assert.equal(W.strikesLeft(v),chops-i)
      v=reload(v)
    }
  }
  assert.equal(rolls,chops);assert.equal(v.wood,before+3)
  assert.equal(v.skill.wood,skill+1);assert.equal(W.tile(v).wait,14)
  assert(!v.chops);assert.deepEqual(reload(v),v)
  // A mimic on every possible strike, not only on the final chop.
  for(let target=1;target<=chops;target++){
    v=reload(s);locate(v,'tree',zone)
    for(let i=1;i<target;i++)W.act(v,'gather',0,0,()=>1)
    const snapshot=v.chops?.[pos]||0
    assert.match(W.act(v,'gather',0,0,()=>0),/Ent/)
    v=reload(v)
    assert.equal(v.chops?.[pos]||0,snapshot);assert.equal(v.wood,0)
    v.fight=1;W.act(v,'attack')
    assert.equal(v.wood,target===chops?3:0)
    assert.deepEqual(reload(v),v)
  }
}
for(const [kind,zone,limit,amount] of [['copperOre',1,6,9],['ironOre',3,8,3]]){
  let v=reload(s),pos=locate(v,kind,zone)
  v.skill[kind]=24
  for(let n=1;n<=limit;n++){
    const before=v[kind]
    W.act(v,'gather',0,0,()=>1)
    assert.equal(v[kind]-before,amount+2);assert.equal(v.mined[pos],n)
    v=reload(v)
  }
  assert.equal(v.used[pos],-1);assert.equal(W.tile(v).k,'ground')
}
// Old saves missing the explicit extension retain quantities and depleted deposits.
const legacy=reload(s)
delete legacy.harvestVersion
const pos=locate(legacy,'ironOre',3)
legacy.mined[pos]=5;legacy.used[pos]=-1
legacy.ironOre=123
const migrated=reload(legacy)
assert.equal(migrated.harvestVersion,1)
assert.equal(migrated.ironOre,123);assert.equal(W.tile(migrated).k,'ground')
assert.equal(W.nutrition.jam[0],15);assert.equal(W.nutrition.jelly[0],20)
assert.deepEqual(['bread','berryBread','snowPie'].map(k=>W.nutrition[k][0]),[30,40,50])
assert.equal(W.recipes.ironFlask[1].iron,500)
assert.equal(W.price(s,'ironFlask').iron,500);assert.equal(W.vessels.ironFlask,50)
assert.deepEqual(['glowCap','frostBloom','galeFeather'].map(k=>W.guardians[k].damage),[20,36,52])
console.log('All biome chop counts, per-chop mimic rolls, save round trips, finite ore, food and flask balance verified')
