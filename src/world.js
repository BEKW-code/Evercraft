'use strict'
const World = (() => {
  const clothes = ['Wizard robe','BDUs','Overalls']
  const tools = ['Hatchet','Hammer','Shovel']
  const choose = list => list[Math.floor(Math.random()*list.length)]
  const recipes = {
    axe: ['Stone axe',2,3,1,0,'Cut trees for wood'],
    pick: ['Stone pick',2,4,1,0,'Triple stone yield'],
    knife: ['Stone knife',1,2,1,0,'Triple fiber yield'],
    lining: ['Coat lining',0,0,5,2,'Enter the tundra'],
    shack: ['Shack',6,4,4,0,'+20 max stamina'],
    bench: ['Workbench',2,2,1,3,'Unlock tailoring'],
    chest: ['Chest',2,1,2,3,'Store 3 stacks each'],
    workshop: ['Workshop',4,8,5,8,'Unlock fine tools'],
    robe: ['Wizard robe',0,0,8,1,'+20 max mana'],
    uniform: ['BDUs',0,2,8,0,'+15 stamina'],
    bibs: ['Overalls',2,0,6,0,'+2 pack slots'],
    steel: ['Fine axe',2,6,3,4,'5 wood per tree'],
    drill: ['Fine pick',3,8,2,4,'5 stones per pile'],
    shears: ['Fine knife',2,5,4,3,'5 fiber per plant']
  }
  const items=['food','water','sticks','stones','fiber','wood']
  const outfits=['robe','uniform','bibs']
  const structures=['shack','bench','chest','workshop']
  const implementsList=['axe','pick','knife','steel','drill','shears']
  const home=s=>!s.x&&!s.y
  const seenKey=(x,y)=>x+','+y
  const recallCost=80
  function reveal(s,x=s.x,y=s.y){
    for(let i=-3;i<=3;i++) for(let j=-3;j<=3;j++){
      if(i*i+j*j<=10) s.seen[seenKey(x+i,y+j)]=true
    }
  }
  function upgrade(s){
    s.version=2
    s.worn=true
    s.hand=['axe','pick','knife'].find(k=>s[k])||s.tool
    s.insulated=s.lining
    s.wardrobe=[s.outfit]
    s.seen={}
    s.chests=[]
    s.nextMeal=0
    for(const id of ['shack','bench','workshop','steel','drill','shears']) s[id]=false
    reveal(s,0,0)
    reveal(s)
    return s
  }
  function equip(s,id){
    if(s.wardrobe.includes(id)){
      s.worn=!(s.worn&&s.outfit===id)
      s.outfit=id
      s.st=Math.min(cap(s),s.st)
      s.mp=Math.min(mana(s),s.mp)
    }else if(id==='lining'&&s.lining){
      if(tile(s).zone===3&&s.insulated) return 'Too cold to remove'
      s.insulated=!s.insulated
    }else if(id===s.tool||(implementsList.includes(id)&&s[id])){
      s.hand=s.hand===id?'':id
    }else return 'Gear unavailable'
    return 'Equipment changed'
  }
  function transfer(s,index,id,put,all){
    if(!home(s)) return 'Return to (0, 0)'
    const box=s.chests[index]
    if(!box||!items.includes(id)) return 'Select a chest'
    const from=put?s:box,to=put?box:s
    if(!from[id]) return 'None to move'
    if(put&&!box[id]&&items.filter(k=>box[k]).length>=3) return 'Chest full • Try another'
    const n=all?from[id]:1
    if(!Number.isSafeInteger(to[id]+n)) return 'Stack full'
    from[id]-=n
    to[id]+=n
    return (put?'Stored ':'Took ')+n+' '+id
  }
  const stock=(s,k)=>s[k]+(home(s)?s.chests.reduce((n,b)=>n+b[k],0):0)
  function need(s,id){
    if(!Object.hasOwn(recipes,id)) return 'Unknown recipe'
    if(outfits.includes(id)){
      if(s.wardrobe.includes(recipes[id][0])) return 'Owned'
      if(!s.bench) return 'Build a workbench'
    }else if(id!=='chest'&&s[id]) return 'Owned'
    if((structures.includes(id)||outfits.includes(id)||implementsList.slice(3).includes(id))&&!home(s)) return 'Return to (0, 0)'
    if(id==='workshop'&&(!s.shack||!s.bench)) return 'Need shack + bench'
    if(implementsList.slice(3).includes(id)&&!s.workshop) return 'Build a workshop'
    if(items.slice(2).some((k,i)=>stock(s,k)<recipes[id][i+1])) return 'Need materials'
    return s.st?'':'Rest or eat first'
  }
  function craft(s,id){
    const reason=need(s,id)
    if(reason) return reason
    const [name,...cost]=recipes[id]
    items.slice(2).forEach((k,i)=>{
      let remaining=cost[i]
      for(const src of [s,...(home(s)?s.chests:[])]){
        const used=Math.min(src[k],remaining)
        src[k]-=used
        remaining-=used
        if(!remaining) break
      }
    })
    s.st--
    s.turn++
    if(outfits.includes(id)) s.wardrobe.push(name)
    else if(id==='chest') s.chests.push(Object.fromEntries(items.map(k=>[k,0])))
    else s[id]=true
    if(implementsList.includes(id)) s.hand=id
    if(id==='lining') s.insulated=true
    return name+(structures.includes(id)?' built':outfits.includes(id)?' in bag':' equipped')
  }
  const drops = {stick:['sticks',40],stone:['stones',80],fiber:['fiber',24],tree:['wood',60],food:['food',30]}
  const foods = ['Berries','Mushrooms','Wild roots','Cloudberries']
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]]
  const level = s => Math.floor(s.xp/10)
  const cap = s => 100+level(s)*2+(s.worn&&s.outfit==='BDUs'?15:0)+(s.shack?20:0)
  const mana = s => s.worn&&s.outfit==='Wizard robe'?120:100
  const slots = s => s.worn&&s.outfit==='Overalls'?10:8
  const practice = () => ({sticks:0,stones:0,fiber:0,wood:0,food:0})
  function start(){
    let s = {version:1,seed:Math.floor(Math.random()*1e8),x:0,y:0,turn:0,day:1,used:{},
      outfit:choose(clothes),tool:choose(tools),xp:0,skill:practice(),fullUntil:0,
      hp:100,sticks:0,stones:0,fiber:0,wood:0,food:choose([2,3,4]),water:choose([2,3]),
      axe:false,pick:false,knife:false,lining:false}
    upgrade(s)
    s.st=cap(s)
    s.mp=mana(s)
    // Roll another seed if ponds surround the starting square.
    while(dirs.every(([x,y])=>tile(s,x,y).k==='water')) s.seed++
    return s
  }
  function tile(s,x=s.x,y=s.y){
    let n=Math.imul(x,374761393)^Math.imul(y,668265263)^s.seed
    n=Math.imul(n^(n>>>13),1274126177)
    const r=((n^(n>>>16))>>>0)/4294967296
    const zone=Math.min(3,Math.floor(Math.max(Math.abs(x),Math.abs(y))/48))
    const k=!x&&!y?'home':r<.07?'water':r<.13?'food':r<.22?'stone':r<.34?'stick':r<.43?'tree':r<.51?'fiber':'ground'
    return {k,zone,biome:['Meadow','Forest','Highlands','Tundra'][zone],
      name:k==='food'?foods[zone]:k[0].toUpperCase()+k.slice(1),wait:Math.max(0,(s.used[x+','+y]||0)-s.turn)}
  }
  function near(s){
    return dirs.some(([x,y])=>tile(s,s.x+x,s.y+y).k==='water')
  }
  function act(s,key,dx,dy){
    let t=tile(s)
    if(key==='recall'){
      if(home(s)) return 'Already home'
      if(s.mp<recallCost) return 'Need 80 mana'
      s.mp-=recallCost
      s.turn++
      s.x=s.y=0
      reveal(s)
      return 'Recall • Home • −80 MP'
    }
    if(key==='move'){
      if(Math.abs(dx)+Math.abs(dy)!==1 || !Number.isInteger(dx)) return 'One step at a time'
      let next=tile(s,s.x+dx,s.y+dy)
      if(next.zone===3&&!s.insulated) return 'Too cold • Equip lining'
      if(next.k==='water') return 'Pond • Drink from shore'
      if(!s.st) return 'Exhausted • Tap Camp'
      s.x+=dx
      s.y+=dy
      reveal(s)
      s.st--
      s.turn++
      return ''
    }
    if(key==='rest'){
      if(s.x||s.y){
        if(s.st>2) return 'Sleep at home (0, 0)'
        s.st=12
        s.turn+=12
        return 'Field camp • +12 stamina'
      }
      s.day++
      s.nextMeal=0
      s.fullUntil=0
      s.turn+=20
      s.st=cap(s)
      s.mp=mana(s)
      s.hp=100
      return 'Day '+s.day+' • Fully rested'
    }
    if(key==='eat'){
      if(s.st>=cap(s)) return 'Stamina full'
      if(s.nextMeal>Date.now()) return 'Digesting • '+Math.ceil((s.nextMeal-Date.now())/1000)+'s'
      if(!s.food) return 'No food left'
      s.food--
      s.nextMeal=Date.now()+4000
      s.hp=Math.min(100,s.hp+10)
      s.mp=Math.min(mana(s),s.mp+8)
      s.st=Math.min(cap(s),s.st+25)
      return 'Meal eaten • 4s cooldown'
    }
    if(key==='drink'){
      if(s.st===cap(s)) return 'Stamina full'
      const shore=near(s)
      if(!shore&&!s.water) return 'Find a pond'
      if(!shore) s.water--
      s.st=Math.min(cap(s),s.st+20)
      return shore?'Fresh pond water':'Drank from flask'
    }
    if(key==='gather'){
      if(!drops[t.k]) return 'Stand on a resource'
      if(t.wait) return 'Regrows in '+t.wait+' turns'
      if(s.st<2) return 'Too tired • Rest or eat'
      if(t.k==='tree'&&!['axe','steel','Hatchet'].includes(s.hand)) return 'Equip an axe in Bag'
      const [item,time]=drops[t.k]
      const fine={tree:'steel',stone:'drill',fiber:'shears'}
      const basic={stone:'pick',fiber:'knife'}
      const base=s.hand===fine[t.k]?5:t.k==='tree'||s.hand===basic[t.k]?3:
        (s.hand==='Hammer'&&t.k==='stone')||(s.hand==='Shovel'&&t.k==='food')?2:1
      const count=base+Math.floor(s.skill[item]/5)
      s.used[s.x+','+s.y]=s.turn+time
      s[item]+=count
      s.skill[item]++
      s.st-=2
      s.turn++
      s.xp++
      return '+'+count+' '+(item==='food'?t.name:item)+(s.xp%10?'':' • Level '+level(s))
    }
    return craft(s,key)
  }
  function parse(raw){
    const v=JSON.parse(raw)
    const valid=(n,min=0)=>Number.isSafeInteger(n)&&n>=min
    const check=b=>{if(!b) throw Error('Invalid save')}
    check(v&&typeof v==='object'&&v.used&&typeof v.used==='object'&&!Array.isArray(v.used))
    const old=v.version===undefined
    check(old||v.version===1||v.version===2)
    const s=old?{version:1,skill:practice(),day:1,fiber:0,wood:0,fullUntil:0,axe:false,pick:false,knife:false,lining:false,...v}:v
    check(clothes.includes(s.outfit)&&tools.includes(s.tool)&&valid(s.day,1))
    for(const k of ['seed','turn','xp','hp','st','mp','food','water','fiber','sticks','stones','wood','fullUntil']) check(valid(s[k]))
    for(const k of ['axe','pick','knife','lining']) check(typeof s[k]==='boolean')
    for(const k of Object.keys(practice())) check(valid(s.skill?.[k]))
    if(s.version===1) upgrade(s)
    for(const k of ['worn','insulated','shack','bench','workshop','steel','drill','shears']) check(typeof s[k]==='boolean')
    check(!s.insulated||s.lining)
    check(!s.workshop||(s.shack&&s.bench))
    check(Array.isArray(s.wardrobe)&&s.wardrobe.includes(s.outfit)&&s.wardrobe.every(id=>clothes.includes(id))&&new Set(s.wardrobe).size===s.wardrobe.length)
    check(s.hand===''||s.hand===s.tool||(implementsList.includes(s.hand)&&s[s.hand]))
    check(Array.isArray(s.chests)&&s.chests.every(b=>b&&items.every(k=>valid(b[k]))&&items.filter(k=>b[k]).length<=3))
    check(valid(s.nextMeal))
    check(s.seen&&typeof s.seen==='object'&&!Array.isArray(s.seen)&&s.seen['0,0']&&s.seen[seenKey(s.x,s.y)])
    for(const [k,value] of Object.entries(s.seen)) check(/^-?\d+,-?\d+$/.test(k)&&value===true)
    check(Number.isSafeInteger(s.x)&&Number.isSafeInteger(s.y)&&s.hp<=100&&s.st<=cap(s)&&s.mp<=mana(s))
    check(tile(s).k!=='water'&&(s.insulated||tile(s).zone<3))
    for(const [key,value] of Object.entries(s.used)){
      check(/^-?\d+,-?\d+$/.test(key))
      if(old&&value===true) s.used[key]=s.turn+40
      else check(valid(value))
    }
    return s
  }
  return {start,tile,act,level,cap,mana,slots,near,recipes,parse,drops,home,equip,transfer,stock,need,items,implementsList,outfits,structures,recallCost}
})()
if(typeof module!=='undefined') module.exports=World
