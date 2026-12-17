const W=require('../src/world.js'), assert=require('node:assert/strict')
const journey=require('./journey.cjs')
let s=W.start()
journey(s)
s.x=s.y=0
const reload=()=>{s=W.parse(JSON.stringify(s))}
function make(id){
  assert.equal(W.need(s,id),'',id)
  W.act(s,id)
  reload()
}
for(const k of W.items) if(!(k in W.vessels)) s[k]=0
Object.assign(s,{cut:10,lumber:6,kindling:4})
make('furnace')
assert.match(W.need(s,'jam'),/pot/)
for(const [metal,tier] of [['copper',2],['iron',3]]){
  s[metal]=50
  assert.match(W.need(s,metal+'Pick'),/Parts/)
  if(tier===2) Object.assign(s,{parts:6,masonry:4})
  else {
    make('parts2')
    make('masonry2')
  }
  make('parts'+tier)
  make('parts'+tier)
  make('masonry'+tier)
  for(const suffix of ['Pick','Axe','Knife','Hammer','Shovel','Hoe']){
    const id=metal+suffix
    make(id)
    assert(W.carried(s).includes(id))
    assert.equal(W.need(s,id),'Owned')
  }
  assert.equal(W.gatherTool(s,'stone'),metal+'Hammer')
  assert.equal(W.gatherTool(s,'food'),metal+'Shovel')
}
make('pot')
assert.match(W.need(s,'jam'),/campfire/)
Object.assign(s,{stones:6,sticks:6})
make('campfire')
for(const [id,gain] of Object.entries({jam:40,jelly:50,stew:55})){
  Object.assign(s,W.price(s,id))
  make(id)
  assert.equal(s[id],2)
  s.nextMeal=s.st=0
  W.act(s,'eat',id)
  assert.equal(s.st,gain)
  assert.equal(s[id],1)
  reload()
}
const old=W.start()
old.version=6
old.hand=old.tool
for(const id of ['pot','campfire','jam','jelly','stew','parts2','parts3','masonry2','masonry3',...W.implementsList.filter(k=>/Hammer|Shovel|Hoe/.test(k))]) delete old[id]
const migrated=W.parse(JSON.stringify(old))
assert.equal(migrated.version,11)
assert.equal(migrated.pot,false)
assert.equal(migrated.jam,0)
assert.throws(()=>W.parse(JSON.stringify({...migrated,pot:true})))
console.log('Tier crafting, cooking and migration passed')
