import {inks} from '../washField.js'
import {CARS} from '../data.js'
import {PI,TAU} from '../util.js'
import {curve,WASH,DRY,TRACE,STOP,LIGHT,WINDOW} from './quill.js'
import {lights,signature} from './bones.js'

// Coordinates of the physical axles, before the outer length correction.
export function axles(b,shift=0){
 const a=CARS[b.id],offset=a.wheelbase*2.335/(2*a.length)
 return [shift-offset,shift+offset]
}
// Bent fibre around a tyre. Optional on an open wheel design.
export function brow(b,z,r,ink,tip,o={}){
 let {x=.874,height=.129,width=.184,reach=.179,drop=.233,lean=.0,rear=.0,from=-.15,to=1.15}=o
 let path=(u,v)=>{
  let a=PI*(from+(to-from)*u)
  let f=Math.max(0,Math.sin(PI*u))**.62,cut=1-v*v
  let y=r+(r+height)*Math.sin(a)
  return [x+width*v*(.34+.66*f)+.08*f+.071*lean*Math.cos(a),y+(.04*cut-.079*v*v)*f+rear*(u-.5),z-(r+reach)*Math.cos(a)-lean*.131*v]
 }
 b.add(b.lod?12:27,b.lod?4:10,(u,v)=>path(u,2*v-1),ink,{shade:tip,...o})
 if(o.turnIn){
  // Turn the innermost fibre of a hollow arch down into its own return.
  // Width shrinks at the pointed ends so it never thickens the silhouette.
  const dark=inks[b.id][0]
  const at=(u,v)=>{
   const [a,h,t]=path(u,-.964)
   const f=Math.sin(PI*u),l=(o.turnIn===true?.211:o.turnIn)
   return [a-v*l*(.219+.781*f),h-v*(.061+.219*f)-.03*Math.sin(PI*v),t-.059*v*Math.cos(PI*u)]
  }
  b.add(b.lod?14:32,b.lod?3:7,at,ink,{shade:dark,...o})
  if(!b.lod)b.line(Array.from({length:23},(_,i)=>[...at(i/22,.095),.0046*Math.sin(i/22*PI)+.0002]),tip,.003,{...o,n:29,m:3})
 }
 if(!b.lod||o.rim)b.add(b.lod?11:26,b.lod?2:5,(u,v)=>{
  let [x,y,d]=path(u,1.002)
  return [x+.019*Math.sin(v*PI),y-drop*v*Math.sin(u*PI)**.64,d+.061*v*Math.cos(u*PI)]
 },tip,{mode:DRY,shade:ink,...o})
 if(o.rim&&!b.lod)b.line(Array.from({length:15},(_,j)=>{
  let [x,y,d]=path(j/14,.749)
  return [x,y+.015,d,.014*Math.sin(PI*j/14)**.551]
 }),o.rim,.012,{...o,n:24,m:4,mode:TRACE})
}
export function finish(b,front,rear,o={}){
 const {radius=.376,shift=0,s=.259,plate=.377,tail=2.291,flare=1,fc='#fff6cd',rc='#ff4633',ports}=o
 const [x,y,z]=rear[Math.floor(rear.length*.54)],a=ports||[Math.min(x,.699),Math.max(.244,plate-.107),tail-.071]
 signature(b,plate,tail,s)
 lights(b,front,rear,fc,rc)
 return {lamps:[x,y,z],exhausts:a[0]?[[a[0],a[1],a[2]],[-a[0],a[1],a[2]]]:[a],radius,shift}
}
export function circle(x=.5,y=.5,r=.5,h=r,n=34,turn=0){
 return Array.from({length:n},(_,j)=>{
  let a=turn+TAU*j/n
  return [x+r*Math.cos(a),y+h*Math.sin(a)]
 })
}
// A coloured paper ring in the plane of two vectors. Different heights
// of the two ends are useful for folded ellipses and sloping bodies.
export function collar(b,origin,A,B,thickness,c,o={}){
 let {from=0,to=TAU,arc=false}=o
 b.add(o.n||(b.lod?20:49),b.lod?3:5,(u,v)=>{
  let a=from+(to-from)*u,k=arc?Math.sin(PI*u)**.583:1
  let f=1+(v*2-1)*thickness*k
  return origin.map((x,j)=>x+f*(A[j]*Math.cos(a)+B[j]*Math.sin(a)))
 },c,o)
}
// Shell with an open mouth and a painted inside. Bands and stems share
// the same moving pivot as the body of the vessel.
export function pipe(b,from,to,r,R,c,shade,o={}){
 const {n=b.lod?9:19,inner=.721,lip=shade}=o
 let [dx,dy,dz]=to.map((a,j)=>a-from[j])
 const h=Math.hypot(dy,dz),d=Math.hypot(dx,h)
 const p=(u,v,size=1)=>{
  let a=v*TAU,s=Math.sin(a),k=Math.cos(a)
  let w=size*(r+u*(R-r)),g=h||1
  return [from[0]+dx*u+w*k*h/d,from[1]+dy*u+w*(s*dz/g-k*dx*dy/(d*g)),from[2]+dz*u+w*(-s*dy/g-k*dx*dz/(d*g))]
 }
 b.add(b.lod?3:7,n,(u,v)=>p(u,v),c,{shade,...o})
 b.add(2,n,(u,v)=>p(1,v,1-u*(1-inner)),lip,o)
 b.add(3,n,(u,v)=>p(1-u*.73,v,inner),shade,{shade:inks[b.id][0],...o})
 b.add(1,n,(u,v)=>p(.27,v,inner*u),inks[b.id][0],o)
}
export function glass(b,profile,c,o={}){
 b.ridge(profile,c,{mode:WINDOW,n:b.lod?17:37,m:b.lod?12:23,...o})
}
export function seamPath(b,points,col,r=.014,o={}){
 b.line(points.map(([x,y,z,w],j)=>[x,y,z,w??r*Math.sin(PI*(j+.14)/(points.length-.72))**.661]),col,r,o)
}

// Under the body, the suspension and the wheel socket share one axle.
export function links(b,parts){
 const id=b.id,car=CARS[id],sz=car.length/2.335
 const r=parts.radius||.377
 const [soot,ink,tone,pale,rim]=inks[id]
 b.pair(()=>{
  for(let k of [-1,1]){
   const z=(parts.shift||0)+k*car.wheelbase/(2*sz)
   b.line([[.224,r,z,.072],[.529,r,z,.086],[.931,r,z,.038]],ink,.049,{shade:soot})
   b.ribbon([[.296,r*1.49,z-k*.546,.027],[.582,r*1.42,z-k*.369,.048],[.835,r,z,.043]],soot,{axis:'y',shade:tone})
   b.line([[.341,r*.54,z-k*.316,.026],[.572,r*.53,z-k*.289,.025],[.83,r,z,.016]],tone)
  }
 })
}
