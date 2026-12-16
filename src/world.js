'use strict'
const World = (() => {
  const clothes = ['Wizard robe','BDUs','Overalls']
  const tools = ['Hatchet','Hammer','Shovel']
  const choose = list => list[Math.floor(Math.random()*list.length)]
  const recipes = {
    axe: ['Stone axe',2,3,1,0,'Cut trees for wood'],
    pick: ['Stone pick',2,4,1,0,'Triple stone yield'],
    knife: ['Stone knife',1,2,1,0,'Triple fiber yield'],
    lining: ['Coat lining',0,0,5,2,'Enter the tundra']
  }
  const drops = {stick:['sticks',40],stone:['stones',80],fiber:['fiber',24],tree:['wood',60],food:['food',30]}
  const foods = ['Berries','Mushrooms','Wild roots','Cloudberries']
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]]
  const level = s => Math.floor(s.xp/10)
  const cap = s => 100+level(s)*2+(s.outfit==='BDUs'?15:0)
  const mana = s => s.outfit==='Wizard robe'?120:100
  const slots = s => s.outfit==='Overalls'?10:8
  const practice = () => ({sticks:0,stones:0,fiber:0,wood:0,food:0})
  function start(){
    let s = {version:1,seed:Math.floor(Math.random()*1e8),x:0,y:0,turn:0,day:1,used:{},
      outfit:choose(clothes),tool:choose(tools),xp:0,skill:practice(),fullUntil:0,
      hp:100,sticks:0,stones:0,fiber:0,wood:0,food:choose([2,3,4]),water:choose([2,3]),
      axe:false,pick:false,knife:false,lining:false}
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
    const zone=Math.min(3,Math.floor(Math.max(Math.abs(x),Math.abs(y))/12))
    const k=!x&&!y?'home':r<.07?'water':r<.13?'food':r<.22?'stone':r<.34?'stick':r<.43?'tree':r<.51?'fiber':'ground'
    return {k,zone,biome:['Meadow','Forest','Highlands','Tundra'][zone],
      name:k==='food'?foods[zone]:k[0].toUpperCase()+k.slice(1),wait:Math.max(0,(s.used[x+','+y]||0)-s.turn)}
  }
  function near(s){
    return dirs.some(([x,y])=>tile(s,s.x+x,s.y+y).k==='water')
  }
  function act(s,key,dx,dy){
    let t=tile(s)
    if(key==='move'){
      if(Math.abs(dx)+Math.abs(dy)!==1 || !Number.isInteger(dx)) return 'One step at a time'
      let next=tile(s,s.x+dx,s.y+dy)
      if(next.zone===3&&!s.lining) return 'Too cold • Craft a lining'
      if(next.k==='water') return 'Pond • Drink from shore'
      if(!s.st) return 'Exhausted • Tap Camp'
      s.x+=dx
      s.y+=dy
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
      s.turn+=20
      s.st=cap(s)
      s.mp=mana(s)
      s.hp=100
      return 'Day '+s.day+' • Fully rested'
    }
    if(key==='eat'){
      if(s.fullUntil>s.turn) return 'Full • '+(s.fullUntil-s.turn)+' turns left'
      if(s.st===cap(s)&&s.hp===100&&s.mp===mana(s)) return 'Fully recovered'
      if(!s.food) return 'No food left'
      s.food--
      s.fullUntil=s.turn+12
      s.hp=Math.min(100,s.hp+10)
      s.mp=Math.min(mana(s),s.mp+8)
      s.st=Math.min(cap(s),s.st+25)
      return 'Meal eaten • Recovering'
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
      if(t.k==='tree'&&!s.axe&&s.tool!=='Hatchet') return 'Craft an axe first'
      const [item,time]=drops[t.k]
      const base=t.k==='tree'||(s.pick&&t.k==='stone')||(s.knife&&t.k==='fiber')?3:1
      const count=base+Math.floor(s.skill[item]/5)
      s.used[s.x+','+s.y]=s.turn+time
      s[item]+=count
      s.skill[item]++
      s.st-=2
      s.turn++
      s.xp++
      return '+'+count+' '+(item==='food'?t.name:item)+(s.xp%10?'':' • Level '+level(s))
    }
    if(Object.hasOwn(recipes,key)){
      const [name,a,b,c,d]=recipes[key]
      if(s[key]) return 'Already equipped'
      if(s.sticks<a||s.stones<b||s.fiber<c||s.wood<d) return 'Missing materials'
      if(!s.st) return 'Rest or eat first'
      s.sticks-=a
      s.stones-=b
      s.fiber-=c
      s.wood-=d
      s[key]=true
      s.st--
      s.turn++
      return name+' equipped'
    }
  }
  function parse(raw){
    const v=JSON.parse(raw)
    const valid=(n,min=0)=>Number.isSafeInteger(n)&&n>=min
    const check=b=>{if(!b) throw Error('Invalid save')}
    check(v&&typeof v==='object'&&v.used&&typeof v.used==='object'&&!Array.isArray(v.used))
    const old=v.version===undefined
    check(old||v.version===1)
    const s=old?{version:1,skill:practice(),day:1,fiber:0,wood:0,fullUntil:0,axe:false,pick:false,knife:false,lining:false,...v}:v
    check(clothes.includes(s.outfit)&&tools.includes(s.tool)&&valid(s.day,1))
    for(const k of ['seed','turn','xp','hp','st','mp','food','water','fiber','sticks','stones','wood','fullUntil']) check(valid(s[k]))
    for(const k of Object.keys(recipes)) check(typeof s[k]==='boolean')
    for(const k of Object.keys(practice())) check(valid(s.skill?.[k]))
    check(Number.isSafeInteger(s.x)&&Number.isSafeInteger(s.y)&&s.hp<=100&&s.st<=cap(s)&&s.mp<=mana(s))
    check(tile(s).k!=='water'&&(s.lining||tile(s).zone<3))
    for(const [key,value] of Object.entries(s.used)){
      check(/^-?\d+,-?\d+$/.test(key))
      if(old&&value===true) s.used[key]=s.turn+40
      else check(valid(value))
    }
    return s
  }
  return {start,tile,act,level,cap,mana,slots,near,recipes,parse,drops}
})()
if(typeof module!=='undefined') module.exports=World
