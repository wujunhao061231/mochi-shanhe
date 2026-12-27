import {pier} from './vaultBase.js'
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {beam,chain,jewel} from '../world/toolkit.js'
import {piece} from '../world/fabrication.js'
import {chimes} from './echoBells.js'
import {rng,mix} from '../data.js'
import {pattern,ember,roofClay} from './ceramic.js'
const {cos,sin,sqrt,max,min,pow,hypot,abs}=Math
const slate='#374865',tile='#526987',pale='#bdc9bf',ink='#173c61',pearl='#f4f6df',brass='#d69d54',shadow='#1e2431',stone='#736e74',cord='#bf945e',timber='#572c27',clay='#88402c'
const rocks=['#60748c','#647997','#727f92','#67788a','#536380','#85939e']
function spans(b,o,row,i){
 const {t}=o,beamCount=i===2?60:48
 const timbered=i===0,azulejo=i===1,span=row.half,rise=row.rise,mid=row.above,p=t.sample(mid)
 // 里程沿弧线取样，拱顶也跟着桥面缓转。两侧腹拱按同一纵向截面搭接。
 const R=rng(19115+i)
 const at=(u,a,h,dy=0)=>{
  let p=t.sample(mid+u*span),x=a*p.width
  return [p.x+p.right*x,p.y+p.bank*x+h+dy,p.z+p.sin*x]
 }
 const point=(u,v=0,a=1,dh=0)=>{
  let base=sqrt(max(0,1-u*u))
  let h=-rise-2.91+(rise+v)*base
  return at(u,a,h,dh)
 }
 const skew=val=>sin(val*PI*.5)
 const pane=(P,v,s,j,r,c,hue=1,tex=0,tx=1,ty=1)=>{
  b.quad(P(v,j),P(s,j),P(s,r),P(v,r),c,hue,tex,[0,0,tx,0,tx,ty,0,ty])
 }
 function stripe(u,v,a,b0,b1,c,d=0,s=1,n=1){
  const P=(q,h)=>at(q,a,h)
  pane(P,u,v,b0,b1,c,s,d,n)
 }
 const outer=timbered?.886:.962
 for(let i0=0;i0<beamCount;i0++){
  const u=i0*2/beamCount-1,v=u+2/beamCount
  // Bridge floor and exposed ledger.
  const facing=(a,h)=>at(a,h,-1.122)
  pane(facing,u,v,-1.009,1.009,timbered?timber:stone,.71,timbered?skin.wood:skin.brick,1,5)
  for(let k of [-1,1]){
   stripe(u,v,k*1.009,-1.419,-.071,timbered?clay:slate,skin.brick)
   stripe(u,v,k*1.015,-.713,-.275,azulejo?pearl:brass,azulejo?pattern:skin.lintel,1.053)
   beam(b,at(u,k*1.014,-1.279),at(v,k*1.014,-1.279),.168,ink,.168,5)
   if(!timbered){
    const upper=(q,h)=>h?at(q,k*.943,-1.109):point(q,0,k*.943)
    const front=upper(u,0),back=upper(v,0),top=upper(v,1),corner=upper(u,1)
    b.quad(front,back,top,corner,azulejo?'#91a6b3':'#909da8',1.019+.082*R(),skin.brick,
     [0,(corner[1]-front[1])*.258,1,(top[1]-back[1])*.258,1,0,0,0])
   }
  }
  const left=skew(u),right=skew(v)
  if(!timbered){
   pane((a,x)=>point(a,0,x),left,right,-.959,.959,i0%2?slate:tile,.808+.16*R(),skin.brick,1.62,5.01)
   for(let k of [-1,1]){
    let a=left+.014*(right-left),c=right-.014*(right-left)
    let h=2.279+.421*cos(17*u)*.111
    const pos=(q,dy)=>point(q,.27,k*.979,dy)
    pane(pos,a,c,-.332,h-.233,rocks[i0%6],1.244-.214*R(),skin.rock)
    pane((q,v)=>point(q,.27,k*v,-.343),a,c,.816,.979,slate,.907,skin.rock,1,.64)
    pane((q,h)=>point(q,.27,k*.988,h),a,c,h-.612,h-.276,pearl,1.096,azulejo?pattern:skin.lintel)
    beam(b,pos(left,h-.121),pos(right,h-.121),.136,brass,.136,5,ember)
    beam(b,pos(left,-.312),pos(right,-.312),.072,pearl,.072,4,ember)
   }
  }
 }
 if(timbered){
  for(let a of [-.873,-.648,-.32,0,.32,.648,.873]){
   const web=Array.from({length:25},(_,k)=>point(skew(k/12-1),0,a))
   chain(b,web,clay,.538,8,skin.wood)
   chain(b,web.map(p=>[p[0],p[1]+.864,p[2]]),timber,.411,6,skin.wood)
   for(let i=0;i<16;i++){
    let u=skew(i/8-1),v=skew((i+1)/8-1)
    let L=at(u,a,-1.17),K=point(u,.51,a)
    beam(b,K,L,.244,clay,.211,7,skin.wood)
    if(i===0||i===15)continue
    beam(b,L,point(v,.497,a),.196,timber,.17,6,skin.wood)
    if(abs(a)<.43)continue
    beam(b,K,at(v,a,-1.237),.174,cord,.138,6,skin.wood)
    for(let q of [.723,1.299])b.pole(K[0],K[2],K[1]+q,.117,.306,brass,.303,8)
   }
  }
  for(let m=1;m<16;m++){
   let u=skew(m/8-1)
   beam(b,point(u,0,-1.041),point(u,0,1.041),.397,timber,.377,6,skin.wood)
   beam(b,at(u,-1.086,-1.283),at(u,1.086,-1.283),.352,clay,.331,8,skin.wood)
   if(m===8||m%2)continue
   for(let k of [-1,1]){
    const p=point(u,-.216,k*1.071)
    jewel(b,...p,.453,.628,.424,brass,7,5)
    beam(b,p,[p[0],p[1]-2.182,p[2]],.069,cord,.066,5)
   }
  }
 }
 // Azure rosettes on the two spandrels of each glazed arch.
 if(!timbered)for(let side of [-1,1])for(let dir of [-1,1]){
  for(let q of [.642,.798,.916]){
   let radius=(q<.7?1.34:q<.9?2.001:2.82)*(azulejo?.762:1)
   let u=dir*q,x=-.86+point(u,0,side)[1]-at(u,side,0)[1]
   const midY=mix(-1.131,x+2.448,.53),a=side*.949
   const pt=(r,theta,g=.002)=>at(u+r*radius*cos(theta)/span,a+g*side,midY+r*radius*sin(theta))
   for(let n=0;n<28;n++){
    const h=n*PI/14,k=(n+1)*PI/14,d=(n+.5)*PI/14
    b.quad(pt(1.046,h),pt(1.046,k),pt(.891,k),pt(.891,h),pearl,.978,skin.rock)
    b.quad(pt(.899,h),pt(.899,k),pt(.01,k),pt(.01,h),ink)
    const col=azulejo?pearl:brass
    b.quad(pt(.161,d,.003),pt(.441,h,.004),pt(.719+.116*cos(7*d),d,.004),pt(.527,k,.004),n%2?col:tile,1.272)
    beam(b,pt(.887,h),pt(.887,k),.064,brass,.064,4)
   }
  }
 }
 for(let k of [-1,1])pier(o,mid+k*(span+1.811),timbered?1:0)
}
export function chimeSpans(o){
 for(let [i,row] of chimes.entries()){
  piece(o,'ci_ceramicBridge'+i,b=>spans(b,o,row,i),o.model.ci_fireHead.mat)
 }
}
