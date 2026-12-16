// Paint once at startup. All icons use a 100-unit design grid.
function paintHouse(textures){
  for(const id of houseFrames){
    const texture=textures.createCanvas(id,200,200),c=texture.getContext()
    c.scale(2,2)
    c.lineJoin=c.lineCap='round'
    const ink='#291727',gold='#ffd27a',light='#fff6c1'
    function shade(y,h,...colors){
      const g=c.createLinearGradient(0,y,0,y+h)
      colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col))
      return g
    }
    const wood=shade(48,45,'#ffbf64','#a74920','#481e15')
    function finish(fill,stroke=ink,width=2){
      if(fill){c.fillStyle=fill;c.fill()}
      if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
    }
    function oval(x,y,w,h,...args){
      c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);finish(...args)
    }
    function box(x,y,w,h,...args){
      c.beginPath();c.rect(x,y,w,h);finish(...args)
    }
    function path(points,...args){
      c.beginPath();c.moveTo(...points[0])
      for(const p of points.slice(1)) p.length===2?c.lineTo(...p):c.bezierCurveTo(...p)
      finish(...args)
    }
    oval(50,87,42,7,'#150c204d',null)
    if(id==='grain'){
      path([[23,30],[4,88,12,91,52,90],[92,92,94,79,76,30]],shade(30,61,'#7b361b','#ffd27f','#9f4a21','#502112'),ink,4)
      for(let x=26;x<=75;x+=9) path([[x,42],[x-9,60,x-5,72,x,85]],null,'#71311988',2)
      oval(50,32,35,16,'#663217',gold,4)
      for(let j=0;j<6;j++) for(let i=0;i<6+j%2;i++){
        const x=25+i*9-j%2*4,y=13+j*5+Math.abs(x-50)*.26
        oval(x,y,5,4,(i+j)%3?gold:light,'#ac561c',1)
      }
      path([[18,38],[32,50,70,50,82,38]],null,'#ffe299',5)
      for(let j=0;j<4;j++) for(const d of [-1,1]){
        c.save();c.translate(50+d*5,58+j*6);c.rotate(d*.9);oval(0,0,3,6,gold,'#713119',1);c.restore()
      }
    }else if(id==='bread'||id==='berryBread'){
      c.translate(50,53);c.rotate(-.28)
      oval(0,0,46,30,shade(-30,60,light,'#ffb642','#ca5a13','#672416'),ink,4)
      for(const x of [-23,-3,17]){
        path([[x-7,-23],[x+8,-20,x+13,-9,x+12,5],[x+5,-5,x-3,-11,x-7,-23]],'#8a3210','#ffe092',3)
      }
      for(let i=0;i<38;i++) oval(36*Math.sin(i*17),17*Math.cos(i*2),1.3,.8,'#fff3b899',null)
      if(id==='berryBread') for(const [x,y] of [[-30,10],[-16,18],[4,13],[27,12],[6,-19],[-16,-7]]){
        oval(x,y,6,5,'#841840','#50142f',2)
        oval(x-1,y-2,2,1,'#ffd1cf',null)
      }
    }else if(id==='oven'){
      box(62,10,17,40,'#994428');box(58,7,25,8,'#e89d61')
      path([[9,84],[4,4,96,4,91,84],[9,84]],shade(23,60,'#ffcf82','#be502a','#61232b'),ink,4)
      for(let j=0;j<3;j++){
        const y=34+12*j,l=22-j*5
        path([[l,y],[100-l,y]],null,'#7e3427')
        for(let x=30+j%2*10;x<80;x+=20)box(x,y,1,11,'#793421',null)
      }
      path([[24,77],[22,28,78,28,76,77],[24,77]],'#301623',gold,6)
      for(const x of [38,50,62]) path([[x-7,74],[x-9,64,x,63,x,49+Math.abs(x-50)],[x+5,63,x+11,69,x+6,74]],shade(51,24,'#f33b12','#ffad16',light),null)
      box(6,78,88,11,wood,ink,3);box(8,79,84,3,gold,null)
    }else if(id==='craftHouse'){
      box(69,11,14,34,'#a64f38');box(66,9,20,7,'#e3a459')
      box(12,43,76,45,wood,ink,4)
      for(let x=15;x<88;x+=9)box(x,47,3,40,'#612916',null)
      for(const x of [19,64]){
        box(x,54,17,21,shade(54,21,light,'#ff8111'),ink,3)
        box(x+7,54,3,21,'#743017',null);box(x,62,17,3,'#743017',null)
      }
      box(40,55,20,34,'#402022');oval(55,74,2,2,gold,null)
      for(let j=0;j<4;j++){
        const y=9+j*9,w=18+9*j
        path([[50-w,y+13],[50,y-3],[50+w,y+13],[53+w,y+19],[50,y+4],[47-w,y+19],[50-w,y+13]],shade(y,19,'#62dbc0','#187582','#172940'),ink,2)
      }
      path([[50,27],[59,39],[50,51],[41,39],[50,27]],'#40faff',gold,3)
      box(35,86,30,6,'#bd8151')
    }else{
      for(const x of [14,74])box(x,59,12,31,wood,ink,3)
      box(9,54,82,20,wood,ink,3)
      box(5,51,90,10,'#b86932',ink,3)
      box(8,53,84,2,gold,null)
      for(const x of [20,50,80]) oval(x,67,3,3,gold)
      if(id==='alchemy'){
        for(const [x,y,r,col] of [[48,11,17,'#21deb0'],[22,29,10,'#ec587e'],[78,21,12,'#7196ff']]){
          box(x-5,y,10,20,'#ceffff')
          oval(x,51-r,r,r,shade(51-2*r,2*r,'#f2ffff',col,'#202369'),ink,3)
          box(x-7,y-2,14,6,'#bf762f')
          oval(x-r*.4,49-r,r*.19,r*.32,'#ffffffcc',null)
        }
      }else{
        path([[15,47],[38,40],[50,46],[65,40],[85,47],[82,56],[50,59],[18,56],[15,47]],light,'#723a66',3)
        for(const x of [15,84,70,29]) oval(x,20+8*(x%3),2,2,light,null)
        path([[50,5],[66,23],[50,44],[34,23],[50,5]],shade(5,39,'#fdfaff','#c54fff','#44148d'),ink,3)
        path([[50,6],[45,23],[50,43],[56,23],[50,6]],'#eee5ff',null)
        path([[35,23],[65,23]],null,light,1)
      }
    }
    texture.refresh()
  }
}
