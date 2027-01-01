// Exercise texture selection without a browser or WebGL.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const source=fs.readFileSync(require.resolve('../src/game.js'),'utf8')
const scene={add:{image:(x,y,key,frame)=>({setDisplaySize:()=>[key,frame]})}}
const {gearImage,material,guardianSprite,guardianFrames}=vm.runInNewContext(source.slice(0,source.indexOf('const game=new Phaser.Game'))+';({gearImage,material,guardianSprite,guardianFrames})',{
  document:{querySelector:()=>null,addEventListener:()=>{}},window:{addEventListener:()=>{}},localStorage:{getItem:()=>null},World:require('../src/world.js'),Phaser:{Scene:class{}}
})
for(const [i,m] of ['copper','iron','silver','gold','platinum'].entries()){
  for(const [j,tool] of ['Pick','Axe','Knife','Hammer','Shovel','Hoe','Sickle'].entries())
    assert.deepEqual(gearImage(scene,m+tool),['forgedTools',i*7+j])
  assert.deepEqual(material(scene,m+'Ore'),i<2?['highlands',m+'Ore']:['metalsAndWurms',i-2])
  if(i>=2) assert.deepEqual(material(scene,m),['metalsAndWurms',i+2])
}
for(const [i,id] of ['steel','drill','shears','sickle'].entries())
  assert.deepEqual(gearImage(scene,id),['fineTools',i])
assert.deepEqual(gearImage(scene,'knife'),['gear','6'])
assert.deepEqual(material(scene,'wheat'),['highlands','wheat'])
console.log('Art routing passed')
const frames=['craftHouse','alchemy','enchant','oven','furnace','copper','iron','canteen',
  'ironFlask','copperFlask','campfire','pot','jelly','jam','stew','apiary']
for(const id of frames) for(const render of [material,gearImage]){
  assert.deepEqual(render(scene,id),['craft',id])
}
const W=require('../src/world.js')
for(const id of [...W.honeys,...W.rarePlants]) for(const render of [material,gearImage])
  assert.deepEqual(render(scene,id),[W.honeys.includes(id)?'wild':['unicornGrace','galeFeather'].includes(id)?'guardians':'rare',id])
for(const id of [...W.guardianParts,'guardianAmulet']) for(const render of [material,gearImage])
  assert.deepEqual(render(scene,id),['guardians',id])

for(const id of ['grain','bread','berryBread','snowPie','millstone']) for(const render of [material,gearImage]) assert.deepEqual(render(scene,id),['guardians',id])
for(const g of Object.values(W.guardians)) assert.deepEqual(guardianSprite(scene,g.art),['guardians',g.art])
assert.equal(new Set(guardianFrames).size,15)
assert(fs.existsSync(require('node:path').join(__dirname,'../assets/guardians.webp')))

const artScene={add:{image:(x,y,key,frame)=>({setDisplaySize(){return this},setTint:tint=>({key,frame,tint})})}}
for(const id of [...W.negaBakes,...W.apiaryUpgrades,...W.apiaryCollections.slice(4)]){
  for(const render of [material,gearImage])assert(render(artScene,id,0,0,48).key)
}
assert(fs.existsSync(require('node:path').join(__dirname,'../assets/queenBee.webp')))

for(const render of [material,gearImage])assert.deepEqual(render(scene,'magicFlask'),['magicFlask',undefined])
assert(fs.existsSync(require('node:path').join(__dirname,'../assets/magicFlask.webp')))

for(const render of [material,gearImage]){
  assert.deepEqual(render(scene,'deliveryBox'),['deliveryBox',undefined])
  const tints=W.negaHoneys.map(id=>render(artScene,id,0,0,48).tint)
  assert.equal(new Set(tints).size,4)
  assert.deepEqual(W.apiaryCollections.slice(4).map(id=>render(artScene,id,0,0,48).tint),tints)
}
assert(fs.existsSync(require('node:path').join(__dirname,'../assets/deliveryBox.webp')))
for(const [i,id] of ['iceHole','goldCleats','ironRod','magicRod','frostfin','negaFrostfin','frostmaw','negaFrostmaw','grilledFish','negaGrilledFish','fishsticks','negaFishsticks'].entries()){
  assert.deepEqual(material(scene,id),['iceFishing',i])
  assert.deepEqual(gearImage(scene,id),['iceFishing',i])
}
assert(fs.existsSync(require('node:path').join(__dirname,'../assets/iceFishing.webp')))
