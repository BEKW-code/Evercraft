'use strict'
const World = (() => {
  const clothes = ['Wizard robe','BDUs','Overalls']
  const tools = ['Hatchet','Hammer','Shovel']
  const choose = list => list[Math.floor(Math.random()*list.length)]
  // Each entry carries its actual bill of materials. No recipe can exchange
  // surplus raw stock for an intermediate or skip the station check.
  const recipes={
    magicFlask:['Magic Flask',{silver:250,gold:150,platinum:100,parts3:50},'100 sips • Purifies water • Unlocks Heal','artisan'],
    copperFlask:['Copper flask',{copper:250,parts2:10},'Holds 20 sips','furnace'],
    ironFlask:['Iron flask',{iron:500,parts3:25},'Holds 50 sips','artisan'],
    canteen:['Wooden canteen',{wood:2,fiber:2},'Holds 6 sips','bench'],
    axe:['Stone axe',{sticks:2,stones:3,fiber:1},'Chop trees'],
    pick:['Stone pick',{sticks:2,stones:4,fiber:1},'Mine outcrops'],
    sickle:['Stone sickle',{sticks:1,stones:3,fiber:1},'Cut thorn thickets'],
    knife:['Stone knife',{sticks:1,stones:2,fiber:1},'Triple fiber yield'],
    cleats:['Ice cleats',{iron:2,parts3:1,cloth:1},'Traction on World One ice','artisan'],
    goldCleats:['Silver-gold cleats',{silver:100,gold:75,parts3:25},'Traction in both tundras','artisan'],
    ironRod:['Iron fishing rod',{iron:50,thread:120,wood:30},'Ice fish • Occasional salvage','artisan'],
    magicRod:['Magic fishing rod',{silver:250,gold:150,platinum:100,parts3:50},'Ice fish • Guaranteed fish or boss','artisan'],
    beekeeperSuit:['Beekeeper’s Suit',{thread:2500,brocade:500,silver:250,gold:150,platinum:100,parts3:50},'Permanent Mantle • No ordinary bee stings','artisan'],
    heatLining:['Heat-resistant lining',{silver:150,gold:100,parts3:50},'Enter Howling Barrens','artisan'],
    lining:['Fur lining',{cloth:3,thread:2,copper:3,parts2:2},'Enter the tundra','loom'],
    deliveryBox:['Iron delivery box',{iron:100,parts3:50,masonry3:50,lumber:40},'Trade honey • Sleep for delivery','artisan'],
    shack:['Shack',{sticks:6,stones:4,fiber:4},'+20 max stamina'],
    bench:['Crude bench',{wood:4,sticks:3,stones:2,fiber:3},'Saw lumber • cut stone'],
    chest:['Chest',{wood:3,sticks:2,fiber:2},'Store 10 stacks or gear'],
    workshop:['Workshop',{wood:6,lumber:5,cut:3,fiber:4},'Spindle • bench upgrades','bench'],
    craftHouse:['Craft House',{parts3:15,masonry3:15,lumber:10,iron:5,brocade:3},'Expand workshop • 9 spaces','artisan'],
    oven:['Oven',{masonry3:12,parts3:6,iron:4,charcoal:10},'Bake bread and pies','craftHouse'],
    healthPotion:['Health potion',{berries:250,mushrooms:250,water:20},'+250 HP • 20 water','alchemy'],
    manaPotion:['Mana potion',{cloudberries:250,roots:250,water:20},'+50 MP • 20 water','alchemy'],
    alchemy:['Alchemy bench',{parts3:9,masonry3:6,iron:5,brocade:4},'Brew health and mana potions','craftHouse'],
    enchant:['Enchantment table',{parts3:15,masonry3:15,iron:8,brocade:6},'Forge the Guardian Amulet','craftHouse'],
    guardianAmulet:['Guardian Amulet',{mycelialHeart:1,winterHeart:1,galeCore:1},'Spike damage: 0 while worn','enchant'],
    millstone:['Millstone',{iron:25,masonry3:48,parts3:24},'Mill Windlands wheat','craftHouse'],
    grain:['Flour',{wheat:2},'Bake at the oven','millstone'],
    bread:['Bread',{grain:2,kindling:1},'','oven'],
    snowPie:['Snowberry pie',{grain:3,jelly:1,kindling:1},'','oven'],
    berryBread:['Berry bread',{grain:2,jam:1,kindling:1},'','oven'],
    spindle:['Spindle',{lumber:3,sticks:3,fiber:3},'Spin thread','workshop'],
    carpenter:['Carpenter bench',{lumber:8,cut:5,thread:4},'Make parts • build loom','spindle'],
    loom:['Loom',{parts:3,lumber:5,thread:4},'Weave cloth • outfits','carpenter'],
    artisan:['Artisan bench',{parts:6,masonry:4,cloth:3,charcoal:4},'Fine tools • brocade','loom'],
    lumber:['Lumber',{wood:2},'Boards for building','bench'],
    parts:['Parts',{lumber:2,cut:1},'Precision fittings','carpenter'],
    cut:['Cut stone',{stones:3},'Shape blocks','bench'],
    masonry:['Masonry',{cut:2,charcoal:1},'Finish stonework','carpenter'],
    kindling:['Kindling',{sticks:2},'Quick-burning fuel'],
    charcoal:['Charcoal',{kindling:1,wood:2},'Fire the kiln','workshop'],
    thread:['Thread',{fiber:3},'Spin plant fiber','spindle'],
    cloth:['Cloth',{thread:3},'Weave thread','loom'],
    brocade:['Brocade',{cloth:2,thread:2},'Advanced textile','artisan'],
    robe:['Wizard robe',{brocade:2,thread:3},'+20 max mana','artisan'],
    uniform:['BDUs',{cloth:4,thread:3},'+15 stamina','loom'],
    bibs:['Overalls',{cloth:3,thread:2},'+2 pack slots','loom'],
    steel:['Fine axe',{parts:3,cut:3,charcoal:2,cloth:1},'5 wood per tree','artisan'],
    drill:['Fine pick',{parts:3,masonry:2,charcoal:3},'Mine copper • 5 per strike','artisan'],
    shears:['Fine knife',{parts:2,cut:2,charcoal:2},'5 fiber per plant','artisan'],
    furnace:['Furnace',{cut:5,lumber:3,kindling:2},'Smelt ore at home','workshop'],
    copper:['Copper ingot',{copperOre:3,charcoal:1},'Smelt forest ore','furnace'],
    iron:['Iron ingot',{ironOre:4,charcoal:2},'Smelt tundra ore','furnace'],
    parts2:['Parts II',{parts:1,copper:1},'Copper fittings','furnace'],
    masonry2:['Masonry II',{masonry:1,copper:1},'Copper ties','furnace'],
    parts3:['Parts III',{parts2:1,iron:1},'Iron fittings','artisan'],
    masonry3:['Masonry III',{masonry2:1,iron:1},'Iron ties','artisan'],
    pot:['Copper pot',{copper:1,parts2:1,masonry2:1},'Unlock cooking','furnace'],
    campfire:['Campfire',{stones:3,sticks:3},'Home cooking fire'],
    jam:['Berry jam',{berries:2,kindling:1},'','pot'],
    jelly:['Snowberry jelly',{cloudberries:2,kindling:1},'','pot'],
    stew:['Root stew',{roots:1,mushrooms:1,kindling:1},'','pot'],
    straw:['Straw pallet',{sticks:2,fiber:5},'Sleep • +10 stamina'],
    timber:['Wooden bed',{lumber:4,thread:3},'Sleep • +25 stamina','spindle'],
    quilt:['Quilted bed',{brocade:2,cloth:2,parts:2},'Sleep • +45 stamina','artisan'],
    cottage:['Cottage',{parts:4,masonry:4,lumber:8},'Expand to 9 spaces','carpenter'],
    flowers:['Wildflowers',{sticks:1,stones:1,fiber:2},'Potted blooms'],
    rug:['Woven rug',{cloth:2},'Teal wool','loom'],
    lamp:['Lantern',{sticks:2,stones:2,kindling:1},'Warm light'],
    books:['Bookcase',{lumber:3,parts:1},'Library shelf','carpenter']
  }
  const dishes={jam:[15,20],jelly:[20,25],stew:[20,27.5]}
  const negaCrops=['bileberries','lungcaps','gripRoots','glassberries']
  const negaHoneys=['ashHoney','rotwoodHoney','hellfireHoney','glassfrostHoney']
  const fishRaw=['frostfin','negaFrostfin']
  const fishDishes=['grilledFish','negaGrilledFish']
  const fishBakes=['fishsticks','negaFishsticks']
  const fishItems=[...fishRaw,...fishDishes,...fishBakes]
  const toxicFoods=[...negaCrops,...negaHoneys,fishRaw[1]]
  const negaMeals=['nightJam','lungStew','gripStew','glassJelly','purifiedHoney']
  const negaFoodNames=['Bileberries','Lungcaps','Grip roots','Glassberries']
  const negaMetals=['silver','gold','platinum']
  const negaOre=negaMetals.map(m=>m+'Ore')
  const negaRewards=['rotHeart','glassHeart','howlCore','negaGrace']
  const negaNames={bileberries:'Bileberries',lungcaps:'Lungcaps',gripRoots:'Grip roots',glassberries:'Glassberries',
    frostfin:'Frostfin',negaFrostfin:'Nega Frostfin',ashHoney:'Ash honey',rotwoodHoney:'Rotwood honey',glassfrostHoney:'Glassfrost honey',hellfireHoney:'Hellfire honey',rotHeart:'Rot Heart',glassHeart:'Glass Heart',howlCore:'Howl Core',negaGrace:'Nega Grace'}
  negaMeals.forEach((id,i)=>{
    recipes[id]=[['Nightfruit jam','Lungcap stew','Grip-root stew','Glassberry jelly','Purified ash honey'][i],{[toxicFoods[i]]:2,kindling:1,charcoal:1},'Cooked and neutralized','pot']
    dishes[id]=[[55,45],[60,50],[65,55],[70,60],[75,65]][i]
  })
  const baked={bread:[30,35],berryBread:[40,45],snowPie:[50,60]}
  const negaBakes=['nightBread','lungPastry','gripPie','glassPie','ashCake']
  negaBakes.forEach((id,i)=>{
    recipes[id]=[['Nightfruit bread','Lungcap pastry','Grip-root pie','Glassberry pie','Ash-honey cake'][i],{grain:i>=2?3:2,[negaMeals[i]]:1,kindling:1},'','oven']
    baked[id]=[80+i*5,70+i*5]
  })
  // Equivalent to snowberry jelly/pie and their existing Glassfrost counterparts.
  for(const [i,id] of fishDishes.entries()){
    recipes[id]=[i?'Purified Nega fish':'Grilled Frostfin',{[fishRaw[i]]:2,kindling:1,...(i?{charcoal:1}:{})},'','pot']
    dishes[id]=[...(i?dishes.glassJelly:dishes.jelly)]
    recipes[fishBakes[i]]=[i?'Nega fishsticks':'Fishsticks',{grain:3,[id]:1,kindling:1},'','oven']
    baked[fishBakes[i]]=[...(i?baked.glassPie:baked.snowPie)]
  }
  const bees=[
    {name:'Clover bees',land:'Meadow',sting:0,food:[24,24],color:0xffbc32},
    {name:'Thorn bees',land:'Forest',sting:8,food:[12,60],color:0x8ed15b},
    {name:'Storm bees',land:'Windlands',sting:18,food:[40,18],color:0xbd96ff},
    {name:'Frost bees',land:'Tundra',sting:34,food:[55,35],color:0x77deff}
  ]
  // Save IDs stay fixed when biome labels change.
  const honeys=['meadowHoney','forestHoney','highlandHoney','tundraHoney']
  const hiveFor=(s,z)=>{
    const hive=s.world===2?{...bees[z],name:['Ash bees','Rotwood bees','Hellfire bees','Glassfrost bees'][z],sting:[45,75,150,110][z],color:[0xd79d73,0x8eaa62,0xe7804d,0x85b4de][z]}:bees[z]
    // This protects only the ordinary harvest, never the separate queen opponent.
    return s.beekeeperSuit?{...hive,sting:0,protected:true}:hive
  }
  const nutrition={...dishes,...baked}
  const queenChance=.03, honeySteps=40, honeyCapacity=10
  const negaQueenNames=['Ash Queen','Rotwood Queen','Howling Queen','Glassfrost Queen']
  const queenNames=['Clover Queen','Thorn Queen','Storm Queen','Frost Queen',...negaQueenNames]
  // Collection actions retain stable IDs; each Nega colony now has a distinct honey.
  const apiaryCollections=[...honeys,'ashMeadowCollect','ashForestCollect','ashWindCollect','ashTundraCollect']
  const apiaryUpgrades=['apiarySilver','apiaryGold']
  const newColonies=()=>queenNames.map(()=>({queens:0,stored:0,progress:0}))
  const colonyTier=i=>i<4?1:i<6?2:3
  // Zone 2 is Windlands (late), zone 3 Tundra (late); both need gold.
  const apiaryTier=s=>s.apiaryGold?3:s.apiarySilver?2:s.apiary?1:0
  const colonyHoney=i=>i<4?honeys[i]:negaHoneys[i-4]
  const colonyCap=c=>c.queens*honeyCapacity
  const colonyFor=(s,id)=>s.colonies[apiaryCollections.indexOf(id)]
  function apiaryStep(s){
    const tier=apiaryTier(s)
    if(!tier)return
    for(const [i,c] of s.colonies.entries()){
      if(!c.queens||colonyTier(i)>tier||c.stored>=colonyCap(c))continue
      if(++c.progress>=honeySteps){
        c.stored+=Math.min(c.queens,colonyCap(c)-c.stored)
        c.progress=0
      }
    }
  }
  recipes.apiary=['Apiary',{lumber:10,parts:4,cloth:2},'House World One queens','carpenter']
  recipes.apiarySilver=['Silver apiary',{silver:20,parts3:10,lumber:10},'House Ash and Rotwood queens','apiary']
  recipes.apiaryGold=['Gold apiary',{gold:20,parts3:15,lumber:15},'House Howling and Glassfrost queens','apiarySilver']
  apiaryCollections.slice(4).forEach((id,i)=>recipes[id]=[[ 'Ash Queen honey','Rotwood Queen honey','Howling Queen honey','Glassfrost Queen honey'][i],{},'Collect '+negaNames[negaHoneys[i]],'apiary'])
  honeys.forEach((id,i)=>{
    recipes[id]=[['Clover honey','Thorn honey','Storm honey','Frost honey'][i],{},'','apiary']
    nutrition[id]=bees[i].food
  })
  for(const id of Object.keys(nutrition)) if(honeys.includes(id)) nutrition[id]=nutrition[id].map(n=>n/2)
  for(const [id,[hp,st]] of Object.entries(nutrition)) recipes[id][2]='+'+hp+' HP • +'+st+' ST'
  const houseStations=['oven','alchemy','enchant','millstone']
  const houseItems=['grain',...Object.keys(baked)]
  const additions=['parts2','masonry2','parts3','masonry3',...Object.keys(dishes)]
  const metalTools=[]
  for(const [metal,tier,yieldCount,gate] of [['copper',2,6,'furnace'],['iron',3,9,'artisan']]){
    const name=metal==='iron'?'Iron':'Copper'
    for(const [tool,job] of Object.entries({Pick:'per strike',Axe:'wood per tree',Knife:'fiber per plant',Hammer:'loose stone',Shovel:'food per patch',Hoe:'',Sickle:'wheat per patch'})){
      const id=metal+tool
      const bill={[metal]:tool==='Knife'?1:2,['parts'+tier]:1}
      if(tool==='Hammer'||tool==='Pick') bill['masonry'+tier]=1
      const effect=id==='copperPick'?'Mine iron • 2 per hit':id==='ironPick'?'Iron ore • 3 per hit':job?(tool==='Shovel'||tool==='Sickle'?yieldCount/2:yieldCount)+' '+job:'Farming coming later'
      recipes[id]=[name+' '+tool.toLowerCase(),bill,effect,gate]
      metalTools.push(id)
    }
  }
  const advancedTools=[]
  for(const [i,metal] of negaMetals.entries()){
    const name=metal[0].toUpperCase()+metal.slice(1)
    recipes[metal]=[name+' ingot',{[metal+'Ore']:5+i,charcoal:3+i},'Smelt Nega ore','furnace']
    for(const type of ['Pick','Axe','Knife','Hammer','Shovel','Hoe','Sickle']){
      const id=metal+type
      recipes[id]=[name+' '+type.toLowerCase(),{[metal]:4+i*2,parts3:2,masonry3:1},'Nega tool tier '+(i+4),'artisan']
      advancedTools.push(id)
    }
  }
  const potionEffects={healthPotion:{stat:'hp',power:250},manaPotion:{stat:'mp',power:50}}
  const potions=Object.keys(potionEffects)
  function potionChoice(s,stat){
    let best=null,count=0,power=0
    for(const id of potions){
      const effect=potionEffects[id]
      if(effect.stat!==stat||!s[id]) continue
      count+=s[id]
      if(effect.power>power){best=id;power=effect.power}
    }
    return {best,count,power,enabled:!!best&&s[stat]<(stat==='hp'?health(s):mana(s))}
  }
  const refined=[...potions,...houseItems,...additions,...negaMetals,'thread','cloth','lumber','parts','cut','masonry','kindling','charcoal','brocade','copper','iron']
  const crops=['berries','mushrooms','roots','cloudberries']
  const meals=['rations',...crops,fishRaw[0],...Object.keys(nutrition),...toxicFoods]
  // Empty vessels still occupy a slot. Null means the vessel is elsewhere.
  const vessels={flask:3,canteen:6,copperFlask:20,ironFlask:50,magicFlask:100}
  const containers=Object.keys(vessels)
  const guardians={
    glowCap:{name:'Mycelial Monarch',max:120,damage:20,drop:'mycelialHeart',art:'monarch'},
    frostBloom:{name:'Winter Widow',max:300,damage:36,drop:'winterHeart',art:'widow'},
    unicornGrace:{name:'Spike',max:10000,damage:1000,art:'spike'},
    galeFeather:{name:'Gale Talon',max:360,damage:52,drop:'galeCore',art:'talon'}
  }
  const negaGuardians={
    glowCap:{name:'Rot Sovereign',max:480,damage:75,drop:'rotHeart',art:'monarch'},
    frostBloom:{name:'Glass Widow',max:800,damage:110,drop:'glassHeart',art:'widow'},
    galeFeather:{name:'Howl Talon',max:1200,damage:145,drop:'howlCore',art:'talon'},
    unicornGrace:{name:'Nega Spike',max:6000,damage:185,drop:'negaGrace',art:'spike'}
  }
  const guardianFor=(s,k)=>(s.world===2?negaGuardians:guardians)[k]
  const rarePlants=Object.keys(guardians)
  const guardianParts=Object.values(guardians).map(g=>g.drop).filter(Boolean)
  const items=[...rarePlants,...guardianParts,...crops,fishRaw[0],...containers,'sticks','stones','fiber','wood','rations',...refined,'copperOre','ironOre','wheat',...honeys,...toxicFoods,...negaOre,...negaRewards]
  const empty=id=>containers.includes(id)?null:0
  const has=(bag,id)=>bag[id]!==empty(id)
  const usedSlots=bag=>items.filter(k=>has(bag,k)).length
  const total=(bag,ids)=>ids.reduce((n,k)=>n+(bag[k]||0),0)
  const portions=s=>total(s,meals.filter(id=>!toxicFoods.includes(id)))
  const sips=s=>total(s,containers)
  const full=(s,id)=>!has(s,id)&&usedSlots(s)>=slots(s)
  const packFull='Pack full • Store a stack'
  const emptyBag=()=>Object.fromEntries(items.map(k=>[k,empty(k)]))
  const stations=['bench','spindle','loom','anvil','furnace',...houseStations]
  const upgrades=['spindle','carpenter','loom','artisan']
  const tier=s=>s.artisan?'Artisan':s.carpenter?'Carpenter':s.bench?'Crude':'Hand'
  const outputs={...Object.fromEntries([...negaMeals,...negaBakes,...fishDishes,...fishBakes].map(id=>[id,2])),grain:4,bread:2,berryBread:2,snowPie:2,parts2:6,masonry2:6,parts3:6,masonry3:6,jam:2,jelly:2,stew:2,lumber:2,kindling:2,thread:2,charcoal:2}
  const title=id=>recipes[id]?.[0]||negaNames[id]||(negaOre.includes(id)?id.slice(0,-3)[0].toUpperCase()+id.slice(1,-3)+' ore':null)||({mycelialHeart:'Mycelial Heart',winterHeart:'Winter Heart',galeCore:'Gale Core',unicornGrace:"Unicorn’s Grace",galeFeather:'Gale Feather',cloudberries:'Snowberries',glowCap:'Glow Cap',frostBloom:'Frost Bloom',copperOre:'Copper ore',ironOre:'Iron ore',wheat:'Wheat'})[id]||id
  function price(s,id){
    let bill=recipes[id][1]
    if(id==='purifiedHoney'){
      // One existing meal, any regional Nega honey. Prefer the largest stock;
      // show the actual selected ingredient in the recipe and batch controls.
      const honey=negaHoneys.reduce((best,k)=>stock(s,k)>stock(s,best)?k:best,negaHoneys[0])
      bill={[honey]:2,kindling:1,charcoal:1}
    }
    const toolScale=['axe','pick','sickle','knife'].includes(id)?10:implementsList.includes(id)&&id!=='cleats'?2:1
    return Object.fromEntries(Object.entries(bill).map(([k,n])=>{
      if(id==='deliveryBox'||id==='beekeeperSuit')return [k,Math.max(1,n-s.perks.thrift)]
      if(['magicFlask','heatLining','ironRod','magicRod','goldCleats'].includes(id)||potions.includes(id)||(id==='ironFlask'&&k==='iron')||(id==='copperFlask'&&k==='copper')||id==='guardianAmulet') return [k,n]
      if(id==='millstone'&&k==='iron') return [k,50]
      const tenfold=structures.includes(id)||(id==='lining'&&['cloth','thread'].includes(k))
      return [k,toolScale*(tenfold?20:id in dishes||id in baked?4:2)*Math.max(1,n-s.perks.thrift)]
    }))
  }
  // Rates are per jar, not a conversion into a fungible currency. Geographic
  // order is Meadow, Forest, Tundra, Windlands in each world.
  const tradeBiomes=['Meadow','Forest','Tundra','Windlands','Nether Meadow','Rotwood','Ash Tundra','Howling Barrens']
  const tradeHoneys=[honeys[0],honeys[1],honeys[3],honeys[2],negaHoneys[0],negaHoneys[1],negaHoneys[3],negaHoneys[2]]
  const tradeRates=Object.freeze(Object.fromEntries(tradeHoneys.map((h,i)=>{
    const scale=[2,3,4,5,6,8,10,12][i]
    const regional=[{berries:8},{mushrooms:8,copperOre:3},{cloudberries:8,ironOre:4},
      {wheat:10,roots:8,ironOre:4},{bileberries:12,copperOre:3,ironOre:4},{lungcaps:12,silverOre:5},
      {glassberries:12,goldOre:6},{gripRoots:12,wheat:15,platinumOre:7}][i]
    return [h,Object.freeze({sticks:6*scale,wood:4*scale,stones:4*scale,fiber:4*scale,...regional})]
  })))
  const tradeGoods=new Set(Object.values(tradeRates).flatMap(r=>Object.keys(r)))
  const newDelivery=()=>({pending:{},ready:{}})
  const tradeAtHome=s=>s.deliveryBox&&home(s)&&!s.fight
  const tradeRate=(h,id)=>Object.hasOwn(tradeRates,h)&&Object.hasOwn(tradeRates[h],id)?tradeRates[h][id]:0
  function tradeMax(s,h,id){
    const rate=tradeRate(h,id)
    if(!tradeAtHome(s)||!rate||id==='ironOre'&&!hasPick(s,'copperPick'))return 0
    const room=Number.MAX_SAFE_INTEGER-(s.delivery.ready[id]||0)-(s.delivery.pending[id]||0)
    return Math.max(0,Math.min(Math.floor(room/rate),stock(s,h)))
  }
  function tradeOrder(s,h,id,count){
    if(!tradeAtHome(s))return 'Use the Iron delivery box at home'
    const rate=tradeRate(h,id)
    if(!rate)return 'Not available for this honey'
    if(!Number.isSafeInteger(count)||count<1||count>tradeMax(s,h,id))return 'Not enough honey or delivery space'
    let left=count
    for(const bag of [s,...s.chests]){
      const spend=Math.min(left,bag[h]);bag[h]-=spend;left-=spend
      if(!left)break
    }
    const n=count*rate
    s.delivery.pending[id]=(s.delivery.pending[id]||0)+n
    return 'Ordered '+n+' '+title(id)+' • Sleep to receive'
  }
  function deliver(s){
    for(const [id,n] of Object.entries(s.delivery.pending))s.delivery.ready[id]=(s.delivery.ready[id]||0)+n
    s.delivery.pending={}
  }
  function tradeCollect(s,id){
    if(!tradeAtHome(s))return 'Use the Iron delivery box at home'
    if(!tradeGoods.has(id)||!s.delivery.ready[id])return 'No delivery ready'
    if(id==='ironOre'&&!hasPick(s,'copperPick'))return 'Need copper pick or better for iron ore'
    if(full(s,id))return packFull
    const n=Math.min(s.delivery.ready[id],Number.MAX_SAFE_INTEGER-s[id])
    if(!n)return 'Stack full'
    s[id]+=n;s.delivery.ready[id]-=n
    if(!s.delivery.ready[id])delete s.delivery.ready[id]
    return 'Collected '+n+' '+title(id)
  }
  const outfits=['robe','uniform','bibs']
  const structures=['shack','bench','chest','workshop']
  const cooking=['campfire','pot']
  const implementsList=['cleats','goldCleats','ironRod','magicRod','axe','pick','knife','sickle','steel','drill','shears',...metalTools,...advancedTools]
  // Each family is a single upgradable tool. Starting gear is random and
  // cannot be a mandatory ingredient; the first crafted tier replaces it.
  const toolChains={
    Axe:['axe','steel'],Pick:['pick','drill'],Knife:['knife','shears'],
    Sickle:['sickle'],Hammer:[],Shovel:[],Hoe:[]
  }
  for(const [type,chain] of Object.entries(toolChains))
    chain.push(...['copper','iron',...negaMetals].map(m=>m+type))
  toolChains.Cleats=['cleats','goldCleats']
  toolChains.Rod=['ironRod','magicRod']
  const toolChain=id=>Object.values(toolChains).find(c=>c.includes(id))
  const previousTool=id=>{const c=toolChain(id);return c?.[c.indexOf(id)-1]}
  const highestTool=(s,chain)=>chain.findLast(id=>s[id]===true)
  const starterChain={Hatchet:'Axe',Hammer:'Hammer',Shovel:'Shovel'}
  const obsoleteStarter=s=>s.retiredStarter===true||!!highestTool(s,toolChains[starterChain[s.tool]]||[])
  const toolRecipes=s=>Object.values(toolChains).flatMap(c=>{
    const next=c[c.indexOf(highestTool(s,c))+1]
    return next&&(![...advancedTools,'goldCleats','magicRod'].includes(next)||s.spikeWon)?[next]:[]
  })
  const hasPick=(s,min)=>toolChains.Pick.slice(toolChains.Pick.indexOf(min)).some(id=>s[id])
  const removeTool=(s,id)=>{
    s[id]=false
    for(const box of s.chests) box.gear=box.gear.filter(k=>k!==id)
  }
  function consolidateTools(s,migrateStarter=false){
    for(const c of Object.values(toolChains)){
      const best=highestTool(s,c)
      if(!best)continue
      const obsolete=c.slice(0,c.indexOf(best)).filter(id=>s[id])
      // If the player was carrying a lower tier, retain a usable tool.
      if(obsolete.some(id=>storedIn(s,id)<0)){
        const box=storedIn(s,best)
        if(box>=0)s.chests[box].gear=s.chests[box].gear.filter(id=>id!==best)
      }
      if(obsolete.includes(s.shovelHeld))s.shovelHeld=best
      for(const id of obsolete)removeTool(s,id)
    }
    if(obsoleteStarter(s)){
      const best=highestTool(s,toolChains[starterChain[s.tool]])
      const stored=storedIn(s,s.tool)
      if(migrateStarter&&best&&stored<0&&storedIn(s,best)>=0){
        const box=s.chests[storedIn(s,best)]
        box.gear=box.gear.filter(id=>id!==best)
      }
      if(s.shovelHeld===s.tool)s.shovelHeld=best||''
      s.retiredStarter=true
      for(const box of s.chests)box.gear=box.gear.filter(id=>id!==s.tool)
    }
  }
  const home=s=>s.world!==2&&!s.x&&!s.y
  const seenKey=(x,y)=>x+','+y
  const recallCost=80
  const mantlePaths={}
  const addPath=(id,stat,step,base)=>mantlePaths[id]={stat,step,base}
  const assignPaths=(ids,stat,step,base)=>ids.forEach(id=>addPath(id,stat,step,base))
  assignPaths(['sticks','parts','parts2','parts3'],'attack',1,24)
  assignPaths(['stones','cut','masonry','masonry2','masonry3'],'armor',1,24)
  assignPaths(['wood','lumber'],'hp',5,24)
  assignPaths(['fiber','cloth'],'st',5,24)
  assignPaths(['thread','brocade'],'mp',5,16)
  assignPaths(['kindling','charcoal'],'ward',1,16)
  assignPaths(['copperOre','ironOre',...negaOre],'armor',2,18)
  assignPaths(['copper','iron',...negaMetals],'armor',4,8)
  assignPaths(['wheat','grain'],'st',4,12)
  assignPaths([...crops,fishRaw[0],...toxicFoods],'heal',1,12)
  assignPaths(['rations',...Object.keys(nutrition)],'heal',2,6)
  assignPaths(honeys,'regen',1,4)
  assignPaths([...rarePlants,...guardianParts,...negaRewards],'attack',4,1)
  addPath('unicornGrace','armor',10,1)
  addPath('negaGrace','armor',15,1)
  addPath('glowCap','regen',3,1)
  addPath('frostBloom','ward',4,1)
  addPath('healthPotion','hp',5,1)
  addPath('manaPotion','mp',5,1)
  addPath('galeFeather','mp',20,1)
  addPath('mycelialHeart','hp',20,1)
  addPath('winterHeart','armor',8,1)
  addPath('galeCore','st',20,1)
  addPath('rotHeart','hp',25,1)
  addPath('glassHeart','armor',12,1)
  addPath('howlCore','mp',25,1)
  addPath('cloth','slots',1,16)
  addPath('brocade','mp',10,8)
  addPath('parts3','attack',3,8)
  addPath('masonry3','ward',3,8)
  // Keep existing ranks. Apply the new gains to current and future ranks.
  for(const path of Object.values(mantlePaths)){
    path.step=Math.max(1,Math.floor(path.step/2))
    path.base*=4
  }
  function claimMantle(s){
    s.spikeWon=true
    if(!s.mantle){
      s.mantle={}
      s.mantleBalance=2
      s.worn=true
      s.insulated=!!s.lining
    }
  }
  const mantleStats={hp:'Max HP',st:'Max stamina',mp:'Max mana',armor:'Armor',attack:'Strike damage',ward:'Hazard resistance',heal:'Meal healing',regen:'Mana per step',slots:'Pack slots'}
  function mantleBonus(s,stat){
    if(!s.spikeWon||!s.mantle) return 0
    return Object.entries(s.mantle).reduce((n,[id,lv])=>n+(mantlePaths[id]?.stat===stat?lv*mantlePaths[id].step:0),0)
  }
  function mantleCost(s,id){
    const path=mantlePaths[id]
    if(!path) return Infinity
    const lv=s.mantle?.[id]||0
    return path.base*(lv+1)*(lv+1)
  }
  function enchantMantle(s,id){
    if(!s.spikeWon) return 'Defeat Spike first'
    if(!home(s)) return 'Return to World One for upgrades'
    if(s.fight) return 'Finish the fight first'
    const path=mantlePaths[id],cost=mantleCost(s,id)
    if(!path||!Number.isSafeInteger(cost)||!Number.isSafeInteger(s.turn+1)) return 'Upgrade limit of save format'
    if(stock(s,id)<cost) return 'Need '+(cost-stock(s,id))+' '+title(id)
    if(!Number.isSafeInteger(mantleBonus(s,path.stat)+path.step)) return 'Upgrade limit of save format'
    let left=cost
    for(const bag of [s,...s.chests]){
      const n=Math.min(left,bag[id]);bag[id]-=n;left-=n
      if(!left)break
    }
    s.mantle??={}
    s.mantle[id]=(s.mantle[id]||0)+1
    if(['hp','st','mp'].includes(path.stat)) s[path.stat]+=path.step
    s.turn++
    return title(id)+' enchantment '+s.mantle[id]+' • +'+path.step+' '+mantleStats[path.stat]
  }
  // Active map fields swap atomically; inventory, levels and home are shared.
  const mapFields=['queenSites','gates','seen','used','mined','cleared','oldTiles','chops','undefeated','pendingGuardian','lastSpike','spikeCycle','legacySite']
  const blankMap=()=>({seen:{},used:{},mined:{},cleared:{},oldTiles:{},spikeCycle:0})
  function switchWorld(s){
    if(!s.spikeWon) return 'Defeat Spike to open the portal'
    if(s.fight) return 'Finish the fight or Recall'
    if(s.x||s.y) return 'Find the portal at (0, 0)'
    delete s.heatExpedition
    const next=s.otherWorld||blankMap(),old={}
    for(const k of mapFields){
      if(Object.hasOwn(s,k)) old[k]=s[k]
      delete s[k]
    }
    Object.assign(s,next)
    s.otherWorld=old;s.world=s.world===2?1:2
    reveal(s,0,0)
    s.turn++
    return s.world===2?'Nega World • Return portal at (0, 0)':'World One • Home'
  }
  function returnHome(s){
    delete s.pitFight
    delete s.queenFight
    delete s.fishFight
    delete s.legacySite
    delete s.heatExpedition
    s.x=s.y=0
    if(s.world===2) switchWorld(s)
    reveal(s)
  }
  function hurt(s,n){
    if(!n)return false
    s.hp-=n
    if(s.hp>0)return false
    delete s.fight
    s.hp=1;s.healTurns=0;returnHome(s)
    return true
  }
  const negaWard=(s,n)=>Math.max(1,n-mantleBonus(s,'ward')-Math.floor(mantleBonus(s,'armor')/4))

  function reveal(s,x=s.x,y=s.y){
    let fresh=0
    for(let i=-3;i<=3;i++) for(let j=-3;j<=3;j++){
      const key=seenKey(x+i,y+j)
      if(i*i+j*j<=10&&!s.seen[key]){s.seen[key]=true;fresh++}
    }
    return fresh
  }
  function upgrade(s){
    s.version=12
    for(const id of refined) s[id]=0
    for(const id of upgrades) s[id]=false
    s.mined={}
    s.worn=true
    s.insulated=s.lining
    s.wardrobe=[s.outfit]
    s.seen={}
    s.chests=[]
    s.nextMeal=0
    for(const id of ['shack','bench','workshop','steel','drill','shears','furnace','craftHouse',...houseStations,...cooking,...metalTools,...advancedTools]) s[id]=false
    reveal(s,0,0)
    reveal(s)
    return s
  }
  const chestSize=10
  const ownedGear=s=>[...s.wardrobe,...(obsoleteStarter(s)?[]:[s.tool]),...implementsList.filter(id=>s[id]),...(s.lining?['lining']:[]),...(s.guardianAmulet?['guardianAmulet']:[])]
  const storedIn=(s,id)=>s.chests.findIndex(box=>box.gear.includes(id))
  const carried=s=>ownedGear(s).filter(id=>storedIn(s,id)<0&&(!s.spikeWon||!s.wardrobe.includes(id)&&id!=='lining'&&id!=='guardianAmulet'))
  const equipped=(s,id)=>id===s.shovelHeld||!s.spikeWon&&(id===s.outfit&&s.worn||id==='lining'&&s.insulated)||!s.spikeWon&&id==='guardianAmulet'&&s.amuletWorn
  const occupied=box=>usedSlots(box)+box.gear.length
  function discard(s,id){
    if(!implementsList.includes(id)||!carried(s).includes(id)||equipped(s,id)) return 'Keep equipped or starting gear'
    if(toolChains.Pick.includes(id)&&hasPick(s,'copperPick')&&(s.cleats||s.goldCleats||s.ironRod||s.magicRod||s.iron||s.ironOre||s.chests.some(b=>b.iron||b.ironOre)||[...metalTools,...advancedTools].some(k=>(k.startsWith('iron')||advancedTools.includes(k))&&s[k]))) return 'Needed for iron progress'
    s[id]=false
    return 'Discarded '+title(id)
  }
  function equip(s,id){
    if(storedIn(s,id)>=0) return 'Take from chest first'
    if(s.spikeWon&&(s.wardrobe.includes(id)||id==='lining'||id==='guardianAmulet')) return 'Mantle replaces worn gear'
    if(s.wardrobe.includes(id)){
      if(s.worn&&s.outfit==='Overalls'&&usedSlots(s)>16) return 'Free '+(usedSlots(s)-16)+' slots first'
      s.worn=!(s.worn&&s.outfit===id)
      s.outfit=id
      s.st=Math.min(cap(s),s.st)
      s.mp=Math.min(mana(s),s.mp)
    }else if(id==='guardianAmulet'&&s.guardianAmulet){
      s.amuletWorn=!s.amuletWorn
      return s.amuletWorn?'Guardian Amulet equipped':'Guardian Amulet removed'
    }else if(id==='lining'&&s.lining){
      if(tile(s).zone===3&&s.insulated) return 'Too cold to remove'
      s.insulated=!s.insulated
    }else if(carried(s).includes(id)&&(id===s.tool||implementsList.includes(id))){
      if(id.endsWith('Shovel')){
        s.shovelHeld=s.shovelHeld===id?'':id
        return s.shovelHeld?'Shovel equipped':'Shovel put away'
      }
      return 'Tools are automatic'
    }else return 'Gear unavailable'
    return 'Equipment changed'
  }
  function transfer(s,index,id,put,all){
    if(!home(s)) return 'Return to (0, 0)'
    const box=s.chests[index]
    if(!box) return 'Select a chest'
    if(!items.includes(id)){
      if(!ownedGear(s).includes(id)) return 'Gear unavailable'
      if(put){
        if(equipped(s,id)) return 'Unequip in Gear first'
        if(storedIn(s,id)>=0) return 'Already stored'
        if(occupied(box)>=chestSize) return 'Chest full • Try another'
        box.gear.push(id)
      }else{
        if(!box.gear.includes(id)) return 'None to move'
        box.gear.splice(box.gear.indexOf(id),1)
      }
      return (put?'Stored ':'Took ')+title(id)
    }
    const from=put?s:box,to=put?box:s
    if(!has(from,id)) return 'None to move'
    if(!put&&full(s,id)) return packFull
    if(put&&!has(box,id)&&occupied(box)>=chestSize) return 'Chest full • Try another'
    if(containers.includes(id)){
      to[id]=from[id]
      from[id]=null
      return (put?'Stored ':'Took ')+title(id)+' '+to[id]+'/'+vessels[id]
    }
    const n=all?from[id]:1
    if(!Number.isSafeInteger(to[id]+n)) return 'Stack full'
    from[id]-=n
    to[id]+=n
    return (put?'Stored ':'Took ')+n+' '+title(id)
  }
  const stock=(s,k)=>k==='water'?sips(s):implementsList.includes(k)?Number(s[k]===true&&(home(s)||storedIn(s,k)<0)):s[k]+(home(s)?s.chests.reduce((n,b)=>n+b[k],0):0)
  function batchPrice(s,id,count){
    const bill=Object.fromEntries(Object.entries(price(s,id)).map(([k,n])=>[k,n*count]))
    const prior=previousTool(id)
    if(prior)bill[prior]=1
    return bill
  }
  function maxCraft(s,id){
    if(!refined.includes(id)) return 0
    const limit=Math.min(Number.MAX_SAFE_INTEGER-s.turn,
      Math.floor((Number.MAX_SAFE_INTEGER-s[id])/(outputs[id]||1)),
      ...Object.entries(price(s,id)).map(([k,n])=>Math.floor(Math.min(Number.MAX_SAFE_INTEGER,stock(s,k))/n)))
    return limit>0&&!need(s,id,limit)?limit:0
  }
  function need(s,id,count=1){
    if(!Number.isSafeInteger(count)||count<1||(count!==1&&!refined.includes(id))) return 'Invalid batch'
    if(!Number.isSafeInteger(s.turn+count)) return 'Turn limit'
    if(!Object.hasOwn(recipes,id)) return 'Unknown recipe'
    if(s.spikeWon&&outfits.includes(id)) return 'Mantle replaces clothing'
    if([...negaMetals,...negaMeals,...negaBakes,...apiaryUpgrades,...advancedTools,'magicFlask','heatLining','beekeeperSuit','goldCleats','magicRod',fishDishes[1],fishBakes[1]].includes(id)&&!s.spikeWon) return 'Unlock Nega World first'
    if(apiaryUpgrades.includes(id)&&!s.artisan) return 'Need Artisan bench'
    if(advancedTools.includes(id)){
      const tier=negaMetals.findIndex(m=>id.startsWith(m))
      const prior=tier===0?'ironPick':negaMetals[tier-1]+'Pick'
      if(!hasPick(s,prior)) return 'Need '+title(prior)
    }
    const chain=toolChain(id)
    if(chain){
      const best=highestTool(s,chain)
      if(best&&chain.indexOf(best)>chain.indexOf(id))return 'Obsolete • '+title(best)
    }
    if(!home(s)&&!['axe','pick','knife','sickle'].includes(id)) return 'Return to (0, 0)'
    if(apiaryCollections.includes(id)){
      const i=apiaryCollections.indexOf(id),c=s.colonies[i],honey=colonyHoney(i)
      if(!s.apiary) return 'Build Apiary first'
      if(!c.queens) return 'Find '+queenNames[i]
      if(apiaryTier(s)<colonyTier(i))return 'Need '+title(apiaryUpgrades[colonyTier(i)-2])
      if(!c.stored) return 'Explore to produce honey'
      if(full(s,honey)) return packFull
      return Number.isSafeInteger(s[honey]+c.stored)?'':'Stack full'
    }
    if(containers.includes(id)&&[s,...s.chests].some(b=>has(b,id))) return 'Owned'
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
    }else if(!refined.includes(id)&&id!=='chest'&&s[id]) return 'Owned'
    if(decor.includes(id)&&s.stored[id]) return ''
    if(id==='workshop'&&!s.shack) return 'Build a shack first'
    const gate=recipes[id][3]
    if(gate&&!s[gate]) return 'Need '+title(gate)
    if((id==='craftHouse'||id==='ironFlask'||id==='magicFlask'||id==='heatLining'||id==='beekeeperSuit'||id==='deliveryBox'||['goldCleats','ironRod','magicRod'].includes(id))&&!s.furnace) return 'Need furnace • Fuel & Forge'

    if(['cleats','goldCleats','ironRod','magicRod'].includes(id)&&!hasPick(s,'copperPick'))return 'Need copper pick or better'
    const prior=previousTool(id)
    if(prior&&stock(s,prior)!==1)return 'Need '+title(prior)+' to upgrade'
    if(id in dishes&&!s.campfire) return 'Build campfire • Cook'
    for(const [k,n] of Object.entries(batchPrice(s,id,count))){
      if(!Number.isSafeInteger(n)) return 'Batch too large'
      if(stock(s,k)<n) return 'Short '+(n-stock(s,k))+' '+title(k)
    }
    // Pack ingredients are spent first. A consumed stack can make space.
    if((refined.includes(id)||containers.includes(id))&&full(s,id)&&
      !Object.entries(batchPrice(s,id,count)).some(([k,n])=>!containers.includes(k)&&s[k]>0&&s[k]<=n)) return packFull
    if(refined.includes(id)&&!Number.isSafeInteger(s[id]+count*(outputs[id]||1))) return 'Stack full'
    return ''
  }
  function craft(s,id,count=1){
    const reason=need(s,id,count)
    if(reason) return reason
    if(decor.includes(id)&&s.stored[id]){
      s.stored[id]--
      s.rooms.shack[s.rooms.shack.indexOf('')]=id
      return 'Placed from storage'
    }
    const name=title(id)
    for(const [k,n] of Object.entries(batchPrice(s,id,count))){
      let remaining=n
      if(implementsList.includes(k)){
        if(s.shovelHeld===k)s.shovelHeld=id
        removeTool(s,k)
        continue
      }
      if(k==='water'){
        for(const vessel of containers){
          if(!s[vessel]) continue
          const used=Math.min(remaining,s[vessel])
          s[vessel]-=used
          remaining-=used
          if(!remaining) break
        }
        continue
      }
      for(const src of [s,...(home(s)?s.chests:[])]){
        const used=Math.min(src[k],remaining)
        src[k]-=used
        remaining-=used
        if(!remaining) break
      }
    }
    s.turn+=count
    if(apiaryCollections.includes(id)){
      const i=apiaryCollections.indexOf(id),c=s.colonies[i],honey=colonyHoney(i),n=c.stored
      s[honey]+=n
      c.stored=0
      return '+'+n+' '+title(honey)+' • Explore to refill'
    }
    if(refined.includes(id)){
      const amount=count*(outputs[id]||1)
      s[id]+=amount
      return '+'+amount+' '+name+' • '+stock(s,id)+' available'
    }
    if(containers.includes(id)){s[id]=0;return name+' made • Fill at a pond'+(id==='magicFlask'?' • Heal unlocked (3)':'')}
    const cells=s.rooms.shack
    const repeat=(id==='chest'&&s.chests.length)||decor.includes(id)
    if(id==='cottage'){
      s.cottage=true
      cells.push('','','')
    }else if(beds.includes(id)||decor.includes(id)){
      const index=beds.includes(id)&&bedRank(s)?cells.findIndex(k=>beds.includes(k)):cells.indexOf('')
      cells[index]=id
    }else if(outfits.includes(id)) s.wardrobe.push(name)
    else if(id==='chest') s.chests.push({...emptyBag(),gear:[]})
    else s[id]=true
    if(toolChain(id))consolidateTools(s)
    if(id==='lining') s.insulated=true
    if(id==='heatLining') delete s.heatExpedition
    if(id==='guardianAmulet') s.amuletWorn=true
    if(id==='craftHouse') s.rooms.workshop.push('','','')
    const station=houseStations.includes(id)?id:{workshop:'bench',spindle:'spindle',loom:'loom',artisan:'anvil',furnace:'furnace'}[id]
    if(station) s.rooms.workshop[s.rooms.workshop.indexOf('')]=station
    const xp=repeat?2:structures.includes(id)||id==='cottage'?12:6
    return award(s,xp)||name+' • +'+xp+' XP'
  }
  // Gathering borrows the best carried tool without changing manual equipment.
  const gatherTools={
    thorns:['ironSickle','copperSickle','sickle'],
    wheat:['ironSickle','copperSickle'],
    tree:['ironAxe','copperAxe','steel','axe','Hatchet'],
    deposit:['ironPick','copperPick','drill','pick'],
    copperOre:['ironPick','copperPick','drill'], ironOre:['ironPick','copperPick'],
    fiber:['ironKnife','copperKnife','shears','knife'], stone:['ironHammer','copperHammer','Hammer'], food:['ironShovel','copperShovel','Shovel']
  }
  function gatherTool(s,kind){
    const type={thorns:'Sickle',wheat:'Sickle',tree:'Axe',deposit:'Pick',fiber:'Knife',stone:'Hammer',food:'Shovel'}[kind]||(kind.endsWith('Ore')?'Pick':'')
    const high=type?negaMetals.slice().reverse().map(m=>m+type):[]
    if(negaOre.includes(kind)){
      const idx=negaOre.indexOf(kind)
      const permitted=high.filter(id=>negaMetals.findIndex(m=>id.startsWith(m))>=idx-1)
      if(idx===0) permitted.push('ironPick')
      const available=carried(s)
      return permitted.find(id=>available.includes(id))||''
    }
    const available=carried(s)
    return [...high,...(gatherTools[kind]||[])].find(id=>available.includes(id))||''
  }
  // Tool ranks are material ranks, not icon colors. All higher ranks pass
  // lower gates, but World Two repeats the original progression at Nega tiers.
  const materialRank=id=>id.startsWith('platinum')?6:id.startsWith('gold')?5:id.startsWith('silver')?4:id.startsWith('iron')?3:id.startsWith('copper')?2:id?1:0
  const sickleRank=(s,z)=>s.world===2?[3,4,6,5][z]:[1,2,3,3][z]
  const shovelRank=s=>s.world===2?4:2
  const tierName=n=>['','stone','copper','iron','silver','gold','platinum'][n]
  const brambleLoot=(s,z,blade)=>{
    if(s.world!==2) return z===3?{fiber:4,thread:2}:{fiber:2,sticks:1}
    const rank=materialRank(blade)
    const n=rank-1
    return {fiber:2*n,[['sticks','copperOre','silverOre','ironOre'][z]]:n}
  }
  const treeChops=zone=>[2,3,5,4][zone]
  const mineStrikes=kind=>negaOre.includes(kind)?[9,10,12][negaOre.indexOf(kind)]:kind==='ironOre'?8:kind==='copperOre'?6:5
  function strikesLeft(s,t=tile(s)){
    const pos=seenKey(s.x,s.y)
    return t.k==='tree'?treeChops(t.zone)-(s.chops?.[pos]||0):
      mineStrikes(t.k)-(s.mined[pos]||0)
  }
  const drops={wheat:['wheat',5],copperOre:['copperOre',0],ironOre:['ironOre',0],stick:['sticks',3],stone:['stones',0],deposit:['stones',0],tree:['wood',14],fiber:['fiber',5],food:['food',4]}
  const negaDrops=Object.fromEntries(negaOre.map(k=>[k,[k,0]]))
  const dropFor=k=>drops[k]||negaDrops[k]
  const foods = ['Berries','Mushrooms','Wild roots','Snowberries']
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]]
  const threshold=n=>25*n+5*n*n
  const level=s=>Math.floor((Math.sqrt(625+20*s.xp)-25)/10)
  const points=s=>level(s)*3-s.stats.hp-s.stats.st-s.stats.mp
  const perks=s=>Math.floor(level(s)/5)-s.perks.focus-s.perks.thrift-s.perks.harvest
  const health=s=>100+s.stats.hp*5+mantleBonus(s,'hp')
  const cap=s=>100+s.stats.st*5+(s.worn&&s.outfit==='BDUs'?15:0)+(s.shack?20:0)+s.rested+mantleBonus(s,'st')
  const mana=s=>100+s.stats.mp*5+(s.worn&&s.outfit==='Wizard robe'?20:0)+mantleBonus(s,'mp')
  const beds=['straw','timber','quilt']
  const decor=['flowers','rug','lamp','books']
  const furnishings=[...beds,...decor,'cottage']
  function settle(s){
    s.stats={hp:0,st:0,mp:0}
    s.perks={focus:0,thrift:0,harvest:0}
    s.survey=0
    s.stored={flowers:0,rug:0,lamp:0,books:0}
    s.rested=0
    s.cottage=false
    s.rooms={shack:Array(6).fill(''),workshop:Array(6).fill('')}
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
  const slots=s=>(s.worn&&s.outfit==='Overalls'?18:16)+mantleBonus(s,'slots')
  const practice = () => ({fishing:0,wheat:0,sticks:0,stones:0,fiber:0,wood:0,food:0,copperOre:0,ironOre:0,...Object.fromEntries(negaOre.map(id=>[id,0]))})
  function start(){
    let s = {...emptyBag(),version:12,toolVersion:1,healVersion:2,healTurns:0,waterLimit:256,flameLimit:256,heatLining:false,beekeeperSuit:false,tradeVersion:1,deliveryBox:false,delivery:newDelivery(),guardianVersion:2,harvestVersion:1,worldVersion:1,world:1,guardianAmulet:false,amuletWorn:false,spikeCycle:0,floraVersion:2,terrainVersion:2,fishVersion:2,cleats:false,goldCleats:false,ironRod:false,magicRod:false,cleared:{},shovelHeld:"",apiary:false,apiarySilver:false,apiaryGold:false,apiaryVersion:1,colonies:newColonies(),oldTiles:{},seed:Math.floor(Math.random()*1e8),x:0,y:0,turn:0,day:1,used:{},
      outfit:choose(clothes),tool:choose(tools),xp:0,skill:practice(),fullUntil:0,
      hp:100,sticks:0,stones:0,fiber:0,wood:0,berries:choose([2,3,4]),flask:choose([2,3]),
      axe:false,pick:false,knife:false,sickle:false,lining:false}
    upgrade(s)
    settle(s)
    s.st=cap(s)
    s.mp=mana(s)
    while(!viable(s)) s.seed++
    return s
  }
  function roll(s,x,y){
    let n=Math.imul(x,374761393)^Math.imul(y,668265263)^s.seed^(s.world===2?0x3472a981:0)
    n=Math.imul(n^(n>>>13),1274126177)
    return ((n^(n>>>16))>>>0)/4294967296
  }
  const isTree=r=>r>=.133&&r<.193
  // One independently jittered oval per eligible 16×16 cell. Dry margins
  // keep routes open between cells. The first pond is always east of home.
  function flooded(s,x,y){
    if(s.oldTiles[x+','+y]) return roll(s,x,y)<.044
    const a=Math.floor(x/16),b=Math.floor((y+8)/16)
    const starter=!a&&!b
    const cx=starter?7:16*a+6+Math.floor(roll(s,a+171,b-57)*4)
    const cy=starter?0:16*b-2+Math.floor(roll(s,a-101,b+313)*4)
    const distance=Math.max(Math.abs(cx),Math.abs(cy))
    if(!starter&&roll(s,a-513,b-707)>=Math.max(.035,.94*Math.exp(-distance/47))) return false
    const wide=starter||roll(s,a+41,b+87)<.5
    return ((x-cx)/(wide?3.4:2.3))**2+((y-cy)/(wide?2.3:3.4))**2<=1
  }
  // Two short runs per pond cell, outside the widest possible shoreline.
  // Leave the perimeter and the opening area walkable in every seed.
  function barrier(s,x,y){
    const radius=Math.max(Math.abs(x),Math.abs(y))
    if(radius===47||radius===94) return 'thorns'
    if(radius===95) return 'quicksand'
    if(radius===191) return 'iceWall'
    if(radius>=96){
      if(radius<100||radius>187) return ''
      const a=Math.floor(x/16),b=Math.floor(y/16)
      const u=x-a*16,v=y-b*16
      // Dry margins keep every sheet bypassable. A slide always terminates.
      if(u>=4&&u<=10&&v>=5&&v<=9&&roll(s,a+912,b-71)<.52){
        const hu=6+Math.floor(3*roll(s,a+8051,b-108)),hv=6+Math.floor(3*roll(s,a-6301,b+212))
        return u===hu&&v===hv?'iceHole':'ice'
      }
      if(v===2&&u>=3&&u<=10) return 'thorns'
      return ''
    }
    return oldBarrier(s,x,y)
  }
  function oldBarrier(s,x,y){
    const d=Math.max(Math.abs(x),Math.abs(y))
    if(d<11||d>=96) return ''
    const a=Math.floor(x/16),b=Math.floor((y+8)/16)
    let u=x-a*16,v=y-b*16+8
    if(roll(s,a+827,b-438)<.5) [u,v]=[v,u]
    if(v!==1&&v!==14) return ''
    const start=2+Math.floor(roll(s,a-741,b+622+v)*5)
    if(u<start||u>=start+8) return ''
    return d>=48&&((v===1)===(roll(s,a+43,b-616)<.5))?'quicksand':'thorns'
  }
  // A seeded permutation visits every interior tile. Preserve the original
  // permutation only for a site already seen or harvested in a legacy save.
  const meadowSites=new WeakMap()
  function meadowSite(s){
    const cycle=s.spikeCycle,cached=meadowSites.get(s)
    if(cached?.seed===s.seed&&cached.cycle===cycle&&cached.world===s.world) return cached.key
    const old=cycle===undefined,side=old?61:93,count=side*side
    const start=Math.floor(count*roll(s,2701+(cycle||0),903))
    for(let i=0;i<count;i++){
      const n=(start+i*997)%count,x=n%side-(side>>1),y=Math.floor(n/side)-(side>>1)
      const key=seenKey(x,y)
      if((old?Math.max(Math.abs(x),Math.abs(y))<14:(!x&&!y||s.cleared?.[key]||key===s.lastSpike))||
         roll(s,x,y)<.416||barrier(s,x,y)||flooded(s,x,y)) continue
      meadowSites.set(s,{seed:s.seed,cycle,key,world:s.world})
      return key
    }
  }
  function tile(s,x=s.x,y=s.y){
    const r=roll(s,x,y),key=x+','+y
    const radius=Math.max(Math.abs(x),Math.abs(y))
    const legacy=s.legacySite===key
    const zone=legacy?Math.min(3,Math.floor(radius/48)):radius<48?0:radius<96?1:radius<192?3:2
    if(s.world===1&&radius>=(s.waterLimit||256)) return {k:'waterWall',zone:2,biome:'Windlands',name:'Wall of Water',wait:0,nearby:false}
    if(s.world===2&&radius>=(s.flameLimit||256)) return {k:'fireWall',zone:2,biome:'Howling Barrens',name:'Wall of Flame',wait:0,nearby:false}
    const biome=(s.world===2?['Nether Meadow','Rotwood','Howling Barrens','Ash Tundra']:['Meadow','Forest','Windlands','Tundra'])[zone]
    let k=!x&&!y?'home':r<.044?'ground':r<.085?'food':r<.12?'stone':r<.133?'deposit':isTree(r)?'tree':r<.247?'fiber':r<.285?'stick':'ground'
    const wall=[47,94,95,191].includes(radius)
    if(!legacy&&!s.cleared?.[key]&&(wall||!s.used[key]&&!s.mined[key])){
      const block=barrier(s,x,y)
      if(block){
        const name=block==='thorns'?(s.world===2?['Nether thorns','Copper thorns','Silver brambles','Iron frost thorns'][zone]:['Thorn thicket','Forest thorns','','Winter thorns'][zone]):
          block==='iceWall'?(s.world===2?'Shatter Wall':'Ice Wall'):block==='ice'?'Ice sheet':block==='iceHole'?'Ice fishing hole':s.world===2?'Nega sandpit':'Sandpit'
        return {k:block,zone,biome,name,wait:0,nearby:false}
      }
    }
    if(!legacy&&wall) return {k:'ground',zone,biome,name:'Passage',wait:0,nearby:false}
    if((x||y)&&flooded(s,x,y)) return {k:'water',zone,biome,name:s.world===2?'Tainted water':'Water',wait:0,nearby:false}
    // Only convert previously bare ground, preserving explored resources.
    if(s.world===2&&r>=.37&&r<.40){
      k=zone===0?(r<.385?'copperOre':'ironOre'):zone===1?'silverOre':zone===3?'goldOre':'platinumOre'
    }else if(r>=.37&&r<.385){
      if(zone===1) k='copperOre'
      if(zone===3||zone===2) k='ironOre'
    }
    if(zone===2&&r>=(s.world===2?.40:.385)&&r<.416) k='wheat'
    // Fallen branches collect beside mature trees. Other scattered sticks are finite.
    let nearby=false,live=false
    if(k==='stick'||(r>=.285&&r<.37)){
      for(let dx=-1;dx<=1;dx++) for(let dy=-1;dy<=1;dy++){
        const a=x+dx,b=y+dy
        if((a||b)&&isTree(roll(s,a,b))&&!flooded(s,a,b)){
          nearby=true
          if(!(s.used[a+','+b]>s.day)) live=true
        }
      }
      if(nearby) k='stick'
    }
    // One seeded candidate inside each 32-tile square, with a seven-tile
    // margin on every edge. Skip occupied sites instead of moving a plant.
    if((zone===1||zone===3)&&k==='ground'&&r>=.416&&!s.cleared?.[key]){
      const a=Math.floor(x/32),b=Math.floor(y/32)
      if(x===32*a+7+Math.floor(18*roll(s,a+16901,b-421))&&
         y===32*b+7+Math.floor(18*roll(s,a-721,b+38177)))
        k=zone===1?'glowCap':'frostBloom'
    }
    if(k==='ground'&&r>=.416&&!s.cleared?.[key]){
      if(zone===0&&key===meadowSite(s)) k='unicornGrace'
      if(zone===2&&!legacy){
        const a=Math.floor(x/64),b=Math.floor(y/64)
        if(x===64*a+10+Math.floor(44*roll(s,a+381,b-195))&&
           y===64*b+10+Math.floor(44*roll(s,a-721,b+369))) k='galeFeather'
      }
    }
    const mark=s.used[key]||0
    const wait=Math.max(0,mark-s.day)
    if(mark===-1||k==='stick'&&mark&&!live) k='ground'
    const name=rarePlants.includes(k)&&s.world===2?guardianFor(s,k).name:rarePlants.includes(k)||k.endsWith('Ore')?title(k):k==='food'?(s.world===2?negaFoodNames[zone]:foods[zone]):s.world===2&&k==='tree'?'Pitchwood tree':s.world===2&&k==='fiber'?'Wiregrass fiber':s.world===2&&k==='stone'?'Cinderstone':k==='deposit'?'Outcrop':k[0].toUpperCase()+k.slice(1)
    // Independent seed channel keeps the same hive on a regrown tree.
    const hive=k==='tree'&&!wait&&roll(s,x+4813,y-9929)<.10
    return {k,hive,zone,biome,name,wait,nearby}
  }
  function viable(s){
    // Check reachability, not just counts across a pond.
    const queue=[[0,0]],seen=new Set(['0,0']),counts={}
    for(const [x,y] of queue){
      for(const [dx,dy] of dirs){
        const a=x+dx,b=y+dy,key=a+','+b
        if(Math.max(Math.abs(a),Math.abs(b))>10||seen.has(key)) continue
        seen.add(key)
        const {k}=tile(s,a,b)
        if(['water','thorns','quicksand'].includes(k)) continue
        counts[k]=(counts[k]||0)+1
        queue.push([a,b])
        if(counts.stone>=8&&counts.stick>=6&&counts.fiber>=5&&counts.tree>=3&&counts.deposit&&counts.food) return true
      }
    }
    return false
  }
  function near(s){
    return dirs.some(([x,y])=>tile(s,s.x+x,s.y+y).k==='water')
  }
  const mimics={
    tree:'Ent',stick:'Twig Imp',stone:'Pebble Toad',deposit:'Cragjaw',
    copperOre:'Copper Claw',ironOre:'Ironback',fiber:'Briar Lash',wheat:'Scarecrow'
  }
  const foragers=['Berry Biter','Sporecap','Root Wriggler','Frost Bloom']
  // Guaranteed victory spoils are separate from the interrupted normal harvest.
  // The geographic order is Meadow → Forest → Tundra → Windlands.
  const mimicLoot=(s,t)=>{
    const item=dropFor(t.k)[0]
    const stack=item==='food'?(s.world===2?negaCrops[t.zone]:crops[t.zone]):item
    return {[stack]:(s.world===2?10:2)+2*[0,1,3,2][t.zone]}
  }
  const fishingChance=.01, fishingFishCutoff=.50, fishingCost=s=>s.world===2?20:15, iceDamage=s=>s.world===2?90:50
  const fishingSalvage=s=>['sticks','wood','fiber',s.world===2?'glassberries':'cloudberries']
  const fishingYield=s=>1+Math.floor(s.skill.fishing/12)
  const traction=s=>carried(s).includes('goldCleats')||s.world===1&&carried(s).includes('cleats')
  const fishingRod=s=>carried(s).includes('magicRod')?'magicRod':carried(s).includes('ironRod')?'ironRod':''
  function fishingSpot(s,dx,dy){
    if(tile(s).zone!==3||tile(s).k==='iceHole')return null
    const candidates=dx===undefined?dirs:Math.abs(dx)+Math.abs(dy)===1&&Number.isInteger(dx)&&Number.isInteger(dy)?[[dx,dy]]:[]
    for(const [a,b] of candidates){
      const x=s.x+a,y=s.y+b
      if(tile(s,x,y).k==='iceHole')return seenKey(x,y)
    }
    return null
  }
  function fish(s,dx,dy,random){
    if(canClaimSpoils(s))return collectSpoils(s)
    const spot=fishingSpot(s,dx,dy),rod=fishingRod(s)
    if(!spot)return 'Stand beside an ice fishing hole'
    if(!s.insulated)return 'Too cold • Equip lining'
    if(!rod)return 'Craft an iron fishing rod • Tools'
    const cost=fishingCost(s)
    if(s.st<cost)return 'Need '+cost+' stamina • Eat or drink'
    const fishId=fishRaw[s.world===2?1:0],salvage=fishingSalvage(s),salvageCount=fishingYield(s)
    const possible=rod==='ironRod'?[fishId,...salvage]:[fishId]
    if(possible.some(id=>full(s,id)))return packFull
    if(possible.some(id=>!Number.isSafeInteger(s[id]+(id===fishId?1:salvageCount))))return 'Stack full'
    if(!Number.isSafeInteger(s.skill.fishing+1))return 'Fishing practice full'
    const r=random()
    if(r<fishingChance){
      s.st-=cost;s.turn++;s.fishFight=spot
      s.seen[spot]=true
      s.fight=opponent(s).max
      return opponent(s).name+' • You strike first'
    }
    const id=rod==='ironRod'&&r>=fishingFishCutoff?salvage[Math.min(3,Math.floor((r-fishingFishCutoff)/(1-fishingFishCutoff)*4))]:fishId
    const count=id===fishId?1:salvageCount
    s[id]+=count;s.skill.fishing++;s.st-=cost;s.turn++
    const skillUp=s.skill.fishing%12===0?' • Fishing skill up':''
    const caught='+'+count+' '+title(id)+' • −'+cost+' ST'+skillUp
    if(s.world===2&&hurt(s,negaWard(s,4)))return caught+' • Nega exposure • Home 1 HP'
    return caught
  }
  const pitLoot=s=>s.world===2?{stones:12,silverOre:5}:{stones:6,copperOre:3}
  const pitChance=s=>s.world===2?.05:.03
  // Spoils are earned once, even with a full pack. Reserve any unclaimed
  // amount separately and collect on Gather after making space.
  const canClaimSpoils=s=>!!s.combatSpoils&&Object.keys(s.combatSpoils).some(id=>s[id]<Number.MAX_SAFE_INTEGER&&!full(s,id))
  function collectSpoils(s){
    if(!s.combatSpoils)return ''
    const collected=[]
    for(const [id,n] of Object.entries(s.combatSpoils)){
      if(full(s,id))continue
      const count=Math.min(n,Number.MAX_SAFE_INTEGER-s[id])
      if(!count)continue
      s[id]+=count
      if(count===n)delete s.combatSpoils[id]
      else s.combatSpoils[id]-=count
      collected.push('+'+count+' '+title(id))
    }
    if(!Object.keys(s.combatSpoils).length)delete s.combatSpoils
    return [collected.length?'Loot: '+collected.join(' • '):'',s.combatSpoils?'Loot waiting • Make room, then Gather':''].filter(Boolean).join(' • ')
  }
  function grantSpoils(s,loot){
    s.combatSpoils??={}
    for(const [id,n] of Object.entries(loot))s.combatSpoils[id]=Math.min(Number.MAX_SAFE_INTEGER,(s.combatSpoils[id]||0)+n)
    return collectSpoils(s)
  }
  function opponent(s){
    const {k,zone}=tile(s)
    const distance=Math.max(Math.abs(s.x),Math.abs(s.y))
    const power=id=>negaMetals.some(m=>id.startsWith(m))?28+12*negaMetals.findIndex(m=>id.startsWith(m))+mantleBonus(s,'attack'):id.startsWith('iron')?20:id.startsWith('copper')?14:
      ['steel','drill','shears'].includes(id)?11:implementsList.includes(id)?8:5
    const weapon=carried(s).filter(id=>!['cleats','goldCleats','ironRod','magicRod'].includes(id)&&(id===s.tool||implementsList.includes(id)))
      .sort((a,b)=>power(b)-power(a))[0]
    const defense=(s.worn?2:0)+(s.insulated?3:0)+mantleBonus(s,'armor')
    if(s.fishFight){
      const nega=s.world===2
      const base=(weapon?power(weapon):3)+(weapon&&negaMetals.some(m=>weapon.startsWith(m))?0:mantleBonus(s,'attack'))
      const lv=level(s),attack=Math.floor(base*(1+lv/(lv+6)))*(s.feastUntil>s.turn?2:1)
      return {name:nega?'Nega Frostmaw':'Frostmaw',fish:true,boss:true,weapon,defense,attack,
        damage:Math.max(1,(nega?135:44)-defense),max:nega?1000:360}
    }
    if(s.pitFight){
      const nega=s.world===2
      return {name:nega?'Nega Sand Wurm':'Sand Worm',pit:true,weapon,defense,
        attack:(weapon?power(weapon):3)+(weapon&&negaMetals.some(m=>weapon.startsWith(m))?0:mantleBonus(s,'attack')),
        damage:Math.max(1,(nega?65:18)-defense),max:nega?300:55}
    }
    if(s.queenFight){
      const i=(s.world===2?4:0)+zone
      const base=(weapon?power(weapon):3)+(weapon&&negaMetals.some(m=>weapon.startsWith(m))?0:mantleBonus(s,'attack'))
      const lv=level(s),attack=Math.floor(base*(1+lv/(lv+6)))*(s.feastUntil>s.turn?2:1)
      return {name:queenNames[i],queen:true,boss:true,weapon,defense,attack,
        damage:Math.max(1,[12,24,54,38,62,92,160,125][i]-defense),max:[55,145,320,235,380,660,1300,950][i]}
    }
    if(guardians[k]){
      const spike=k==='unicornGrace'&&s.world!==2
      const fed=s.feastUntil>s.turn
      // Regional boss armor dampens the raw level multiplier. Gear and growth
      // still improve attack, but no longer erase encounters at high levels.
      const lv=level(s),base=(weapon?power(weapon):3)+(weapon&&negaMetals.some(m=>weapon.startsWith(m))?0:mantleBonus(s,'attack'))
      const attack=(spike?base*(1+lv):Math.floor(base*(1+lv/(lv+6))))*(fed?2:1)
      const g=guardianFor(s,k)
      return {name:g.name,boss:true,weapon,defense,attack,
        damage:spike&&s.guardianAmulet&&(s.spikeWon||s.amuletWorn&&carried(s).includes('guardianAmulet'))?0:Math.max(1,g.damage-defense),max:g.max}
    }
    const geographic=[0,1,3,2][zone]
    const hit=s.world===2?32+geographic*22+Math.floor(distance/10):5+zone*5+Math.floor(distance/12)
    return {name:s.world===2?'Nega '+(k==='food'?foragers[zone]:mimics[k]||title(k)):k==='food'?foragers[zone]:mimics[k],weapon,defense,
      attack:(weapon?power(weapon):3)+(weapon&&negaMetals.some(m=>weapon.startsWith(m))?0:mantleBonus(s,'attack')),damage:Math.round(1.35*Math.max(1,hit-defense)),
      max:(s.world===2?1:2)*((s.world===2?70+geographic*45:14+zone*12)+(k==='tree'||k==='deposit'?5:0))}
  }
  function usePotion(s,key){
    const {stat,power}=potionEffects[key]
    const gain=Math.min(power,(stat==='hp'?health(s):mana(s))-s[stat])
    if(!s[key]) return 'No '+title(key)
    if(gain<=0) return stat.toUpperCase()+' full'
    s[key]--
    s[stat]+=gain
    s.turn++
    return '+'+gain+' '+stat.toUpperCase()
  }
  // A learned spell stays available even if the unique flask is stored.
  const healCost=30,healPower=250,healCooldown=3,healPending=healCooldown+1
  const healUnlocked=s=>[s,...s.chests].some(b=>Number.isInteger(b.magicFlask))
  function healStatus(s){
    const turns=s.healTurns||0,unlocked=healUnlocked(s)
    return {unlocked,turns,enabled:unlocked&&!turns&&s.mp>=healCost,
      label:turns===healPending?'Heal +250':turns?'Heal CD '+turns:'Heal 30 MP'}
  }
  function healPulse(s){
    const gain=Math.min(healPower,health(s)-s.hp)
    s.hp+=gain
    return gain
  }
  function castHeal(s){
    if(!healUnlocked(s))return 'Craft the Magic Flask first'
    if(s.healTurns===healPending)return 'Heal • Second pulse pending'
    if(s.healTurns)return 'Heal • Cooldown '+s.healTurns+' turns'
    if(s.mp<healCost)return 'Need 30 MP'
    s.mp-=healCost
    s.healTurns=healPending
    s.turn++
    return 'Heal +'+healPulse(s)+' HP • −30 MP'
  }
  function advanceHeal(s,turns=1){
    if(!s.healTurns||turns<=0)return ''
    const pulse=s.healTurns===healPending?healPulse(s):null
    s.healTurns=Math.max(0,s.healTurns-turns)
    return pulse===null?'':'Heal +'+pulse+' HP'
  }
  // Centralize timing for field actions and separately exposed crafting/waygates.
  // Battle advances the second pulse before the counterattack.
  function timed(s,fn,combat=false){
    const before=s.turn,phase=s.healTurns||0
    const result=fn()
    if(!phase||s.healTurns!==phase)return result
    const elapsed=Math.max(s.turn-before,combat&&!s.fight?1:0)
    const pulse=advanceHeal(s,elapsed)
    return pulse&&result?result+' • '+pulse:result
  }
  function act(s,key,...args){
    return timed(s,()=>actCore(s,key,...args),!!s.fight&&key==='attack')
  }
  function duel(s,key){
    const foe=opponent(s)
    let note
    if(key==='recall'){
      if(s.mp<recallCost) return 'Need 80 mana'
      delete s.fight
      delete s.queenFight
      delete s.fishFight
      return actCore(s,'recall')
    }
    if(key==='heal'){
      const before=s.turn
      note=castHeal(s)
      if(s.turn===before)return note
    }else if(potions.includes(key)){
      key=potionChoice(s,potionEffects[key].stat).best||key
      const before=s[key]
      note=usePotion(s,key)
      if(s[key]===before) return note
    }else if(key==='eat'){
      const meal=bestMeal(s)
      const before=s.hp,stock=s[meal]
      note=eat(s,meal)
      if(s[meal]===stock||!s.fight) return note
      note=title(meal)+' +'+(s.hp-before)+' HP'
    }else if(key==='attack'){
      s.fight-=foe.attack
      if(s.fight<=0){
        delete s.fight
        if(s.fishFight){
          delete s.fishFight;s.turn++
          const xp=s.world===2?18:10
          award(s,xp)
          return foe.name+' defeated • '+grantSpoils(s,{[fishRaw[s.world===2?1:0]]:15})+' • +'+xp+' XP'
        }
        if(s.pitFight){
          delete s.pitFight
          s.turn++
          const xp=s.world===2?18:6
          award(s,xp)
          return foe.name+' defeated • '+grantSpoils(s,pitLoot(s))+' • +'+xp+' XP'
        }
        if(foe.queen){
          const {zone}=tile(s),i=(s.world===2?4:0)+zone,pos=seenKey(s.x,s.y)
          delete s.queenFight
          const c=s.colonies[i]
          if(c.queens<Math.floor(Number.MAX_SAFE_INTEGER/honeyCapacity))c.queens++
          delete s.queenSites[pos]
          if(!Object.keys(s.queenSites).length)delete s.queenSites
          const reward=actCore(s,'gather',0,0,()=>1,true)
          award(s,i>=4?18:8)
          return foe.name+' defeated • Queen secured ('+c.queens+') • '+reward+' • '+grantSpoils(s,{[colonyHoney(i)]:1})
        }
        // Complete the original harvest exactly once, without another roll.
        const target=tile(s),site=target.k,pos=seenKey(s.x,s.y)
        const bonus=foe.boss?null:mimicLoot(s,target)
        const reward=actCore(s,'gather',0,0,()=>1,true)
        const result=foe.name+' defeated • '+reward+(bonus?' • '+grantSpoils(s,bonus):'')
        if(foe.boss&&site==='unicornGrace'&&s.world!==2){claimMantle(s)}
        if(foe.boss&&!reward.startsWith('+')){
          s.pendingGuardian=pos
          return foe.name+' defeated • Make room, then gather your reward'
        }
        if(s.legacySite&&!s.insulated&&tile({...s,legacySite:undefined}).zone===3){
          delete s.legacySite
          s.x=s.y=0
          reveal(s)
          return result+' • Home before the cold'
        }
        if(foe.boss){
          if(site==='unicornGrace') return (s.world===2?'Nega victory! ':'Victory! Mantle awarded • Portal at home • ')+reward
        }
        return result
      }
      note='Hit for '+foe.attack
    }else return 'Fight, eat or recall'
    if(key!=='heal'&&!potions.includes(key)) s.turn++
    if(key!=='heal'){
      const pulse=advanceHeal(s)
      if(pulse)note+=' • '+pulse
    }
    s.hp-=foe.damage
    if(s.hp>0) return note+' • Took '+foe.damage
    delete s.fight
    delete s.legacySite
    s.hp=1
    s.healTurns=0
    returnHome(s)
    return 'Home • 1 HP • Gear safe • Sleep to heal'
  }
  function bestMeal(s){
    const missingHP=health(s)-s.hp,missingST=cap(s)-s.st
    // Prepared meals always win. Break capped recovery ties by full potency.
    const rank=([hp,st])=>{
      if(!missingHP) return [st,hp]
      if(s.fight||!missingST) return [hp,st]
      return [Math.min(hp,missingHP)+Math.min(st,missingST),hp+st,hp]
    }
    const prepared=Object.keys(nutrition).filter(id=>s[id]>0)
    prepared.sort((a,b)=>{
      const left=rank(nutrition[a]),right=rank(nutrition[b])
      for(let i=0;i<left.length;i++) if(left[i]!==right[i]) return right[i]-left[i]
      return 0
    })
    return prepared[0]??meals.find(id=>s[id]>0&&!toxicFoods.includes(id))
  }
  // Carry half points between servings while keeping movement and saves integral.
  function serving(s,id){
    return toxicFoods.includes(id)?[-(12+Math.min(4,toxicFoods.indexOf(id))*4),-10]:(nutrition[id]||[5,12.5]).map((n,i)=>n+(i?0:mantleBonus(s,'heal'))+((i?s.halfST:s.halfHP)?0.5:0))
  }
  function eat(s,dx){
      if(s.st>=cap(s)&&s.hp>=health(s)) return 'HP and stamina full'
      if(s.nextMeal>Date.now()) return 'Digesting • '+Math.ceil((s.nextMeal-Date.now())/1000)+'s'
      const meal=dx??bestMeal(s)
      if(!meals.includes(meal)||!s[meal]) return 'No food left'
      s[meal]--
      if(toxicFoods.includes(meal)){
        s.nextMeal=Date.now()+4000
        const [hp,st]=serving(s,meal)
        s.st=Math.max(0,s.st+st)
        return hurt(s,-hp)?'Toxic food • Home at 1 HP':title(meal)+' • Toxic '+hp+' HP • Neutralize at Cook'
      }
      if(meal==='berryBread'||meal==='snowPie'||negaBakes.includes(meal)||fishBakes.includes(meal)) s.feastUntil=s.turn+20
      s.nextMeal=Date.now()+4000
      const values=serving(s,meal)
      const [hp,st]=values.map(Math.floor)
      s.halfHP=values[0]!==hp
      s.halfST=values[1]!==st
      const gainHP=Math.min(hp,health(s)-s.hp),gainST=Math.min(st,cap(s)-s.st)
      s.hp+=gainHP
      s.mp=Math.min(mana(s),s.mp+8)
      s.st+=gainST
      return title(meal)+' • +'+gainHP+' HP +'+gainST+' ST • 4s'
  }
  function prick(s,winter,required=winter?3:2){
    const hit=s.world===2?negaWard(s,winter?30:16):winter?10:4
    s.hp-=hit
    s.turn++
    if(s.hp<=0){
      s.hp=1
      s.healTurns=0
      returnHome(s)
      return 'Thorns! Home • 1 HP'
    }
    return '−'+hit+' HP • Need '+tierName(required)+' sickle'
  }
  const gateName=name=>typeof name==='string'&&name.length>0&&name.length<=24&&!/[\x00-\x1f]/.test(name)
  const gateLand=t=>!['water','waterWall','fireWall','iceWall','ice','iceHole','thorns','quicksand'].includes(t.k)
  function waygate(s,value){
    if(s.fight||s.legacySite) return 'Finish the encounter first'
    const gates=s.gates||[],here=gates.find(g=>g.x===s.x&&g.y===s.y)
    if(typeof value==='string'){
      const name=value.trim()
      if(!gateName(name)) return 'Use 1–24 characters'
      if(gates.some(g=>g!==here&&g.name.toLowerCase()===name.toLowerCase())) return 'Name already used'
      if(!here){
        if(!gateLand(tile(s))) return 'Choose stable land'
        if(s.copper<250||s.iron<100) return 'Need 250 copper + 100 iron ingots'
        s.copper-=250;s.iron-=100
        ;(s.gates??=[]).push({x:s.x,y:s.y,name})
      }else here.name=name
      return 'Waygate • '+name
    }
    const to=gates[value]
    if(!here||!Number.isInteger(value)||!to||to===here) return 'Select another Waygate'
    const t=tile(s,to.x,to.y)
    if(!gateLand(t)) return 'Destination blocked'
    if(t.zone===3&&!s.insulated) return 'Too cold • Equip lining'
    if(s.world===2&&t.zone===2&&!s.heatLining) return 'Too hot • Craft heat-resistant lining'
    if(s.mp<10) return 'Need 10 MP'
    s.mp-=10
    s.x=to.x;s.y=to.y;s.turn++
    if(t.zone!==2)delete s.heatExpedition
    reveal(s)
    return 'Arrived • '+to.name
  }
  function actCore(s,key,dx,dy,random=Math.random,defeated=false){
    if(s.fight) return duel(s,key)
    if(key==='heal')return castHeal(s)
    if(potions.includes(key)) return usePotion(s,key)
    if(key==='portal') return switchWorld(s)
    if(key==='mantle') return enchantMantle(s,dx)
    if(key==='fish') return fish(s,dx,dy,random)
    let t=tile(s)
    if(key==='recall'){
      if(home(s)) return 'Already home'
      if(s.mp<recallCost) return 'Need 80 mana'
      delete s.legacySite
      s.mp-=recallCost
      s.turn++
      returnHome(s)
      return 'Recall • Home • −80 MP'
    }
    if(key==='move'){
      if(Math.abs(dx)+Math.abs(dy)!==1 || !Number.isInteger(dx)) return 'One step at a time'
      let next=tile(s,s.x+dx,s.y+dy)
      if(next.zone===3&&!s.insulated) return 'Too cold • Equip lining'
      if(next.k==='waterWall') return 'Wall of Water • End of the Windlands'
      if(next.k==='fireWall') return 'Wall of Flame • End of the Howling Barrens'
      if(s.world===2&&next.zone===2&&!s.heatLining&&!s.heatExpedition) return 'Too hot • Craft heat-resistant lining'
      if(next.k==='water') return 'Pond • Drink from shore'
      if(!s.st) return 'Exhausted • Tap Camp'
      if(next.k==='iceWall'){
        if(!(s.world===2?carried(s).includes('goldPick')||carried(s).includes('platinumPick'):carried(s).includes('ironPick')||negaMetals.some(m=>carried(s).includes(m+'Pick')))) return s.world===2?'Shatter wall • Need gold pick':'Ice Wall • Need iron pick'
        s.cleared[seenKey(s.x+dx,s.y+dy)]=true
        s.st--
        s.turn++
        return s.world===2?'Shatter Wall breached • Howling Barrens':'Ice Wall breached • Windlands'
      }
      if(next.k==='thorns'||next.k==='quicksand'){
        const cut=next.k==='thorns',pos=seenKey(s.x+dx,s.y+dy)
        let loot
        if(cut){
          const blade=gatherTool(s,'thorns'),required=sickleRank(s,next.zone)
          if(materialRank(blade)<required){
            if(s.world===1&&!next.zone) return 'Thorns • Craft a stone sickle'
            return prick(s,next.zone===3,required)
          }
          loot=brambleLoot(s,next.zone,blade)
          if(usedSlots(s)+Object.keys(loot).filter(k=>!s[k]).length>slots(s)) return packFull
          if(Object.entries(loot).some(([k,n])=>!Number.isSafeInteger(s[k]+n))) return 'Stack full'
          for(const [k,n] of Object.entries(loot)) s[k]+=n
        }else{
          const required=shovelRank(s)
          const validShovel=!!s.shovelHeld&&s.shovelHeld.endsWith('Shovel')&&carried(s).includes(s.shovelHeld)&&materialRank(s.shovelHeld)>=required
          const missing=!validShovel?'Equip '+tierName(required)+' shovel in Gear':s.stones<3?'Need 3 stones':''
          if(missing){
            if(s.world!==2) return validShovel?'Quicksand • Need 3 stones':'Equip copper shovel in Gear'
            const hit=negaWard(s,22)
            s.turn++
            return hurt(s,hit)?'Sandpit! Home • 1 HP':'Sandpit! −'+hit+' HP • '+missing
          }
          s.stones-=3
        }
        s.cleared[pos]=true
        s.st--
        s.turn++
        if(!cut){
          // Roll exactly once on a successful fill, even if a save is reloaded.
          // The player remains on the safe approach tile, as with other barriers.
          if(random()<pitChance(s)){
            s.pitFight=pos
            s.fight=opponent(s).max
            return opponent(s).name+' • You strike first'
          }
          return 'Filled • −3 stones'
        }
        return 'Cut • '+Object.entries(loot).map(([id,n])=>'+'+n+' '+title(id)).join(' ')
      }
      // A hole is a real hazard, not a traversable resource. A fall
      // leaves the player on their last safe tile and ends the movement.
      const fall=()=>{
        const damage=iceDamage(s)
        return hurt(s,damage)?'Ice hole! −'+damage+' HP • Home 1 HP':'Ice hole! −'+damage+' HP'
      }
      if(next.k==='iceHole'){s.st--;s.turn++;return fall()}
      const sliding=next.k==='ice'&&!traction(s)
      delete s.legacySite
      let steps=0
      s.st--
      s.turn++
      apiaryStep(s) // one successful movement action, including an ice slide
      do{
        s.x+=dx
        s.y+=dy
        steps++
        s.survey+=reveal(s)
        if(s.survey>=25){award(s,1);s.survey-=25}
        if(!sliding||next.k!=='ice') break
        next=tile(s,s.x+dx,s.y+dy)
        if(next.k==='iceHole')return fall()
        if(next.k==='thorns') return prick(s,true,sickleRank(s,next.zone))
        if(['water','waterWall','fireWall','iceWall','quicksand'].includes(next.k)||s.world===2&&next.zone===2&&!s.heatLining&&!s.heatExpedition) break
      }while(true)
      if(s.heatExpedition&&tile(s).zone!==2)delete s.heatExpedition
      if(s.perks.focus||mantleBonus(s,'regen')) s.mp=Math.min(mana(s),s.mp+s.perks.focus+mantleBonus(s,'regen'))
      if(s.world===2&&s.turn%4===0){
        const n=negaWard(s,[5,9,17,13][next.zone])
        if(hurt(s,n)) return 'Nega exposure • Home 1 HP'
      }
      return sliding?'Slid '+steps+' • Need '+(s.world===2?'silver-gold cleats':'ice cleats'):''
    }
    if(key==='rest'){
      if(s.x||s.y||s.world===2){
        if(s.st>2) return 'Sleep at home (0, 0)'
        s.st=12
        s.turn+=12
        return 'Field camp • +12 stamina'
      }
      s.day++
      if(s.deliveryBox)deliver(s)
      const site=meadowSite(s)
      if(s.used[site]>0&&s.used[site]<=s.day){
        delete s.used[site]
        s.lastSpike=site
        s.spikeCycle=(s.spikeCycle??0)+1
      }
      delete s.feastUntil
      s.rested=[0,10,25,45][bedRank(s)]
      s.nextMeal=0
      s.fullUntil=0
      s.turn+=20
      s.st=cap(s)
      s.mp=mana(s)
      s.hp=health(s)
      return 'Day '+s.day+' • Fully rested'+(s.deliveryBox&&Object.keys(s.delivery.ready).length?' • Delivery ready':'')
    }
    if(key==='eat') return eat(s,dx)
    if(key==='fill'){
      if(!near(s)) return 'Fill at a pond'
      // The Magic Flask filters and distributes fresh water to every
      // carried vessel on refill, without charcoal or a shared capacity.
      if(has(s,'magicFlask')){
        if(dx!==undefined&&(!containers.includes(dx)||!has(s,dx)))return 'Need a container'
        const carriedVessels=containers.filter(k=>has(s,k))
        if(carriedVessels.every(k=>s[k]===vessels[k]))return 'Already full'
        for(const k of carriedVessels)s[k]=vessels[k]
        return 'Magic Flask • All carried vessels filled • '+sips(s)+' sips'
      }
      const id=dx??containers.find(k=>has(s,k)&&s[k]<vessels[k])
      if(!containers.includes(id)||!has(s,id)) return containers.some(k=>has(s,k))?'Already full':'Need a container'
      if(s.world===2){
        if(!s.charcoal) return 'Tainted pond • Carry charcoal to filter'
        if(s[id]===vessels[id]) return 'Already full'
        s.charcoal--
      }
      s[id]=vessels[id]
      return 'Filled '+title(id)+' • '+s[id]+'/'+vessels[id]
    }
    if(key==='drink'){
      if(s.st===cap(s)) return 'Stamina full'
      const shore=near(s)
      const vessel=dx??containers.find(k=>s[k]>0)
      if(!shore){
        if(!containers.includes(vessel)||!s[vessel]) return 'Empty • Find a pond'
        s[vessel]--
      }
      if(shore&&s.world===2&&!has(s,'magicFlask')){
        s.st=Math.min(cap(s),s.st+10)
        return hurt(s,negaWard(s,15))?'Tainted water • Home 1 HP':'Tainted water • Damaged • Filter with charcoal'
      }
      s.st=Math.min(cap(s),s.st+20)
      return shore?(s.world===2?'Magic Flask • Purified pond water':'Fresh pond water'):'Drank from '+title(vessel)
    }
    if(key==='gather'){
      if(!defeated&&canClaimSpoils(s))return collectSpoils(s)
      if(!dropFor(t.k)&&!rarePlants.includes(t.k)) return 'Stand on a resource'
      if(t.wait) return 'Returns in '+t.wait+' days'
      if(s.st<2) return 'Too tired • Rest or eat'
      // A v0.0.36 copper mimic may already have interrupted a crude-pick strike.
      const tool=gatherTool(s,t.k)||(defeated&&t.k==='copperOre'&&carried(s).includes('pick')?'pick':'')
      if(t.k==='wheat'&&s.world===2&&!defeated&&materialRank(tool)<5) return 'Need gold sickle'
      if(t.k==='wheat'&&!tool) return 'Need a sickle • Copper or Iron'
      if(t.k==='tree'&&!tool) return 'Craft an axe • Tools'
      if(t.k==='ironOre'&&t.zone===3&&s.world!==2&&!s.insulated) return 'Too cold • Equip lining'
      if(t.k==='ironOre'&&!tool) return 'Need copper pick • Copper'
      if(negaOre.includes(t.k)&&!tool) return 'Need '+['iron','silver','gold'][negaOre.indexOf(t.k)]+' pick'
      if(t.k==='copperOre'&&!tool) return 'Need fine pick • Artisan bench'
      if(t.k==='deposit'&&!tool) return 'Craft a pick • Tools'
      const [item,time]=dropFor(t.k)||[t.k,30]
      if(rarePlants.includes(item)){
        const g=guardianFor(s,item),pos=seenKey(s.x,s.y)
        const loot=s.world===2?[g.drop]:[item,...(g.drop?[g.drop]:[])]
        if(usedSlots(s)+loot.filter(id=>!s[id]).length>slots(s)) return packFull
        if(loot.some(id=>!Number.isSafeInteger(s[id]+1))) return 'Stack full'
        if(!defeated&&s.pendingGuardian!==pos){
          const foe=opponent(s)
          s.undefeated??={}
          s.undefeated[seenKey(s.x,s.y)]=true
          s.fight=foe.max
          return foe.name+' • You strike first'
        }
        for(const id of loot) s[id]++
        if(s.pendingGuardian===pos) delete s.pendingGuardian
        if(s.undefeated){
          delete s.undefeated[pos]
          if(!Object.keys(s.undefeated).length) delete s.undefeated
        }
        if(item==='unicornGrace'){if(s.world===2)s.negaWon=true;else{claimMantle(s)}}
        const extra=Math.floor(21*roll(s,s.x+s.day,s.y-5521))
        s.used[seenKey(s.x,s.y)]=s.day+time+extra
        s.st-=2
        s.turn++
        return loot.map(id=>'+1 '+title(id)).join(' • ')
      }
      const advanced=negaMetals.findIndex(m=>tool.startsWith(m))
      const base=negaOre.includes(t.k)?2+Math.max(0,advanced-negaOre.indexOf(t.k)+1):t.k==='ironOre'?(advanced>=0?4+advanced:tool==='ironPick'?3:2):advanced>=0?12+advanced*3:tool.startsWith('iron')?9:tool.startsWith('copper')?6:['steel','drill','shears'].includes(tool)?5:
        ['Hatchet','axe','pick','knife','sickle'].includes(tool)?3:
        ['Shovel','Hammer'].includes(tool)?2:1
      const gross=base+Math.floor(s.skill[item]/12)+s.perks.harvest
      const stack=item==='food'?(s.world===2?negaCrops[t.zone]:crops[t.zone]):item
      // Round the first odd harvest up, then repay that half on the next odd one.
      const crop=item==='food'||item==='wheat'
      const carry='half_'+stack
      const count=crop?(s[carry]?Math.floor:Math.ceil)(gross/2):gross
      if(count&&full(s,stack)) return packFull
      if(!Number.isSafeInteger(s[stack]+count)) return 'Stack full'
      const ore=t.k.endsWith('Ore')
      if(ore){
        if(usedSlots(s)+Number(!s[stack])+Number(!s.stones)>slots(s)) return 'Make room for ore and stones'
        if(!Number.isSafeInteger(s.stones+1)) return 'Stack full'
      }
      const honey=colonyHoney((s.world===2?4:0)+t.zone)
      if(t.hive&&!defeated){
        const extra=Number(!s.wood)+Number(!s[honey])
        if(usedSlots(s)+extra>slots(s)) return 'Make space for wood and honey'
        if(!Number.isSafeInteger(s[honey]+1)) return 'Stack full'
      }
      const sticks=t.k==='tree'&&strikesLeft(s,t)===1?3:0
      if(sticks){
        if(!Number.isSafeInteger(s.sticks+sticks)) return 'Stack full'
        if(usedSlots(s)+Number(!s.wood)+Number(!s.sticks)+Number(t.hive&&!defeated&&!s[honey])>slots(s))
          return 'Make room for wood and sticks'
      }
      const pos=s.x+','+s.y
      const queenReady=t.hive&&strikesLeft(s,t)===1
      // A previously discovered queen stays at her hive until beaten.
      if(!defeated&&queenReady&&s.queenSites?.[pos]){
        s.queenFight=true
        s.fight=opponent(s).max
        return opponent(s).name+' • You strike first'
      }
      if(!defeated&&random()<(s.world===2?.055:.0125)){
        const foe=opponent(s)
        s.fight=foe.max
        return foe.name+' • Mimic!'
      }
      if(!defeated&&queenReady&&random()<queenChance){
        s.queenSites??={}
        s.queenSites[pos]=true
        s.queenFight=true
        s.fight=opponent(s).max
        return opponent(s).name+' • You strike first'
      }
      if(t.k==='tree'&&strikesLeft(s,t)>1){
        s.chops??={}
        s.chops[pos]=(s.chops[pos]||0)+1
        s.st-=2
        s.turn++
        if(s.world===2&&hurt(s,negaWard(s,3))) return 'Nega exposure • Home 1 HP'
        return 'Chop • '+strikesLeft(s,t)+' left'
      }
      if(t.k==='tree'&&s.chops){
        delete s.chops[pos]
        if(!Object.keys(s.chops).length) delete s.chops
      }
      if(t.k==='deposit'||t.k.endsWith('Ore')){
        s.mined[pos]=(s.mined[pos]||0)+1
        if(s.mined[pos]>=mineStrikes(t.k)) s.used[pos]=-1
      }else s.used[pos]=!time||t.k==='stick'&&!t.nearby?-1:s.day+time
      if(sticks) s.sticks+=sticks
      if(ore) s.stones++
      if(crop&&gross%2) s[carry]=!s[carry]
      s[stack]+=count
      s.skill[item]++
      s.st-=2
      s.turn++
      if(t.hive&&!defeated){
        const b=hiveFor(s,t.zone)
        s[honey]++
        s.hp-=b.sting
        const loot='+1 '+title(honey)
        if(s.hp<=0){
          s.hp=1
          s.healTurns=0
          delete s.legacySite
          returnHome(s)
          return 'Stung! Home 1 HP • '+loot
        }
        if(s.world===2&&hurt(s,negaWard(s,4))) return 'Nega exposure • Home 1 HP • Loot kept'
        return '+'+count+' wood +3 sticks • '+loot+(b.protected?' • Suit protected':b.sting?' • −'+b.sting+' HP':'')
      }
      if(s.world===2&&hurt(s,negaWard(s,4))) return 'Nega exposure • Home 1 HP • Loot kept'
      if(!count) return '+0 • No ripe food • Try another patch'
      return '+'+count+' '+(item==='food'?t.name:title(item))+(ore?' +1 stone':sticks?' +3 sticks':'')+(s.skill[item]%12?'':' • Skill up')
    }
    return craft(s,key)
  }
  function parse(raw,internal=false){
    const v=JSON.parse(raw)
    const valid=(n,min=0)=>Number.isSafeInteger(n)&&n>=min
    const check=b=>{if(!b) throw Error('Invalid save')}
    check(v&&typeof v==='object'&&v.used&&typeof v.used==='object'&&!Array.isArray(v.used))
    check(Array.isArray(v.chests))
    for(const key of ['halfHP','halfST','half_wheat',...[...crops,...negaCrops].map(id=>'half_'+id)])
      check(!Object.hasOwn(v,key)||typeof v[key]==='boolean')
    if(v.version===4){
      let water=0
      for(const bag of [v,...v.chests]){
        check(bag&&valid(bag.food)&&valid(bag.water))
        water+=bag.water
        for(const k of crops) bag[k]=0
        bag.rations=bag.food
        bag.flask=bag.canteen=null
        delete bag.food
        delete bag.water
      }
      // Schema 4 started with at most three sips and had no refill path.
      v.flask=water
      v.version=5
    }
    if(v.version===5){
      for(const bag of [v,...v.chests]) Object.assign(bag,{copperOre:0,ironOre:0,copper:0,iron:0})
      v.skill.copperOre=v.skill.ironOre=0
      for(const id of ['furnace',...metalTools]) v[id]=false
      v.version=6
    }
    if(v.version===6){
      for(const bag of [v,...v.chests]) for(const id of additions) bag[id]=0
      for(const id of [...cooking,...metalTools.filter(k=>/Hammer|Shovel|Hoe/.test(k))]) v[id]=false
      v.version=7
    }
    if(v.version===7){
      for(const box of v.chests) box.gear=[]
      v.version=8
    }
    if(v.version===8){
      check(v.hand===''||v.hand===v.tool||(implementsList.includes(v.hand)&&v[v.hand]))
      delete v.hand
      for(const bag of [v,...v.chests]) bag.wheat=0
      v.skill.wheat=0
      v.copperSickle=v.ironSickle=false
      v.version=9
    }
    if(v.version===9){
      for(const bag of [v,...v.chests]) for(const id of houseItems) bag[id]=0
      for(const id of ['craftHouse',...houseStations]) v[id]=false
      v.version=10
    }
    if(v.version===10){
      for(const bag of [v,...v.chests]) bag.copperFlask=bag.ironFlask=null
      v.version=11
    }
    if(v.version===11){
      for(const bag of [v,...v.chests]) for(const id of honeys) bag[id]=0
      v.apiary=false
      delete v.apiaryVersion
      v.colonies=bees.map(()=>null)
      v.version=12
    }
    check(v.version===12&&!Object.hasOwn(v,'hand'))
    check(typeof v.apiary==='boolean'&&(!v.apiary||v.carpenter))
    if(!Object.hasOwn(v,'apiaryVersion')){
      check(Array.isArray(v.colonies)&&v.colonies.length===bees.length)
      for(const day of v.colonies) check(day===null||valid(day)&&day<=v.day&&(day===0||v.apiary))
      const legacy=v.colonies
      v.colonies=newColonies()
      legacy.forEach((day,i)=>{
        if(day!==null){
          v.colonies[i].queens=1
          // Preserve an old daily jar already available to collect.
          if(v.apiary&&day!==v.day)v.colonies[i].stored=1
        }
      })
      v.apiaryVersion=1
      v.apiarySilver=v.apiaryGold=false
    }
    check(v.apiaryVersion===1&&typeof v.apiarySilver==='boolean'&&typeof v.apiaryGold==='boolean')
    check(!v.apiarySilver||v.apiary&&v.spikeWon&&v.artisan)
    check(!v.apiaryGold||v.apiarySilver)
    check(Array.isArray(v.colonies)&&v.colonies.length===queenNames.length)
    for(const [i,c] of v.colonies.entries()){
      check(c&&valid(c.queens)&&c.queens<=Math.floor(Number.MAX_SAFE_INTEGER/honeyCapacity)&&valid(c.stored)&&c.stored<=colonyCap(c)&&valid(c.progress)&&c.progress<honeySteps)
      check(i<4||v.spikeWon||!c.queens)
      check(apiaryTier(v)>=colonyTier(i)||!c.stored&&!c.progress)
      check(c.stored<colonyCap(c)||c.progress===0)
    }
    check(!v.craftHouse||(v.furnace&&v.artisan))
    check(v.craftHouse||houseStations.every(id=>!v[id]))
    check(!v.pot||v.furnace)
    check(!v.furnace||v.workshop)
    for(const id of metalTools) check(!v[id]||(v.furnace&&v[recipes[id][3]]))
    check(!(v.iron||v.ironOre||metalTools.filter(k=>k.startsWith("iron")).some(id=>v[id]))||hasPick(v,'copperPick'))
    const bags=[v,...v.chests]
    for(const bag of bags)if(!Object.hasOwn(bag,'magicFlask'))bag.magicFlask=null
    if(!Object.hasOwn(v,'fishVersion')){
      v.fishVersion=1
      for(const id of ['goldCleats','ironRod','magicRod'])v[id]=false
      for(const bag of bags)for(const id of fishItems)bag[id]=0
    }
    if(v.fishVersion===1){v.fishVersion=2;v.skill.fishing=0}
    check(v.fishVersion===2)
    for(const bag of bags)for(const id of fishItems)check(valid(bag[id]))
    for(const id of ['goldCleats','ironRod','magicRod'])check(typeof v[id]==='boolean'&&(!v[id]||v.artisan&&v.furnace&&hasPick(v,'copperPick')&&(id==='ironRod'||v.spikeWon)))
    check(!(v.goldCleats&&v.cleats)&&!(v.magicRod&&v.ironRod))
    if(!Object.hasOwn(v,'tradeVersion')){
      // The old pooled Ash honey remains Nether Meadow honey, unchanged.
      // Existing independent colony stores retain their regional origin.
      check(!Object.hasOwn(v,'deliveryBox')&&!Object.hasOwn(v,'delivery'))
      v.tradeVersion=1;v.deliveryBox=false;v.delivery=newDelivery()
      for(const bag of bags)for(const h of negaHoneys.slice(1))if(!Object.hasOwn(bag,h))bag[h]=0
    }
    check(v.tradeVersion===1&&typeof v.deliveryBox==='boolean'&&(!v.deliveryBox||v.artisan&&v.furnace))
    const d=v.delivery
    check(d&&typeof d==='object'&&!Array.isArray(d)&&Object.keys(d).length===2&&Object.hasOwn(d,'pending')&&Object.hasOwn(d,'ready'))
    for(const queue of [d.pending,d.ready]){
      check(queue&&typeof queue==='object'&&!Array.isArray(queue)&&Object.entries(queue).every(([id,n])=>tradeGoods.has(id)&&valid(n,1)))
      check(v.deliveryBox||!Object.keys(queue).length)
    }
    for(const id of tradeGoods)check(Number.isSafeInteger((d.pending[id]||0)+(d.ready[id]||0)))
    for(const bag of bags)for(const h of negaHoneys.slice(1))check(valid(bag[h]))
    if(!Object.hasOwn(v,'worldVersion')){
      v.worldVersion=1;v.world=1
    }
    check(v.worldVersion===1&&(v.world===1||v.world===2))
    check(v.world===1||v.spikeWon===true&&(internal||v.otherWorld))
    for(const bag of bags) for(const id of [...potions,...toxicFoods,...negaMeals,...negaBakes,...negaOre,...negaMetals,...negaRewards]) if(!Object.hasOwn(bag,id)) bag[id]=0
    for(const k of negaOre) if(!Object.hasOwn(v.skill,k)) v.skill[k]=0
    for(const id of advancedTools){
      if(!Object.hasOwn(v,id)) v[id]=false
      check(typeof v[id]==='boolean'&&(!v[id]||v.spikeWon&&v.furnace&&v.artisan))
    }
    if(v.spikeWon){
      if(!Object.hasOwn(v,'mantle')) claimMantle(v)
      check(v.mantle&&typeof v.mantle==='object'&&!Array.isArray(v.mantle))
      for(const [id,lv] of Object.entries(v.mantle)) check(mantlePaths[id]&&valid(lv,1)&&Number.isSafeInteger(lv*mantlePaths[id].step)&&Number.isSafeInteger(mantleCost(v,id)))
      for(const stat of Object.keys(mantleStats)) check(Number.isSafeInteger(mantleBonus(v,stat)))
    }else check(!Object.hasOwn(v,'mantle')&&!v.otherWorld)
    if(Object.hasOwn(v,'negaWon'))check(v.negaWon===true&&v.spikeWon)

    if(!Object.hasOwn(v,'floraVersion')){
      for(const bag of bags) for(const id of rarePlants) if(!Object.hasOwn(bag,id)) bag[id]=0
      v.floraVersion=1
    }
    if(v.floraVersion===1){
      v.millstone=false
      for(const bag of bags) for(const id of ['unicornGrace','galeFeather','snowPie']) if(!Object.hasOwn(bag,id)) bag[id]=0
      v.floraVersion=2
    }
    check(v.floraVersion===2)
    const oldGuardians=!Object.hasOwn(v,'guardianVersion')
    if(oldGuardians){
      v.guardianVersion=1
      v.guardianAmulet=v.amuletWorn=false
      for(const bag of bags) for(const id of guardianParts) bag[id]=0
    }
    const oldBalance=v.guardianVersion===1
    check((oldBalance||v.guardianVersion===2)&&typeof v.guardianAmulet==='boolean'&&typeof v.amuletWorn==='boolean')
    check(!v.guardianAmulet||v.enchant)
    check(!v.amuletWorn||v.guardianAmulet)
    for(const bag of bags){
      check(bag&&!('food' in bag)&&!('water' in bag))
      check(items.every(k=>containers.includes(k)?bag[k]===null||valid(bag[k])&&bag[k]<=vessels[k]:valid(bag[k])))
    }
    for(const id of containers) check(bags.filter(b=>has(b,id)).length<=1)
    check(bags.some(b=>has(b,'flask')))
    for(const id of ['copperFlask','ironFlask','magicFlask']){
      if(bags.some(b=>has(b,id))) check(v.furnace&&v[recipes[id][3]]&&(id!=='magicFlask'||v.spikeWon))
    }
    if(!Object.hasOwn(v,'healVersion')){v.healVersion=2;v.healTurns=0}
    if(v.healVersion===1){
      check(valid(v.healTurns)&&v.healTurns<=3)
      if(v.healTurns)v.healTurns++
      v.healVersion=2
    }
    check(v.healVersion===2&&valid(v.healTurns)&&v.healTurns<=healPending&&(!v.healTurns||healUnlocked(v)))
    const s=v
    if(s.waterLimit===undefined){
      // Preserve distant legacy sites, including active encounters and mining.
      s.waterLimit=256
      const map=s.world===1?s:s.otherWorld
      for(const pos in map?.seen){
        const [x,y]=pos.split(',').map(Number)
        s.waterLimit=Math.max(s.waterLimit,Math.abs(x)+1,Math.abs(y)+1)
      }
    }
    check(valid(s.waterLimit,256))
    // Independently bound Nega terrain. Legacy explorers keep every previously
    // discovered tile (including active encounters and placed Waygates).
    if(!Object.hasOwn(s,'flameLimit')){
      s.flameLimit=256
      const map=s.world===2?s:s.otherWorld
      for(const pos in map?.seen){
        const [x,y]=pos.split(',').map(Number)
        check(Number.isSafeInteger(x)&&Number.isSafeInteger(y))
        s.flameLimit=Math.max(s.flameLimit,Math.abs(x)+1,Math.abs(y)+1)
      }
    }
    check(valid(s.flameLimit,256))
    // Existing travelers can finish their current expedition, but cannot
    // enter again without the upgrade. No free heat lining or lost progress.
    if(!Object.hasOwn(s,'heatLining')){
      s.heatLining=false
      if(s.world===2&&Math.max(Math.abs(s.x),Math.abs(s.y))>=192)s.heatExpedition=true
    }
    check(typeof s.heatLining==='boolean'&&(!s.heatLining||s.spikeWon&&s.artisan&&s.furnace))
    if(!Object.hasOwn(s,'beekeeperSuit'))s.beekeeperSuit=false
    check(typeof s.beekeeperSuit==='boolean'&&(!s.beekeeperSuit||s.spikeWon&&s.mantle&&s.artisan&&s.furnace))
    check(!Object.hasOwn(s,'heatExpedition')||s.heatExpedition===true&&s.world===2&&!s.heatLining&&tile(s).zone===2)

    if(s.gates!==undefined){
      check(Array.isArray(s.gates))
      const keys=new Set()
      for(const g of s.gates){
        check(g&&Number.isSafeInteger(g.x)&&Number.isSafeInteger(g.y)&&gateName(g.name)&&g.name===g.name.trim())
        const key=seenKey(g.x,g.y)
        check(s.seen[key]&&!keys.has(key)&&gateLand(tile(s,g.x,g.y)))
        keys.add(key)
      }
    }
    if(!Object.hasOwn(s,'terrainVersion')) s.sickle=false
    check(refined.every(k=>valid(s[k]))&&upgrades.every(k=>typeof s[k]==='boolean'))
    for(const k of upgrades) check(!s[k]||s[recipes[k][3]])
    check(!(s.steel||s.drill||s.shears)||s.artisan)
    if(!Object.hasOwn(s,'harvestVersion')) s.harvestVersion=1
    check(s.harvestVersion===1)
    check(s.mined&&typeof s.mined==='object'&&!Array.isArray(s.mined))
    for(const [pos,count] of Object.entries(s.mined)){
      check(/^-?\d+,-?\d+$/.test(pos)&&valid(count,1)&&count<=(s.world===2?12:8)&&(s.used[pos]===-1?(s.world===2?[5,6,8,9,10,12]:[5,6,8]).includes(count):count<(s.world===2?12:8)))
    }
    check(clothes.includes(s.outfit)&&tools.includes(s.tool)&&valid(s.day,1))
    for(const k of ['seed','turn','xp','hp','st','mp','fiber','sticks','stones','wood','fullUntil']) check(valid(s[k]))
    for(const k of ['axe','pick','knife','sickle','lining']) check(typeof s[k]==='boolean')
    for(const k of Object.keys(practice())) check(valid(s.skill?.[k]))
    check(Number.isSafeInteger(s.x)&&Number.isSafeInteger(s.y))
    check(valid(s.xp)&&valid(s.survey)&&s.survey<25)
    check(['hp','st','mp'].every(k=>valid(s.stats?.[k]))&&points(s)>=0)
    check(['focus','thrift','harvest'].every(k=>valid(s.perks?.[k]))&&perks(s)>=0)
    check(typeof s.cottage==='boolean'&&(!s.cottage||s.shack))
    check(decor.every(id=>valid(s.stored?.[id])))
    const hall=s.rooms?.shack,shop=s.rooms?.workshop
    check(Array.isArray(hall)&&hall.length===(s.cottage?9:6)&&hall.every(k=>k===''||s.shack&&[...beds,...decor].includes(k)))
    check(hall.filter(k=>beds.includes(k)).length<=1&&[0,10,25,45].indexOf(s.rested)>=0&&[0,10,25,45].indexOf(s.rested)<=bedRank(s))
    check(Array.isArray(shop)&&shop.length===(s.craftHouse?9:6)&&shop.every(k=>k===''||stations.includes(k)))
    check(stations.every((k,i)=>shop.filter(id=>id===k).length===Number([s.workshop,s.spindle,s.loom,s.artisan,s.furnace,...houseStations.map(id=>s[id])][i])))
    for(const k of ['worn','insulated','shack','bench','workshop','steel','drill','shears','furnace','craftHouse',...houseStations,...cooking,...metalTools]) check(typeof s[k]==='boolean')
    check(!s.insulated||s.lining)
    check(!s.workshop||(s.shack&&s.bench))
    check(Array.isArray(s.wardrobe)&&s.wardrobe.includes(s.outfit)&&s.wardrobe.every(id=>clothes.includes(id))&&new Set(s.wardrobe).size===s.wardrobe.length)
    check(s.chests.every(b=>Array.isArray(b.gear)&&occupied(b)<=chestSize))
    check(!Object.hasOwn(s,'toolVersion')||s.toolVersion===1)
    // Prior saves may have multiple ranks; validate old gear references
    // before consolidating the highest earned tier in each family.
    const beforeGear=[...s.wardrobe,s.tool,...implementsList.filter(id=>s[id]),...(s.lining?['lining']:[]),...(s.guardianAmulet?['guardianAmulet']:[])]
    check(s.chests.every(b=>b.gear.every(id=>beforeGear.includes(id))))
    check(new Set(s.chests.flatMap(b=>b.gear)).size===s.chests.flatMap(b=>b.gear).length)
    check(!Object.hasOwn(s,'retiredStarter')||s.retiredStarter===true)
    consolidateTools(s,!Object.hasOwn(s,'toolVersion'))
    s.toolVersion=1
    const stored=s.chests.flatMap(b=>b.gear)
    check(new Set(stored).size===stored.length&&stored.every(id=>ownedGear(s).includes(id)&&!equipped(s,id)))
    check(usedSlots(s)<=slots(s))
    check(valid(s.nextMeal))
    check(s.seen&&typeof s.seen==='object'&&!Array.isArray(s.seen)&&s.seen['0,0']&&s.seen[seenKey(s.x,s.y)])
    for(const [k,value] of Object.entries(s.seen)) check(/^-?\d+,-?\d+$/.test(k)&&value===true)
    // Freeze the previous shoreline only where the old world was explored.
    if(v.oldTiles===undefined) s.oldTiles={...s.seen}
    check(s.oldTiles&&typeof s.oldTiles==='object'&&!Array.isArray(s.oldTiles))
    for(const [pos,value] of Object.entries(s.oldTiles)) check(value===true&&s.seen[pos]===true)
    if(s.spikeWon&&!s.mantleBalance){
      s.hp=Math.min(s.hp,health(s))
      s.st=Math.min(s.st,cap(s))
      s.mp=Math.min(s.mp,mana(s))
      s.mantleBalance=2
    }
    check(Number.isSafeInteger(s.x)&&Number.isSafeInteger(s.y)&&s.hp<=health(s)&&s.st<=cap(s)&&s.mp<=mana(s))
    if(!Object.hasOwn(s,'terrainVersion')){
      s.terrainVersion=1
      s.shovelHeld=''
      s.cleared={}
      // Keep old saves playable even when a run crosses the hero or a fight.
      if(oldBarrier(s,s.x,s.y)) s.cleared[seenKey(s.x,s.y)]=true
    }
    if(s.terrainVersion===1){
      s.terrainVersion=2
      s.cleats=false
      // Preserve the old encounter and its biome until the player leaves.
      if(s.fight) s.legacySite=seenKey(s.x,s.y)
      else if(tile(s).zone===3&&!s.insulated) s.x=s.y=0
      else if(['thorns','quicksand','iceWall'].includes(tile(s).k)) s.cleared[seenKey(s.x,s.y)]=true
    }
    if(s.legacySite!==undefined) check(s.legacySite===seenKey(s.x,s.y)&&s.terrainVersion===2)
    check(typeof s.cleats==='boolean'&&(!s.cleats||s.artisan&&s.furnace&&hasPick(s,'copperPick')))
    check(s.terrainVersion===2&&typeof s.shovelHeld==='string')
    check(!s.shovelHeld||s.shovelHeld.endsWith('Shovel')&&carried(s).includes(s.shovelHeld))
    check(s.cleared&&typeof s.cleared==='object'&&!Array.isArray(s.cleared))
    for(const [pos,value] of Object.entries(s.cleared)){
      const [x,y]=pos.split(',').map(Number)
      check(value===true&&Number.isSafeInteger(x)&&Number.isSafeInteger(y)&&pos===seenKey(x,y)&&barrier(s,x,y))
    }
    check(!['water','waterWall','fireWall','thorns','quicksand','iceWall'].includes(tile(s).k)&&(s.insulated||tile(s).zone<3))
    check(s.world!==2||tile(s).zone!==2||s.heatLining||s.heatExpedition)
    for(const [key,value] of Object.entries(s.used)){
      check(/^-?\d+,-?\d+$/.test(key))
      check(value===-1||valid(value))
    }
    // Counts beyond the historical five-hit limit belong only to live ore.
    for(const [pos,n] of Object.entries(s.mined)) if(n>=5&&s.used[pos]!==-1){
      const [x,y]=pos.split(',').map(Number),t=tile(s,x,y)
      check(t.k.endsWith('Ore')&&n<mineStrikes(t.k))
    }
    if(Object.hasOwn(s,'chops')){
      check(s.chops&&typeof s.chops==='object'&&!Array.isArray(s.chops)&&Object.keys(s.chops).length>0)
      for(const [pos,n] of Object.entries(s.chops)){
        const [x,y]=pos.split(',').map(Number),t=tile(s,x,y)
        check(Number.isSafeInteger(x)&&Number.isSafeInteger(y)&&pos===seenKey(x,y)&&s.seen[pos]&&t.k==='tree'&&!t.wait&&valid(n,1)&&n<treeChops(t.zone))
      }
    }
    if(Object.hasOwn(s,'lastSpike')){
      check(typeof s.lastSpike==='string'&&valid(s.spikeCycle,1))
      const [x,y]=s.lastSpike.split(',').map(Number)
      check(seenKey(x,y)===s.lastSpike&&s.seen[s.lastSpike]===true&&Math.max(Math.abs(x),Math.abs(y))<47)
    }
    if(Object.hasOwn(s,'spikeCycle')) check(valid(s.spikeCycle))
    else{
      const prior=meadowSite(s)
      if(!s.seen[prior]&&!s.used[prior]) s.spikeCycle=0
    }
    if(Object.hasOwn(s,'spikeWon')) check(s.spikeWon===true)
    if(Object.hasOwn(s,'feastUntil')) check(valid(s.feastUntil)&&s.feastUntil<=s.turn+20)
    if(Object.hasOwn(s,'undefeated')){
      check(s.undefeated&&typeof s.undefeated==='object'&&!Array.isArray(s.undefeated))
      for(const [pos,value] of Object.entries(s.undefeated)){
        const [x,y]=pos.split(',').map(Number)
        check(value===true&&s.seen[pos]===true&&pos===seenKey(x,y)&&Number.isSafeInteger(x)&&Number.isSafeInteger(y))
        const site=tile(s,x,y)
        check(guardians[site.k]&&!site.wait)
      }
    }
    if(Object.hasOwn(s,'pendingGuardian')){
      const [x,y]=String(s.pendingGuardian).split(',').map(Number)
      const t=tile(s,x,y)
      check(s.pendingGuardian===seenKey(x,y)&&s.undefeated?.[s.pendingGuardian]&&guardians[t.k]&&!t.wait)
    }
    if(Object.hasOwn(s,'queenSites')){
      check(s.queenSites&&typeof s.queenSites==='object'&&!Array.isArray(s.queenSites)&&Object.keys(s.queenSites).length>0)
      for(const [pos,value] of Object.entries(s.queenSites)){
        const [x,y]=pos.split(',').map(Number),t=tile(s,x,y)
        check(value===true&&s.seen[pos]===true&&pos===seenKey(x,y)&&Number.isSafeInteger(x)&&Number.isSafeInteger(y)&&t.hive&&strikesLeft({...s,x,y},t)===1)
      }
    }
    if(Object.hasOwn(s,'combatSpoils')){
      const loot=s.combatSpoils
      const allowed=new Set([...Object.values(drops).map(r=>r[0]).filter(id=>id!=='food'),...crops,...negaCrops,...negaOre,...honeys,...negaHoneys,...fishRaw])
      check(loot&&typeof loot==='object'&&!Array.isArray(loot)&&Object.keys(loot).length>0&&
        Object.entries(loot).every(([id,n])=>allowed.has(id)&&valid(n,1)))
    }
    if(Object.hasOwn(s,'fishFight')){
      const [x,y]=String(s.fishFight).split(',').map(Number)
      check(!s.queenFight&&!s.pitFight&&s.fishFight===seenKey(x,y)&&Number.isSafeInteger(x)&&Number.isSafeInteger(y)&&
        Math.abs(x-s.x)+Math.abs(y-s.y)===1&&tile(s,x,y).k==='iceHole'&&s.seen[s.fishFight]&&s.insulated&&
        fishingRod(s)&&s.hp>0&&valid(s.fight,1)&&s.fight<=opponent(s).max)
    }else if(Object.hasOwn(s,'queenFight')){
      const t=tile(s),pos=seenKey(s.x,s.y)
      check(s.queenFight===true&&!s.pitFight&&s.queenSites?.[pos]&&t.hive&&s.hp>0&&valid(s.fight,1)&&s.fight<=opponent(s).max)
    }else if(Object.hasOwn(s,'pitFight')){
      const [x,y]=String(s.pitFight).split(',').map(Number)
      check(s.pitFight===seenKey(x,y)&&Number.isSafeInteger(x)&&Number.isSafeInteger(y)&&Math.abs(x-s.x)+Math.abs(y-s.y)===1&&
        s.cleared[s.pitFight]===true&&barrier(s,x,y)==='quicksand'&&s.hp>0&&valid(s.fight,1)&&s.fight<=opponent(s).max)
    }else if(Object.hasOwn(s,'fight')){
      const t=tile(s)
      if(oldBalance&&t.k==='galeFeather'&&valid(s.fight,1)){
        const oldMax=oldGuardians?1800:600
        check(s.fight<=oldMax)
        s.fight=Math.ceil(s.fight*guardians.galeFeather.max/oldMax)
      }
      check((dropFor(t.k)||guardians[t.k]&&s.undefeated?.[seenKey(s.x,s.y)])&&!t.wait&&s.hp>0&&valid(s.fight,1)&&s.fight<=opponent(s).max)
      const probe=JSON.parse(JSON.stringify(s))
      delete probe.fight
      const reward=actCore(probe,'gather',0,0,()=>1,true)
      // An old ore fight may predate the second stack. In that case the
      // deposit stays untouched on victory until both drops fit.
      check(reward.startsWith('+')||reward.startsWith('Chop •')||reward.startsWith('Nega exposure')||guardians[t.k]&&[packFull,'Stack full','Too tired • Rest or eat'].includes(reward)||s.legacySite&&t.k.endsWith('Ore')&&
        (reward==='Make room for ore and stones'||reward==='Stack full'))
    }
    s.guardianVersion=2
    if(s.otherWorld&&!internal){
      check(typeof s.otherWorld==='object'&&!Array.isArray(s.otherWorld)&&Object.keys(s.otherWorld).every(k=>mapFields.includes(k)))
      for(const k of ['seen','used','mined','cleared','oldTiles']) check(s.otherWorld[k]&&typeof s.otherWorld[k]==='object'&&!Array.isArray(s.otherWorld[k]))
      const other={...s,x:0,y:0,world:s.world===2?1:2}
      for(const k of mapFields) delete other[k]
      Object.assign(other,s.otherWorld)
      delete other.fight;delete other.pitFight;delete other.queenFight;delete other.fishFight;delete other.otherWorld;delete other.heatExpedition
      parse(JSON.stringify(other),true)
    }
    return s
  }
  return {fishRaw,fishDishes,fishBakes,fishItems,fishingSpot,fishingRod,fishingCost,fishingChance,fishingFishCutoff,fishingSalvage,fishingYield,iceDamage,traction,tradeBiomes,tradeHoneys,tradeRates,tradeRate,tradeMax,tradeOrder,tradeCollect,negaHoneys,colonyHoney,healStatus,healCost,healPower,toolRecipes,toolChains,previousTool,apiaryTier,apiaryCollections,apiaryUpgrades,colonyFor,colonyCap,colonyTier,queenNames,honeySteps,honeyCapacity,queenChance,negaBakes,canClaimSpoils,potions,potionChoice,potionEffects,mantlePaths,mantleStats,mantleBonus,mantleCost,enchantMantle:(s,...args)=>timed(s,()=>enchantMantle(s,...args)),negaMetals,negaOre,negaCrops,toxicFoods,negaMeals,negaRewards,hiveFor,advancedTools,guardianFor,switchWorld:(s)=>timed(s,()=>switchWorld(s)),dropFor,treeChops,mineStrikes,strikesLeft,guardians,guardianParts,serving,rarePlants,bees,honeys,opponent,houseStations,nutrition,craft:(s,...args)=>timed(s,()=>craft(s,...args)),maxCraft,batchPrice,chestSize,occupied,carried,equipped,discard,crops,meals,vessels,has,usedSlots,portions,sips,gatherTool,refined,upgrades,outputs,title,tier,viable,health,threshold,points,perks,spend,price,swap,beds,bedRank,decor,start,tile,waygate:(s,...args)=>timed(s,()=>waygate(s,...args)),act,level,cap,mana,slots,near,recipes,parse,drops,home,equip,transfer,stock,need,items,implementsList,outfits,structures,recallCost}
})()
if(typeof module!=='undefined') module.exports=World

