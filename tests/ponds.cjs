const W=require('../src/world.js'),assert=require('node:assert/strict')
const s=W.start(),wet=(x,y)=>W.tile(s,x,y).k==='water'
for(let x=4;x<=10;x++) assert(wet(x,0))
for(let i=0;i<3;i++) assert.equal(W.act(s,'move',1,0),'')
const turn=s.turn
assert.match(W.act(s,'move',1,0),/Pond/)
assert.equal(s.turn,turn)
s.flask=0
W.act(s,'fill')
assert.equal(s.flask,3)
for(const [dx,dy,n] of [[0,1,3],[1,0,8],[0,-1,3]]){
  for(let i=0;i<n;i++) assert.equal(W.act(s,'move',dx,dy),'')
}
assert.equal(s.x,11)
assert.deepEqual(W.parse(JSON.stringify(s)),s)
const old=W.start()
delete old.oldTiles
old.seen['7,0']=true
old.seed=4321
old.x=7
const migrated=W.parse(JSON.stringify(old))
assert.notEqual(W.tile(migrated).k,'water')
assert.deepEqual(W.parse(JSON.stringify(migrated)),migrated)
const counts=[0,0,0,0],total=[0,0,0,0]
for(let seed=1;seed<=16;seed++){
  s.seed=seed*17291
  for(let y=-239;y<=239;y+=2) for(let x=-239;x<=239;x+=2){
    const {k,zone}=W.tile(s,x,y)
    total[zone]++
    if(k==='water') counts[zone]++
  }
}
const rates=[0,1,3,2].map(i=>counts[i]/total[i])
assert(rates.every((r,i)=>r>0&&(!i||r<rates[i-1])))
console.log('Ponds passed. Sampled water coverage (%)',rates.map(r=>(r*100).toFixed(2)))
