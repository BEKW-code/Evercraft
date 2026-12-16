// Integration test. Only use legal game actions after rolling the world.
const W=require('../src/world.js')
const assert=require('node:assert/strict')
function journey(s,goal='steel'){
  const route=[]
  const act=(...args)=>{
    route.push(args)
    const msg=W.act(s,...args)
    if(args[0]==='move') assert.equal(msg,'')
    return msg
  }
  function walk(match){
    const queue=[[s.x,s.y,[]]],seen=new Set()
    for(const [x,y,path] of queue){
      if(match(W.tile(s,x,y))){
        for(const [dx,dy] of path){
          if(!s.st) act('rest')
          act('move',dx,dy)
        }
        return
      }
      assert(path.length<90,'No resource within range')
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
        const a=x+dx,b=y+dy,k=a+','+b
        if(!seen.has(k)&&W.tile(s,a,b).k!=='water'){
          seen.add(k)
          queue.push([a,b,[...path,[dx,dy]]])
        }
      }
    }
    throw Error('No route')
  }
  function gather(item){
    const k={wood:'tree',stones:s.pick?'deposit':'stone',sticks:'stick',fiber:'fiber'}[item]
    const id={tree:'axe',deposit:'pick',fiber:'knife'}[k]
    if(id&&s[id]&&s.hand!==id){W.equip(s,id);route.push(['equip',id])}
    walk(t=>t.k===k&&!t.wait)
    if(s.st<2) act('rest')
    const prev=s[item]
    const result=act('gather')
    assert(s[item]>prev,result)
  }
  function make(id){
    const guard=W.recipes[id][3]
    if(guard&&!s[guard]) make(guard)
    if(id==='workshop'&&!s.shack) make('shack')
    const costs=Object.entries(W.price(s,id))
    while(costs.some(([k,n])=>s[k]<n)) for(const [item,count] of costs){
      while(s[item]<count){
        if(W.refined.includes(item)) make(item)
        else gather(item)
      }
    }
    if(!W.home(s)){
      if(s.mp>=80) act('recall')
      else walk(t=>t.k==='home')
      act('rest')
    }
    assert.equal(W.need(s,id),'',id)
    act(id)
  }
  for(const id of ['pick','axe','knife','bench','workshop','spindle','carpenter','loom','artisan','steel']){
    make(id)
    if(id===goal) break
  }
  assert(s[goal])
  assert.deepEqual(W.parse(JSON.stringify(s)),s)
  return route
}
if(require.main===module){
  for(let i=0;i<5;i++){
    const s=W.start()
    assert.equal(s.xp,0)
    assert(W.viable(s))
    const route=journey(s)
    console.log('Seed',s.seed,'bench action',route.findIndex(([k])=>k==='carpenter'),'fine axe',s.turn,'turns',s.day,'days',route.filter(([k])=>k==='gather').length,'harvests')
  }
}
module.exports=journey
