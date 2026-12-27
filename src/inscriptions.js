import * as T from 'three'
import {PI,TAU,basic,canvas,mesh,texture,box,blobTexture} from './util.js'
import {rng,mod,clamp,CN,smooth} from './data.js'

// Each bristle of the circular stroke loses pigment individually at the tip.
export function flyingCircle(g,x,y,radius,width,colour,seed=4,open=.19){
 let R=rng(seed)
 g.save()
 g.translate(x,y)
 g.scale(radius,radius)
 g.strokeStyle=g.fillStyle=colour
 let from=-PI*.65
 for(let n=0;n<143;n++){
  let band=R()-.5,base=1+band*width
  let arc=.96-open*(R()-.45),lag=R()*.29
  let enter=from-lag+Math.abs(band)*.11
  let step=80,theta=R()*TAU,phi=R()*TAU
  g.globalAlpha=.35+R()*.53
  g.lineWidth=width*(.016+R()*.093)
  if(Math.abs(band)>.386)g.lineWidth*=.56
  g.beginPath()
  for(let j=0;j<=step;j++){
   let t=j/step,a=enter+TAU*arc*t
   let p=base+.044*Math.sin(3*a+.9)+.013*Math.cos(2*a+theta)+.016*Math.sin(5*a+phi)-.16*t*t*t
   p-=band*width*t*.74
   let px=Math.cos(a)*p,py=Math.sin(a)*p
   if(j&&R()>.12*t*t)g.lineTo(px,py)
   else g.moveTo(px,py)
  }
  g.stroke()
 }
 for(let j=0;j<62;j++){
  let a=R()*TAU,v=1+(.37+R()**2)*width
  g.globalAlpha=.3+.69*R()
  g.beginPath();g.arc(Math.cos(a)*v,Math.sin(a)*v,.003+R()**4*.044,0,TAU);g.fill()
 }
 g.restore()
}
import {stamp} from './seals.js'
export {stamp} from './seals.js'
function letterTexture(c){
 let g=canvas(384),R=rng(c.i+313)
 let grad=g.createRadialGradient(183,174,60,192,192,174)
 grad.addColorStop(0,'#fffae5');grad.addColorStop(.67,'#f6e4b3');grad.addColorStop(.91,'#edb74d91');grad.addColorStop(1,'#edd39500')
 g.fillStyle=grad;g.fillRect(0,0,384,384)
 flyingCircle(g,192,192,148,.179,'#3b2617',32+c.i)
 flyingCircle(g,192,192,158,.13,'#ffce69',32+c.i)
 g.save();g.translate(186,187);g.transform(1,-.104,-.092,1,0,0)
 g.font='234px Brush,serif';g.textAlign='center';g.textBaseline='middle'
 g.fillStyle='#0c2326';g.fillText(c.word,0,0)
 g.restore()
 stamp(g,297,279,59,'集')
 return texture(g.canvas)
}
function haloTexture(){
 let g=canvas(384)
 flyingCircle(g,192,192,136,.216,'#f1a828',6821)
 flyingCircle(g,192,192,152,.09,'#fff5ca',6821)
 return texture(g.canvas)
}
function apexBanner(){
 let g=canvas(384,256)
 let a=g.createLinearGradient(0,0,0,256)
 a.addColorStop(0,'#09212200');a.addColorStop(.31,'#092122ce');a.addColorStop(.7,'#092122d8');a.addColorStop(1,'#09212200')
 g.fillStyle=a;g.fillRect(15,0,354,256)
 g.font='102px Brush';g.textAlign='center';g.textBaseline='middle'
 g.fillStyle='#fff7d8';g.fillText('弯心',192,112)
 g.fillStyle='#ffdb6c';g.font='48px Din';g.fillText('+2.5 s',192,189)
 return texture(g.canvas)
}
function checkpoint(i){
 let g=canvas(768,192)
 g.fillStyle='#812010';g.fillRect(0,0,768,192)
 for(let x=10;x<806;x+=46){
  g.strokeStyle='#ffbe651d';g.lineWidth=3
  for(let y=12;y<216;y+=46){
   g.beginPath();g.moveTo(x,y-23);g.lineTo(x+23,y);g.lineTo(x,y+23);g.lineTo(x-23,y);g.closePath();g.stroke()
  }
 }
 g.fillStyle='#52170a9e';g.fillRect(174,0,420,192)
 g.strokeStyle='#e4b56b';g.lineWidth=9;g.strokeRect(6,6,756,180)
 g.lineWidth=2;g.strokeRect(16,15,736,161)
 for(let x of [99,669]){flyingCircle(g,x,96,47,.264,'#f6c76d',29)}
 g.textBaseline='middle';g.textAlign='center';g.font='108px Brush,serif';g.fillStyle='#ffebbe'
 g.fillText('第'+CN[i]+'关',384,102)
 return texture(g.canvas)
}
function flagTex(i){
 let g=canvas(128,384)
 g.fillStyle='#9b1d13';g.beginPath();g.moveTo(0,0);g.lineTo(0,378);g.lineTo(64,331);g.lineTo(128,379);g.lineTo(128,0);g.closePath();g.fill()
 g.strokeStyle='#fcd78c';g.lineWidth=9;g.strokeRect(6,6,116,319)
 g.font='83px Brush';g.textBaseline='middle';g.textAlign='center';g.fillStyle='#ffe4a9'
 ;(CN[5-i]+'进'+CN[4-i]).split('').forEach((v,j)=>g.fillText(v,64,76+88*j))
 return texture(g.canvas)
}
const transparent=map=>basic('#fff',{map,transparent:true,depthWrite:false,alphaTest:.015})
export function inscriptions(scene,r){
 let t=r.map,list=[],halo=haloTexture(),apex,colour='#ffcc57'
 let q=blobTexture(false),shine=basic(colour,{map:q,transparent:true,opacity:.6,depthWrite:false,blending:T.AdditiveBlending})
 const pole=basic('#77301d'),gold=basic('#f0bd6a')
 function base(s,off,route=0){
  let a=new T.Group(),p=t.sample(s,off,0,{},route)
  scene.add(a)
  a.position.set(p.x,p.y+.091,p.z)
  a.rotation.set(p.pitch,-p.heading,p.bank,'YXZ')
  list.push({a,s,route})
  return {a,p,o:list.at(-1)}
 }
 function plane(a,mat,w,h,y=0,z=0,floor=false){
  let m=mesh(a,new T.PlaneGeometry(w,h),mat,0,y,z)
  if(floor)m.rotation.x=-PI/2
  return m
 }
 let ground=transparent(halo)
 if(r.scroll){
  for(let it of r.scroll.letters){
   let {a,o}=base(it.s,it.x,it.route)
   o.letter=it
   o.tile=plane(a,transparent(letterTexture(it)),4.63,4.63,2.7)
   o.ground=plane(a,ground,6.81,6.81,.049,0,true)
   plane(a,shine,8.3,7.1,2.2,-.141)
   plane(a,shine,6.38,7,.021,0,true)
  }
 }
 if(r.brush){
  apex=transparent(apexBanner())
  for(let it of r.brush.gates){
   let {a,o}=base(it.s,it.x,it.route)
   o.apex=it
   let w=it.route?7.76:9.72
   o.ground=plane(a,ground,w,10,.067,0,true)
   plane(a,shine,w,9.921,.019,0,true)
   o.tile=plane(a,apex,3.81,2.54,2.1)
  }
 }
 if(r.knock){
  for(let [i,s] of r.knock.gates.slice(0,-1).entries()){
   let f=t.forks.find(f=>s>=f.s&&s<f.e)
   let sign=basic('#fff',{map:checkpoint(i)}),flag=transparent(flagTex(i))
   for(let route of f?[0,f.id]:[0]){
    let {a,p,o}=base(s,0,route),w=p.width
    o.cut=i
    for(let k of [-1,1]){
     let x=k*(w+.251)
     box(a,pole,.436,12.471,.429,x,4.05)
     box(a,gold,.692,.501,.673,x,9.33)
     let small=plane(a,flag,1.344,4.735,5.617)
     small.position.x=x-1.09*k
     box(a,pole,3.59,.141,.201,x-.589*k,8.06)
    }
    box(a,pole,w*2+1.71,.37,.487,0,8.274)
    box(a,gold,w*2+2.025,.112,.534,0,8.427)
    plane(a,sign,8.51,2.13,7.93,.314)
    for(let z of [-.62,.62])box(a,gold,w*2.001,.052,.183,0,.029,z)
    box(a,pole,w*2,.034,1.136)
   }
  }
 }
 if(!list.length){halo.dispose();q.dispose();ground.dispose();shine.dispose()}
 return (time,cam)=>{
  for(let {a,s,letter,tile,apex,ground,cut,route} of list){
   let d=s-r.me.s
   a.visible=d<283&&d>(cut!=null?-13:-.9)&&!letter?.state&&!apex?.hit
   if(!a.visible)continue
   if(ground){
    ground.rotation.z=Math.sin(.667*time)*.35
    tile.position.y=(letter?2.637:2.416)+.184*Math.sin(time*3)
    // Face the approaching camera even in a switchback.
    tile.quaternion.copy(a.quaternion).invert().multiply(cam.quaternion)
    tile.scale.setScalar((1+.246*smooth(d,41,97))*(letter?1:smooth(d,7,21)))
   }
  }
 }
}
