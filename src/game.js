'use strict'
const root=document.querySelector('#game')
// Keep all pre-v0.0.45 snapshots intact. Legacy localStorage is read-only
// when IndexedDB is available; one durable record replaces itself thereafter.
const key='evercraft-v18'
const legacyKeys=Array.from({length:15},(_,i)=>'evercraft-v'+(18-i))
const readLegacy=()=>{
  for(const slot of legacyKeys){
    const raw=localStorage.getItem(slot)
    if(raw!==null&&raw!==undefined)return raw
  }
  return null
}
let state,warning='',blocked=false
let saveDb=null,saveReady=true,saveStartup=Promise.resolve(),saveOutstanding=0
let saveSerial=0,lastWrite=Promise.resolve(true),unsavedFailure=false
function errorName(error){
  return typeof error?.name==='string'?error.name:'Error'
}
function saveProblem(error){
  // Differentiate the observed exception without printing save contents.
  const name=errorName(error)
  return name==='QuotaExceededError'?'Storage full • Export via menu':
    name==='SecurityError'||name==='NotAllowedError'?'Storage denied • Export via menu':
    'Save failed • Export via menu ('+name+')'
}
function openSaveDb(){
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('Evercraft-saves',1)
    let ended=false
    const finish=(error,db)=>{
      if(ended){db?.close?.();return}
      ended=true;clearTimeout(timer)
      if(error)reject(error)
      else resolve(db)
    }
    const timer=setTimeout(()=>finish(Error('Database timeout')),8000)
    request.onupgradeneeded=()=>request.result.createObjectStore('saves')
    request.onsuccess=()=>finish(null,request.result)
    request.onerror=()=>finish(request.error||Error('Database unavailable'))
    request.onblocked=()=>finish(Error('Database blocked'))
  })
}
function readDb(db){
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('saves','readonly'),request=tx.objectStore('saves').get('current')
    tx.oncomplete=()=>resolve(request.result??null)
    tx.onabort=()=>reject(tx.error||request.error||Error('Read aborted'))
    tx.onerror=()=>reject(tx.error||request.error||Error('Read failed'))
  })
}
function writeDb(db,raw){
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('saves','readwrite')
    let failure
    tx.oncomplete=()=>resolve()
    tx.onabort=()=>reject(tx.error||failure||Error('Write aborted'))
    // An error event precedes transaction abort; wait for the actual outcome.
    tx.onerror=event=>{failure=event?.target?.error||tx.error||failure}
    tx.objectStore('saves').put(raw,'current')
  })
}
function readLegacyState(){
  try{
    const data=readLegacy()
    if(data!==null)state=World.parse(data)
  }catch(error){
    blocked=true
    warning='Save unavailable • Export via menu'
  }
}
if(typeof indexedDB==='undefined')readLegacyState()
else{
  saveReady=false
  saveStartup=(async()=>{
    try{
      saveDb=await openSaveDb()
      const raw=await readDb(saveDb)
      if(raw!==null){
        state=World.parse(raw)
        blocked=false;warning=''
      }else readLegacyState()
    }catch(error){
      // Never fall back to a stale legacy snapshot and overwrite an unreadable
      // newer database. A confirmed Import/New world can explicitly replace it.
      readLegacyState() // optional read-only recovery copy, never saved automatically
      blocked=true
      warning=(state?'Storage unavailable • Legacy copy • Export':'Save storage unavailable • Export')+' ('+errorName(error)+')'
      unsavedFailure=true
    }finally{saveReady=true}
  })()
}
let pendingWalk=null
function saveWalk(){
  if(pendingWalk===null)pendingWalk=setTimeout(save,900)
}
function flushWalk(){if(pendingWalk!==null)save()}
if(typeof window!=='undefined'){
  window.addEventListener?.('pagehide',flushWalk)
  window.addEventListener?.('beforeunload',event=>{
    if(state&&(pendingWalk!==null||saveOutstanding||unsavedFailure)){
      event.preventDefault();event.returnValue=''
    }
  })
}
document.addEventListener?.('visibilitychange',()=>{if(document.hidden)flushWalk()})
function save(){
  if(pendingWalk!==null)clearTimeout(pendingWalk)
  pendingWalk=null
  if(blocked||!saveReady||typeof indexedDB!=='undefined'&&!saveDb){
    unsavedFailure=true
    return Promise.resolve(false)
  }
  let raw,work
  const serial=++saveSerial
  ++saveOutstanding
  try{
    // Capture the exact state now; each IDB transaction runs in call order.
    // A transaction completion, not a request success, is the commit receipt.
    raw=JSON.stringify(state)
    if(saveDb)work=writeDb(saveDb,raw)
    else{
      // Only browsers lacking IndexedDB use the old slot; never create
      // another per-release duplicate. Retain other historical slots.
      localStorage.setItem(key,raw)
      work=Promise.resolve()
    }
  }catch(error){work=Promise.reject(error)}
  const done=work.then(()=>{
    if(serial===saveSerial){warning='';unsavedFailure=false}
    return true
  },error=>{
    if(serial===saveSerial){warning=saveProblem(error);unsavedFailure=true}
    return false
  }).finally(()=>{--saveOutstanding})
  lastWrite=done
  return done
}
async function loadSaved(){
  await saveStartup
  await lastWrite
  if(typeof indexedDB!=='undefined'&&!saveDb)throw Error('Save storage unavailable')
  const raw=saveDb?await readDb(saveDb):readLegacy()
  // If the DB is accessible but no snapshot exists yet, use the legacy source.
  const data=raw??readLegacy()
  if(data===null||data===undefined)throw Error('No save')
  return World.parse(data)
}
const gold='#ffdb85', white='#fff5d6', mint='#9bf4ce'
const millFrames={thread:0,cloth:1,lumber:2,parts:3,cut:4,masonry:5,kindling:6,charcoal:7,deposit:8,stump:9,bush:10,spindle:11,bench:12,carpenter:13,artisan:14,brocade:15}
const millImage=(scene,id,x,y,size)=>scene.add.image(x,y,'mill',String(millFrames[id])).setDisplaySize(size,size)
const loadText=s=>World.usedSlots(s)+'/'+World.slots(s)
const itemName=k=>World.title(k)!==k?World.title(k):({roots:'Wild roots',rations:'Mixed rations'}[k]||k[0].toUpperCase()+k.slice(1))
const amount=(bag,k)=>k in World.vessels?(bag[k]===null?'—':bag[k]+'/'+World.vessels[k]):bag[k]
const icons={berries:7,mushrooms:10,roots:11,cloudberries:12,rations:7,sticks:4,stones:5,fiber:6,wood:8}
function beeArt(scene,id,x,y,size){
  const g=scene.add.graphics({x,y}),u=size/20
  const block=(a,b,w,h,c)=>g.fillStyle(c).fillRect((a-10)*u,(b-10)*u,w*u,h*u)
  const ink=0x372032
  if(id==='hive'){
    for(let i=0;i<5;i++){
      const a=[6,4,2,2,4][i]
      block(a-1,2+i*3,22-2*a,4,ink)
      block(a,2+i*3,20-2*a,3,0xe38c22)
      block(a,2+i*3,19-2*a,1,0xffdf70)
    }
    block(8,11,4,5,ink)
  }
  return g
}
function buzz(scene,layer,x,y,size,zone){
  layer.add(beeArt(scene,'hive',x,y,size))
  const color=World.hiveFor(state,zone).color
  for(const d of [-1,1]){
    const g=scene.add.graphics({x:x+d*size*.57,y:y-d*size*.25})
    g.fillStyle(0xfffbd6).fillEllipse(0,-3,6,5)
    g.fillStyle(0x241928).fillEllipse(0,0,10,6)
    g.fillStyle(color).fillRect(-3,-2,2,4).fillRect(1,-2,2,4)
    layer.add(g)
    if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      scene.tweens.add({targets:g,x:g.x-d*size*.38,y:g.y-d*5,yoyo:true,repeat:-1,duration:420-zone*65})
  }
}
function vesselIcon(scene,id,x,y,size){
  const g=scene.add.graphics({x,y}),u=size/20
  const rect=(a,b,w,h,c)=>g.fillStyle(c).fillRect((a-10)*u,(b-10)*u,w*u,h*u)
  const wood=false
  rect(7,1,6,6,0x422619)
  rect(8,1,4,3,0xecad58)
  rect(wood?2:4,6,wood?16:12,11,0x36251d)
  rect(5,5,10,14,0x36251d)
  rect(6,6,8,12,wood?0xca843c:0x469fc5)
  rect(wood?3:5,7,wood?14:10,9,wood?0xb06b35:0x2780ae)
  rect(7,7,2,6,wood?0xf1ba61:0xb3f6ff)
  rect(6,4,8,2,0xffd785)
  if(wood) for(const y of [8,14]) rect(3,y,14,2,0x58351f)
  return g
}
// Row-major order of the KAN workshop atlas. All views share these frames.
const wildFrames=[...World.honeys,'thorns','quicksand']
const fishingFrames=['iceHole','goldCleats','ironRod','magicRod','frostfin','negaFrostfin','frostmaw','negaFrostmaw','grilledFish','negaGrilledFish','fishsticks','negaFishsticks']
const fishingArt=(scene,id,x,y,size)=>fishingFrames.includes(id)?scene.add.image(x,y,'iceFishing',fishingFrames.indexOf(id)).setDisplaySize(size,size):null
const guardianFrames=['monarch','widow','talon','spike','grain','bread','berryBread','snowPie','millstone','unicornGrace','galeFeather','guardianAmulet',...World.guardianParts]
const guardianSprite=(scene,id,x,y,size)=>scene.add.image(x,y,'guardians',id).setDisplaySize(size,size)
const natureSprite=(scene,id,x,y,size)=>houseFrames.includes(id)?guardianSprite(scene,id,x,y,size):scene.add.image(x,y,World.rarePlants.includes(id)?'rare':'wild',id).setDisplaySize(size,size)
const craftFrames=['craftHouse','alchemy','enchant','oven',
  'furnace','copper','iron','canteen','ironFlask','copperFlask','campfire','pot',
  'jelly','jam','stew','apiary']
const craftSprite=(scene,id,x,y,size)=>scene.add.image(x,y,'craft',id).setDisplaySize(size,size)
const forgedTypes=['Pick','Axe','Knife','Hammer','Shovel','Hoe','Sickle']
const forgedIds=['copper','iron',...World.negaMetals].flatMap(m=>forgedTypes.map(t=>m+t))
const forgedImage=(scene,id,x,y,size)=>{
  const i=forgedIds.indexOf(id)
  return i>=0?scene.add.image(x,y,'forgedTools',i).setDisplaySize(size,size):null
}
const metalImage=(scene,id,x,y,size)=>{
  const n=World.negaOre.indexOf(id)
  if(n>=0) return scene.add.image(x,y,'metalsAndWurms',n).setDisplaySize(size,size)
  return (highlandFrames.includes(id)?scene.add.image(x,y,'highlands',id):scene.add.image(x,y,id)).setDisplaySize(size,size)
}
const highlandFrames=['copperOre','ironOre','ripe','copperSickle','ironSickle','wheat']
const specialArt=highlandFrames
const houseFrames=['grain','bread','berryBread','snowPie','millstone','unicornGrace','galeFeather','guardianAmulet',...World.guardianParts]
const negaReskin=(scene,id,x,y,size)=>{
  const ore=World.negaOre.indexOf(id),metal=World.negaMetals.indexOf(id),raw=World.negaCrops.indexOf(id),meal=World.negaMeals.indexOf(id),reward=World.negaRewards.indexOf(id)
  const bake=World.negaBakes.indexOf(id),collection=World.apiaryCollections.indexOf(id),tier=World.apiaryUpgrades.indexOf(id)
  if(id==='deliveryBox')return scene.add.image(x,y,'deliveryBox').setDisplaySize(size,size)
  if(id==='magicFlask')return scene.add.image(x,y,'magicFlask').setDisplaySize(size,size)
  if(bake>=0)return guardianSprite(scene,['berryBread','bread','snowPie','snowPie','bread'][bake],x,y,size).setTint([0xc3afd9,0xc1d0a6,0xb3a9cf,0xaacbf9,0xe0b2ba][bake])
  const honeyIndex=collection>=4?collection-4:World.negaHoneys.indexOf(id)
  if(honeyIndex>=0)return scene.add.image(x,y,'wild','forestHoney').setDisplaySize(size,size).setTint([0xeaaa76,0x91a76b,0xf47748,0x88b9e5][honeyIndex])
  if(tier>=0)return craftSprite(scene,'apiary',x,y,size).setTint([0xc0d5e9,0xffd27e][tier])
  if(ore>=0)return metalImage(scene,id,x,y,size)
  if(metal>=0)return scene.add.image(x,y,'metalsAndWurms',metal+4).setDisplaySize(size,size)
  if(raw>=0)return scene.sprite(x,y,[7,10,11,12][raw],size).setTint(0xbf84dd)
  if(meal>=0)return craftSprite(scene,['jam','stew','stew','jelly','jelly'][meal],x,y,size).setTint(0xb2afd9)
  if(reward>=0)return guardianSprite(scene,['mycelialHeart','winterHeart','galeCore','unicornGrace'][reward],x,y,size).setTint(0xc28fee)
}
const potionArt=(scene,id,x,y,size)=>World.potions.includes(id)&&scene.add.image(x,y,id).setDisplaySize(size,size)
const material=(scene,id,x,y,size)=>fishingArt(scene,id,x,y,size)||potionArt(scene,id,x,y,size)||negaReskin(scene,id,x,y,size)|| (craftFrames.includes(id)?craftSprite(scene,id,x,y,size):World.honeys.includes(id)||World.rarePlants.includes(id)?natureSprite(scene,id,x,y,size):houseFrames.includes(id)?guardianSprite(scene,id,x,y,size):specialArt.includes(id)?metalImage(scene,id,x,y,size):
  /^(parts|masonry)[23]$/.test(id)?millImage(scene,id.slice(0,-1),x,y,size).setTint(id.endsWith('2')?0xff9955:0x9ce4ff):
  id in World.vessels?vesselIcon(scene,id,x,y,size):/^(copper|iron)/.test(id)?metalImage(scene,id,x,y,size):World.refined.includes(id)?millImage(scene,id,x,y,size):scene.sprite(x,y,icons[id],size))
const benchId=s=>s.artisan?'artisan':s.carpenter?'carpenter':'bench'
const frames={stick:4,stone:5,fiber:6,tree:8,water:9}
const arrows={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],
  w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]}
function dimensions(){
  const w=root.clientWidth||innerWidth,h=root.clientHeight||innerHeight
  const scale=w<h?Math.max(270/w,430/h,Math.min(405/w,740/h,1)):Math.max(460/w,228/h,Math.min(900/w,480/h,1))
  return {width:Math.round(w*scale),height:Math.round(h*scale)}
}
class View extends Phaser.Scene {
  init(){
    this.scale.on('resize',this.redraw,this)
    this.events.once('shutdown',()=>this.scale.off('resize',this.redraw,this))
    this.input.keyboard.on('keydown',e=>{
      if(!e.repeat&&!e.ctrlKey&&!e.metaKey) this.keypress?.(e.key.length===1?e.key.toLowerCase():e.key)
    })
  }
  redraw(){
    if(!this.textures.exists('lands')||!this.textures.exists('atlas')||!this.textures.exists('meadow')) return
    this.tweens.killAll()
    // DisplayList.removeAll(true) only unlinks and skips callbacks.
    // Explicit destruction releases input zones, text textures and containers.
    for(const child of this.children.list.slice()) child.destroy()
    this.w=this.scale.width
    this.h=this.scale.height
    this.p=this.h>this.w
    this.draw()
  }
  label(x,y,str,size=14,color=white,max=this.w-12){
    const t=this.add.text(Math.round(x),Math.round(y),String(str),{
      fontFamily:'Arial, sans-serif',fontStyle:'bold',fontSize:size+'px',color,
      stroke:'#0a111e',strokeThickness:3,align:'center',resolution:2
    }).setOrigin(.5)
    if(t.width>max) t.setScale(max/t.width)
    return t
  }
  panel(x,y,w,h,fill=0x102336,border=0xca9352,alpha=.94){
    const g=this.add.graphics()
    g.fillStyle(0x080f19,.85).fillRoundedRect(x-w/2-1,y-h/2,w+2,h+3,7)
    g.fillStyle(fill,alpha).fillRoundedRect(x-w/2,y-h/2,w,h,6)
    g.lineStyle(1.5,border).strokeRoundedRect(x-w/2,y-h/2,w,h,6)
    g.lineStyle(1,0xffffff,.14).lineBetween(x-w/2+6,y-h/2+3,x+w/2-6,y-h/2+3)
    return g
  }
  button(x,y,w,h,str,fn,hot=false,size=15,fill=null){
    this.panel(x,y,w-3,h-4,fill??(hot?0x98421c:0x163348),hot?0xffda78:0x90aeaa)
    const dir=['▲','▶','▼','◀'].indexOf(str)
    if(dir<0) this.label(x,y,str,size,fn?(hot?gold:white):'#acb8bf',w-9)
    else this.add.triangle(x,y,0,14,10,0,20,14,0xffe7af).setAngle(90*dir)
    if(!fn) return
    return this.add.zone(x,y,w,h).setInteractive({useHandCursor:true}).on('pointerdown',fn)
  }
  sprite(x,y,index,size){
    return this.add.image(x,y,'atlas',String(index)).setDisplaySize(size,size)
  }
  backdrop(zone=0,height=this.h){
    const w=this.w
    const aspect=state?.world===2?4:zone?3:1.5
    const width=Math.max(w*1.1,height*aspect)
    const bg=this.add.image(w/2,height/2,zone?'lands':'meadow',zone?String(zone):undefined)
      .setDisplaySize(width,Math.max(height,width/aspect))
    if(state?.world===2&&this.textures.exists('negaLands')){
      const w=bg.displayWidth,h=bg.displayHeight
      bg.setTexture('negaLands',String(zone)).setDisplaySize(w,h)
    }
    return bg
  }
}
class Title extends View {
  constructor(){super('Title')}
  preload(){
    this.load.spritesheet('metalsAndWurms','assets/metalsAndWurms.webp',{frameWidth:192,frameHeight:192})
    this.load.spritesheet('forgedTools','assets/forgedTools.webp',{frameWidth:192,frameHeight:192})
    this.load.spritesheet('fineTools','assets/fineTools.webp',{frameWidth:192,frameHeight:192})
    this.load.image('iceCleats','assets/iceCleats.webp')
    this.load.spritesheet('iceFishing','assets/iceFishing.webp',{frameWidth:192,frameHeight:192})
    this.load.image('queenBee','assets/queenBee.webp')
    this.load.image('magicFlask','assets/magicFlask.webp')
    this.load.image('deliveryBox','assets/deliveryBox.webp')
    this.load.image('negaLands','assets/negaLands.webp')
    for(const id of ['surf','fireWall','heatLining','beekeeperSuit','healthPotion','manaPotion']) this.load.image(id,'assets/'+id+'.webp')
    if(this.textures.exists('lands')) return
    const loading=this.add.text(this.scale.width/2,this.scale.height/2,'EVERCRAFT   •   Loading',{fontSize:'18px'}).setOrigin(.5)
    this.load.on('progress',n=>loading.setText('EVERCRAFT   '+Math.floor(100*n)+'%'))
    for(const id of ['atlas','meadow','lands','build','gear','furniture','rooms','mill','highlands','hoes','craft','wild','rare','guardians']) this.load.image(id,'assets/'+id+'.webp')
  }
  create(){
    if(!saveReady)saveStartup.then(()=>{if(this.scene.isActive())this.redraw()})
    const atlas=this.textures.get('atlas')
    if(atlas.has('0')) return this.redraw()
    for(const [id,n] of [['build',2],['gear',3],['furniture',3],['mill',4]]){
      const sheet=this.textures.get(id),img=sheet.getSourceImage(),size=Math.floor(img.width/n)
      for(let i=0;i<n*n;i++) sheet.add(String(i),0,(i%n)*size,Math.floor(i/n)*size,size,size)
    }
    const hoes=this.textures.get('hoes')
    hoes.add('copperHoe',0,0,0,256,256)
    hoes.add('ironHoe',0,256,0,256,256)
    const highlands=this.textures.get('highlands')
    highlandFrames.forEach((name,i)=>highlands.add(name,0,i%3*256,Math.floor(i/3)*256,256,256))
    const craft=this.textures.get('craft')
    const side=craft.getSourceImage().width/4
    craftFrames.forEach((id,i)=>craft.add(id,0,i%4*side,Math.floor(i/4)*side,side,side))
    for(const [key,ids,cols] of [['wild',wildFrames,3],['rare',World.rarePlants.filter(id=>!houseFrames.includes(id)),2]]){
      const sheet=this.textures.get(key)
      ids.forEach((id,i)=>sheet.add(id,0,i%cols*256,Math.floor(i/cols)*256,256,256))
    }
    const guardianSheet=this.textures.get('guardians')
    guardianFrames.forEach((id,i)=>guardianSheet.add(id,0,i%4*256,Math.floor(i/4)*256,256,256))
    const rooms=this.textures.get('rooms'),image=rooms.getSourceImage()
    const half=Math.floor(image.height/2)
    rooms.add('house',0,0,0,image.width,half)
    rooms.add('shop',0,0,half,image.width,half)
    const cuts=[0,316,621,929,1254]
    for(let i=0;i<16;i++){
      const row=i>>2
      atlas.add(String(i),0,Math.floor(i%4*313.5),cuts[row],313,cuts[row+1]-cuts[row])
    }
    atlas.add('ripples',0,440,806,65,61)
    atlas.add('reeds',0,493,655,93,132)
    const lands=this.textures.get('lands'), img=lands.getSourceImage()
    for(let i=0;i<3;i++) lands.add(String(i+1),0,0,Math.round(i*img.height/3),img.width,Math.floor(img.height/3))
    const negaLands=this.textures.get('negaLands'),negaImg=negaLands.getSourceImage()
    for(let i=0;i<4;i++) negaLands.add(String(i),0,0,Math.round(i*negaImg.height/4),negaImg.width,Math.floor(negaImg.height/4))
    this.redraw()
  }
  play(){
    if(!saveReady)return
    if(!state) state=World.start()
    save()
    this.scene.start('Field',{message:warning||(!state.turn?'No memory. Just a pack.':'')})
  }
  keypress(k){if(k==='Enter'||k===' ') this.play()}
  draw(){
    const {w,h}=this
    this.backdrop()
    const size=Math.min(w*.15,h*.22,88)
    const logo=this.label(w/2,h*.21,'EVERCRAFT',size,gold,w*.94)
    logo.setFontFamily('Georgia, serif').setStroke('#381d19',size*.095).setShadow(1,4,'#131727',0,true,true)
    if(logo.displayWidth>w*.95) logo.setScale(w*.95/logo.width)
    this.label(w/2,h*.21+size*.7,'E A R N   Y O U R   K E E P',Math.min(19,size*.32))
    const hero=this.sprite(w/2,h*.69,0,h*.33).setOrigin(.5,1)
    this.tweens.add({targets:hero,y:hero.y-3,duration:1100,yoyo:true,repeat:-1})
    this.button(w/2,h*.81,Math.min(w*.78,255),Math.min(58,h*.2),!saveReady?'Reading save…':state?'Continue   ▸':'Awaken   ▸',saveReady?()=>this.play():null,true,21)
    this.label(w/2,h*.95,warning||'v0.0.49   •   Touch or Enter',13)
  }
}
class Field extends View {
  constructor(){super('Field')}
  create(data){
    if(state.fight){this.scene.start('Battle');return}
    this.route=[]
    this.hold=null
    this.casting=false
    this.until=0
    this.face=1
    this.notice(data.message||'')
    this.mealWait=0
    this.input.on('pointerup',()=>this.hold=null)
    this.input.on('gameout',()=>this.hold=null)
    this.input.keyboard.on('keyup',e=>{if(arrows[e.key]) this.hold=null})
    this.redraw()
  }
  redraw(){
    // A resize cancels only the presentation; the cast was already saved.
    if(this.casting){
      this.casting=false
      if(state.fight)return this.scene.start('Battle')
    }
    super.redraw()
  }
  button(x,y,w,h,label,fn,...args){
    return super.button(x,y,w,h,label,fn?(...e)=>{if(!this.casting)fn(...e)}:null,...args)
  }
  keypress(k){
    if(state.fight||this.casting) return
    if(k==='l') this.scene.start('Growth')
    else if(k==='h'&&state.shack&&World.home(state)) this.scene.start('Interior',{room:'shack'})
    else if(k==='j'&&state.workshop&&World.home(state)) this.scene.start('Interior',{room:'workshop'})
    else if(k==='x'&&state.deliveryBox&&World.home(state)) this.scene.start('Exchange')
    else if(k==='m') this.scene.start('Chart')
    else if(k==='n'&&state.spikeWon) this.scene.start('Mantle')
    else if(k==='3'&&World.healStatus(state).unlocked) this.action('heal')
    else if(k==='p'&&state.spikeWon) this.action('portal')
    else if(arrows[k]) this.walk(arrows[k])
    else if(k==='i'||k==='c'||k==='Escape') this.scene.start(({i:'Bag',c:'Craft',Escape:'Menu'})[k],{})
    else if(['e','f','r','v',' '].includes(k)) this.action(({e:this.context,f:'eat',r:'drink',v:'fill',' ':'rest'})[k])
  }
  walk(dir,pointer){
    if(this.casting)return
    this.route=[]
    this.hold={dir,pointer}
    this.action('move',...dir)
    this.until=this.time.now+285
  }
  notice(text){
    this.message=text
    this.clearAt=this.time.now+2200
  }
  update(now){
    if(state.fight||this.casting) return
    if(this.saveWarning!==warning&&!this.swinging){this.redraw()}
    if(this.message&&now>=this.clearAt){
      this.message=''
      this.redraw()
    }
    if(this.mealWait){
      const n=Math.max(0,Math.ceil((state.nextMeal-Date.now())/1000))
      if(this.mealWait!==n){
        this.mealWait=n
        this.notice(n?'Digesting • '+n+'s':state.st>=World.cap(state)&&state.hp>=World.health(state)?'HP and stamina full':'Ready to eat')
        this.redraw()
      }
    }
    if(now<this.until) return
    if(this.hold?.pointer&&!this.hold.pointer.isDown) this.hold=null
    const dir=this.hold?.dir||this.route.shift()
    if(dir){
      this.action('move',...dir)
      this.until=now+170
    }
  }
  swing(tool,kind){
    const {hero,cx,cy,stride:u}=this.pose
    const slice=kind==='fiber'||kind==='wheat',chop=kind==='tree'
    const duration=slice?165:chop?245:300
    const size=u*(slice?.46:chop?.66:.74)
    const blade=gearImage(this,tool,0,0,kind==='wheat'?size*1.25:size).setOrigin(.23,.78)
    hero.setFlipX(false)
    const grip=this.add.circle(0,0,u*.053,0xb96c36).setStrokeStyle(1,0x372128)
    const x=cx+u*.36,y=cy-u*(slice?.18:chop?.29:.22)
    const start=hero.x
    this.swinging=true
    this.tweens.addCounter({from:0,to:1,duration,onUpdate:tween=>{
      const t=tween.getValue()
      const pull=Math.min(1,t/.48)
      const strike=Math.max(0,(t-.48)/.52)**2
      const lean=strike*1.6-pull
      hero.setAngle(8*lean).setX(start+u*.055*lean)
      const angle=slice?10-21*pull+65*strike:12-(chop?65:105)*pull+(chop?112:160)*strike
      blade.setAngle(angle)
      const reach=size*(slice?.69:.59)
      const tx=x-reach*Math.cos((angle-45)*Math.PI/180)
      const ty=y-reach*Math.sin((angle-45)*Math.PI/180)
      const gx=cx+u*(.035-.11*pull),gy=cy-u*(.5+(slice?0:.15)*pull)
      grip.setPosition(gx+(tx-gx)*strike,gy+(ty-gy)*strike)
      blade.setPosition(grip.x,grip.y)
    },onComplete:()=>{
      this.redraw()
      const color=slice?0xc8ff78:chop?0xffc678:0xcceaff
      for(let i=0;i<7;i++){
        const chip=this.add.rectangle(x,y,u*.065,u*.03,i%2?color:0xffefbe)
        this.tweens.add({targets:chip,x:x+(i-3)*u*.095,y:y-u*(.13+.12*(i%3)),
          angle:i*71,alpha:0,duration:190+i*19,ease:'Quad.out',onComplete:()=>chip.destroy()})
      }
    }})
  }
  castFishing(cast,loot){
    const {hero,cx,cy,stride:u,depth}=this.pose
    const hx=cx+cast.dx*u,hy=cy+cast.dy*depth-depth*.18
    const side=cast.dx||this.face||1, gx=cx+side*u*.09,gy=cy-u*.42
    const aim=Math.atan2(hy-gy,hx-gx),size=u*.76
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finish=()=>{
      this.casting=false
      if(state.fight)return this.scene.start('Battle')
      this.redraw()
    }
    this.casting=true
    this.route=[];this.hold=null
    this.tweens.killTweensOf(hero)
    hero.setFrame('0').setAngle(0).setFlipX(side<0)
    const rod=gearImage(this,cast.rod,gx,gy,size).setOrigin(.075,.925).setDepth(20)
    const line=this.add.graphics().setDepth(21)
    // Reuse the very same inventory artwork for the actual catch.
    const catchSize=Math.max(30,u*.56)
    const item=loot&&material(this,loot.id,hx,hy,catchSize).setDepth(25).setAlpha(0)
    const tag=loot&&this.label(hx,hy-catchSize*.56,'+'+loot.count+' '+itemName(loot.id),14,gold,Math.min(180,this.w-16)).setDepth(26).setAlpha(0)
    const paint=t=>{
      const pull=Math.min(1,t/.21),casted=Math.max(0,Math.min(1,(t-.21)/.24))
      const extend=1-(1-casted)**2
      const retrieve=Math.max(0,Math.min(1,(t-.58)/.21))
      const a=aim-side*.95*pull*(1-extend)-side*.42*retrieve
      rod.setAngle(a*180/Math.PI+45)
      hero.setAngle(side*(-5*pull*(1-extend)+4*extend*(1-retrieve)))
      const reach=size*1.13,tx=gx+reach*Math.cos(a),ty=gy+reach*Math.sin(a)
      line.clear()
      if(t>.21){
        const f=Math.min(1,(t-.21)/.24),endX=tx+(hx-tx)*f,endY=ty+(hy-ty)*f-Math.sin(Math.PI*f)*u*.50
        line.lineStyle(1.4,cast.rod==='magicRod'?0x86f4ff:0xf7e6b3,.94)
        line.beginPath().moveTo(tx,ty).lineTo((tx+endX)/2,(ty+endY)/2-u*.10*Math.sin(Math.PI*f)).lineTo(endX,endY).strokePath()
        if(t<.49)line.fillStyle(0xffc761,1).fillCircle(endX,endY,Math.max(2,u*.037))
        if(t>=.42&&t<=.76){
          const r=(t-.42)/.34
          line.lineStyle(2,0xbffaff,1-r).strokeEllipse(hx,hy,u*(.12+.64*r),u*(.06+.25*r))
          for(let i=0;i<7;i++){
            const angle=i*Math.PI*2/7
            line.fillStyle(i%2?0xd8f7ff:0x74d8f6,1-r).fillCircle(hx+Math.cos(angle)*u*.29*r,hy-u*.32*Math.sin(Math.PI*r)+Math.sin(angle)*u*.10*r,Math.max(1,2.7*(1-r)))
          }
        }
      }
      if(item){
        const rise=Math.max(0,Math.min(1,(t-.43)/.30)),lift=Math.sin(rise*Math.PI/2)
        const x=hx+(cx-hx)*.23*lift,y=hy-u*.66*lift
        item.setPosition(x,y).setAlpha(rise?1:0).setDisplaySize(catchSize*(.55+.45*lift),catchSize*(.55+.45*lift)).setAngle(side*16*(1-lift))
        tag.setPosition(x,Math.max(55,y-catchSize*.61)).setAlpha(rise>.25?1:0)
      }
    }
    if(reduced){
      // No motion, but preserve the same catch visibility and input cadence.
      paint(1)
      this.tweens.addCounter({from:0,to:1,duration:loot?600:460,onComplete:finish})
    }else this.tweens.addCounter({from:0,to:1,duration:loot?600:460,onUpdate:tween=>paint(tween.getValue()),onComplete:finish})
  }
  obstacle(layer,kind,x,y,w,h,zone){
    if(kind==='iceHole'){
      const hole=this.add.image(x,y-h*.18,'iceFishing',0).setDisplaySize(w+1,h*1.08)
      if(state.world===2)hole.setTint(0xd5b3ff)
      layer.add(hole)
      return
    }
    if(kind==='ice'){
      const sheet=this.add.image(x,y-h*.18,'atlas','ripples').setDisplaySize(w+1,h+1)
      sheet.setTint(0xfaffff,0x91eaff,0x77cdfb,0xeaffff)
      layer.add(sheet)
      const gleam=this.add.graphics().fillStyle(0xe4feff,.4)
      gleam.fillRect(x-w/2,y-h*.68,w+1,h+1)
      gleam.lineStyle(2,0xffffff,.75)
      for(const d of [-.2,0]) gleam.lineBetween(x+w*d,y,x+w*(d+.32),y-h*.37)
      layer.add(gleam)
      return
    }
    if(kind==='iceWall'){
      const ridge=millImage(this,'deposit',x,y,w*1.2).setOrigin(.5,.86)
      ridge.setTint(0xbcffff,0xffffff,0x579fff,0x9bf8ff)
      layer.add(ridge)
      layer.add(natureSprite(this,'frostBloom',x,y-h*.77,w*.7))
      return
    }
    const sand=kind==='quicksand'
    const size=Math.min(w*1.04,h*(sand?1.45:1.65))
    const bush=natureSprite(this,kind,x,y,size).setOrigin(.5,sand?.58:.88)
    if(zone===3) bush.setTint(0x9cffff,0xffffff,0x5dbbff,0x92dbff)
    else if(!sand&&zone===1) bush.setTint(0xff9999)
    layer.add(bush)
  }
  pond(layer,a,b,x,y,w,h){
    // Join wet neighbours at tile boundaries. Only exposed edges get banks.
    const wet=(i,j)=>World.tile(state,a+i,b+j).k==='water'
    const l=x-w/2,t=y-h*.68
    const surface=this.add.image(x,t+h/2,'atlas','ripples').setDisplaySize(w+1,h+1)
      .setFlip(a%2!==0,b%2!==0).setTint(0x71b6d3)
    const g=this.add.graphics()
    layer.add([surface,g])
    const bank=(ox,oy,dx,dy)=>{
      for(let i=0;i<14;i++){
        const f=(i+.5)/14
        const wobble=h*.056*Math.sin(i*1.32+a+b)
        const px=ox+dx*f+(dy?wobble:0),py=oy+dy*f+(dx?wobble:0)
        const r=h*(.09+.064*Math.sin(i*.97+a+b)**2)
        g.fillStyle(0x82dddf,.24).fillCircle(px,py,r*1.14)
        g.fillStyle(0x503d28).fillCircle(px,py,r)
        g.fillStyle(i%4?0x64872a:0x999167).fillCircle(px,py-r*.27,r*.82)
        g.fillStyle(i%4?0xabbf39:0xcfc190).fillCircle(px,py-r*.58,r*.39)
      }
    }
    const left=!wet(-1,0),right=!wet(1,0),top=!wet(0,-1)
    if(left) bank(l,t,0,h)
    if(right) bank(l+w,t,0,h)
    if(top) bank(l,t,w,0)
    if(!wet(0,1)) bank(l,t+h,w,0)
    if((left||right||top)&&(a+b)%2===0){
      layer.add(this.add.image(left?l:right?l+w:x,t+h*.06,'atlas','reeds')
        .setDisplaySize(h*.52,h*.74).setOrigin(.5,1))
    }
  }
  action(k,dx,dy){
    if(this.casting||this.swinging&&['gather','fish'].includes(k)) return
    if(k!=='move'){this.route=[];this.hold=null}
    const harvest=k==='gather'&&World.tile(state)
    const kind=harvest&&harvest.k
    const tool=kind&&World.gatherTool(state,kind)
    let cast=null
    if(k==='fish'&&!World.canClaimSpoils(state)){
      const spot=World.fishingSpot(state,dx,dy),rod=World.fishingRod(state)
      if(spot&&rod){
        const [x,y]=spot.split(',').map(Number)
        const items=[World.fishRaw[state.world-1],...World.fishingSalvage(state)]
        cast={rod,dx:x-state.x,dy:y-state.y,items,counts:items.map(id=>state[id]),skill:state.skill.fishing}
      }
    }
    const before=state.xp,result=World.act(state,k,dx,dy)
    if(cast&&(state.skill.fishing>cast.skill||state.fishFight&&state.fight)){
      const i=cast.items.findIndex((id,j)=>state[id]>cast.counts[j])
      const loot=i<0?null:{id:cast.items[i],count:state[cast.items[i]]-cast.counts[i]}
      this.notice(result)
      document.querySelector('#live').textContent=result
      save()
      if(this.pose)return this.castFishing(cast,loot)
    }
    if(state.fight){
      save()
      return this.scene.start('Battle')
    }
    const xp=state.xp-before
    this.notice([!harvest.hive&&tool&&result.startsWith('+')&&gearName(tool),result,xp&&'+'+xp+' XP'].filter(Boolean).join(' • '))
    if(harvest.hive&&(result.startsWith('+')||result.startsWith('Stung!'))){
      this.clearAt=this.time.now+4200
      if(World.hiveFor(state,harvest.zone).sting&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
        this.cameras.main.flash(240,255,82,20,false)
    }
    this.mealWait=k==='eat'&&state.nextMeal>Date.now()?Math.ceil((state.nextMeal-Date.now())/1000):0
    const moved=k==='move'&&!result
    if(!moved){this.route=[];this.hold=null}
    if(k==='move'&&dx) this.face=dx
    if(moved) saveWalk()
    else save()
    if(tool&&(result.startsWith('+')||result.startsWith('Chop •'))&&['tree','fiber','wheat','deposit','copperOre','ironOre',...World.negaOre].includes(kind)
      && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) return this.swing(tool,kind)
    this.slide=moved||result.startsWith('Slid ')?[dx,dy]:null
    this.redraw()
  }
  target(i,j){
    if(this.casting)return
    this.hold=null
    this.route=[]
    if(!i&&!j) return this.action(this.context)
    const target=World.tile(state,state.x+i,state.y+j).k
    const pond=target==='water',hole=target==='iceHole'
    // Clicking a hole is a fishing request, not a request to fall into it.
    if(hole&&Math.abs(i)+Math.abs(j)===1)return this.action('fish',i,j)
    while(i||j){
      if(hole&&Math.abs(i)+Math.abs(j)===1)break
      if(pond&&Math.abs(i)+Math.abs(j)===1){
        if(!this.route.length) this.action('drink')
        break
      }
      const x=i?Math.sign(i):0,y=i?0:Math.sign(j)
      this.route.push([x,y])
      i-=x
      j-=y
    }
    this.until=0
  }
  draw(){
    this.swinging=false
    this.saveWarning=warning
    const {w,h,p}=this,s=state,t=World.tile(s)
    const pad=Math.min(60,p?(w-10)/6:Math.min(h*.19,w/10)),bottom=p?pad*3+10:0
    const field=h-bottom
    const bg=this.backdrop(t.zone,field)
    bg.y=field*.5
    const offset=Math.sin(s.x*.14)*w*.043
    bg.x+=offset
    const cx=w/2,cy=field*.747
    const stride=Math.min(w/(p?4.45:7),field*.265,112)
    const depth=Math.min(field*.154,stride*.69)
    if(World.home(s)){
      const unit=Math.min(w*.35,field*.32)
      if(s.shack) gearImage(this,'shack',cx-unit*.84,field*.41,unit)
      if(s.workshop) gearImage(this,s.craftHouse?'craftHouse':'workshop',cx+unit*.8,field*.39,unit*1.12)
      if(s.bench) gearImage(this,benchId(s),cx+unit*.53,field*.51,unit*.5)
      if(s.chests.length) gearImage(this,'chest',cx-unit*.47,field*.51,unit*.48)
    }
    const layer=this.add.container(0,0)
    const range=Math.ceil(cx/stride),limit=s.world===2?(s.flameLimit||256):(s.waterLimit||256)
    for(let j=-1;j<=1;j++){
      const reach=Math.abs(s.y+j)>=limit?range+2:range
      for(let i=-reach;i<=reach;i++){
        const x=cx+i*stride+(i===0?(j===0?.36:.31)*stride:0),y=cy+j*depth
        const r=World.tile(s,s.x+i,s.y+j)
        if(r.k==='waterWall'||r.k==='fireWall'){
          // Anchor each bank to the terrain so a step pans the whole wall.
          const wallTexture=r.k==='fireWall'?'fireWall':'surf'
          const bank=Math.abs(s.y+j)>=limit
          if(bank){
            if((s.x+i)%4===0){
              const wave=this.add.image(cx+i*stride,y+depth*.55,wallTexture)
                .setOrigin(.5,1).setDisplaySize(stride*4.12,depth*(j>0?1.55:2.35))
                .setFlipX(Math.abs(s.x+i)%8===4)
              layer.add(wave)
            }
          }else if(Math.abs(s.x+i)===limit){
            const dir=Math.sign(s.x+i)
            const wave=this.add.image(cx+(i-dir*.51)*stride,y+depth*.58,wallTexture)
              .setOrigin(dir>0?0:1,1).setFlipX(dir<0)
              .setDisplaySize(stride*(range+2),depth*2.32)
            layer.add(wave)
          }
          continue
        }
        if(r.k==='ground'||r.wait&&r.k!=='tree'&&!(r.k==='food'&&[0,3].includes(r.zone))) continue
        if(['thorns','quicksand','iceWall','ice','iceHole'].includes(r.k)){
          this.obstacle(layer,r.k,cx+i*stride,y,stride,depth,r.zone)
          continue
        }
        if(r.k==='water'){
          this.pond(layer,s.x+i,s.y+j,cx+i*stride,y,stride,depth)
          continue
        }
        const ore=r.k.endsWith('Ore')||r.k==='wheat'
        const special=r.wait?(r.k==='tree'?'stump':'bush'):r.k==='deposit'?'deposit':''
        const index=r.k==='food'?[7,10,11,12][r.zone]:frames[r.k]
        const size=stride*(ore?.88:special?.78:r.k==='tree'?(i?1.16:.82):.66)
        if(r.k==='home'&&(i||j)) layer.add(this.label(x,y-6,s.world===2?'PORTAL':'HOME',13,gold))
        else if(r.k!=='home'){
          const item=(World.rarePlants.includes(r.k)?natureSprite(this,r.k,x,y+4,stride*.91):ore?metalImage(this,r.k==='wheat'?'ripe':r.k,x,y+4,size):special?millImage(this,special,x,y+4,size):this.sprite(x,y+4,index,size)).setOrigin(.5,.85)
          layer.add(this.add.ellipse(x,y,size*.85,depth*.27,0x07190d,.46))
          if(s.world===2&&['tree','fiber','food'].includes(r.k)) item.setTint([0xc9bccf,0xd5aaaa,0xbcc5c6,0xc3c5d7][r.zone])
          layer.add(item)
          if(r.hive) buzz(this,layer,x+size*.19,y-size*.39,Math.max(18,size*.31),r.zone)
          if(!i&&!j) item.setAlpha(.95)
          else if(j===1&&i===0) item.setAlpha(.94)
        }
      }
    }
    this.add.ellipse(cx,cy,stride*.78,depth*.36,0x22132b,.55).setStrokeStyle(2,0xffdb69)
    const hero=this.sprite(cx-stride*.105,cy+4,0,stride*1.32).setOrigin(.5,1).setFlipX(this.face<0)
    this.pose={hero,cx,cy,stride,depth}
    if(this.slide){
      const [dx,dy]=this.slide
      this.slide=null
      layer.setPosition(dx*stride,dy*depth)
      this.tweens.add({targets:layer,x:0,y:0,duration:145})
      bg.x+=dx*5
      this.tweens.add({targets:bg,x:bg.x-dx*5,duration:145})
      hero.setFrame(String(1+2*(s.turn%2)))
      this.tweens.add({targets:hero,y:cy-2,duration:70,yoyo:true,onYoyo:()=>hero.setFrame('2'),onComplete:()=>hero.setFrame('0')})
    }
    if(!this.motes){
      this.motes=Array.from({length:14},()=>[Math.random(),Math.random(),Math.random()])
    }
    for(const [a,b,c] of this.motes){
      const dot=this.add.circle(a*w,b*field*.57+32,1+c,0xffeb94,.8)
      this.tweens.add({targets:dot,y:dot.y-14,x:dot.x+7,alpha:.1,duration:950+c*1500,yoyo:true,repeat:-1})
    }
    this.add.zone(cx,cy-depth*.18,w,depth*3.4).setInteractive().on('pointerdown',ptr=>
      this.target(Math.round((ptr.x-cx)/stride),Phaser.Math.Clamp(Math.round((ptr.y-cy+depth*.18)/depth),-1,1)))
    if(World.home(s)){
      const unit=Math.min(w*.35,field*.32)
      for(const [room,side,title] of [['shack',-1,s.cottage?'Cottage':'Shack'],['workshop',1,s.craftHouse?'Craft House':'Workshop']]){
        if(!s[room]) continue
        const x=cx+side*unit*.82,y=field*.41
        this.label(x,Math.max(61,y-unit*.32),'▸ '+title,14,gold,unit+12)
        this.add.zone(x,y,unit*1.12,unit).setInteractive({useHandCursor:true})
          .on('pointerdown',()=>this.scene.start('Interior',{room}))
      }
    }
    if(World.home(s)&&s.deliveryBox){
      const unit=Math.min(w*.35,field*.32),size=unit*.52,py=field*.55
      gearImage(this,'deliveryBox',cx,py,size)
      this.label(cx,py+size*.45,Object.keys(s.delivery.ready).length?'Delivery ready!':'▸ Exchange',13,gold,Math.min(126,w*.42))
      this.add.zone(cx,py,size,size).setInteractive({useHandCursor:true}).on('pointerdown',()=>this.scene.start('Exchange'))
    }
    if(s.spikeWon&&!s.x&&!s.y){
      const size=Math.min(68,field*.18),py=field*.34
      gearImage(this,'recall',cx,py,size).setTint(0xd3aafd)
      this.label(cx,py+size*.43,s.world===2?'RETURN PORTAL':'NEGA PORTAL',13,gold,120)
      this.add.zone(cx,py,size*1.2,size).setInteractive({useHandCursor:true}).on('pointerdown',()=>this.action('portal'))
    }
    const fishSpot=World.fishingSpot(s)
    this.context=World.canClaimSpoils(s)?'gather':!s.x&&!s.y?(s.world===2?'portal':'rest'):s.st<2?'rest':fishSpot&&['ice','ground'].includes(t.k)?'fish':t.k==='ground'&&World.near(s)?'fill':'gather'
    const verb=World.canClaimSpoils(s)?'Collect loot':this.context==='portal'?'Return':this.context==='rest'?(s.x||s.y?'Camp':'Sleep'):this.context==='fill'?'Fill':this.context==='fish'?'Fish −'+World.fishingCost(s)+' ST':t.wait?t.wait+' days':t.k==='deposit'||t.k.endsWith('Ore')?'Mine':t.k==='ground'?'Gather':t.k==='wheat'?'Reap':t.k==='tree'?'Chop':'Gather'
    const colony=t.hive&&World.hiveFor(s,t.zone)
    const hint=fishSpot&&['ice','ground'].includes(t.k)?(World.fishingRod(s)?'Fishing '+s.skill.fishing+' casts • Salvage ×'+World.fishingYield(s)+' • Hole −'+World.iceDamage(s)+' HP':'Ice fishing • Need iron fishing rod'):colony?colony.name+(colony.protected?' • Suit protected':colony.sting?' • Sting −'+colony.sting+' HP':' • Gentle')+' • Honey • '+World.strikesLeft(s,t)+' chops':t.wait?'Returns in '+t.wait+' days':t.k==='deposit'||t.k.endsWith('Ore')?t.name+' • '+World.strikesLeft(s,t)+' strikes left':World.near(s)?'Pond • R drink • V fill':t.k==='ice'?(World.traction(s)?'Ice sheet • Traction':'Ice sheet • Need '+(s.world===2?'silver-gold cleats':'ice cleats')):t.k==='ground'?'Tap a resource to walk':t.k==='tree'?t.name+' • '+World.strikesLeft(s,t)+' chops left':t.k==='home'?(s.spikeWon?(s.world===2?'Return portal • Tap Return':'Portal & Mantle • Menu'):s.shack?'Tap a building to enter':'Home • Tap to sleep'):t.name+' • '+verb
    const status=warning||this.message||(s.combatSpoils?'Loot waiting • Make room, then Collect loot':'')||((World.points(s)||World.perks(s))&&t.k==='ground'?'Tap Lv to spend points':hint)
    document.querySelector('#live').textContent=t.biome+' '+s.x+', '+s.y+'. Stamina '+s.st+'. Pack '+loadText(s)+'. '+status
    const hud=Math.min(154,w*.48)
    this.panel(hud/2+5,26,hud,43)
    ;[['HP',s.hp,World.health(s),0xff6d63],['ST',s.st,World.cap(s),0xa5e565],['MP',s.mp,World.mana(s),0x5cc8ff]].forEach(([name,v,max,col],i)=>{
      const y=13+i*13
      this.add.rectangle(31,y,hud-60,7,0x060f20).setOrigin(0,.5)
      this.add.rectangle(31,y,(hud-60)*v/max,7,col).setOrigin(0,.5)
      this.label(18,y,name,11)
      this.label(hud-13,y,v,11)
    })
    this.add.zone(hud/2+5,26,hud,44).setInteractive().on('pointerdown',()=>{if(!this.casting)this.scene.start('Growth')})
    const info=Math.min(w-hud-59,184)
    this.panel(w-49-info/2,26,info,43)
    this.label(w-49-info/2,18,t.biome+'  '+s.x+', '+s.y,14,gold,info-5)
    const free=World.points(s)+World.perks(s)
    this.label(w-49-info/2,35,free?'Lv '+World.level(s)+'  +'+free+' pts':'Day '+s.day+'  Lv '+World.level(s),13,free?gold:white,info-5)
    this.add.zone(w-49-info/2,26,info,43).setInteractive().on('pointerdown',()=>{if(!this.casting)this.scene.start('Growth')})
    this.button(w-24,26,44,46,'☰',()=>this.scene.start('Menu'),false,22)

    const box=Math.min(p?w-14:w-hud-info-70,304)
    const top=box>=180&&!p
    const compact=!top&&World.home(s)&&s.shack&&field<300
    const bw=top?box:compact?Math.min(245,w-pad*6-20):Math.min(282,w-12)
    const x=top?(hud+w-info-44)/2:cx,y=top?25:compact?field-17:67
    this.panel(x,y,bw,25,0x162530,0xb98944,.84)
    this.label(x,y,status,14,gold,bw-7)
    const left=pad*1.5+5,base=h-1.5*pad-6
    if(p) this.add.rectangle(cx,h-bottom/2,w,bottom,0x0b1b29)
    for(const [label,dx,dy] of [['▲',0,-1],['◀',-1,0],['▶',1,0],['▼',0,1]]){
      this.button(left+dx*pad,base+dy*pad,pad,pad,label,ptr=>this.walk([dx,dy],ptr),false,21)
    }
    this.button(left,base,pad,pad,'Map',()=>this.scene.start('Chart'),false,14)
    const right=w-left,sw=pad*1.44
    const heal=World.healStatus(s)
    this.button(heal.unlocked?right-sw/2:right,base-pad,heal.unlocked?sw:sw*2,pad,colony&&verb==='Chop'?(colony.sting?'Chop −'+colony.sting+' HP':'Chop + honey'):verb,()=>this.action(this.context),true,heal.unlocked?14:18)
    if(heal.unlocked)this.button(right+sw/2,base-pad,sw,pad,heal.label,heal.enabled?()=>this.action('heal'):null,false,14,heal.enabled?0x23684d:0x27313b)
    for(const [i,label,fn] of [
      [0,'Eat '+World.portions(s),()=>this.action('eat')],[1,World.near(s)?(s.world===2?(World.has(s,'magicFlask')?'Purified':'Tainted'):'Pond'):'Sip '+World.sips(s),()=>this.action('drink')],
      [2,'Bag '+loadText(s),()=>this.scene.start('Bag',{})],[3,'Craft',()=>this.scene.start('Craft',{})]]){
      this.button(right+(i%2-.5)*sw,base+(i>>1)*pad,sw,pad,label,fn)
    }
  }
}
// Resource silhouettes grow eyes, jaws and articulated limbs on reveal.
// One motion profile per harvest type: lift, rotation, reach and idle period.
const motion={
  tree:[.07,-32,.28,910],stick:[.21,48,.23,360],stone:[.37,-90,.17,670],
  deposit:[.05,16,.35,1050],copperOre:[.18,-48,.29,510],ironOre:[.32,20,.23,870],
  wheat:[.13,-55,.38,720],fiber:[.04,32,.42,460],food:[.29,-16,.27,550]
}
class Battle extends View {
  constructor(){super('Battle')}
  create(){
    this.busy=false
    const foe=World.opponent(state)
    this.note=foe.pit?foe.name+'! You strike first.':foe.boss?'You strike first.':'Mimic! You strike first.'
    this.reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    this.redraw()
    if(!this.reduced) this.tweens.add({targets:this.monster,scaleX:{from:.25,to:1},scaleY:{from:.1,to:1},duration:380,ease:'Back.Out'})
  }
  keypress(k){
    const command={e:'attack',Enter:'attack',' ':'attack',f:'eat',r:'recall',1:'healthPotion',2:'manaPotion',3:'heal'}[k]
    if(command) this.playTurn(command)
  }
  playTurn(command){
    if(this.busy||!state.fight) return
    if(World.potions.includes(command)&&!World.potionChoice(state,World.potionEffects[command].stat).enabled) return
    if(command==='heal'&&!World.healStatus(state).enabled)return
    const turn=state.turn
    this.note=World.act(state,command)
    save()
    const finish=()=>{
      this.busy=false
      if(state.fight) this.redraw()
      else this.scene.start('Field',{message:this.note})
    }
    if(this.reduced||turn===state.turn||command==='recall') return finish()
    this.busy=true
    const u=this.unit,[lift,tilt,reach]=this.profile
    this.tweens.killAll()
    if(command==='attack'){
      this.tweens.add({targets:this.hero,x:this.hero.x+u*.46,angle:14,duration:110,yoyo:true})
      this.tweens.add({targets:this.monster,x:this.monster.x+u*.13,alpha:.45,delay:100,duration:75,yoyo:true})
    }
    if(state.fight||World.home(state)){
      this.tweens.add({targets:this.monster,x:this.hero.x+u*(.85-reach),y:this.monster.y-u*lift,angle:tilt,delay:260,duration:165,yoyo:true,ease:'Quad.In'})
      this.tweens.add({targets:this.hero,alpha:.3,delay:415,duration:85,yoyo:true})
    }else this.tweens.add({targets:this.monster,alpha:0,scaleY:.08,delay:260,duration:220})
    this.time.delayedCall(610,finish)
  }
  creature(t,x,y,u){
    const k=t.k
    if(state.fishFight){
      this.profile=[.12,-8,.37,800]
      const mob=this.add.container(x,y)
      mob.add(fishingArt(this,state.world===2?'negaFrostmaw':'frostmaw',0,0,u*1.10))
      if(!this.reduced)this.tweens.add({targets:mob,y:y-u*.04,duration:800,yoyo:true,repeat:-1,ease:'Sine.InOut'})
      return mob
    }
    if(state.pitFight){
      this.profile=[.1,-8,.35,750]
      const mob=this.add.container(x,y)
      mob.add(this.add.image(0,0,'metalsAndWurms',state.world===2?7:3).setDisplaySize(u*1.11,u*1.11))
      if(!this.reduced) this.tweens.add({targets:mob,y:y-u*.035,duration:750,yoyo:true,repeat:-1,ease:'Sine.InOut'})
      return mob
    }
    if(state.queenFight){
      this.profile=[.12,-8,.36,650]
      const mob=this.add.container(x,y)
      const art=this.add.image(0,0,'queenBee').setDisplaySize(u*1.05,u*1.05)
      if(state.world===2||t.zone)art.setTint((state.world===2?[0xcaa0d4,0xb2b6a4,0xa58ad6,0xa9c9ed]:[0xffffff,0xc7e3a1,0xc8a8f0,0x9fceef])[t.zone])
      mob.add(art)
      if(!this.reduced)this.tweens.add({targets:mob,y:y-u*.06,duration:650,yoyo:true,repeat:-1,ease:'Sine.InOut'})
      return mob
    }
    if(World.guardians[k]){
      this.profile=[.17,-12,.39,840]
      const mob=this.add.container(x,y)
      const art=guardianSprite(this,World.guardianFor(state,k).art,0,0,u)
      if(state.world===2)art.setTint(0xb493db)
      mob.add(art)
      if(!this.reduced) this.tweens.add({targets:mob,y:y-u*.05,duration:840,yoyo:true,repeat:-1,ease:'Sine.InOut'})
      return mob
    }
    const body=k.endsWith('Ore')||k==='wheat'?metalImage(this,k==='wheat'?'ripe':k,0,0,u):
      k==='deposit'?millImage(this,'deposit',0,0,u):this.sprite(0,0,k==='food'?[7,10,11,12][t.zone]:frames[k],u)
    const mob=this.add.container(x,y)
    const [lift,tilt,reach,period]=this.profile=motion[k]||motion.ironOre
    const tint=k==='tree'?0x995226:k==='wheat'?0xd49832:k==='fiber'||k==='food'?0x5e982e:
      k==='copperOre'?0xc76539:0x677790
    for(const side of [-1,1]){
      const limb=this.add.graphics()
      limb.lineStyle(u*.095,0x241826).beginPath().moveTo(0,0).lineTo(u*.18,u*.1).lineTo(u*reach,-u*.12).strokePath()
      limb.lineStyle(u*.055,tint).beginPath().moveTo(0,0).lineTo(u*.18,u*.1).lineTo(u*reach,-u*.12).strokePath()
      limb.fillStyle(0xffdf92).fillTriangle(u*reach-u*.04,-u*.1,u*reach+u*.04,-u*.1,u*reach,-u*.23)
      limb.setPosition(side*u*.25,u*.09).setScale(side,1)
      mob.add(limb)
      if(!this.reduced) this.tweens.add({targets:limb,angle:side*(20+Math.abs(tilt)/2),duration:period*.62,yoyo:true,repeat:-1})
    }
    if(state.world===2&&['tree','fiber','food'].includes(k)) body.setTint(0xd1bdca)
    mob.add(body)
    const face=this.add.graphics()
    face.fillStyle(0x231324).fillRoundedRect(-20,-9,40,25,8)
    for(const d of [-1,1]){
      face.fillStyle(0xff6d31).fillTriangle(d*18,-8,d*3,-3,d*9,3)
      face.fillStyle(0xffed84).fillRect(d*10-2,-4,4,4)
    }
    face.fillStyle(0xcc4150).fillRect(-13,7,26,6)
    for(let a=-15;a<15;a+=6) face.fillStyle(0xfff0ce).fillTriangle(a,5,a+5,5,a+2,11)
    mob.add(face.setScale(u/100))
    if(!this.reduced) this.tweens.add({targets:mob,y:y-u*(.025+lift*.17),angle:tilt*.08,duration:period,yoyo:true,repeat:-1,ease:'Sine.InOut'})
    return mob
  }
  draw(){
    if(!state.fight) return
    const w=this.w,h=this.h,t=World.tile(state),f=World.opponent(state)
    const span=Math.min(w,660),left=(w-span)/2,c=w/2
    const u=this.unit=Math.min(span*.27,(h-134)*.68,190),y=(h-36)/2
    this.backdrop(t.zone)
    this.add.rectangle(c,h/2,w,h,0x071622,.42)
    this.panel(c,29,span-8,52)
    for(const side of [-1,1]){
      const x=c+side*span*.245,foe=side>0,hp=foe?state.fight:state.hp,max=foe?f.max:World.health(state)
      this.label(x,18,(foe?f.name:'You')+'   '+hp+'/'+max,15,foe?gold:mint,span*.45)
      this.add.rectangle(x,39,span*.41,7,0x040d18)
      this.add.rectangle(x-span*.205,39,span*.41*hp/max,7,foe?0xff854e:0x61dda4).setOrigin(0,.5)
      this.add.ellipse(x,y+u*.48,u*.94,u*.17,0x081328,.65)
      if(foe) this.monster=this.creature(t,x,y,u)
      else this.hero=this.sprite(x,y,0,u*1.13)
    }
    this.panel(c,h-47,span-8,91)
    const stats=gearName(f.weapon)+' • '+f.attack+' ATK / '+f.defense+' DEF • Hit '+f.damage+' • '+state.mp+' MP'
    this.label(c,h-80,stats,14,gold,span-18)
    this.label(c,h-59,warning||this.note,15,white,span-18)
    const compact=span<460
    const actions=[[compact?'Strike':'E Strike','attack'],[(compact?'Eat ':'F Eat ')+World.portions(state),'eat']]
    const descriptions=[]
    for(const [stat,key,color,shortcut] of [['hp','healthPotion',0x90293a,1],['mp','manaPotion',0x184e96,2]]){
      const {count,power,enabled}=World.potionChoice(state,stat)
      const label=stat.toUpperCase()
      actions.push([(compact?'':shortcut+' ')+label+' ×'+count,key,enabled?color:0x27313b,!enabled])
      descriptions.push(shortcut+' '+label+' potions '+count+(enabled?', restores '+power:', unavailable'))
    }
    const heal=World.healStatus(state)
    if(heal.unlocked){
      actions.push([(compact?'':'3 ')+heal.label,'heal',heal.enabled?0x23684d:0x27313b,!heal.enabled])
      descriptions.push('3 Heal, 30 MP, 250 HP twice, '+(heal.turns===4?'second pulse pending':heal.turns?'cooldown '+heal.turns+' turns':heal.enabled?'ready':'insufficient mana'))
    }
    actions.push([compact?'Recall':'R Recall 80','recall'])
    const width=(span-18)/actions.length
    actions.forEach(([name,key,fill,disabled],i)=>this.button(left+9+(i+.5)*width,h-26,width,44,name,
      disabled?null:()=>this.playTurn(key),!i,14,fill))
    document.querySelector('#live').textContent=[this.note,f.name,state.fight+' HP','You '+state.hp+' HP',state.mp+' MP',stats,'E strike, F eat',...descriptions,'R recall 80 mana'].join('. ')
  }
}
class Sheet extends View {
  create(){
    this.note=''
    this.redraw()
  }
  close(message=''){this.scene.start('Field',{message})}
  keypress(k){
    if(k==='Escape'||(k==='i'&&!this.shortcuts.i)||(k==='c'&&!this.shortcuts.c)) this.close()
    else this.shortcuts?.[k]?.()
  }
  frame(title){
    const {w,h}=this
    this.backdrop(World.tile(state).zone)
    this.width=Math.min(w-12,640)
    this.left=(w-this.width)/2
    this.panel(w/2,h/2,this.width,h-12)
    this.label(w/2-34,30,title,21,gold,this.width-90)
    this.button(w/2+this.width/2-40,30,68,41,'Back',()=>this.close(),false,12)
    this.shortcuts={}
  }
}
const iconIds=['robe','uniform','bibs','Hatchet','Hammer','Shovel','knife','lining','recall']
const gearName=id=>id==='mantle'?'Mantle':World.recipes[id]?.[0]||id||'Hands'
const gearImage=(scene,id,x,y,size)=>{
  const reskin=fishingArt(scene,id,x,y,size)||potionArt(scene,id,x,y,size)||negaReskin(scene,id,x,y,size)
  if(reskin)return reskin
  if(['heatLining','beekeeperSuit'].includes(id)) return scene.add.image(x,y,id).setDisplaySize(size,size)
  if(id==='mantle') return scene.add.image(x,y,'gear','0').setDisplaySize(size,size).setTint(0xd6baff)
  const forged=forgedImage(scene,id,x,y,size)
  if(forged)return forged
  const fine=['steel','drill','shears','sickle'].indexOf(id)
  if(fine>=0)return scene.add.image(x,y,'fineTools',fine).setDisplaySize(size,size)
  if(craftFrames.includes(id)) return craftSprite(scene,id,x,y,size)
  if(id==='cleats') return scene.add.image(x,y,'iceCleats').setDisplaySize(size,size)
  if(World.honeys.includes(id)||World.rarePlants.includes(id)) return natureSprite(scene,id,x,y,size)
  if(id in World.vessels) return vesselIcon(scene,id,x,y,size)
  if(id==='copperHoe'||id==='ironHoe') return scene.add.image(x,y,'hoes',id).setDisplaySize(size,size)
  if(houseFrames.includes(id)||specialArt.includes(id)||/^(parts|masonry)[23]$/.test(id)) return material(scene,id,x,y,size)
  if(Object.hasOwn(millFrames,id)) return millImage(scene,id,x,y,size)
  const furniture=[...World.beds,...World.decor,'anvil','loom'].indexOf(id)
  if(furniture>=0) return scene.add.image(x,y,'furniture',String(furniture)).setDisplaySize(size,size)
  if(id==='cottage') id='shack'
  const build=['shack','workshop','chest','bench'].indexOf(id)
  let icon=iconIds.indexOf(id)
  if(['Wizard robe','BDUs','Overalls'].includes(id)) icon=['Wizard robe','BDUs','Overalls'].indexOf(id)
  if(id==='shears') icon=6
  if(icon<0&&build<0) return scene.sprite(x,y,['axe','steel'].includes(id)?13:14,size)
  return scene.add.image(x,y,build<0?'gear':'build',String(build<0?icon:build)).setDisplaySize(size,size)
}
class Book extends Sheet {
  create(data={}){
    this.room=data.room
    this.page=data.page||0
    this.chunk=0
    this.batch=1
    this.box=-1
    this.storagePage=0
    this.gearOnly=false
    this.discardMode=false
    this.put=false
    this.all=true
    super.create()
  }
  close(message=''){
    if(this.room) this.scene.start('Interior',{room:this.room,note:message})
    else super.close(message)
  }
  tabs(names){
    const step=(this.width-16)/names.length
    names.forEach((name,i)=>{
      const go=()=>{this.page=i;this.chunk=0;this.batch=1;this.discardMode=false;this.note='';this.redraw()}
      this.button(this.left+8+step*(i+.5),74,step-2,42,name,go,this.page===i,14)
      this.shortcuts[name[0].toLowerCase()]=go
    })
  }
  grid(list,cols,rows,bottom,draw,inset=0,top=98){
    const dx=(this.width-16-inset)/cols,dy=(this.h-top-bottom)/rows
    list.forEach((id,i)=>{
      const x=this.left+8+inset+dx*(i%cols+.5),y=top+dy*((i/cols|0)+.5)
      const fn=draw(id,x,y,dx-5,dy-5,i)
      if(!fn) return
      this.shortcuts[i+1]=fn
      this.add.zone(x,y,dx,dy).setInteractive({useHandCursor:true}).on('pointerdown',fn)
    })
  }
  foot(str){
    this.label(this.w/2,this.h-19,this.note||str,14,mint,this.width-14)
    document.querySelector('#live').textContent=this.note||str
  }
  changed(note){
    this.note=note
    this.dismiss?.remove()
    this.dismiss=this.time.delayedCall(2200,()=>{if(this.note===note){this.note='';this.redraw()}})
    save()
    this.redraw()
  }
}
class Bag extends Book {
  constructor(){super('Bag')}
  draw(){
    const s=state,{w,h,p}=this
    this.frame('')
    const food=this.page===3
    if(this.page===0||food){
      const held=food?World.meals.filter(k=>s[k]>0).sort((a,b)=>Number(!!World.nutrition[b])-Number(!!World.nutrition[a])):World.items.filter(k=>World.has(s,k))
      const heading=food?'Food':'Pack'
      const capacity=p?9:6
      const pages=Math.max(1,Math.ceil(held.length/capacity))
      this.chunk=Math.min(this.chunk,pages-1)
      this.list=held.slice(this.chunk*capacity,(this.chunk+1)*capacity)
      if(pages>1){
        const cycle=()=>{this.chunk=(this.chunk+1)%pages;this.note='';this.redraw()}
        this.shortcuts.m=cycle
        this.button(this.left+(this.width-76)/2,30,this.width-95,40,heading+'  '+(this.chunk+1)+'/'+pages+'  ›',cycle,false,15)
      }else this.label(w/2-34,30,food?(held.length?'Tap to eat':'No food'):(held.length?'Inventory':'Empty pack'),18,gold,this.width-95)
    }
    this.tabs(['Pack','Gear','Chest','Food'])
    if(this.page===2) return this.storage()
    if(this.page===1){
      const ids=[...(s.spikeWon?['mantle']:[]),...World.carried(s)]
      const per=p?9:6, pages=Math.max(1,Math.ceil(ids.length/per))
      this.chunk=Math.min(this.chunk,pages-1)
      const toggle=()=>{this.discardMode=!this.discardMode;this.note='';this.redraw()}
      this.shortcuts.d=toggle
      this.button(this.left+(this.width-76)/2,30,this.width-95,40,this.discardMode?'Cancel discard':'Discard tool…',toggle,this.discardMode,15)
      if(s.spikeWon)this.shortcuts.n=()=>this.scene.start('Mantle')
      const change=d=>()=>{this.chunk=(this.chunk+pages+d)%pages;this.redraw()}
      if(pages>1){
        this.shortcuts.ArrowLeft=change(-1);this.shortcuts.ArrowRight=change(1)
        this.button(this.left+40,h-48,65,29,'‹',this.shortcuts.ArrowLeft)
        this.label(w/2,h-48,(this.chunk+1)+' / '+pages,14,gold)
        this.button(this.left+this.width-40,h-48,65,29,'›',this.shortcuts.ArrowRight)
      }
      this.grid(ids.slice(this.chunk*per,(this.chunk+1)*per),p?3:6,p?3:1,pages>1?69:32,(id,x,y,a,b)=>{
        const active=id==='mantle'||World.equipped(s,id)
        this.panel(x,y,a,b,active?0x215546:0x193448,active?0xffcc64:0x668592)
        gearImage(this,id,x,y-8,Math.min(a-8,b-17,74))
        this.label(x,y+b/2-10,(active?'✓ ':'')+gearName(id),13,active?gold:white,a-2)
        if(id==='mantle')return ()=>this.scene.start('Mantle')
        if(!this.discardMode&&['ironRod','magicRod'].includes(id))return ()=>this.changed('Fishing • '+s.skill.fishing+' catches • Salvage ×'+World.fishingYield(s)+' • '+(12-s.skill.fishing%12)+' to next rank')
        if(!this.discardMode&&!id.endsWith('Shovel')&&id!=='lining'&&id!=='guardianAmulet'&&!s.wardrobe.includes(id)) return
        return ()=>{
          if(!this.discardMode) return this.changed(World.equip(s,id))
          if(active||!World.implementsList.includes(id)) return this.changed('Select a spare crafted tool')
          this.discardMode=false
          if(window.confirm('Discard '+gearName(id)+' permanently?')) this.changed(World.discard(s,id))
          else this.redraw()
        }
      })
      this.foot(this.discardMode?'Choose a spare crafted tool':'Tap shovel for pits • Auto gather')
      return
    }
    const used=World.usedSlots(s)
    this.grid(this.list,p?3:6,p?3:1,p?102:45,(k,x,y,a,b)=>{
      const vessel=k in World.vessels
      const detail=World.meals.includes(k)
      this.panel(x,y,a,b,detail?0x164637:0x203b49,detail?0x87d9ac:0xca9352)
      material(this,k,x,y-(detail?16:9),Math.min(a-6,b-(detail?36:21),82))
      if(World.potions.includes(k)) this.label(x-a/2+17,y-b/2+12,'Use',12,mint,28)
      if(detail) this.label(x-a/2+17,y-b/2+12,'Eat',12,mint,28)
      const qty=vessel&&!s[k]?'Empty':String(amount(s,k))
      const badge=Math.min(a-4,Math.max(25,qty.length*8+10))
      const bx=x+(a-badge)/2-2,by=y-b/2+12
      this.panel(bx,by,badge,19,0x102336,0x698882)
      this.label(bx,by,qty,13,gold,badge-3)
      this.label(x,y+b/2-11,itemName(k),14,white,a-3)
      if(detail){
        const [hp,st]=World.serving(s,k).map(Math.floor)
        this.label(x,y+b/2-29,World.toxicFoods.includes(k)?'TOXIC raw':('+'+hp+' HP  +'+st+' ST'),12,World.toxicFoods.includes(k)?'#ffa18a':mint,a-4)
      }
      return ()=>{
        if(World.potions.includes(k)) return this.changed(World.act(s,k))
        if(World.negaRewards.includes(k)) return this.changed(itemName(k)+' • Mantle enchantment')
        if(World.guardianParts.includes(k)) return this.changed(itemName(k)+' • Guardian Amulet component')
        if(World.rarePlants.includes(k)) return this.changed(itemName(k)+' • '+({glowCap:'Rare forest mushroom',frostBloom:'Rare tundra flower',unicornGrace:'Meadow • Victory material',galeFeather:'Windlands • Enchanting'})[k])
        if(World.refined.includes(k)&&!World.meals.includes(k)) return this.changed(World.title(k)+' • '+World.recipes[k][2])
        if(vessel||World.meals.includes(k)){
          const msg=World.act(s,vessel?(World.near(s)?'fill':'drink'):'eat',k)
          if(detail) return this.changed(msg)
          save()
          this.close(msg)
        }else this.changed(itemName(k)+' • '+(s.skill[k]??0)+' harvests • +'+Math.floor((s.skill[k]??0)/12)+' yield')
      }
    })
    if(food){
      this.label(w/2,h-(p?60:38),'HP '+s.hp+'/'+World.health(s)+'   •   ST '+s.st+'/'+World.cap(s),15,white,this.width-14)
      this.foot(this.shortcuts.m?'Tap food to eat • Heading for more':'Tap food to eat one serving')
      return
    }
    if(p){
      this.label(w/2,h-76,'Lv '+World.level(s)+'   •   '+s.xp+' XP   •   Turn '+s.turn)
      this.label(w/2,h-50,used+'/'+World.slots(s)+' slots • '+s.chests.length+' chests')
    }else this.label(w/2,h-38,used+'/'+World.slots(s)+' slots  •  '+s.xp+' XP  •  '+s.chests.length+' chests')
    this.foot(this.chunk?'Tap heading for next page':World.near(s)?(World.has(s,'magicFlask')?'Tap any vessel • Fill all':'Tap vessel to fill • Pond to drink'):'Tap to eat or sip • Fill at ponds')
  }
  storage(){
    const {w,h,p}=this,s=state,n=s.chests.length
    if(!n||!World.home(s)){
      gearImage(this,'chest',w/2,(h+65)/2,Math.min(131,h-151))
      this.foot(n?'Visit home (0, 0) to open':'Craft → Build → Chest at home')
      return
    }
    const boxes=s.chests, selected=boxes[this.box]
    const scope=selected?[this.box]:boxes.map((_,i)=>i)
    const count=scope.reduce((sum,i)=>sum+World.occupied(boxes[i]),0)
    const rows=[]
    const add=(bag,index)=>{
      const gear=bag===s?World.carried(s):bag.gear
      const stock=World.items.filter(id=>World.has(bag,id))
      for(const id of this.gearOnly?gear:[...stock,...gear]) rows.push({id,index,bag})
    }
    if(this.put) add(s,-1)
    else scope.forEach(i=>add(boxes[i],i))
    const pages=Math.max(1,Math.ceil(rows.length/6))
    this.storagePage=Math.min(this.storagePage,pages-1)
    const next=()=>{this.storagePage=(this.storagePage+1)%pages;this.note='';this.redraw()}
    this.shortcuts.m=next
    const label=(selected?'#'+(this.box+1):'All chests')+' '+count+'/'+(scope.length*World.chestSize)
    this.button(this.left+(this.width-76)/2,30,this.width-95,40,label+'  •  '+(this.storagePage+1)+'/'+pages+' ›',next,false,15)
    const step=(this.width-16)/4
    const options=[
      [selected?'#'+(this.box+1)+' ›':'All ›',()=>this.box=(this.box+2)%(n+1)-1],
      [this.put?'Store ↓':'Take ↑',()=>this.put=!this.put],
      [this.gearOnly?'Gear ✓':'Gear',()=>this.gearOnly=!this.gearOnly],
      [this.all?'Stack':'One',()=>this.all=!this.all]]
    options.forEach(([name,toggle],i)=>{
      const fn=()=>{toggle();this.storagePage=0;this.note='';this.redraw()}
      this.shortcuts[['n','t','e','a'][i]]=fn
      this.button(this.left+8+step*(i+.5),h-53,step-2,43,name,fn,i===1||i===2&&this.gearOnly)
    })
    if(!rows.length) this.label(w/2,(h+22)/2,this.put?'Nothing to store':'Empty • Switch to Store',15,mint,this.width-20)
    this.grid(rows.slice(this.storagePage*6,this.storagePage*6+6),p?2:6,p?3:1,76,({id,index,bag},x,y,a,b)=>{
      const gear=!World.items.includes(id),active=gear&&World.equipped(s,id)
      const dest=selected?this.box:boxes.findIndex(box=>!gear&&World.has(box,id))
      const target=dest>=0?dest:boxes.findIndex(box=>World.occupied(box)<World.chestSize)
      const loc=this.put?(active?'Equipped':target<0?'Full':'→ #'+(target+1)):'#'+(index+1)
      this.panel(x,y,a,b,0x153044,active?0xf4c571:0x578794)
      if(b>=75) (gear?gearImage:material)(this,id,x,y-18,Math.min(52,b-39))
      this.label(x,y+b/2-28,gear?gearName(id):itemName(id),14,gold,a-4)
      this.label(x,y+b/2-11,(gear?'':amount(bag,id)+'  ')+loc,14,white,a-4)
      return ()=>{
        const i=this.put?target:index
        this.changed(i<0?'Chests full':World.transfer(s,i,id,this.put,this.all)+' • #'+(i+1))
      }
    })
    this.foot((this.put?'Tap to store':'Tap to take')+' • Heading flips page')

  }
}
const sections=[
  ['Tools',World.implementsList],
  ['Build',[...World.structures,...World.upgrades,'craftHouse',...World.houseStations,'deliveryBox']],
  ['Mill & Parts',['lumber','cut','grain','parts','masonry','parts2','masonry2','parts3','masonry3']],
  ['Bake',['bread','berryBread','snowPie',...World.fishBakes,...World.negaBakes]],
  ['Fuel & Forge',['kindling','charcoal','furnace','copper','iron',...World.negaMetals]],
  ['Weave',['thread','cloth','brocade']],
  ['Gear',[...World.outfits,'canteen','copperFlask','ironFlask','magicFlask','lining','guardianAmulet','heatLining','beekeeperSuit']],
  ['Cook',['campfire','pot','jam','jelly','stew',...World.fishDishes,...World.negaMeals]],
  ['Apiary',['apiary',...World.apiaryUpgrades,...World.apiaryCollections]],
  ['Alchemy',[...World.potions]]
]
class Craft extends Book {
  constructor(){super('Craft')}
  draw(){
    const s=state,p=this.p,house=this.room==='shack'
    const heading=house?'Furnish':World.home(s)?World.tier(s)+' craft':'Trail craft'
    this.frame('')
    let inset=0
    if(house) this.tabs(['Beds & space','Decor'])
    else{
      const cols=this.h>=390?1:2
      const rows=Math.ceil(sections.length/cols)
      const dx=Math.min(this.h<320?74:105,Math.max(54,this.width/(cols+2)))
      const dy=Math.min(50,(this.h-84)/rows)
      inset=cols*dx+4
      sections.forEach(([name],i)=>{
        const go=()=>{this.page=i;this.chunk=0;this.batch=1;this.discardMode=false;this.note='';this.redraw()}
        this.button(this.left+7+dx*(Math.floor(i/rows)+.5),53+dy*(i%rows+.5),dx,dy,name,go,i===this.page,14)
        this.shortcuts['tbmauwgkyz'[i]]=go
        if(i===(this.page+1)%sections.length) this.shortcuts.Tab=go
      })
    }
    let entries=house?[[...World.beds,'cottage'],World.decor][this.page]:sections[this.page][1]
    if(!house&&s.spikeWon&&this.page===6)entries=entries.filter(id=>!World.outfits.includes(id)&&!(id==='lining'&&s.lining)&&!(id==='guardianAmulet'&&s.guardianAmulet))
    if(!house&&!s.spikeWon)entries=entries.filter(id=>![...World.advancedTools,...World.negaMetals,...World.negaMeals,...World.negaBakes,...World.apiaryUpgrades,...World.apiaryCollections.slice(4),'magicFlask','heatLining','beekeeperSuit','goldCleats','magicRod',World.fishDishes[1],World.fishBakes[1]].includes(id))
    if(!house&&this.page===0)entries=World.toolRecipes(s)
    if(!entries.length){
      this.label(this.w/2+inset/2,30,heading,21,gold,this.width-inset-90)
      this.label(this.w/2+inset/2,this.h/2,'All available tools forged',17,mint,this.width-inset-20)
      this.foot('No further upgrades available')
      return
    }
    const cols=p?1:2
    const batches=entries.some(id=>World.refined.includes(id))
    const controls=!house&&batches
    const top=house?98:controls?95:53
    const upgradeCards=!house&&(this.page===0||this.page===1||this.page===6)
    const capacity=house?entries.length:cols*Math.max(1,Math.floor((this.h-top-31)/(upgradeCards?(this.page===6?116:92):68)))
    const pages=Math.ceil(entries.length/capacity)
    this.chunk=Math.min(this.chunk,pages-1)
    const left=this.left+8+inset,width=this.width-16-inset
    if(pages>1){
      const move=d=>()=>{this.chunk=(this.chunk+pages+d)%pages;this.note='';this.redraw()}
      this.shortcuts.ArrowLeft=move(-1)
      this.shortcuts.ArrowRight=move(1)
      const start=this.left+8,end=this.left+this.width-80
      this.button(start+22,30,44,40,'‹',this.shortcuts.ArrowLeft,false,23)
      this.label((start+end)/2,30,sections[this.page][0]+'  '+(this.chunk+1)+'/'+pages,16,gold,end-start-92)
      this.button(end-22,30,44,40,'›',this.shortcuts.ArrowRight,false,23)
    }else this.label(this.w/2-34,30,heading,21,gold,this.width-90)
    if(batches){
      const step=width/4
      ;(entries.some(id=>World.potions.includes(id))?[1,2,3,'MAX']:[1,5,10,'MAX']).forEach((n,i)=>{
        const choose=()=>{this.batch=n;this.note='';this.redraw()}
        this.shortcuts['zxbv'[i]]=choose
        this.button(left+step*(i+.5),74,step,40,n==='MAX'?n:'×'+n,choose,this.batch===n,14)
      })
    }
    const visible=entries.slice(this.chunk*capacity,(this.chunk+1)*capacity)
    this.grid(visible,cols,Math.ceil(Math.min(capacity,entries.length)/cols),31,(key,x,y,a,b)=>{
      const [name,,effect]=World.recipes[key]
      const made=World.refined.includes(key)
      const count=!made?1:this.batch==='MAX'?World.maxCraft(s,key):this.batch
      const why=World.need(s,key,count||1)
      const ingredients=Object.entries(World.batchPrice(s,key,count||1))
      this.panel(x,y,a,b,why?0x183140:0x215448,why?0x6e8f98:0xffc85b)
      const size=Math.min(a*.24,b-7,67,b<50?25:67)
      gearImage(this,key,x-a/2+size/2+3,y,size)
      const tx=x+size/2,tw=a-size-8,line=Math.min(23,b*.31)
      const suffix=made?' ×'+count*(World.outputs[key]||1)+'  ['+World.stock(s,key)+']':why==='Owned'?(key==='deliveryBox'?' ▸':' ✓'):why?'':'  ▸'
      const split=upgradeCards&&ingredients.length>2&&why!=='Owned'
      this.label(tx,split?y-b/2+14:y-line,name+suffix,15,gold,tw)
      this.label(tx,split?y-b/2+32:y,why&&why!=='Owned'?why:effect,13,white,tw)
      if(World.apiaryCollections.includes(key)){
        const c=World.colonyFor(s,key),i=World.apiaryCollections.indexOf(key)
        const active=World.apiaryTier(s)>=World.colonyTier(i)
        this.label(tx,y+line,c.queens+' Q • '+c.stored+'/'+World.colonyCap(c)+' jars'+(active&&c.queens&&c.stored<World.colonyCap(c)?' • '+c.progress+'/'+World.honeySteps:'') ,13,mint,tw)
      }else if(s.stored[key]) this.label(tx,y+line,'Place stored ×'+s.stored[key],13,mint,tw)
      else if(why==='Owned') this.label(tx,y+line,key==='deliveryBox'?'Open exchange':'Owned',13,mint,tw)
      else {
        const across=split?2:ingredients.length
        const span=Math.min(90,tw/across),icon=Math.min(22,line,span*.33)
        ingredients.forEach(([item,qty],i)=>{
          const amount=World.stock(s,item),left=tx+span*(i%across-across/2)
          const iy=split?y+b/2-12-(Math.ceil(ingredients.length/across)-1-Math.floor(i/across))*19:y+line
          if(item==='water') this.label(left+icon/2,iy,'H₂O',11,'#85dcff',icon)
          else (World.implementsList.includes(item)?gearImage:material)(this,item,left+icon/2,iy,icon)
          this.label(left+(span+icon)/2,iy,amount+'/'+qty,13,amount>=qty?mint:'#ffa18a',span-icon)
        })
      }
      return ()=>{
        if(key==='deliveryBox'&&s.deliveryBox&&World.home(s))return this.scene.start('Exchange')
        if(why&&why!=='Owned'){
          const shortage=ingredients.filter(([k,n])=>World.stock(s,k)<n).map(([k,n])=>(n-World.stock(s,k))+' '+World.title(k))
          const gate=World.recipes[key][3]
          const location={alchemy:'Build',apiary:'Apiary',apiarySilver:'Apiary',bench:'Build',workshop:'Build',spindle:'Build',carpenter:'Build',loom:'Build',artisan:'Build',furnace:'Fuel & Forge',pot:'Cook',craftHouse:'Build',oven:'Build',millstone:'Build',enchant:'Build'}
          this.note=why.startsWith('Short')?'Need '+shortage.join(', '):why+(gate&&!s[gate]?' • '+location[gate]:'')
          this.redraw()
        }else{
          if(made&&this.batch==='MAX') this.batch=1
          this.changed(World.craft(s,key,count))
        }
      }
    },inset,top)
    this.foot(!World.home(s)?'Build and refine at (0, 0)':house?'Have / need • Pack + chests':
      ['Next upgrades • Previous tool consumed','Bench → Workshop → Craft House','Have / need • Pack + chests','Millstone → Flour • Cook → Preserves','Have / need • Pack + chests','Build → Spindle, then Loom',(s.spikeWon?'Permanent Mantle upgrades • Heat lining / Bee suit':'Lining • Enter the tundra'),'Campfire + pot + kindling','Queens • Walk to fill • Collect at home','Potions • Fill water vessels'][this.page])
  }
}
class Exchange extends Book {
  constructor(){super('Exchange')}
  create(){
    this.honeyIndex=0;this.selected=null;this.collecting=false
    // Prefer a honey already held, but allow browsing every regional catalog.
    const held=World.tradeHoneys.findIndex(id=>World.stock(state,id)>0)
    if(held>=0)this.honeyIndex=held
    super.create()
  }
  draw(){
    const s=state,{w,h,p}=this
    this.frame('Apiarist’s Exchange')
    if(!World.home(s)||!s.deliveryBox){this.foot('Build the Iron delivery box at home');return}
    const left=this.left+8,inner=this.width-16,side=p?inner:Math.min(212,Math.round(inner*.36))
    const listLeft=p?left:left+side+5,listWidth=p?inner:inner-side-5
    const mode=(value)=>()=>{this.collecting=value;this.chunk=0;this.selected=null;this.note='';this.redraw()}
    this.button(left+side*.25,69,side/2-2,29,'Order',mode(false),!this.collecting,13)
    this.button(left+side*.75,69,side/2-2,29,'Deliveries',mode(true),this.collecting,13)
    this.shortcuts.o=mode(false);this.shortcuts.d=mode(true)
    const honey=World.tradeHoneys[this.honeyIndex],stock=World.stock(s,honey)
    const pending=Object.keys(s.delivery.pending),ready=Object.keys(s.delivery.ready)
    if(!this.collecting){
      const changeHoney=delta=>()=>{this.honeyIndex=(this.honeyIndex+World.tradeHoneys.length+delta)%World.tradeHoneys.length;this.chunk=0;this.selected=null;this.note='';this.redraw()}
      this.button(left+16,105,30,34,'‹',changeHoney(-1),false,20)
      this.button(left+side-16,105,30,34,'›',changeHoney(1),false,20)
      this.shortcuts['[']=changeHoney(-1);this.shortcuts[']']=changeHoney(1)
      this.label(left+side/2,98,World.title(honey),14,gold,side-66)
      this.label(left+side/2,113,stock+' jars • '+World.tradeBiomes[this.honeyIndex],12,mint,side-66)
      for(const [i,n] of [1,5,10,'MAX'].entries()){
        const choose=()=>{this.batch=n;this.note='';this.redraw()}
        this.button(left+side/4*(i+.5),142,side/4-2,28,n==='MAX'?n:'×'+n,choose,this.batch===n,12)
        this.shortcuts['zxbv'[i]]=choose
      }
    }else{
      this.label(left+side/2,105,pending.length+' pending • '+ready.length+' ready',14,gold,side-5)
      this.label(left+side/2,128,'Sleep at home for orders',13,mint,side-5)
    }
    const ids=this.collecting?[...new Set([...ready,...pending])]:Object.keys(World.tradeRates[honey])
    const top=p?(this.collecting?150:164):53
    const bottom=p?(this.collecting?76:108):65
    const cols=!p&&listWidth>=400?2:1
    const rows=Math.max(1,Math.floor((h-top-bottom)/45)),per=rows*cols
    const pages=Math.max(1,Math.ceil(ids.length/per))
    this.chunk=Math.min(this.chunk,pages-1)
    const step=(h-top-bottom)/rows,dx=listWidth/cols
    const visible=ids.slice(this.chunk*per,(this.chunk+1)*per)
    if(!ids.length)this.label(listLeft+listWidth/2,top+(h-top-bottom)/2,'No orders or deliveries',15,mint,listWidth-8)
    visible.forEach((id,i)=>{
      const x=listLeft+dx*(i%cols+.5),y=top+step*(Math.floor(i/cols)+.5)
      const a=dx-4,b=step-4
      const selected=this.selected===id&&!this.collecting
      const enabled=this.collecting?!!s.delivery.ready[id]:World.tradeMax(s,honey,id)>0
      this.panel(x,y,a,b,selected?0x285d48:0x183d4a,selected?0xffc85b:0x668592)
      const icon=Math.min(34,b-6)
      material(this,id,x-a/2+icon/2+4,y,icon)
      const tx=x+icon/2+2,tw=a-icon-10
      this.label(tx,y-8,itemName(id),14,gold,tw)
      const count=this.batch==='MAX'?World.tradeMax(s,honey,id):this.batch
      const detail=this.collecting?'Ready '+(s.delivery.ready[id]||0)+' • Ordered '+(s.delivery.pending[id]||0):
        World.tradeRates[honey][id]+'/jar • '+(World.tradeRates[honey][id]*count)+' for '+count
      this.label(tx,y+9,detail,12,enabled?mint:'#b7b9b5',tw)
      const choose=()=>{
        if(this.collecting){this.changed(World.tradeCollect(s,id));return}
        this.selected=id;this.note='';this.redraw()
      }
      this.shortcuts[i+1]=choose
      this.add.zone(x,y,a,b).setInteractive({useHandCursor:true}).on('pointerdown',choose)
    })
    if(pages>1){
      const go=delta=>()=>{this.chunk=(this.chunk+pages+delta)%pages;this.redraw()}
      const py=p?h-(this.collecting?53:86):h-43
      this.button(listLeft+25,py,46,27,'‹',go(-1),false,16)
      this.button(listLeft+listWidth-25,py,46,27,'›',go(1),false,16)
      this.label(listLeft+listWidth/2,py,(this.chunk+1)+' / '+pages,13,gold,listWidth-98)
      this.shortcuts.ArrowLeft=go(-1);this.shortcuts.ArrowRight=go(1)
    }
    if(!this.collecting){
      const id=this.selected,max=id?World.tradeMax(s,honey,id):0
      const count=this.batch==='MAX'?max:this.batch
      const cost=id?World.tradeRate(honey,id)*count:0
      const enabled=!!id&&count>0&&count<=max
      const commit=()=>{if(enabled)this.changed(World.tradeOrder(s,honey,id,count))}
      this.button(left+side/2,p?h-52:h-46,side-3,p?35:33,
        id?('Order '+cost+' for '+count+' jars'):'Select goods',enabled?commit:null,enabled,13)
      this.shortcuts.Enter=commit
    }
    this.foot(warning||(this.collecting?'Tap ready goods to collect':'Choose goods, confirm order, then sleep'))
  }
}
class Mantle extends Book {
  constructor(){super('Mantle')}
  create(data={}){
    this.heldOnly=false
    super.create(data)
  }
  draw(){
    const s=state,{w,h,p}=this
    this.frame('Mantle of Unicorn')
    if(!s.spikeWon){this.foot('Defeat Spike to unlock');return}
    const paths=Object.keys(World.mantlePaths)
    const all=this.heldOnly?paths.filter(id=>World.stock(s,id)>0||s.mantle?.[id]):paths
    const cols=p?1:2, rows=Math.max(1,Math.floor((h-136)/70)), per=cols*rows
    const pages=Math.max(1,Math.ceil(all.length/per));this.chunk=Math.min(this.chunk,pages-1)
    const half=(this.width-16)/2
    const flip=()=>{this.heldOnly=!this.heldOnly;this.chunk=0;this.redraw()}
    const stats='Armor '+World.mantleBonus(s,'armor')+' • ATK +'+World.mantleBonus(s,'attack')+' • Ward '+World.mantleBonus(s,'ward')
    this.label(this.left+8+half/2,66,stats,13,gold,half-2)
    this.button(this.left+8+half*1.5,66,half-3,30,this.heldOnly?'Held / upgraded':'All paths',flip,this.heldOnly,13)
    this.shortcuts.h=flip
    this.grid(all.slice(this.chunk*per,(this.chunk+1)*per),cols,rows,54,(id,x,y,a,b)=>{
      const path=World.mantlePaths[id],lv=s.mantle?.[id]||0,cost=World.mantleCost(s,id),stock=World.stock(s,id),ready=World.home(s)&&stock>=cost
      this.panel(x,y,a,b,ready?0x215448:0x1e3048,ready?0xffcb74:0x858fa4)
      const size=Math.min(42,a*.19,b-10)
      material(this,id,x-a/2+size/2+6,y,size)
      const tx=x+size/2,tw=a-size-11,gap=Math.min(18,b*.3)
      this.label(tx,y-gap,World.title(id)+' • Lv '+lv,15,gold,tw)
      this.label(tx,y,World.mantleStats[path.stat]+' +'+(lv*path.step)+' → +'+((lv+1)*path.step),13,white,tw)
      this.label(tx,y+gap,stock+'/'+cost+' • '+(ready?'Upgrade':'Need material / home'),13,ready?mint:'#ffa18a',tw)
      return ()=>this.changed(World.act(s,'mantle',id))
    },0,84)
    const prev=()=>{this.chunk=(this.chunk+pages-1)%pages;this.note='';this.redraw()}
    const next=()=>{this.chunk=(this.chunk+1)%pages;this.note='';this.redraw()}
    this.shortcuts.ArrowLeft=prev;this.shortcuts.ArrowRight=next
    this.button(this.left+44,h-33,72,32,'‹',prev)
    this.label(w/2,h-33,(this.chunk+1)+' / '+pages,13,gold)
    this.button(this.left+this.width-44,h-33,72,32,'›',next)
    this.label(w/2,h-10,this.note||(World.home(s)?'Craft → Gear • '+(s.heatLining?'Heat lining ✓':'Heat lining')+' / '+(s.beekeeperSuit?'Bee suit ✓':'Bee suit'):'Heat lining '+(s.heatLining?'✓':'—')+' • Bee suit '+(s.beekeeperSuit?'✓':'—')+' • Enchant at home'),12,mint,this.width-8)
    document.querySelector('#live').textContent=this.note||stats
  }
}
class Growth extends Book {
  constructor(){super('Growth')}
  draw(){
    const s=state,l=World.level(s),free=this.page?World.perks(s):World.points(s)
    this.frame('Level '+l+' • '+free+' pts')
    this.tabs(['Attributes','Perks'])
    const options=this.page?[
      ['focus','Focus','+1 MP per step'],
      ['thrift','Thrift','−2 per ingredient • min 2'],
      ['harvest','Harvest','+1 yield per harvest']
    ]:[
      ['hp','Health',s.hp+' / '+World.health(s)],
      ['st','Stamina',s.st+' / '+World.cap(s)],
      ['mp','Mana',s.mp+' / '+World.mana(s)]
    ]
    this.grid(options,this.p?1:3,this.p?3:1,34,([id,name,desc],x,y,a,b)=>{
      const n=(this.page?s.perks:s.stats)[id]
      this.panel(x,y,a,b,0x1a3d47,free?0xf7bd62:0x668b8c)
      const gap=Math.min(23,b*.29)
      this.label(x,y-gap,name+'  ·  '+n,17,gold,a-8)
      this.label(x,y,desc,14,white,a-7)
      this.label(x,y+gap,free?(this.page?'+ Rank':'+ 5 '+id.toUpperCase()):'No points',14,mint,a-6)
      return ()=>this.changed(World.spend(s,id))
    })
    this.foot(this.page?'Perk every 5 levels':s.xp+' / '+World.threshold(l+1)+' XP • 3 points per level')
  }
}
class Interior extends View {
  constructor(){super('Interior')}
  create(data){
    this.room=data.room
    this.edit=false
    this.selected=-1
    this.note=data.note||''
    this.redraw()
  }
  keypress(k){
    if(k==='Escape') this.leave()
    else this.keys[k]?.()
  }
  leave(){this.scene.start('Field',{message:''})}
  use(i){
    const s=state,cells=s.rooms[this.room],id=cells[i]
    if(this.edit){
      if(this.selected<0){
        if(!id) return
        this.selected=i
        this.note='Tap a destination'
      }else{
        World.swap(s,this.room,this.selected,i)
        this.selected=-1
        this.note='Layout saved'
        save()
      }
      this.redraw()
    }else if(World.beds.includes(id)) this.sleep()
    else if(id==='millstone') this.open(2)
    else if(id==='oven') this.open(3)
    else if(id==='enchant'){if(s.spikeWon)this.scene.start('Mantle');else this.open(6)}
    else if(id==='alchemy') this.open(9)
    else if(['anvil','loom','bench','spindle','furnace'].includes(id)) this.open({furnace:4,anvil:0,loom:5,bench:2,spindle:5}[id])
    else if(id){
      this.edit=true
      this.use(i)
    }else if(this.room==='shack') this.open(1)
  }
  open(page){this.scene.start('Craft',{room:this.room,page})}
  sleep(){
    this.note=World.act(state,'rest')+' • +'+state.rested+' ST'
    save()
    this.redraw()
  }
  draw(){
    const {w,h,p,room}=this,s=state,house=room==='shack'
    const cells=s.rooms[room],rows=cells.length/3,cx=w/2
    const bottom=h-52,top=Math.max(58,bottom*(p?.43:.39))
    const dy=(bottom-top)/rows,dx=Math.min((w-10)/3,dy*2.65)
    this.add.image(cx,bottom/2,'rooms',house?'house':'shop').setDisplaySize(Math.max(w,bottom*1.5),bottom)
    this.panel(cx,23,w-10,39)
    this.label(54,23,house?s.cottage?'Cottage':'Shack':s.craftHouse?'Craft House':'Workshop',16,gold,88)
    this.label(cx+9,23,house?'Day '+s.day:World.tier(s),14,mint,w-182)
    this.keys={x:()=>this.leave()}
    this.button(w-38,23,67,40,'Exit',this.keys.x,false,12)
    const msg=this.note||(this.edit?'Pick an item, then a space':house?(World.bedRank(s)?'Tap a bed to sleep • Arrange to move':'Beds → Craft a straw pallet'):s.craftHouse?'':s.artisan?'Build → Craft House':!s.spindle?'Build → Spindle':!s.carpenter?'Build → Carpenter bench':!s.loom?'Build → Loom':'Build → Artisan bench')
    if(msg) this.label(cx,Math.max(54,top*.68),msg,14,white,w-10)
    document.querySelector('#live').textContent=room+' • '+msg
    cells.forEach((id,i)=>{
      const x=cx+dx*(i%3-1),y=top+dy*((i/3|0)+.5)
      if(this.edit){
        this.add.rectangle(x,y,dx-4,dy-4,0x102335,.34).setStrokeStyle(2,i===this.selected?0xffea89:0xcab48c)
        if(!id) this.label(x,y,'+',19,gold)
      }
      if(id){
        const size=Math.min(dx*.98,dy*1.13)
        this.add.ellipse(x,y+dy*.31,size*.85,dy*.19,0x231016,.47)
        if(id==='lamp'){
          const glow=this.add.circle(x,y,size*.56,0xffbc48,.23).setBlendMode(Phaser.BlendModes.ADD)
          this.tweens.add({targets:glow,alpha:.08,duration:920,yoyo:true,repeat:-1})
        }
        gearImage(this,id==='bench'?benchId(s):id,x,y-(house?0:dy*.1),size)
        if(!house) this.label(x,y+dy*.32,{furnace:'Fuel & Forge',bench:'Mill & Parts',millstone:'Millstone',oven:'Bake',alchemy:'Alchemy',enchant:'Enchant I',anvil:'Tools',loom:'Loom',spindle:'Spindle'}[id],13,gold,dx-3)
      }
      this.keys[i+1]=()=>this.use(i)
      this.add.zone(x,y,dx,dy).setInteractive().on('pointerdown',this.keys[i+1])
    })
    const toggle=()=>{this.edit=!this.edit;this.note='';this.selected=-1;this.redraw()}
    const opts=[[this.edit?'Done':'Arrange','a',toggle]]
    if(house){
      opts.push(['Beds','b',()=>this.open(0)],['Decor','d',()=>this.open(1)])
      if(this.edit&&World.decor.includes(cells[this.selected])){
        opts.push(['Store','s',()=>{
          const id=cells[this.selected]
          s.stored[id]++
          cells[this.selected]=''
          this.selected=-1
          this.note='Stored • Place again via Decor'
          save()
          this.redraw()
        }])
      }else opts.push(['Sleep','s',()=>this.sleep()])
    }else opts.push(['Craft','b',()=>this.open(0)],['Fuel','f',()=>this.open(4)],['Storage','s',()=>this.scene.start('Bag',{room,page:2})])
    const step=Math.min(161,(w-6)/opts.length)
    opts.forEach(([name,k,fn],i)=>{
      this.keys[k]=fn
      this.button(cx+(i-(opts.length-1)/2)*step,h-26,step-2,46,name,fn,i===0,14)
    })
  }
}
class Chart extends Sheet {
  constructor(){super('Chart')}
  create(){
    this.gatePage=null
    this.zoom=0
    this.mx=state.x
    this.my=state.y
    super.create()
  }
  keypress(k){
    if(k==='m') return this.close()
    if(arrows[k]){
      this.mx+=arrows[k][0]*4
      this.my+=arrows[k][1]*4
      this.redraw()
    }else super.keypress(k)
  }
  draw(){
    const s=state,{w,h}=this
    const gates=s.gates||[],here=gates.find(g=>g.x===s.x&&g.y===s.y)
    if(this.gatePage!==null){
      this.frame('Waygates • '+s.mp+' MP')
      const c=w/2,width=this.width-28
      const run=value=>{
        const msg=World.waygate(s,value)
        save()
        if(msg.startsWith('Arrived')) return this.close(msg)
        this.note=msg;this.redraw()
      }
      const build=()=>{
        const name=window.prompt(here?'Rename Waygate':'Permanent gate here • 250 copper + 100 iron ingots',here?.name||'')
        if(name!==null) run(name)
      }
      this.button(c,78,width,40,here?'Rename • '+here.name:'Build here • 250 copper + 100 iron',build,true)
      this.shortcuts.b=build
      this.label(c,115,this.note||(here?'Travel • 10 MP per trip':'Stand on a gate to travel'),14,gold,width)
      const rows=Math.max(1,Math.min(9,Math.floor((h-190)/44)))
      const destinations=gates.filter(g=>g!==here)
      if(!destinations.length) this.label(c,153,'Build a gate at another stop',14,white,width)
      destinations.slice(this.gatePage*rows,(this.gatePage+1)*rows).forEach((g,i)=>{
        const jump=()=>{if(here) run(gates.indexOf(g))}
        this.button(c,152+i*44,width,42,(i+1)+'  '+g.name+'  ('+g.x+', '+g.y+')',jump,!!here)
        this.shortcuts[i+1]=jump
      })
      const page=n=>{this.gatePage=n;this.note='';this.redraw()}
      this.button(c,h-32,width/3,40,'Map',()=>page(null))
      if(this.gatePage>0) this.button(c-width/3,h-32,width/3,40,'Prev',this.shortcuts['[']=()=>page(this.gatePage-1))
      if((this.gatePage+1)*rows<destinations.length) this.button(c+width/3,h-32,width/3,40,'Next',this.shortcuts[']']=()=>page(this.gatePage+1))
      return
    }
    this.frame(here?'Gate • '+here.name:'Wayfinder')
    const a=this.width-24,b=h-132,cx=w/2,cy=54+b/2
    const step=[Math.max(6,Math.min(25,Math.floor(Math.min(a,b)/10))),5,2,1][this.zoom]
    const g=this.add.graphics()
    g.fillStyle(0x071421).fillRect(cx-a/2,54,a,b)
    const point=(x,y)=>[cx+(x-this.mx)*step,cy+(y-this.my)*step]
    const visible=(x,y)=>Math.abs(x-cx)+step/2<a/2&&Math.abs(y-cy)+step/2<b/2
    for(const key in s.seen){
      const [x,y]=key.split(',').map(Number)
      const [px,py]=point(x,y)
      if(!visible(px,py)) continue
      const t=World.tile(s,x,y)
      const color=t.k==='fireWall'?0xe75b19:t.k==='waterWall'?0x267f91:t.k==='iceWall'?0xffffff:t.k==='iceHole'?0x143b78:t.k==='ice'?0x51ecff:t.k==='thorns'?(t.zone===3?0x7358ad:0xb54159):t.k==='quicksand'?0xf2b943:t.k==='water'?0x4ba4da:(s.world===2?[0x836988,0x8d4c48,0x849897,0x7892a9]:[0x6da550,0x216752,0xba7945,0xbfdbe3])[t.zone]
      g.fillStyle(color).fillRect(px-step/2,py-step/2,step,step)
      if(t.k==='iceHole'&&step>=6)g.lineStyle(1,0xb5f5ff).strokeCircle(px,py,step*.32)
      if(s.undefeated?.[key]||s.queenSites?.[key]){
        this.label(px,py,s.pendingGuardian===key?'✓':'!',16,'#ffdf62')
        continue
      }
      if(step>=6&&!t.wait&&(World.dropFor(t.k)||World.rarePlants.includes(t.k))&&(x!==s.x||y!==s.y)){
        const idx=t.k==='food'?[7,10,11,12][t.zone]:frames[t.k]
        if(World.rarePlants.includes(t.k)) natureSprite(this,t.k,px,py,step)
        else if(t.k==='wheat') metalImage(this,'ripe',px,py,step)
        else if(t.k.endsWith('Ore')) metalImage(this,t.k,px,py,step)
        else if(t.k==='deposit') millImage(this,'deposit',px,py,step*.93)
        else this.sprite(px,py,idx,step*.93)
      }
    }
    for(const gate of gates){
      const [px,py]=point(gate.x,gate.y)
      if(visible(px,py)) g.lineStyle(3,0xe9a6ff).strokeCircle(px,py,10)
    }
    for(const [x,y,label,color] of [[0,0,s.world===2?'P':'H',gold],[s.x,s.y,'◆',mint]]){
      const [px,py]=point(x,y)
      if(visible(px,py)) this.label(px,py,label,16,color)
    }
    this.add.zone(cx,cy,a,b).setInteractive().on('pointerdown',pt=>{
      this.mx+=Math.round((pt.x-cx)/step)
      this.my+=Math.round((pt.y-cy)/step)
      this.redraw()
    })
    this.label(cx,h-65,'◆ '+s.x+', '+s.y+'   '+(s.world===2?'P Portal':'H Home')+'   •   '+(s.pendingGuardian?'✓ Reward ready':(s.undefeated||s.queenSites)?'! Undefeated':'Tap to pan'),13,white,a)
    const actions=[['Zoom',()=>{this.zoom=(this.zoom+1)%4;this.redraw()}],
      ['Me',()=>{this.mx=s.x;this.my=s.y;this.redraw()}],
      ['Waygates',()=>{this.gatePage=0;this.redraw()}],
      ['Recall 80 MP',()=>{const msg=World.act(s,'recall');save();this.close(msg)}]]
    actions.forEach(([name,fn],i)=>{
      const span=a/4
      this.shortcuts[i+1]=fn
      this.button(this.left+12+span*(i+.5),h-32,span-2,44,name,fn,i===2)
    })
  }
}
class Menu extends Sheet {
  constructor(){super('Menu')}
  async saveAndClose(){
    if(this.waiting)return
    this.waiting=true
    this.note='Saving…';this.redraw()
    const ok=await save()
    this.waiting=false
    if(this.scene.isActive())this.close(ok?'Saved':warning||'Save blocked • Export via menu')
  }
  async replace(next){
    if(this.waiting||!confirm('Replace current progress? Export first to keep a copy.'))return
    // Confirmed replacement is allowed only after a valid save was parsed.
    // If the DB itself failed to open, do not write stale localStorage instead.
    if(typeof indexedDB!=='undefined'&&!saveDb){
      this.note='Save storage unavailable • Export current progress';this.redraw();return
    }
    state=next;blocked=false
    await this.saveAndClose()
  }
  async load(){
    if(this.waiting)return
    if((unsavedFailure||pendingWalk!==null||saveOutstanding)&&!confirm('Load the last saved progress and discard unsaved changes? Export first to keep them.'))return
    this.waiting=true
    if(pendingWalk!==null)clearTimeout(pendingWalk)
    pendingWalk=null
    try{
      const loaded=await loadSaved()
      state=loaded;blocked=false;warning='';unsavedFailure=false
      this.waiting=false
      if(this.scene.isActive())this.close('Loaded')
    }catch{
      this.waiting=false
      this.note='No valid save • Current progress unchanged';this.redraw()
    }
  }
  async importFile(){
    const input=document.createElement('input')
    input.type='file'
    input.accept='.json,application/json'
    input.onchange=async()=>{
      try {
        const raw=await input.files[0].text()
        if(this.scene.isActive()) this.replace(World.parse(raw))
      }catch{this.note='Need a valid v4–v12 save • Unchanged';this.redraw()}
    }
    input.click()
  }
  exportFile(){
    const link=document.createElement('a')
    link.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}))
    link.download='Evercraft-'+state.seed+'-'+state.turn+'.json'
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),30000)
  }
  draw(){
    const {w,h,p}=this
    this.frame(state.spikeWon?(state.world===2?'Nega World':'World One'):'Camp menu')
    const options=[
      ['Save',()=>this.saveAndClose()],
      ['Load',()=>this.load()],
      ['Export',()=>this.exportFile()],['Import',()=>this.importFile()],
      ['Full screen',async()=>{try{if(document.fullscreenElement) await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{this.note='Fullscreen unavailable';this.redraw()}}],
      ['Errata',()=>window.open('https://github.com/BEKW-code/Evercraft/issues','_blank','noopener')],
      ['New world',()=>this.replace(World.start())],['Title',()=>this.scene.start('Title')]
    ]
    if(state.spikeWon){
      options.unshift(['Mantle',()=>this.scene.start('Mantle')],['Portal',()=>{const msg=World.act(state,'portal');save();this.close(msg)}])
      this.shortcuts.n=()=>{if(!this.waiting)options[0][1]()};this.shortcuts.p=()=>{if(!this.waiting)options[1][1]()}
    }
    if(World.home(state)&&state.deliveryBox)options.push(['Exchange',()=>this.scene.start('Exchange')])
    const cols=p?2:4,rows=Math.ceil(options.length/cols),sw=(this.width-20)/cols,sh=Math.min(76,(h-112)/rows)
    options.forEach(([label,fn],i)=>{
      const allowed=()=>!this.waiting||label==='Export'
      const go=()=>{if(allowed())fn()}
      this.shortcuts[i+1]=go
      this.button(this.left+10+(i%cols+.5)*sw,54+sh*(Math.floor(i/cols)+.5),sw-3,sh-2,label,allowed()?go:null)
    })
    const y=54+sh*rows
    ;['Tap to walk • Gather on a plant or pile','Arrows / WASD • E act • F eat • R sip • V fill',this.note||warning||(state.combatSpoils?'Loot waiting • Gather after making room':'I bag • C craft • Sleep at 0, 0')].forEach((line,i)=>this.label(w/2,y+(h-y-8)*(i+.5)/3,line,14,i===2?gold:white,this.width-10))
  }
}
const game=new Phaser.Game({
  type:Phaser.CANVAS,loader:{imageLoadType:'HTMLImageElement'},parent:root,...dimensions(),backgroundColor:'#101c28',
  scale:{mode:Phaser.Scale.NONE},scene:[Title,Field,Battle,Bag,Craft,Menu,Chart,Interior,Growth,Mantle,Exchange],
  input:{activePointers:2},banner:false
})
new ResizeObserver(()=>{
  if(!game.isBooted) return
  const {width,height}=dimensions()
  game.scale.resize(width,height)
  game.scale.updateBounds()
}).observe(root)
if('serviceWorker' in navigator && location.protocol!=='file:'){
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>console.warn('Offline cache unavailable'))
}

