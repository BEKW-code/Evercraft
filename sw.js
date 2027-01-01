// Bump for every release to replace the complete game together.
const name='evercraft-game-v0.0.49'
const files=['./','index.html','vendor/phaser.min.js','src/world.js?v=0.0.49','src/game.js?v=0.0.49','assets/deliveryBox.webp','assets/magicFlask.webp','assets/queenBee.webp','assets/iceCleats.webp','assets/iceFishing.webp','assets/surf.webp','assets/fireWall.webp','assets/heatLining.webp','assets/beekeeperSuit.webp','assets/healthPotion.webp','assets/manaPotion.webp','assets/forgedTools.webp','assets/fineTools.webp','assets/metalsAndWurms.webp','assets/negaLands.webp',
  'assets/meadow.webp','assets/atlas.webp','assets/lands.webp','assets/gear.webp','assets/build.webp','assets/furniture.webp','assets/rooms.webp','assets/mill.webp','assets/highlands.webp','assets/hoes.webp','assets/craft.webp','assets/wild.webp','assets/rare.webp','assets/guardians.webp']
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(name).then(cache=>cache.addAll(files.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting()))
})
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('evercraft-game-')&&k!==name).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()))
})
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope)) return
  event.respondWith(caches.open(name).then(async cache=>{
    const req=event.request
    if(req.mode==='navigate'){
      try{
        const response=await fetch(req,{cache:'no-cache'})
        if(response.ok) return response
      }catch{}
      return cache.match('index.html')
    }
    return (await cache.match(req))||fetch(req)
  }))
})

