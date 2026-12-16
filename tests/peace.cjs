// Keep legacy economy fixtures deterministic. mimics.cjs tests actual rolls.
const world=require('../src/world.js')
module.exports={...world,act:(s,k,x,y)=>world.act(s,k,x,y,()=>1)}
