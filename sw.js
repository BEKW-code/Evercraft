// Bump for every release to replace the complete game together.
const name='evercraft-game-v0.0.29'
const files=['./','index.html','vendor/phaser.min.js','src/world.js','src/game.js',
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
    const hit=await cache.match(event.request,{ignoreSearch:true})
    return hit||fetch(event.request)
  }))
})
