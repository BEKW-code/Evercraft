// Exercise texture selection without a browser or WebGL.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const source=fs.readFileSync(require.resolve('../src/game.js'),'utf8')
const scene={add:{image:(x,y,key,frame)=>({setDisplaySize:()=>[key,frame]})}}
const {gearImage,material,guardianSprite,guardianFrames}=vm.runInNewContext(source.slice(0,source.indexOf('const game=new Phaser.Game'))+';({gearImage,material,guardianSprite,guardianFrames})',{
  document:{querySelector:()=>null},localStorage:{getItem:()=>null},World:require('../src/world.js'),Phaser:{Scene:class{}}
})
for(const m of ['copper','iron']){
  assert.deepEqual(gearImage(scene,m+'Hoe'),['hoes',m+'Hoe'])
  assert.deepEqual(gearImage(scene,m+'Sickle'),['highlands',m+'Sickle'])
  assert.deepEqual(material(scene,m+'Ore'),['highlands',m+'Ore'])
}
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
