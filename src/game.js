'use strict'
const root=document.querySelector('#game')
const key='evercraft-v1'
let state, warning='', blocked=false
try {
  const data=localStorage.getItem(key)??localStorage.getItem('evercraft-prototype')
  if(data) state=World.parse(data)
} catch {
  blocked=true
  warning='Save unavailable • Export via menu'
}
function save(){
  if(blocked) return false
  try {
    localStorage.setItem(key,JSON.stringify(state))
    warning=''
    return true
  } catch {
    warning='Save failed • Export via menu'
    return false
  }
}
const gold='#ffdb85', white='#fff5d6', mint='#9bf4ce'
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
    this.children.removeAll(true)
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
  button(x,y,w,h,str,fn,hot=false,size=15){
    this.panel(x,y,w-3,h-4,hot?0x98421c:0x163348,hot?0xffda78:0x90aeaa)
    const dir=['▲','▶','▼','◀'].indexOf(str)
    if(dir<0) this.label(x,y,str,size,hot?gold:white,w-9)
    else this.add.triangle(x,y,0,14,10,0,20,14,0xffe7af).setAngle(90*dir)
    return this.add.zone(x,y,w,h).setInteractive({useHandCursor:true}).on('pointerdown',fn)
  }
  sprite(x,y,index,size){
    return this.add.image(x,y,'atlas',String(index)).setDisplaySize(size,size)
  }
  backdrop(zone=0,height=this.h){
    const w=this.w
    const width=Math.max(w*1.1,height*(zone?3:1.5))
    return this.add.image(w/2,height/2,zone?'lands':'meadow',zone?String(zone):undefined)
      .setDisplaySize(width,Math.max(height,width/(zone?3:1.5)))
  }
}
class Title extends View {
  constructor(){super('Title')}
  preload(){
    if(this.textures.exists('lands')) return
    const loading=this.add.text(this.scale.width/2,this.scale.height/2,'EVERCRAFT   •   Loading',{fontSize:'18px'}).setOrigin(.5)
    this.load.on('progress',n=>loading.setText('EVERCRAFT   '+Math.floor(100*n)+'%'))
    for(const id of ['atlas','meadow','lands']) this.load.image(id,'assets/'+id+'.webp')
  }
  create(){
    const atlas=this.textures.get('atlas')
    if(atlas.has('0')) return this.redraw()
    const cuts=[0,316,621,929,1254]
    for(let i=0;i<16;i++){
      const row=i>>2
      atlas.add(String(i),0,Math.floor(i%4*313.5),cuts[row],313,cuts[row+1]-cuts[row])
    }
    const lands=this.textures.get('lands'), img=lands.getSourceImage()
    for(let i=0;i<3;i++) lands.add(String(i+1),0,0,Math.round(i*img.height/3),img.width,Math.floor(img.height/3))
    this.redraw()
  }
  play(){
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
    this.label(w/2,h*.21+size*.7,'S T I C K S    &    S T O N E S',Math.min(19,size*.32))
    const hero=this.sprite(w/2,h*.69,0,h*.33).setOrigin(.5,1)
    this.tweens.add({targets:hero,y:hero.y-3,duration:1100,yoyo:true,repeat:-1})
    this.button(w/2,h*.81,Math.min(w*.78,255),Math.min(58,h*.2),state?'Continue   ▸':'Awaken   ▸',()=>this.play(),true,21)
    this.label(w/2,h*.95,warning||'v0.0.2   •   Touch or Enter',13)
  }
}
class Field extends View {
  constructor(){super('Field')}
  create(data){
    this.route=[]
    this.hold=null
    this.until=0
    this.face=1
    this.message=data.message||''
    this.input.on('pointerup',()=>this.hold=null)
    this.input.on('gameout',()=>this.hold=null)
    this.input.keyboard.on('keyup',e=>{if(arrows[e.key]) this.hold=null})
    this.redraw()
  }
  keypress(k){
    if(arrows[k]) this.walk(arrows[k])
    else if(k==='i'||k==='c'||k==='Escape') this.scene.start(({i:'Bag',c:'Craft',Escape:'Menu'})[k])
    else if(['e','f','r',' '].includes(k)) this.action(({e:this.context,f:'eat',r:'drink',' ':'rest'})[k])
  }
  walk(dir,pointer){
    this.route=[]
    this.hold={dir,pointer}
    this.action('move',...dir)
    this.until=this.time.now+285
  }
  update(now){
    if(now<this.until) return
    if(this.hold?.pointer&&!this.hold.pointer.isDown) this.hold=null
    const dir=this.hold?.dir||this.route.shift()
    if(dir){
      this.action('move',...dir)
      this.until=now+170
    }
  }
  action(k,dx,dy){
    if(k!=='move'){this.route=[];this.hold=null}
    this.message=World.act(state,k,dx,dy)
    const moved=k==='move'&&!this.message
    if(!moved){this.route=[];this.hold=null}
    if(dx) this.face=dx
    save()
    this.slide=moved?[dx,dy]:null
    this.redraw()
  }
  target(i,j){
    this.hold=null
    this.route=[]
    if(!i&&!j) return this.action(this.context)
    const pond=World.tile(state,state.x+i,state.y+j).k==='water'
    while(i||j){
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
    const layer=this.add.container(0,0)
    const range=Math.ceil(cx/stride)
    for(let j=-1;j<=1;j++){
      for(let i=-range;i<=range;i++){
        const x=cx+i*stride+(i===0?(j===0?.36:.31)*stride:0),y=cy+j*depth
        const r=World.tile(s,s.x+i,s.y+j)
        if(r.k==='ground'||r.wait) continue
        const index=r.k==='food'?[7,10,11,12][r.zone]:frames[r.k]
        const size=stride*(r.k==='tree'?(i?1.16:.82):r.k==='water'?.92:.66)
        if(r.k==='home'&&(i||j)) layer.add(this.label(x,y-6,'HOME',13,gold))
        else if(r.k!=='home'){
          const item=this.sprite(x,y+4,index,size).setOrigin(.5,.85)
          layer.add(this.add.ellipse(x,y,size*.85,depth*.27,0x07190d,.46))
          layer.add(item)
          if(!i&&!j) item.setAlpha(.95)
          else if(j===1&&i===0) item.setAlpha(.94)
        }
      }
    }
    this.add.ellipse(cx,cy,stride*.78,depth*.36,0x22132b,.55).setStrokeStyle(2,0xffdb69)
    const hero=this.sprite(cx-stride*.105,cy+4,0,stride*1.32).setOrigin(.5,1).setFlipX(this.face<0)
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
    this.context=!s.x&&!s.y?'rest':s.st<2?'rest':t.k==='ground'&&World.near(s)?'drink':'gather'
    const verb=this.context==='rest'?(s.x||s.y?'Camp':'Sleep'):this.context==='drink'?'Drink':t.wait?'Grows '+t.wait:t.k==='ground'?'Gather':t.k==='tree'?'Chop':'Gather'
    const hint=t.wait?'Regrowth • '+t.wait:t.k==='ground'?'Tap a resource to walk':t.k==='home'?'Home • Tap to sleep':t.name+' • '+verb
    const status=warning||this.message||hint
    document.querySelector('#live').textContent=t.biome+' '+s.x+', '+s.y+'. Stamina '+s.st+'. '+status
    const hud=Math.min(154,w*.48)
    this.panel(hud/2+5,26,hud,43)
    ;[['HP',s.hp,100,0xff6d63],['ST',s.st,World.cap(s),0xa5e565],['MP',s.mp,World.mana(s),0x5cc8ff]].forEach(([name,v,max,col],i)=>{
      const y=13+i*13
      this.add.rectangle(31,y,hud-60,7,0x060f20).setOrigin(0,.5)
      this.add.rectangle(31,y,(hud-60)*v/max,7,col).setOrigin(0,.5)
      this.label(18,y,name,11)
      this.label(hud-13,y,v,11)
    })
    const info=Math.min(w-hud-59,184)
    this.panel(w-49-info/2,26,info,43)
    this.label(w-49-info/2,18,t.biome+'  '+s.x+', '+s.y,14,gold,info-5)
    this.label(w-49-info/2,35,'Day '+s.day+'   Lv '+World.level(s),13,white,info-5)
    this.button(w-24,26,44,46,'☰',()=>this.scene.start('Menu'),false,22)
    const box=Math.min(p?w-14:w-hud-info-70,304)
    const top=box>=180&&!p
    const bw=top?box:Math.min(282,w-12)
    const x=top?(hud+w-info-44)/2:cx,y=top?25:67
    this.panel(x,y,bw,25,0x162530,0xb98944,.84)
    this.label(x,y,status,14,gold,bw-7)
    if(p&&field>=350){
      this.label(cx,field-13,s.outfit+'   •   '+s.tool+'   •   '+s.xp+' XP',14)
    }
    const left=pad*1.5+5,base=h-1.5*pad-6
    if(p) this.add.rectangle(cx,h-bottom/2,w,bottom,0x0b1b29)
    for(const [label,dx,dy] of [['▲',0,-1],['◀',-1,0],['▶',1,0],['▼',0,1]]){
      this.button(left+dx*pad,base+dy*pad,pad,pad,label,ptr=>this.walk([dx,dy],ptr),false,21)
    }
    this.sprite(left,base,15,pad*.78)
    this.add.zone(left,base,pad,pad).setInteractive().on('pointerdown',()=>this.scene.start('Bag'))
    const right=w-left,sw=pad*1.44
    this.button(right,base-pad,sw*2,pad,verb,()=>this.action(this.context),true,18)
    for(const [i,label,fn] of [
      [0,'Eat '+s.food,()=>this.action('eat')],[1,World.near(s)?'Pond':'Sip '+s.water,()=>this.action('drink')],
      [2,'Bag',()=>this.scene.start('Bag')],[3,'Craft',()=>this.scene.start('Craft')]]){
      this.button(right+(i%2-.5)*sw,base+(i>>1)*pad,sw,pad,label,fn)
    }
  }
}
class Sheet extends View {
  create(){
    this.note=''
    this.redraw()
  }
  close(message=''){this.scene.start('Field',{message})}
  keypress(k){
    if(['Escape','i','c'].includes(k)) this.close()
    else this.shortcuts?.[k]?.()
  }
  frame(title){
    const {w,h}=this
    this.backdrop(World.tile(state).zone)
    this.width=Math.min(w-12,640)
    this.left=(w-this.width)/2
    this.panel(w/2,h/2,this.width,h-12)
    this.label(w/2-34,30,title,21,gold,this.width-90)
    this.button(w/2+this.width/2-40,30,68,41,'Back',()=>this.close())
    this.shortcuts={}
  }
}
class Bag extends Sheet {
  constructor(){super('Bag')}
  draw(){
    const {w,h,p}=this,s=state
    this.frame('Field bag')
    const cols=p?3:6,area=(this.width-16)/cols
    const space=Math.min(114,(h-132)/(p?2:1))
    const items=['food','water','sticks','stones','fiber','wood']
    items.forEach((k,i)=>{
      const x=this.left+8+area*(i%cols+.5),y=56+space*(Math.floor(i/cols)+.5)
      this.panel(x,y,area-6,space-6,0x203b49,0x678f8f)
      this.sprite(x,y-13,[7,9,4,5,6,8][i],space-35)
      this.label(x,y+space/2-17,k+' '+s[k],14,white,area-10)
      const fn=()=>{
        if(i<2) this.close(World.act(s,i?'drink':'eat'))
        else {this.note=k+' • '+s.skill[k]+' harvests • +'+Math.floor(s.skill[k]/5)+' yield';this.redraw()}
        save()
      }
      this.shortcuts[i+1]=fn
      this.add.zone(x,y,area,space).setInteractive({useHandCursor:true}).on('pointerdown',fn)
    })
    const yy=56+space*(p?2:1),step=(h-15-yy)/4
    const equipped=Object.keys(World.recipes).filter(k=>s[k])
    ;[s.outfit+'  •  '+s.tool+'  •  '+items.filter(k=>s[k]).length+'/'+World.slots(s)+' slots',
      'Lv '+World.level(s)+'   •   '+s.xp+' XP   •   Turn '+s.turn,
      equipped.length?'Gear • '+equipped.join(', '):'Craft tools to improve yields',
      this.note||'Tap food or water to use'].forEach((line,i)=>this.label(w/2,yy+(i+.5)*step,line,15,i===3?mint:gold,this.width-14))
  }
}
class Craft extends Sheet {
  constructor(){super('Craft')}
  draw(){
    const {w,h,p}=this,s=state
    this.frame('Craft')
    const size=(h-62)/(p?4:2),sw=(this.width-12)/(p?1:2)
    Object.entries(World.recipes).forEach(([key,[name,a,b,c,d,effect]],i)=>{
      const x=this.left+6+sw*((p?0:i%2)+.5),y=54+size*((p?i:i>>1)+.5)
      const cost=[a,b,c,d],items=['sticks','stones','fiber','wood']
      const ready=cost.every((n,j)=>s[items[j]]>=n)
      const desc=items.map((item,j)=>cost[j]?item+' '+s[item]+'/'+cost[j]:'').filter(Boolean).join('  ')
      this.panel(x,y,sw-6,size-7,ready?0x215448:0x183140,ready?0xffc85b:0x6e8f98)
      const step=Math.min(size*.25,24)
      this.label(x,y-step,name+(s[key]?'  ✓':ready?'  ▸ Make':''),16,gold,sw-16)
      this.label(x,y,effect,14,white,sw-16)
      this.label(x,y+step,s[key]?'Equipped':desc,14,mint,sw-16)
      const make=()=>{
        const msg=World.act(s,key)
        save()
        this.close(msg)
      }
      this.shortcuts[i+1]=make
      this.add.zone(x,y,sw,size).setInteractive({useHandCursor:true}).on('pointerdown',make)
    })
  }
}
class Menu extends Sheet {
  constructor(){super('Menu')}
  replace(next){
    if(!confirm('Replace current progress? Export first to keep a copy.')) return
    state=next
    blocked=false
    this.close(save()?'Saved':warning)
  }
  async importFile(){
    const input=document.createElement('input')
    input.type='file'
    input.accept='.json,application/json'
    input.onchange=async()=>{
      try {
        const raw=await input.files[0].text()
        if(this.scene.isActive()) this.replace(World.parse(raw))
      }catch{this.note='Invalid file • Save unchanged';this.redraw()}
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
    this.frame('Camp menu')
    const options=[
      ['Save',()=>this.close(save()?'Saved':warning)],
      ['Load',()=>{try{state=World.parse(localStorage.getItem(key));this.close('Loaded')}catch{this.note='No valid save';this.redraw()}}],
      ['Export',()=>this.exportFile()],['Import',()=>this.importFile()],
      ['Full screen',async()=>{try{if(document.fullscreenElement) await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{this.note='Fullscreen unavailable';this.redraw()}}],
      ['Errata',()=>window.open('https://github.com/BEKW-code/Evercraft/issues','_blank','noopener')],
      ['New world',()=>this.replace(World.start())],['Title',()=>this.scene.start('Title')]
    ]
    const cols=p?2:4,sw=(this.width-20)/cols,sh=Math.min(76,(h-126)/(8/cols))
    options.forEach(([label,fn],i)=>{
      this.shortcuts[i+1]=fn
      this.button(this.left+10+(i%cols+.5)*sw,54+sh*(Math.floor(i/cols)+.5),sw-3,sh-2,label,fn)
    })
    const y=54+sh*8/cols
    ;['Tap to walk • Gather on a plant or pile','Arrows / WASD • E act • F eat • R sip',this.note||warning||'I bag • C craft • Sleep at 0, 0'].forEach((line,i)=>this.label(w/2,y+(h-y-8)*(i+.5)/3,line,14,i===2?gold:white,this.width-10))
  }
}
const game=new Phaser.Game({
  type:Phaser.CANVAS,loader:{imageLoadType:'HTMLImageElement'},parent:root,...dimensions(),backgroundColor:'#101c28',
  scale:{mode:Phaser.Scale.NONE},scene:[Title,Field,Bag,Craft,Menu],
  input:{activePointers:2},banner:false
})
new ResizeObserver(()=>{
  if(!game.isBooted) return
  const {width,height}=dimensions()
  game.scale.resize(width,height)
  game.scale.updateBounds()
}).observe(root)
if('serviceWorker' in navigator && location.protocol!=='file:'){
  navigator.serviceWorker.register('./sw.js').catch(()=>console.warn('Offline cache unavailable'))
}
