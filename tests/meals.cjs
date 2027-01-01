const W=require('../src/world.js'),assert=require('node:assert/strict')
function pack(hp,st){
  const s=W.start()
  for(const k of W.meals) if(!W.fishItems.includes(k)&&!W.honeys.includes(k)&&!W.negaMeals.includes(k)&&!W.negaBakes.includes(k)&&!W.toxicFoods.includes(k)&&k!=='snowPie') s[k]=1
  s.hp-=hp
  s.st-=st
  return s
}
function check(s,id,manual){
  const before=W.portions(s)
  W.act(s,'eat',manual)
  assert.equal(s[id],0,id)
  assert.equal(W.portions(s),before-1)
}
check(pack(5,0),'berryBread')
check(pack(0,5),'berryBread')
check(pack(50,60),'berryBread')
check(pack(2,60),'berryBread')
check(pack(60,60),'berries','berries')
const s=pack(0,80)
for(const k of ['berryBread','bread','stew','jelly','jam','rations']){
  s.st=0
  s.nextMeal=0
  check(s,k)
}
const fight=pack(20,65)
fight.fight=20
check(fight,'berryBread')
const full=pack(0,0),n=W.portions(full)
W.act(full,'eat')
assert.equal(W.portions(full),n)
full.st=0
check(full,'berryBread')
assert.match(W.act(full,'eat'),/Digesting/)
assert.equal(W.portions(full),n-1)
const empty=pack(5,5)
for(const k of W.meals) empty[k]=0
assert.match(W.act(empty,'eat'),/No food/)
console.log('Prepared food priority, manual selection, combat, cooldown and fallback passed')
const pie=pack(0,70)
pie.snowPie=1
check(pie,'snowPie')
