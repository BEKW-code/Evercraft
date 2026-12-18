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
    if(id==='millstone'){
      const stone=shade(25,55,'#ffedbd','#9597a0','#44475c','#232138')
      box(13,57,74,29,wood,ink,4)
      for(const x of [19,72]) box(x,59,9,28,'#535169',ink,3)
      for(const y of [55,37]){
        oval(50,y+10,43,18,stone,ink,4)
        oval(50,y,43,18,stone,ink,3)
        for(let i=0;i<12;i++){
          const a=i*Math.PI/6
          path([[50+14*Math.cos(a),y+6*Math.sin(a)],[50+40*Math.cos(a+.3),y+16*Math.sin(a+.3)]],null,'#4c4050',2)
        }
      }
      oval(50,37,12,6,ink,gold)
      box(71,10,9,27,wood,ink,3)
      oval(75,11,6,4,gold)
    }else if(id==='snowPie'){
      oval(50,60,40,27,wood,ink,4)
      oval(50,49,45,26,'#513476',gold,6)
      for(const d of [-1,1]) for(let i=-2;i<=2;i++){
        const h=18-Math.abs(i)*3
        path([[50+i*13-h*d,49-h],[50+i*13+h*d,49+h]],null,'#f6af49',5)
      }
      for(let i=0;i<22;i++) oval(50+43*Math.cos(i*.286),49+24*Math.sin(i*.286),5,4,gold,'#be6125')
      for(const x of [37,52,67]) path([[x,17],[x-9,8,x+9,11,x,3]],null,'#fff6dbcc',3)
    }else if(id==='unicornGrace'){
      path([[50,85],[56,65,38,61,50,44]],null,'#79bc58',6)
      for(const d of [-1,1]) path([[50,83],[50+d*27,83,50+d*30,69,50+d*36,56],[50+d*17,59,50+d*8,66,50,83]],'#57ac7d',ink,3)
      for(let i=0;i<7;i++){
        c.save();c.translate(50,39);c.rotate(i*Math.PI*2/7)
        oval(0,-17,10,18,shade(-34,35,'#ffffff','#bcedff','#9858c4'),ink,2);c.restore()
      }
      oval(50,40,10,9,gold,ink,3)
      path([[44,39],[57,5],[55,40]],light,'#ae651d',2)
      for(let y=20;y<39;y+=6) path([[56,y],[51-(y-20)/3,y+4]],null,'#df8d29',2)
    }else if(id==='galeFeather'){
      path([[23,76],[15,38,55,14,88,6],[85,28],[70,39],[83,36],[77,59,54,76,23,76]],shade(6,70,light,'#67edff','#5362c3','#663b9c'),ink,4)
      for(let i=0;i<6;i++){
        const x=31+i*7,y=64-i*8
        path([[x-3,y-16],[x,y],[x+15,y-3]],null,'#e6fcff',2)
      }
      path([[10,92],[36,59,53,43,81,14]],null,ink,6)
      path([[10,92],[36,59,53,43,81,14]],null,gold,3)
    }else if(id==='grain'){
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
