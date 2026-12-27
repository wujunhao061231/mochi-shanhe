import * as T from 'three'
import {PI,TAU,basic} from '../util.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {clamp,smooth,mix,rng} from '../data.js'
import {beam,chain,relief,jewel,carved,ovalArc} from './toolkit.js'
import {buildPart,articulate} from './movingPart.js'
import {pond} from './lotus.js'
import {songPaint,tileLayer,post} from './royalTile.js'
import {story,balcony,lintel} from '../gates.js'
import {piece} from './fabrication.js'
const {rim,gold,sun,wood,red,teal,mint,roof,blue,ink,rock,stone,stoneLip,paper,lantern,ebony}=songPaint
const {sin,cos,max,min,abs,pow,sqrt}=Math
const both=[-1,1]

export function hexRoof(b,y,r,h,n=6,eave=teal,gilt=rim){
 const apex=[0,y+h,0],up=(th,u,w)=>[cos(th)*u,w,sin(th)*u]
 for(let i=0;i<n;i++){
  let a=i*TAU/n,step=TAU/n
  const pt=(u,f,bias=0)=>{
   let t=1-f,alpha=(u-.5)*2
   return [r*t*mix(cos(a),cos(a+step),u),y+h*(.39*f+.61*f*f)+h*.251*t*t*alpha*alpha+bias,r*t*mix(sin(a),sin(a+step),u)]
  }
  relief(b,pt,17,9,eave,skin.tile,(u,f)=>.873+.261*cos(a+.114)+.19*f)
  for(let v of [-.283,-.117,.024]){
   chain(b,Array.from({length:20},(_,j)=>pt(j/19,0,v)),v===-.117?gilt:v<0?wood:eave,v===-.117?.045:.092,6)
  }
  chain(b,Array.from({length:12},(_,j)=>pt(0,j/11,.094)),wood,.147,6)
  chain(b,Array.from({length:12},(_,j)=>pt(0,j/11,.212)),gilt,.036,6)
  for(let j=0;j<14;j++)beam(b,pt(j/14,0,-.361),pt(j/14,.45,-.907),.081,ebony,.116,4,skin.wood)
  let p=pt(0,0,-.374)
  beam(b,p,[p[0],p[1]-.793,p[2]],.021,gilt,.023)
  b.pole(p[0],p[2],p[1]-1.167,.431,.157,gilt,.088,7)
 }
 b.pole(0,0,y+h-.07,.387,r*.11,eave,r*.061,10)
 jewel(b,0,y+h+.623,0,.392,.428,.392,gilt,9,5)
 b.pole(0,0,y+h+.817,.621,.221,teal,.007,7)
}
// Small open pavilions. Rays connect the hexagonal eaves to a ceiling
// rose and the floor is held above the pool on stone-tipped piles.
export function kiosk(b,full=false){
 const n=6,r=4.316
 const pt=(a,y,r1=r)=>[cos(a)*r1,y,sin(a)*r1]
 for(let i=0;i<n;i++){
  let a=i*TAU/n,d=a+TAU/n,[x,y,z]=pt(a,0)
  b.pole(x,z,-17,16.857,.461,rock,.384,8,skin.wall)
  b.pole(x,z,-.947,.316,.559,stoneLip,.484,8)
  post(b,x,z,0,6.196,.237,red,1)
  beam(b,pt(a,-.536,4.831),pt(d,-.536,4.831),.278,wood,.273,7)
  beam(b,pt(a,-.178,4.866),pt(d,-.178,4.866),.206,teal,.201,7)
  for(let h of [0,6.505]){
   b.quad([0,h,0],pt(a,h,4.884),pt(d,h,4.884),[0,h,0],h?ebony:stone,.931,h?skin.wood:skin.wall)
  }
  if(i!==2&&i!==5){
   for(let h of [.348,.889])beam(b,pt(a,h),pt(d,h),.071,h>.7?rim:wood,.074,5)
   for(let j=1;j<7;j++){
    let x=mix(cos(a),cos(d),j/7)*r,z=mix(sin(a),sin(d),j/7)*r
    b.pole(x,z,0,.86,.056,red,.059,5)
   }
  }
  for(let [h,t,c] of [[5.731,.174,wood],[5.941,.153,rim],[6.331,.297,teal]])beam(b,pt(a,h,4.521),pt(d,h,4.521),t,c,t,6)
  beam(b,pt(a,6.384),[0,6.384,0],.162,red,.134,6)
  for(let k of both)beam(b,pt(a,4.343),pt(a+k*.296,5.937,3.834),.119,wood,.094,6)
  b.lantern(...pt(a,4.667,4.739),lantern,1.274)
 }
 hexRoof(b,6.601,6.352,3.627,6,full?roof:teal)
 if(full){
  b.pole(0,0,8.357,2.687,2.314,red,2.019,6,skin.lattice)
  hexRoof(b,10.041,5.176,3.631,6,teal)
 }
}

function islet(b,variant=0){
 const R=rng(180656+variant),N=33
 const x=5.52+R(),z=3.271+R(),shape=[]
 for(let j=0;j<=N;j++){
  let a=j*TAU/N
  let d=1+.111*sin(3*a+1.02*variant)+.08*sin(7*a+.132)+.05*sin(11*a-variant)
  shape.push([x*d*cos(a),z*d*sin(a)])
 }
 let profile=[[-7,.913],[-1.17,1.016],[-.452,1.034],[-.341,1.073],[-.13,1.067],[0,.926],[.04,.696],[.092,0]]
 let p=(n,j)=>{
  let [y,f]=profile[j]
  return [f*shape[n][0],y+f*.083*sin(n*TAU*3/N),f*shape[n][1]]
 }
 for(let i=1;i<profile.length;i++)for(let j=0;j<N;j++){
  b.quad(p(j,i),p(j+1,i),p(j+1,i-1),p(j,i-1),i>5?'#646443':i===4?stoneLip:i===3?teal:i<2?rock:stone,.852+.21*R(),i>5?skin.rock:skin.wall)
 }
 for(let n=0;n<107;n++){
  let a=TAU*R(),i=Math.floor(R()*N),f=.976+.044*R()
  let x=shape[i][0]*f,z=shape[i][1]*f
  let high=.173+R()*.422
  for(let j=-1;j<2;j++){
   let t=a+j*.63,rx=cos(t)*.22,rz=sin(t)*.22
   b.quad([x-rz*.16,-.271,z+rx*.16],[x+rx,high,z+rz],[x+rx,high,z+rz],[x+rz*.16,-.279,z-rx*.16],n%2?'#8b803d':'#74844a',.812+R()*.421)
  }
 }
}
// A short open walk can change direction freely between kiosks.
export function waterWalk(o,name,chainPoints,roofed=false){
 const pts=chainPoints.map(([s,x,h])=>({...o.t.sample(s,x),y:h}))
 piece(o,name,b=>{
  const rows=[]
  for(let j=1;j<pts.length;j++){
   let a=pts[j-1],d=pts[j],dx=d.x-a.x,dz=d.z-a.z,length=Math.hypot(dx,dz)
   let N=Math.ceil(length/(roofed?4.85:3.121))
   for(let i=0;i<=N;i++){
    if(i===0&&j>1)continue
    rows.push({x:mix(a.x,d.x,i/N),z:mix(a.z,d.z,i/N),y:mix(a.y,d.y,i/N),joint:i===N})
   }
  }
  for(let i=0;i<rows.length;i++){
   const n=rows[i],a=rows[max(i-1,0)],d=rows[min(i+1,rows.length-1)]
   let dx=d.x-a.x,dz=d.z-a.z,len=Math.hypot(dx,dz)
   const point=n.at=(u,y)=>[n.x+u*dz/len,n.y+y,n.z-u*dx/len]
   for(let k of both){
    let [x,y,z]=point(k*1.678,0)
    b.pole(x,z,-5.791,y+5.831,.214,rock,.151,7)
    b.pole(x,z,y-.126,roofed?5.167:1.536,.128,red,.116,7)
    b.pole(x,z,y+1.319,.099,.16,rim,.153,6)
    if(roofed){
     beam(b,point(k*1.683,3.573),point(k*.553,4.966),.069,wood,.092,5)
     if(i%2===0)b.lantern(...point(k*1.99,3.524),lantern,.816)
    }
    if(i===0)continue
    for(let [u,v,r,c] of [[1.693,-.376,.212,wood],[1.684,.469,.066,red],[1.68,1.187,.092,rim]]){
     beam(b,a.at(u*k,v),point(u*k,v),r,c,r,5,skin.wood)
    }
    if(roofed){
     beam(b,a.at(k*1.681,4.642),point(k*1.681,4.642),.173,teal,.173,5,skin.wood)
     beam(b,a.at(k*2.367,5.116),point(k*2.367,5.116),.092,rim,.113,6)
     for(let q=0;q<4;q++){
      const at=(base,v)=>base(k*2.368*(1-v),5.16+1.314*(.561*v+.439*v*v))
      b.quad(at(a.at,q/4),at(a.at,(q+1)/4),at(point,(q+1)/4),at(point,q/4),teal,.877+q*.057,skin.tile)
     }
    }
   }
   if(i===0)continue
   b.quad(a.at(-1.893,0),a.at(1.893,0),point(1.893,0),point(-1.893,0),stone,1,skin.wood)
   if(roofed)beam(b,a.at(0,6.527),point(0,6.527),.107,roof,.127,6)
   for(let h of [-.457,-.148])beam(b,point(-2.079,h),point(2.067,h),.13,red,.143,6)
  }
 })
}

// The two hexagonal rooms are joined by an upper gallery. Its bottom
// stays completely open across the pool. Silk hangs from the six rafters.
function lotusGallery(o,p){
 const x=20.47
 const bower=buildPart(o,'splitLotus',b=>{
  for(let k of both){
   const X=k*x
   b.pole(X,0,-14,13.832,7.678,rock,7.318,8,skin.brick)
   b.pole(X,0,-.66,.641,7.532,stoneLip,7.727,9)
   for(let a=0;a<8;a++){
    let th=TAU*a/8,t=th+TAU/8
    let pt=(a,h,r=7.619)=>[X+r*cos(a),h,r*sin(a)]
    b.quad(pt(th,0),pt(t,0),[X,0,0],[X,0,0],stone)
    let [u,,v]=pt(th,0,5.916)
    post(b,u,v,0,10.346,.319,red,1)
    for(let h of [0,1.07,9.331,10.151]){
     const r=h>3?.311:.123
     beam(b,pt(th,h,h>3?6.117:6.885),pt(t,h,h>3?6.117:6.885),r,h===1.07?rim:h===9.331?teal:wood,r,6)
    }
    b.lantern(...pt(th,7.947,6.13),lantern,1.327)
   }
   for(let j of both){
    let z=2.774*j
    b.pole(k*14.179,z,.061,10.227,.385,wood,.326,8)
    beam(b,[k*14.179,5.516,z],[k*10.756,9.421,z],.247,red,.184,6)
    carved(b,[[k*13.861,5.881,z,.114],[k*12.971,8.526,z,.336],[k*11.324,8.971,z,.254],[k*8.576,9.223,z,.047]],teal)
   }
  }
  // The floor slab is built over crossed joists.
  b.clad(skin.wood,0,10.112,0,38.773,.337,7.226,wood)
  for(let k of both){
   b.clad(skin.wood,0,9.212,k*2.887,39.114,.883,.516,red)
   b.clad(skin.lintel,0,9.411,k*3.137,39.34,.641,.213,teal)
   b.prism(0,9.337,k*3.139,39.38,.079,.226,rim)
   balcony(b,songPaint,0,10.316,k*3.219,37.662)
   b.clad(skin.wood,0,14.928,k*3.129,39.169,.433,.447,blue)
   for(let j=-4;j<=4;j++){
    post(b,j*4.256,k*2.923,10.301,14.992,.176,wood,1)
    if(j!==4){
     b.lantern(j*4.256+2.128,13.981,k*3.191,j%2?lantern:'#ffb258',1.121)
    }
   }
  }
  for(let i=-12;i<=12;i++)b.prism(i*1.59,9.841,0,.266,.297,7.427,ebony)
  for(let j=-1;j<=1;j++)b.lantern(j*5.217,8.597,1.181,lantern,j===0?2.213:1.53)
  tileLayer(b,0,15.273,0,39.974,10.963,3.667,teal,.772,true)
 })
 o.at(bower,p,-p.heading)
 const upper=buildPart(o,'upperLotus',b=>{
  for(let j=0;j<8;j++){
   let a=j*TAU/8,t=a+TAU/8
   const point=(r,h,t)=>[r*cos(t),h,r*sin(t)]
   b.quad(point(8,10.264,a),point(8,10.264,t),[0,10.264,0],[0,10.264,0],stone,.931)
   beam(b,point(8,10.101,a),point(8,10.101,t),.263,teal,.282,7)
   let [x,y,z]=point(5.913,10.393,a)
   post(b,x,z,10.319,16.233,.236,red,1)
   b.quad(point(5.917,11.038,a),point(5.917,15.964,a),point(5.917,15.964,t),point(5.917,11.038,t),j%3?paper:wood,1.043,skin.lattice)
   for(let h of [10.724,11.444,14.983,15.824])beam(b,point(5.96,h,a),point(5.96,h,t),.186,wood,.161,6)
  }
  hexRoof(b,16.344,8.956,6.848,8,teal)
  hexRoof(b,17.911,8.122,7.281,8,blue,rim)
 })
 for(let k of both){
  o.at(upper,local(p,x*k,0,0),-p.heading)
  for(let j=-2;j<=2;j++){
   const q=local(p,k*(x-4.6),.024,j*1.411)
   o.at('resident'+((j+4)%5),q,-p.heading-k*1.265,.965)
  }
 }
 for(let i=-2;i<=2;i++)o.at('resident'+(i+2),local(p,i*3.731+.649,10.42,1.315),-p.heading+.297*i)
 o.t.shelters.push({s:7897,back:4.968,front:4.968,h:6.284})
}
function terraces(o){
 const R=rng(96571)
 const gazebo=[buildPart(o,'poolLotus',b=>kiosk(b)),buildPart(o,'greatLotus',b=>kiosk(b,true))]
 const island=[0,1,2].map(i=>buildPart(o,'songIslet'+i,b=>islet(b,i)))
 const recess=buildPart(o,'paintedHall',b=>{
  b.clad(skin.brick,0,-16,0,31.444,16.017,16.628,rock)
  b.clad(skin.wall,0,-.669,0,32.322,.492,17.843,stoneLip)
  b.prism(0,-.191,0,32.179,.291,17.976,stone)
  story(b,songPaint,0,.058,-1.485,26.94,11.671,6.968,'dusk')
  for(let k of both){
   balcony(b,songPaint,0,.117,k*8.774,31.872)
   b.lantern(k*14.833,4.718,6.047,lantern,1.96)
   post(b,k*14.833,6.227,.173,6.818,.236,red,1)
  }
  tileLayer(b,0,6.728,0,33.714,17.976,5.657,roof,.714,false)
 },o.wood,365)
 const stand=(s,x,y,key)=>{
  const p=o.t.sample(s,x)
  p.y=y
  o.at(key,p,-p.heading-PI*.5*Math.sign(x))
 }
 for(let [a,z,k,seq] of [
  [7661,7766,1,[2,0,1,1]],[7752,7860,-1,[1,2,1,0,1]],
  [7851,7998,1,[2,1,0,2,1,0,1]],[7950,8080,-1,[0,1,1,2,1,0]],
  [8012,8133,1,[1,0,1,2,1,1]],[8110,8202,-1,[2,1,2,1]]
 ]){
  for(let j=0;j<seq.length;j++){
   let s=mix(a,z,j/max(1,seq.length-1)),x=k*(66+R()*27)
   let p=o.t.sample(s,x),which=seq[j]
   if(!o.clear.rim(p,which===2?21:11))continue
   p.y=2.118+R()*1.433
   if(which===2)o.at(recess,p,-p.heading-k*PI*.5,1,1.271,1)
   else if(which===1){
    let y=o.terrain.at(p.x,p.z)
    if(y< -1.737)continue
    p.y=y-.153
    const size=1.17+R()*.493
    o.at(R()>.43?'tree_lotusWillow':'tree_plum',p,R()*TAU,size,size*1.317,size)
   }else o.at(gazebo[1],p,-p.heading,1.211)
  }
 }
 const walk=[
  [[7721,-30,2.47],[7754,-42,1.391],[7801,-38,1.391],[7843,-29,1.391],[7871,-39,1.391],[7897,-30,1.391]],
  [[7819,26,.43],[7847,36,.43],[7872,31,.43],[7897,32,.43],[7926,39,.43],[7952,31,.43],[7992,35,.43]],
  [[7901,-35,1.61],[7935,-40,1.61],[7974,-43,1.61],[8014,-58,1.61]],
  [[8051,-39,2.193],[8078,-31,2.193],[8107,-39,3.113],[8136,-31,4.661]]
 ]
 for(let [i,points] of walk.entries()){
  waterWalk(o,'waterWalk'+i,points,i%2===0)
  for(let j=0;j<points.length;j++){
   let [s,x,y]=points[j]
   if(j%2===1||i===3&&j===2)stand(s,x,y+.024,gazebo[+(j===3||i===2)])
   if(i%2!==0)continue
   if(j%2===0)continue
   const p=o.t.sample(s,x)
   p.y=y+.061
   o.at('resident'+(R()<.5?2:3),p,-p.heading-Math.sign(x)*PI*.43,.991)
  }
 }
 let stands=[[7716,-19,1],[7738,-24,0],[7753,-23,1],[7816,22,0],[7827,-21,1],[7833,21.232,0],[7849,-22.581,0],[7857,21,1],[7868,-20.413,1],[7876,22,0],[7882,-23.3,0],[7917,20,1],[7921,-24,0],[7937,19,0],[7942,-22,0],[7955,24,1],[7963,-32,0],[7979,18,1],[7991,21,0],[8071,19.491,1],[8089,-19.936,1],[8092,19,0],[8111,21,1],[8118,-22,0],[8143,32,1]]
 for(let [i,[s,x,type]] of stands.entries()){
  const p=o.t.sample(s,x),yaw=R()*TAU
  p.y=-.474+.396*R()
  let sc=R()*.418+.724
  o.at(island[i%3],p,-p.heading+PI*.5+.412*(R()-.5),sc,1,sc)
  let h=.815+R()*.511
  o.at(type?'tree_plum':'tree_lotusWillow',p,yaw,h,h*(1.052+.224*R()),h)
 }
 for(let k of both){
  for(let [a,z,x] of [[7806,7881,15.917],[7910,7977,15.819],[7902,7971,31.611],[8067,8126,14.855],[7701,7747,26.89]]){
   pond(o.at,o.t,o.terrain,o.clear,a,z,k*x,0,1.721)
  }
 }
}
export function springCourt(o){
 lotusGallery(o,o.t.sample(7897))
 terraces(o)
}
