// Supply just the predecessor materials for tests that start at later tiers.
// The focused upgrade suite tests the full transaction and migration separately.
const W=require('../src/world.js'),a=require('node:assert/strict')
module.exports=function ensurePrior(s,id){
  const prior=W.previousTool(id)
  if(!prior||s[prior])return
  ensurePrior(s,prior)
  for(const [k,n] of Object.entries(W.price(s,prior)))s[k]+=n
  a.equal(W.need(s,prior),'',prior)
  W.craft(s,prior)
}
