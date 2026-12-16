'use strict'
const World = (() => {
  const clothes = ['Wizard robe','BDUs','Overalls']
  const tools = ['Hatchet','Hammer','Shovel']
  const choose = list => list[Math.floor(Math.random()*list.length)]
  const recipes = {
    straw:['Straw pallet',2,0,5,0,'Sleep • +10 stamina'],
    timber:['Wooden bed',2,0,6,5,'Sleep • +25 stamina'],
    quilt:['Quilted bed',0,0,15,8,'Sleep • +45 stamina'],
    cottage:['Cottage',6,12,6,16,'Expand to 9 spaces'],
    flowers:['Wildflowers',1,1,2,0,'Potted blooms'],
    rug:['Woven rug',0,0,5,0,'Teal wool'],
    lamp:['Lantern',2,2,1,0,'Warm light'],
    books:['Bookcase',1,0,2,4,'Library shelf'],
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
    let fresh=0
    for(let i=-3;i<=3;i++) for(let j=-3;j<=3;j++){
      const key=seenKey(x+i,y+j)
      if(i*i+j*j<=10&&!s.seen[key]){s.seen[key]=true;fresh++}
    }
    return fresh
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
    if(furnishings.includes(id)){
      if(!home(s)||!s.shack) return 'Enter your shack'
      if(id==='cottage'&&s.cottage) return 'Owned'
      if(beds.includes(id)){
        if(beds.indexOf(id)<bedRank(s)) return 'Owned'
        if(beds.indexOf(id)>bedRank(s)) return 'Upgrade the bed first'
      }
      if(id!=='cottage'&&!s.rooms.shack.includes('')&&!(beds.includes(id)&&bedRank(s))) return 'Expand or store decor'
    }else if(outfits.includes(id)){
      if(s.wardrobe.includes(recipes[id][0])) return 'Owned'
      if(!s.bench) return 'Build a workbench'
    }else if(id!=='chest'&&s[id]) return 'Owned'
    if((structures.includes(id)||outfits.includes(id)||implementsList.slice(3).includes(id))&&!home(s)) return 'Return to (0, 0)'
    if(id==='workshop'&&(!s.shack||!s.bench)) return 'Need shack + bench'
    if(implementsList.slice(3).includes(id)&&!s.workshop) return 'Build a workshop'
    if(decor.includes(id)&&s.stored[id]) return ''
    if(items.slice(2).some((k,i)=>stock(s,k)<price(s,id)[i+1])) return 'Need materials'
    return s.st?'':'Rest or eat first'
  }
  function craft(s,id){
    const reason=need(s,id)
    if(reason) return reason
    if(decor.includes(id)&&s.stored[id]){
      s.stored[id]--
      s.rooms.shack[s.rooms.shack.indexOf('')]=id
      return 'Placed from storage'
    }
    const [name,...cost]=price(s,id)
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
    const cells=s.rooms.shack
    const repeat=(id==='chest'&&s.chests.length)||decor.includes(id)
    if(id==='cottage'){
      s.cottage=true
      cells.push('','','')
    }else if(beds.includes(id)||decor.includes(id)){
      const index=beds.includes(id)&&bedRank(s)?cells.findIndex(k=>beds.includes(k)):cells.indexOf('')
      cells[index]=id
    }else if(outfits.includes(id)) s.wardrobe.push(name)
    else if(id==='chest') s.chests.push(Object.fromEntries(items.map(k=>[k,0])))
    else s[id]=true
    if(implementsList.includes(id)) s.hand=id
    if(id==='lining') s.insulated=true
    if(id==='workshop') s.rooms.workshop.splice(0,3,...stations)
    const xp=repeat?2:structures.includes(id)||id==='cottage'?12:6
    return award(s,xp)||name+' • +'+xp+' XP'
  }
  const drops = {stick:['sticks',40],stone:['stones',80],fiber:['fiber',24],tree:['wood',60],food:['food',30]}
  const foods = ['Berries','Mushrooms','Wild roots','Cloudberries']
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]]
  const threshold=n=>25*n+5*n*n
  const level=s=>Math.floor((Math.sqrt(625+20*s.xp)-25)/10)
  const points=s=>level(s)*3-s.stats.hp-s.stats.st-s.stats.mp
  const perks=s=>Math.floor(level(s)/5)-s.perks.focus-s.perks.thrift-s.perks.harvest
  const health=s=>100+s.stats.hp*5
  const cap=s=>100+s.stats.st*5+(s.worn&&s.outfit==='BDUs'?15:0)+(s.shack?20:0)+s.rested
  const mana=s=>100+s.stats.mp*5+(s.worn&&s.outfit==='Wizard robe'?20:0)
  const beds=['straw','timber','quilt']
  const decor=['flowers','rug','lamp','books']
  const furnishings=[...beds,...decor,'cottage']
  const stations=['bench','loom','anvil']
  function settle(s){
    const rank=Math.floor(s.xp/10)
    s.xp=threshold(rank)+Math.floor((s.xp%10)*(30+10*rank)/10)
    s.version=3
    s.stats={hp:0,st:0,mp:0}
    s.perks={focus:0,thrift:0,harvest:0}
    s.survey=0
    s.stored={flowers:0,rug:0,lamp:0,books:0}
    s.rested=0
    s.cottage=false
    s.rooms={shack:Array(6).fill(''),workshop:Array(6).fill('')}
    if(s.workshop) s.rooms.workshop.splice(0,3,...stations)
    s.st=Math.min(s.st,cap(s))
  }
  function spend(s,id){
    if(Object.hasOwn(s.stats,id)){
      if(!points(s)) return 'Earn another level'
      s.stats[id]++
      s[id]+=5
      return '+5 '+id.toUpperCase()
    }
    if(!Object.hasOwn(s.perks,id)||!perks(s)) return 'One perk every 5 levels'
    s.perks[id]++
    return 'Perk improved'
  }
  function award(s,n){
    const old=level(s)
    s.xp+=n
    return level(s)>old?'Level '+level(s)+' • Spend points':''
  }
  function swap(s,room,a,b){
    const cells=s.rooms[room]
    if(!home(s)||!s[room]||!Array.isArray(cells)||!Number.isInteger(a)||!Number.isInteger(b)||!cells[a]||cells[b]===undefined) return false
    ;[cells[a],cells[b]]=[cells[b],cells[a]]
    return true
  }
  const bedRank=s=>beds.findIndex(id=>s.rooms.shack.includes(id))+1
  function price(s,id){
    const [name,a,b,c,d,effect]=recipes[id]
    return [name,a,b,c,d,effect].map((v,i)=>i>0&&i<5&&v>1?Math.max(1,v-s.perks.thrift):v)
  }
  const slots = s => s.worn&&s.outfit==='Overalls'?10:8
  const practice = () => ({sticks:0,stones:0,fiber:0,wood:0,food:0})
  function start(){
    let s = {version:1,seed:Math.floor(Math.random()*1e8),x:0,y:0,turn:0,day:1,used:{},
      outfit:choose(clothes),tool:choose(tools),xp:0,skill:practice(),fullUntil:0,
      hp:100,sticks:0,stones:0,fiber:0,wood:0,food:choose([2,3,4]),water:choose([2,3]),
      axe:false,pick:false,knife:false,lining:false}
    upgrade(s)
    settle(s)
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
      s.survey+=reveal(s)
      if(s.survey>=25){award(s,1);s.survey-=25}
      if(s.perks.focus) s.mp=Math.min(mana(s),s.mp+s.perks.focus)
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
      s.rested=[0,10,25,45][bedRank(s)]
      s.nextMeal=0
      s.fullUntil=0
      s.turn+=20
      s.st=cap(s)
      s.mp=mana(s)
      s.hp=health(s)
      return 'Day '+s.day+' • Fully rested'
    }
    if(key==='eat'){
      if(s.st>=cap(s)) return 'Stamina full'
      if(s.nextMeal>Date.now()) return 'Digesting • '+Math.ceil((s.nextMeal-Date.now())/1000)+'s'
      if(!s.food) return 'No food left'
      s.food--
      s.nextMeal=Date.now()+4000
      s.hp=Math.min(health(s),s.hp+10)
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
      const count=base+Math.floor(s.skill[item]/5)+s.perks.harvest
      s.used[s.x+','+s.y]=s.turn+time
      s[item]+=count
      s.skill[item]++
      s.st-=2
      s.turn++
      return '+'+count+' '+(item==='food'?t.name:item)+(s.skill[item]%5?'':' • Skill up')
    }
    return craft(s,key)
  }
  function parse(raw){
    const v=JSON.parse(raw)
    const valid=(n,min=0)=>Number.isSafeInteger(n)&&n>=min
    const check=b=>{if(!b) throw Error('Invalid save')}
    check(v&&typeof v==='object'&&v.used&&typeof v.used==='object'&&!Array.isArray(v.used))
    const old=v.version===undefined
    check(old||[1,2,3].includes(v.version))
    const s=old?{version:1,skill:practice(),day:1,fiber:0,wood:0,fullUntil:0,axe:false,pick:false,knife:false,lining:false,...v}:v
    check(clothes.includes(s.outfit)&&tools.includes(s.tool)&&valid(s.day,1))
    for(const k of ['seed','turn','xp','hp','st','mp','food','water','fiber','sticks','stones','wood','fullUntil']) check(valid(s[k]))
    for(const k of ['axe','pick','knife','lining']) check(typeof s[k]==='boolean')
    for(const k of Object.keys(practice())) check(valid(s.skill?.[k]))
    check(Number.isSafeInteger(s.x)&&Number.isSafeInteger(s.y))
    if(s.version===1) upgrade(s)
    if(s.version===2){
      check(s.st<=100+2*Math.floor(s.xp/10)+(s.worn&&s.outfit==='BDUs'?15:0)+(s.shack?20:0))
      settle(s)
    }
    check(valid(s.xp)&&valid(s.survey)&&s.survey<25)
    check(['hp','st','mp'].every(k=>valid(s.stats?.[k]))&&points(s)>=0)
    check(['focus','thrift','harvest'].every(k=>valid(s.perks?.[k]))&&perks(s)>=0)
    check(typeof s.cottage==='boolean'&&(!s.cottage||s.shack))
    check(decor.every(id=>valid(s.stored?.[id])))
    const hall=s.rooms?.shack,shop=s.rooms?.workshop
    check(Array.isArray(hall)&&hall.length===(s.cottage?9:6)&&hall.every(k=>k===''||s.shack&&[...beds,...decor].includes(k)))
    check(hall.filter(k=>beds.includes(k)).length<=1&&[0,10,25,45].indexOf(s.rested)>=0&&[0,10,25,45].indexOf(s.rested)<=bedRank(s))
    check(Array.isArray(shop)&&shop.length===6&&shop.every(k=>k===''||stations.includes(k)))
    check(stations.every(k=>shop.filter(id=>id===k).length===(s.workshop?1:0)))
    for(const k of ['worn','insulated','shack','bench','workshop','steel','drill','shears']) check(typeof s[k]==='boolean')
    check(!s.insulated||s.lining)
    check(!s.workshop||(s.shack&&s.bench))
    check(Array.isArray(s.wardrobe)&&s.wardrobe.includes(s.outfit)&&s.wardrobe.every(id=>clothes.includes(id))&&new Set(s.wardrobe).size===s.wardrobe.length)
    check(s.hand===''||s.hand===s.tool||(implementsList.includes(s.hand)&&s[s.hand]))
    check(Array.isArray(s.chests)&&s.chests.every(b=>b&&items.every(k=>valid(b[k]))&&items.filter(k=>b[k]).length<=3))
    check(valid(s.nextMeal))
    check(s.seen&&typeof s.seen==='object'&&!Array.isArray(s.seen)&&s.seen['0,0']&&s.seen[seenKey(s.x,s.y)])
    for(const [k,value] of Object.entries(s.seen)) check(/^-?\d+,-?\d+$/.test(k)&&value===true)
    check(Number.isSafeInteger(s.x)&&Number.isSafeInteger(s.y)&&s.hp<=health(s)&&s.st<=cap(s)&&s.mp<=mana(s))
    check(tile(s).k!=='water'&&(s.insulated||tile(s).zone<3))
    for(const [key,value] of Object.entries(s.used)){
      check(/^-?\d+,-?\d+$/.test(key))
      if(old&&value===true) s.used[key]=s.turn+40
      else check(valid(value))
    }
    return s
  }
  return {health,threshold,points,perks,spend,price,swap,beds,bedRank,decor,start,tile,act,level,cap,mana,slots,near,recipes,parse,drops,home,equip,transfer,stock,need,items,implementsList,outfits,structures,recallCost}
})()
if(typeof module!=='undefined') module.exports=World
