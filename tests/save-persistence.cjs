'use strict'
const fs=require('node:fs'), vm=require('node:vm'), a=require('node:assert/strict')
const W=require('../src/world.js'), ensurePrior=require('./tool-fixture.cjs')
const source=fs.readFileSync(require.resolve('../src/game.js'),'utf8')
const code=source.slice(0,source.indexOf('const game=new Phaser.Game'))+`
;({ready:()=>saveStartup,save,loadSaved,inspect:()=>({state,warning,blocked,saveReady,saveOutstanding,unsavedFailure}),
 setState:v=>{state=v},flushWalk,saveWalk,Menu,Title})`
// Model the IDB request/transaction lifecycle, with separate request dispatch,
// commit and abort. The persistent record lives across independently booted VM
// instances. No actual browser is implied by this fixture.
function database(){
  let current=null,created=false,queued=Promise.resolve()
  const control={failOpen:false,failRead:false,failWrite:false,holdWrite:false}
  const stats={writes:0,reads:0,opens:0}
  let unblock
  const db={createObjectStore(){created=true},transaction(store,mode){
    a.equal(store,'saves')
    const tx={error:null,request:null,value:null,objectStore(){return{
      get(key){a.equal(key,'current');tx.request={result:undefined};return tx.request},
      put(raw,key){a.equal(key,'current');tx.value=raw;return {}}
    }}}
    queued=queued.then(async()=>{
      if(mode==='readwrite'&&control.holdWrite)await new Promise(r=>{unblock=r})
      if(mode==='readwrite'&&control.failWrite){
        tx.error=Object.assign(Error('full'),{name:'QuotaExceededError'})
        tx.onerror?.();tx.onabort?.();return
      }
      if(mode==='readonly'&&control.failRead){
        tx.error=Object.assign(Error('access denied'),{name:'SecurityError'})
        tx.onerror?.();tx.onabort?.();return
      }
      if(mode==='readwrite'){stats.writes++;current=tx.value}
      else{stats.reads++;tx.request.result=current}
      tx.oncomplete?.()
    })
    return tx
  }}
  const api={open(name,version){
    stats.opens++;a.equal(name,'Evercraft-saves');a.equal(version,1)
    const req={result:db}
    queueMicrotask(()=>{
      if(control.failOpen){req.error=Object.assign(Error('denied'),{name:'SecurityError'});req.onerror?.();return}
      if(!created)req.onupgradeneeded?.()
      req.onsuccess?.()
    })
    return req
  }}
  return{api,control,stats,release(){control.holdWrite=false;unblock?.()},get current(){return current},set current(v){current=v}}
}
function local(data,cap){
  const values=new Map(Object.entries(data)),log=[]
  return{values,log,getItem:k=>values.get(k)??null,setItem(k,v){
    log.push(k)
    const previous=values.get(k)||''
    const used=[...values.values()].reduce((n,s)=>n+s.length*2,0)-previous.length*2+v.length*2
    if(used>cap)throw Object.assign(Error('quota'),{name:'QuotaExceededError'})
    values.set(k,v)
  }}
}
function boot(storage,db){
  const listeners={}
  const context={World:W,Phaser:{Scene:class{}},localStorage:storage,
    document:{querySelector:()=>({}),addEventListener:(k,v)=>listeners[k]=v},
    window:{addEventListener:(k,v)=>listeners[k]=v},setTimeout,clearTimeout,confirm:()=>true}
  if(db)context.indexedDB=db.api
  return{...vm.runInNewContext(code,context),listeners}
}
function make(s,id){ensurePrior(s,id);Object.assign(s,W.price(s,id));a.equal(W.need(s,id),'',id);W.craft(s,id)}
function valid(s){return W.parse(JSON.stringify(s))}
;(async()=>{
  let s=W.start();s.seed=4321
  for(const id of ['shack','bench','workshop','spindle','carpenter','loom','artisan','furnace','copperPick','lining','ironPick','campfire','pot'])make(s,id)
  s.spikeWon=true;s=valid(s);make(s,'silverPick');make(s,'goldPick')
  // Large explored map with many retained slots: simulate the exact quota
  // failure at the release boundary without manufacturing any actual user data.
  for(let x=-60;x<=60;x++)for(let y=-60;y<=60;y++)s.seen[x+','+y]=true
  s=valid(s)
  const legacy=JSON.stringify(s),legacyBytes=legacy.length*2
  const storage=local({'evercraft-v17':legacy,'evercraft-v16':legacy},legacyBytes*2+100)
  a.throws(()=>storage.setItem('evercraft-v18',legacy),{name:'QuotaExceededError'})
  storage.log.length=0
  const db=database()
  let game=boot(storage,db);await game.ready()
  a.equal(game.inspect().state.seed,s.seed);a.equal(game.inspect().blocked,false)
  a.equal(await game.save(),true);a.equal(db.stats.writes,1);a.equal(storage.log.length,0)
  // Earn gold through the real Nega ore/refining chain and cook actual food.
  let hero=game.inspect().state
  a.match(W.switchWorld(hero),/Nega/)
  let x,y
  find:for(let xx=100;xx<188;xx++)for(let yy=-40;yy<=40;yy++)if(W.tile(hero,xx,yy).k==='goldOre'){x=xx;y=yy;break find}
  a(x!==undefined);hero.x=x;hero.y=y;hero.seen[x+','+y]=true
  hero.hp=W.health(hero);hero.st=W.cap(hero)
  for(let i=0;i<5;i++)a.match(W.act(hero,'gather',0,0,()=>1),/^\+/)
  a(hero.goldOre>0)
  a.match(W.act(hero,'recall'),/Home/)
  const goldBill=W.price(hero,'gold')
  if(hero.goldOre<goldBill.goldOre)throw Error('fixture gold yield insufficient')
  hero.charcoal=goldBill.charcoal
  a.equal(W.need(hero,'gold'), '');W.craft(hero,'gold')
  Object.assign(hero,W.price(hero,'jam'));a.equal(W.need(hero,'jam'),'');W.craft(hero,'jam')
  const expected=valid(hero);a(expected.gold>0&&expected.jam>0)
  // Completion actually means durable: a held transaction has not yet committed.
  db.control.holdWrite=true
  const saving=game.save();await new Promise(r=>setTimeout(r,0))
  a.equal(game.inspect().saveOutstanding,1)
  a.notEqual(db.current,JSON.stringify(expected))
  let prevented=false;game.listeners.beforeunload({preventDefault(){prevented=true}})
  a(prevented)
  db.release();a.equal(await saving,true);a.equal(game.inspect().saveOutstanding,0)
  const menu=new game.Menu(),notes=[]
  Object.assign(menu,{scene:{isActive:()=>true},redraw(){},close:note=>notes.push(note)})
  db.control.holdWrite=true
  const clicked=menu.saveAndClose();await new Promise(r=>setTimeout(r,0))
  a.deepEqual(notes,[]);a(menu.waiting);a.equal(menu.note,'Saving…')
  db.release();await clicked;a.deepEqual(notes,['Saved']);a.equal(menu.waiting,false)
  // Fresh boot prefers IDB, with older full localStorage slots unchanged.
  game=boot(storage,db);await game.ready();a.deepEqual(game.inspect().state,expected)
  a.equal(storage.values.get('evercraft-v17'),legacy);a.equal(storage.values.get('evercraft-v16'),legacy)
  a(!storage.values.has('evercraft-v18'))
  // Consecutive snapshots commit in creation order; a failure preserves the last
  // durable snapshot and otherwise retains full current in-memory export data.
  const before=JSON.stringify(game.inspect().state)
  db.control.failWrite=true
  game.inspect().state.gold+=5
  a.equal(await game.save(),false);a.match(game.inspect().warning,/Storage full/)
  a.equal(db.current,before);a.equal(game.inspect().state.gold,expected.gold+5)
  a.equal(game.inspect().unsavedFailure,true)
  db.control.failWrite=false
  game.inspect().state.gold+=1;const p1=game.save()
  game.inspect().state.gold+=1;const p2=game.save()
  a(await p1&&await p2)
  a.equal(game.inspect().warning,'')
  a.equal((await game.loadSaved()).gold,expected.gold+7)
  // Orders, overnight deliveries and collection persist via the same durable record.
  hero=game.inspect().state
  make(hero,'deliveryBox');hero.meadowHoney=2
  a.match(W.tradeOrder(hero,'meadowHoney','sticks',2),/Ordered 24/)
  const oldSticks=hero.sticks
  a(await game.save())
  game=boot(storage,db);await game.ready();hero=game.inspect().state
  a.deepEqual(hero.delivery,{pending:{sticks:24},ready:{}})
  a.equal(hero.sticks,oldSticks);a.equal(hero.meadowHoney,0)
  W.act(hero,'rest');a(await game.save())
  game=boot(storage,db);await game.ready();hero=game.inspect().state
  a.deepEqual(hero.delivery,{pending:{},ready:{sticks:24}})
  a.match(W.tradeCollect(hero,'sticks'),/Collected 24/);a(await game.save())
  game=boot(storage,db);await game.ready();hero=game.inspect().state
  a.equal(hero.sticks,oldSticks+24);a.deepEqual(hero.delivery,{pending:{},ready:{}})
  a.equal(storage.log.length,0)
  // Existing v18 data wins over v17 on initial migration. Failed startup of an
  // already-used DB cannot silently switch to localStorage and overwrite it.
  const oldLatest=valid(s);oldLatest.gold=99
  const l2=local({'evercraft-v17':legacy,'evercraft-v18':JSON.stringify(oldLatest)},legacyBytes*10)
  const db2=database();let v=boot(l2,db2);await v.ready();a.equal(v.inspect().state.gold,99)
  a(await v.save());a.equal(l2.log.length,0)
  db2.control.failRead=true;v=boot(l2,db2);await v.ready()
  a(v.inspect().blocked);a.equal(await v.save(),false);a.equal(l2.log.length,0)
  await a.rejects(v.loadSaved())
  db2.control.failRead=false
  db2.current='{corrupt';v=boot(l2,db2);await v.ready()
  a(v.inspect().blocked);a.equal(await v.save(),false);a.equal(db2.current,'{corrupt')
  // A truly unavailable IndexedDB is never treated as an empty DB.
  const unavailable=database();unavailable.control.failOpen=true
  v=boot(l2,unavailable);await v.ready()
  a(v.inspect().blocked);a.equal(await v.save(),false);await a.rejects(v.loadSaved())
  a.equal(l2.log.length,0)
  // The standalone fallback remains compatible on browsers without IDB.
  const fallback=local({'evercraft-v17':legacy},legacyBytes*3)
  v=boot(fallback,null);await v.ready();a(await v.save())
  a.equal(fallback.values.get('evercraft-v17'),legacy);a(fallback.values.has('evercraft-v18'))
  console.log('Save persistence: reproduced quota, actual gold mining/smelting and cooking, commit acknowledgement, reload, legacy snapshots, ordered writes, write/read failures, corrupt save and local fallback passed.')
})().catch(e=>{console.error(e);process.exitCode=1})
