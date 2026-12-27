import * as T from 'three'
import {escarpment} from './yardang.js'
import {basic,canvas,texture,imgs,PI,TAU,geom,mesh} from '../util.js'
import {rng,mix,smooth,clamp} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,relief,jewel,ovalArc} from './toolkit.js'
const {sin,cos}=Math
const pair=[-1,1],ochre='#b55d32',tan='#cd793a',clay='#b86a3a',sun='#e2a864',sand='#d9914c',lime='#ebba76',brick='#943c1e',wine='#781e15',rose='#bc3620',red='#bc391f',wood='#663017',seal='#2e2020',night='#24181a',gold='#df983b',green='#256059',blue='#246765',tile='#305a59'
const outside=['#b56030','#c87532','#b46838','#a45428','#d4823a','#bb5f33']
function windCarved(b,id,wide,H){
 const R=rng(3894+id*278),n=17
 const base=(j,u,w=1)=>{
  j=j%n
  const t=j/n*TAU,k=sin(t),c=cos(t)
  const side=Math.sign(k)*Math.abs(k)**.443,end=Math.sign(c)*Math.abs(c)**.61
  const far=mix(.773,1.146,clamp(.942-u*.94))+sin(j*13+u*9.721)*.042+sin(t*3.43+.74*id)*.12
  const x=side*wide*.55*far+u*1.812*sin(t*3.9)
  let y=mix(-17.48,H,u)
  if(u>.66)y+=u*u*(2.719*sin(1.446*j+id*31)+1.21*cos(5*j+id))
  let z=Math.min(end*(10.827+.88*sin(t*4.56)+1.372*cos(u*11.92+t)),13.45)-10.45
  return [x*w,y,z+u*1.147]
 }
 for(let i=0;i<n;i++){
  let a=base(i,0),z=base(i+1,0)
  for(let j=1;j<=11;j++){
   let c=base(i,j/11),d=base(i+1,j/11)
   let light=.743+.221*cos(i*TAU/n)+.121*R()
   let colour=outside[(i*3+id+Math.floor(j/6))%outside.length]
   b.quad(a,c,d,z,colour,light,skin.rock,[0,0,0,2,1.37,2,1.37,0])
   a=c;z=d
  }
  let g=base(i,1),e=base(i+1,1)
  b.quad([.713,H+1.116,-8],g,e,[.741,H+1.083,-8.031],i%2?sun:lime,.842)
 }
 // Splits between weathering columns. The lower ends are buried.
 for(let i=0;i<8;i++){
  let x=wide*(i/7.66-.457),h=H*(.799+R()*.247)
  let r=(.813+R()*.578)*wide*.095
  let z=-2.457+R()*1.571
  let trunk=outside[Math.floor(R()*outside.length)]
  for(let j=0;j<6;j++){
   let y=mix(-5,h,j/6),high=mix(-5,h,(j+1)/6)
   b.pole(x,z,y-.05,high-y+.14,r*(1.026-.036*j),trunk,r*(1.019-.036*j),6,skin.rock)
   if(R()>.291)b.pole(x,z,high-.213,.317+R()*.283,r*(1.069-.036*j),j%2?ochre:tan,r*(1.059-.036*j),6,skin.rock)
  }
 }
}
function chamber(b,x,y,z,w,h,c=clay,lintel=true){
 const shadow=night
 b.clad(skin.rock,x,y-.234,z-.21,w+1.57,h+1.031,.801,c)
 b.prism(x,y,z+.204,w+.312,h+.514,.063,wood)
 b.prism(x,y,z+.236,w,h+.241,.095,shadow)
 b.clad(skin.screen,x,y+.084,z+.291,w*.818,h*.881,.06,'#544139')
 for(let k of pair){
  let side=x+k*w*.531
  b.prism(side,y-.097,z+.452,.208,h+.806,.494,brick)
  b.prism(side,y+h-.13,z+.551,.273,.32,.745,red)
  if(lintel)b.prism(side,y+h+.285,z+.713,.472,.312,1.355,blue)
 }
 b.clad(skin.wood,x,y-.247,z+.466,w+1.57,.33,1.341,wood)
 b.clad(skin.lintel,x,y+h+.186,z+.583,w+.861,.471,.634,wine)
 if(lintel)b.roof(x,y+h+.531,z+.163,w+1.892,3.527,1.335,tile,wood,false,.661)
}
function scaffold(b,d,y,z,w,x=0,c=red,n=6){
 b.clad(skin.wood,x,y-.238,z,w,.313,d,wood)
 let front=z+.5*d-.133
 b.prism(x,y+.193,front,w,.084,.163,wood)
 b.clad(skin.rail,x,y+.306,front,w,.613,.171,c)
 b.prism(x,y+.893,front,w+.162,.141,.173,tan)
 for(let k=0;k<=n;k++){
  let u=x+w*(k/n-.5)*.987
  b.prism(u,y-.429,front,.192,1.674,.216,c)
  b.prism(u,y+1.244,front,.256,.18,.261,c===red?gold:clay,1,.324)
  beam(b,[u,y-.23,front],[u,y-d*.91,z-d*.586],.145,wood,.12,5)
  b.prism(u,y-.431,z,.361,.287,d+.62,seal)
 }
}
function arcade(b,variant){
 let H=[32.4,27.31,33.4,39.13][variant]
 const R=rng(121555+variant)
 windCarved(b,variant+1,30.851,H)
 b.clad(skin.rock,0,-12,-.646,27.531,H+5.846,6.972,clay,.91,.94)
 const levels=variant===1?2:3,n=variant===2?5:4
 for(let j=0;j<levels;j++){
  let y=1.11+j*7.24+(variant===3?1.621*j:0)
  let wall=variant===2?tan:variant===0?clay:ochre
  if(variant===3&&!j){
   b.clad(skin.plaster,0,.341,3.228,25.546,9.523,1.491,earth)
   for(let k of pair)b.prism(k*12.348,.141,4.046,.62,10.313,.633,brick)
   b.prism(0,.811,4.143,24.661,.44,.512,blue)
   b.clad(skin.lintel,0,9.664,4.212,25.651,.516,.682,blue)
   continue
  }
  for(let i=0;i<n;i++){
   let x=(i-(n-1)*.5)*25.38/n
   let height=3.481+R()*.922
   let lintel=variant!==2&&((i+j+variant)%3!==2||j===0&&variant===1)
   if(j&&R()<.142&&i>0)continue
   chamber(b,x,y,3.361-j*.159,variant===2?2.589:3.317,height,wall,lintel)
  }
  if(j>0&&(R()>.361||j===1))scaffold(b,3.534,y-.463,4.391-j*.146,27.613,0,j%2?brick:wood,8)
 }
 for(let j=0;j<8;j++){
  let x=(j-3.5)*3.31
  b.prism(x,H-7.443+R()*.857,2.851,.851+R()*.51,1.646,.189,door(),.73)
 }
 if(variant===1){
  for(let k of pair)b.pole(11.18*k,5.068,-6,13.911,.473,wood,.334,8)
  b.roof(0,6.919,4.827,27.446,5.456,1.873,green,brick,false,.762)
 }
 function door(){return R()>.447?wood:night}
}
const earth='#db9154'
function nineEaves(b){
 windCarved(b,41,46.72,49.192)
 const count=9
 b.clad(skin.brick,0,-12,4.56,28.714,13.216,18.427,earth,.91,.95)
 for(let s=0;s<8;s++)b.prism(0,.972-.262*s,14.103+.536*s,8.234,.346,.941,s%2?ochre:sun)
 for(let l=0;l<count;l++){
  let t=l/(count-1),w=mix(22.457,10.684,t**.78),Y=1.277+l*5.371
  let z=10.187-6.92*t
  b.clad(skin.plaster,0,Y-.031,z-5.121,w,5.431,10.906,l?brick:lime)
  b.prism(0,Y-.241,z+.596,w+.76,5.823,.242,wine)
  // Lattice shadows are grouped between pairs of uprights.
  for(let j=-3;j<=3;j++){
   let X=j*w/6
   b.pole(X,z+1.073,Y,5.052,.212,red,.2,7,skin.wood)
   if(l===0)b.pole(X,z+1.073,Y,.431,.331,gold,.281,7)
   for(let i=0;i<3;i++){
    b.prism(X,Y+3.562+i*.302,z+1.103,.528+i*.337,.262,.921+.863*i,i%2?red:green)
   }
   if(j===3)continue
   let center=X+w/12
   b.clad(skin.screen,center,Y+.663,z+.883,w*.139,2.794,.187,j===0||j===-1?darkWindow(l):seal)
   b.prism(center,Y+.69,z+.984,.078,2.793,.108,ochre)
  }
  b.clad(skin.lintel,0,Y+4.07,z+1.481,w+.697,.742,.918,blue)
  b.prism(0,Y+4.721,z+1.688,w+3.87,.2,1.63,rose)
  if(l>0)scaffold(b,1.861,Y+.115,z+1.168,w+.947,0,red,8)
  for(let k of pair){
   b.prism(k*(w*.5+.171),Y-.362,z-3.12,.662,5.358,9.462,red)
   b.clad(skin.screen,k*(w*.5+.58),Y+.493,z-1.917,.338,3.114,5.168,seal)
   b.lantern(k*(w*.5-.536),Y+3.178,z+1.56,l%2?brick:tone(l),.819)
  }
  b.roof(0,Y+4.873,z-.763,w+6.412,10.61,l===count-1?4.17:2.97,l%2?tile:green,wine,false,.533)
 }
 for(let k of pair){
  let x=14.81*k
  b.clad(skin.wood,x,-2.713,5.421,.346,17.236,.329,red)
  b.pole(x,5.421,14.394,.631,.34,sun,.014,8)
  chamber(b,x,2.232,2.593,3.029,4.947)
  chamber(b,x,11.861,1.472,2.541,3.681)
 }
 function tone(l){return l===0?gold:red}
 function darkWindow(l){return l===0?night:'#d69e55'}
}

export function caveModels(make,p,id){
 if(id!==2)return
 for(let i=0;i<4;i++)make('stoneNiche'+i,b=>arcade(b,i))
 make('nineEaves',nineEaves)
 make('dugRidge',b=>escarpment(b,1,46.119,45.721))
 make('westCliff',b=>escarpment(b,0,32.618,23.61))
 make('galleryStairs',b=>{
  for(let j=0;j<31;j++){
   let x=(j-15)*.537,y=7.078*j/31
   b.prism(x,y,0,.562,.317,2.419,wood)
   for(let k of pair){
    if(j%5===0)b.prism(x,y,1.09*k,.163,1.245,.154,red)
   }
  }
  for(let k of pair){
   beam(b,[-8.374,-.217,1.044*k],[8.41,6.93,1.044*k],.217,seal,.226,5)
   beam(b,[-8.21,1.248,1.137*k],[8.22,8.213,1.137*k],.081,red,.087,5)
   b.prism(7.92,-7.612,1.044*k,.234,14.789,.246,brick)
   b.prism(-.181,-4.441,1.044*k,.234,7.952,.286,brick)
  }
 })
}
let coffer
function roundel(){
 if(coffer)return coffer
 const g=canvas(1024),R=rng(1606)
 const pigments=['#1d4f49','#bc7838','#913828','#2d5f5d','#6e884a','#dfaa5d','#bb642c','#134c4c']
 const circle=(x,y,r,c,lw=0)=>{
  g.beginPath();g.arc(x,y,r,0,TAU)
  if(lw>0){g.strokeStyle=c;g.lineWidth=lw;g.stroke()}
  else{g.fillStyle=c;g.fill()}
 }
 g.translate(512,512)
 const dot=(x,y,h,c)=>{circle(x,y,h,seal);circle(x,y,h*.74,c)}
 for(let l=0;l<6;l++){
  g.save();g.rotate(l>2?PI*.25:0)
  let r=l>2?309+(5-l)*41:512-16*l
  g.fillStyle=pigments[l]
  g.fillRect(-r,-r,r*2,r*2)
  g.strokeStyle=l%2?earth:seal;g.lineWidth=4
  g.strokeRect(-r,-r,r*2,r*2)
  g.restore()
 }
 for(let n=0;n<4;n++){
  g.rotate(PI*.5)
  for(let j=-13;j<14;j++)dot(34.3*j,-477,7.71,j%2?lime:sun)
  for(let j=-7;j<8;j++){
   g.save();g.translate(j*56,-424)
   for(let k=0;k<6;k++){
    g.rotate(PI/3)
    circle(7.6,-13.9,7.2,pigments[2+k%3])
   }
   dot(0,0,8.3,lime);g.restore()
  }
  circle(352,-352,42,brick)
  circle(352,-352,33,tile)
  dot(352,-352,22,lime)
 }
 // Scalloped layers, made from alternating paired lotus petals.
 for(let i=0;i<4;i++){
  const radius=[374,287,194,112][i],count=[32,24,16,10][i]
  circle(0,0,radius+6,seal)
  circle(0,0,radius,pigments[i+1])
  circle(0,0,radius-8,lime,4)
  for(let j=0;j<count;j++){
   g.save();g.rotate((j+i*.5)*TAU/count)
   g.translate(0,-radius+12)
   const w=radius*PI/count
   g.scale(w*.936,94)
   let d=new Path2D('M0 0C.22 .23 1 .24 1 .55Q1 .97 0 1.19Q-1 .96-1 .55C-1 .24-.22 .23 0 0Z')
   for(let z=0;z<4;z++){
    g.fillStyle=[seal,j%2?sun:lime,pigments[(j%3+4*i)%pigments.length],i%2?brick:green][z]
    g.fill(d);g.translate(0,.134);g.scale(.728,.82)
   }
   g.restore()
  }
 }
 circle(0,0,47,gold);circle(0,0,36,wine)
 for(let i=0;i<8;i++){g.rotate(PI*.25);dot(28,0,8,lime)}
 dot(0,0,17,'#347573')
 g.globalAlpha=.267
 for(let i=0;i<26634;i++){
  g.fillStyle=i%3?lime:seal
  g.fillRect(1024*R()-512,1024*R()-512,1+R()*6,.4+2.64*R())
 }
 g.lineWidth=1.23;g.strokeStyle=seal;g.globalAlpha=.38
 for(let j=0;j<216;j++){
  let x=(R()-.5)*1024,y=(R()-.5)*1024
  g.beginPath();g.moveTo(x,y)
  let a=TAU*R(),n=3+19*R()
  for(let k=0;k<n;k++){
   x+=7*cos(a);y+=7*sin(a);a+=(R()-.5)*1.971;g.lineTo(x,y)
  }
  g.stroke()
 }
 coffer=texture(g.canvas,true,6)
 return coffer
}
function paintedCavern({t,scene,light}){
 const f=t.forks[1],start=f.s+.513*f.ds,end=f.s+.711*f.ds
 let vs=[],rgb=[],uv=[],ix=[],N=64,M=28
 for(let j=0;j<=N;j++){
  let u=j/N,s=mix(start,end,u),a=t.sample(s,0,0,{},f.id)
  for(let i=0;i<=M;i++){
   let v=i/M,angle=PI*clamp((i-5)/(M-10))
   let off=cos(angle)*(a.width+.573)
   let h=6.276+sin(angle)*5.537+Math.min(0,i-5,M-5-i)*1.004
   let p=t.sample(s,off,h,{},f.id)
   let gain=(.739+.223*sin(angle))*(.794+.236*(.5+.5*cos(u*TAU*3)))
   vs.push(p.x,p.y,p.z);rgb.push(gain*1.121,gain*.972,gain*.953)
   uv.push(v*2.608+.196,u*4)
   let index=j*(M+1)+i
   if(i<M&&j<N)ix.push(index,index+1,index+M+1,index+1,index+M+2,index+M+1)
  }
 }
 let wall=basic('#fff',{map:roundel(),vertexColors:true,side:T.DoubleSide})
 let o=mesh(scene,geom(vs,ix,uv,rgb),wall)
 o.userData.space='窟顶藻井'
}
export function sandTemples({t,at,pack,light,scene,clear,terrain}){
 if(t.id!==2)return
 const painting=pack.asset(new T.PlaneGeometry(24.12,8.036),basic('#fff',{map:texture(imgs.mural,false,8),side:T.DoubleSide}))
 let R=rng(67411)
 function arcade(s,k=1,i=0,scale=1,route=0,extra=0){
  let a=t.sample(s,0,0,{},route),width=k<0?a.left:a.rightEdge
  let dx=width+13.62*scale+extra
  let p=t.sample(s,k*dx,0,{},route),yaw=-p.heading-k*PI*.5
  p.y=a.y+.717
  if(!clear.rim(p,scale*10.821))return
  const local=(x,y,z)=>({x:p.x+cos(yaw)*x*scale+sin(yaw)*z*scale,y:p.y+y*scale,z:p.z-sin(yaw)*x*scale+cos(yaw)*z*scale})
  at('stoneNiche'+i,p,yaw,scale)
  if(i===3)at(painting,local(0,5.388,4.171),yaw,scale)
  if(i===2&&route===0&&Math.abs(a.curve)<.00783)at('galleryStairs',local(-.57,1.006,7.387),yaw,scale)
 }
 // Concealed in the shadow of the first bend, followed by the open dunes.
 for(let q of [[98,-1,1,.839],[123,-1,2,.832],[147,-1,0,.788],[169,-1,1,.691],[197,-1,2,.93,0,8],[219,-1,0,.856,0,12]]){
  arcade(...q)
 }
 for(let q of [
  [1277,1,0,.74],[1298,1,1,.818],[1324,1,2,.88],[1357,1,0,.971],
  [1442,1,1,.757],[1469,1,0,.893],[1501,1,2,.938],[1533,1,1,1.082],[1566,1,2,1.043],
  [1598,1,0,1.027],[1629,1,2,1.01],[1672,1,1,.832,0,10],
  [1520,-1,1,.777,2,7],[1543,-1,2,.796,2,8],[1566,-1,0,.787,2,6],
  [1704,-1,1,.896,2,4],[1740,-1,2,1.194,2,18]
 ])arcade(...q)
 // The long facade changes elevation around the loop. The nine-storey
 // front first appears across the outside of the tightening right turn.
 for(let q of [
  [3902,1,0,.961],[3937,1,2,.914],[3966,1,1,.89],[3998,1,0,1.072],
  [4031,1,2,1.048],[4063,1,1,1.034],[4093,1,0,.912],[4122,1,2,1.054,0,3],
  [4158,1,1,.937,0,10],[4191,1,0,1.092,0,17],
  [4184,-1,1,.947,0,9],[4214,-1,2,1.029,0,3],[4245,-1,0,1.042],[4282,-1,3,1.357,0,1.733],
  [4316,-1,1,.833,0,6],[4348,-1,2,1.078,0,15],[4442,-1,0,1.015,0,11],
  [4469,-1,1,.883,0,5],[4500,-1,2,1.117],[4531,-1,1,1.038],[4557,-1,2,.914,0,1],[4576,-1,0,.81,0,7]
 ])arcade(...q)
 for(let [s,k,dx,scale] of [[4402,-1,47.928,1.142]]){
  let p=t.sample(s,k*dx)
  p.y=t.sample(s).y+.631
  at('nineEaves',p,-p.heading-k*PI*.5-.734,scale)
 }
 for(let [from,to,k,lane=0] of [[17,211,-1],[1094,1726,1],[1442,1744,-1,2],[3841,4215,1],[4117,4688,-1],[5362,5580,1],[5649,5957,-1,4],[7525,7750,-1]]){
  for(let s=from;s<=to;s+=21+R()*17){
   let p=t.sample(s,k*(53+R()*24),0,{},lane)
   let high=1.138+.822*R(),a=t.sample(s,0,0,{},lane)
   p.y=Math.min(a.y+1.546,terrain.at(p.x,p.z)+.614)
   if(!clear.rim(p,31.123))continue
   const tag=R()<.67?'dugRidge':'westCliff',yaw=-p.heading-k*PI*.462+R()*.34,scale=.841+R()*.753
   if(s<220){
    // Leave a window to the morning sun from the opposite road.
    const h=.846+.162*sin(s*.087+.115)
    at(tag,p,yaw,scale,h*high,1.096)
    at('spire'+Math.floor(s%4),p,yaw+.231,scale*19.539,high*h*(tag==='dugRidge'?51.22:33.71),13.01)
   }else at(tag,p,yaw,scale,high,1.11)
  }
 }
 for(let [s,k,dx,scale,h] of [
  [1616,-1,12.286,.868,.961],[1629,-1,12.521,1.34,1.572],[1653,-1,12.713,1.276,1.245],
  [1667,-1,14.564,.864,.783],[1618,1,12.43,.718,.754],[1640,1,11.89,.718,.852],[1651,1,12.531,.696,.674]
 ]){
  let p=t.sample(s,k*dx,0,{},2),depth=k>0?.415:.846
  p.y=t.sample(s,0,0,{},2).y-1.457
  if(!clear.rim(p,5.867,2))continue
  at('westCliff',p,-p.heading-k*PI*.5,scale,h,depth)
 }
 paintedCavern({t,scene,light})
}
