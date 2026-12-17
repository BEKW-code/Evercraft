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
    }
    texture.refresh()
  }
}
