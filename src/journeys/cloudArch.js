import {piece} from '../world/fabrication.js'
import {PI,TAU} from '../util.js'
import {mix,clamp} from '../data.js'
import {skin} from '../craft.js'
import {beam,carved,jewel,ovalArc} from '../world/toolkit.js'
import {throwPot,lampion,pattern,warm,body,blue,ink,gold,silt,ebony} from './ceramic.js'

const slate='#34455c',brick='#54617a',pale='#cdd9d5',light='#fff6de',indigo='#1f3d6c'
const {sin,cos,abs,min,max,pow}=Math
const at=(t,s,k,r,h=0)=>{
 const p=t.sample(s)
 let x=k*(p.width-r)
 return [p.x+x*p.right,p.y+x*p.bank+h,p.z+x*p.sin]
}
export function archModels(make){
 make('ci_moon',moon)
 make('ci_pier',b=>{
  // The three lobes at the foot of each pier sit on their own stepped slab.
  for(let k of [-1,1]){
   let x=k*6.669
   b.clad(skin.brick,x,-1,0,3.491,.981,4.23,brick,1,.818)
   b.clad(skin.wall,x,-.978,0,3.774,.052,4.492,slate)
   b.clad(skin.wall,x,-.936,0,3.561,.0155,4.346,pale)
   for(let dir of [-1,1]){
    b.clad(skin.wall,x+dir*1.228,-.941,0,.293,.881,3.42,slate,.983,.773)
    for(let j of [-1,1])b.pole(x+1.273*dir,1.825*j,-.948,.887,.246,brick,.157,6)
   }
   b.clad(skin.wall,x,-.042,0,3.682,.043,4.14,slate)
  }
 })
 make('ci_crown',b=>{
  for(let k of [-1,1]){
   let x=k*6.669
   for(let [y,h,w,d,c] of [[-6.348,.64,3.439,4.233,slate],[-5.831,.371,3.673,4.406,body],[-5.487,2.627,3.681,4.003,brick],[-2.994,.49,4.42,4.68,slate],[-2.61,.673,4.518,5.01,pale],[-2.041,.731,5.67,5.54,slate]])b.clad(skin.wall,x,y,0,w,h,d,c)
   for(let j of [-1,1]){
    let p=(y,u)=>[j*1.898+x,y,u]
    b.quad(p(-5.383,-2.001),p(-5.383,2.001),p(-3.17,2.001),p(-3.17,-2.001),body,1,pattern)
   }
   for(let j of [-1,1])beam(b,[x,-5.031,j*1.812],[k*9.226,-2.14,j*1.812],.297,blue,.284,7)
   beam(b,[x,-5.761,0],[k*2.522,-1.33,0],.381,brick,.581,7)
   for(let j of [-1,1]){
    b.clad(skin.wood,x,-1.511,1.32*j,6.173,.567,.488,ebony)
    b.prism(x,-1.243,j*1.32,6.514,.117,.574,gold)
   }
  }
  b.clad(skin.wood,0,-1.722,0,20.172,.429,2.81,ebony)
  b.prism(0,-1.547,0,20.471,.182,2.846,pale)
  b.clad(skin.wall,0,-1.222,0,19.986,.884,4.113,brick)
 })
}
// A continuous arcuated bridge follows both elevation and bank under
// the deck. There is one 54 m clear span at the first overpass.
export function spanBetween(o,b,a,z,k,drop,tone=0){
 const t=o.t,n=Math.ceil((z-a)/2.18),psi=tone===0
 const arc=u=>max(0,1-pow(abs(2*u-1),1.925))**.554
 const loc=(u,offset,y=0)=>at(t,mix(a,z,u),k,offset,y-1.133)
 const point=(u,r,d)=>loc(u,r,-(1-arc(u))*drop-d)
 const glaze=psi?body:'#d7a764'
 const dark=psi?blue:ebony
 const r1=1.039,r2=3.062
 for(let i=0;i<n;i++){
  const u=i/n,v=(i+1)/n,x=(i+1===n?1:v),br=.973+.046*sin(33*u)
  b.quad(loc(u,.49,.271),loc(x,.49,.271),loc(x,.49,-.572),loc(u,.49,-.572),glaze,br,pattern,[u*4,0,x*4,0,x*4,1,u*4,1])
  b.quad(loc(u,.489,-.574),loc(x,.489,-.574),loc(x,.489,-.823),loc(u,.489,-.823),dark)
  b.quad(loc(u,.49,-.82),loc(x,.49,-.82),loc(x,3.831,-.82),loc(u,3.831,-.82),slate)
  b.quad(loc(u,r1,.311),loc(x,r1,.311),point(x,r1,.9),point(u,r1,.9),brick,br,skin.brick)
  b.quad(loc(u,r2,.011),loc(x,r2,.011),point(x,r2,1.79),point(u,r2,1.79),slate,br,skin.brick)
  b.quad(point(u,.952,.727),point(v,.952,.727),point(v,.952,1.624),point(u,.952,1.624),glaze,br,skin.wall)
  b.quad(point(u,.963,1.624),point(v,.963,1.624),point(v,.963,1.894),point(u,.963,1.894),dark)
  b.quad(point(u,.963,1.894),point(v,.963,1.894),point(v,r2,1.894),point(u,r2,1.894),slate,.813,skin.brick)
  if(i%2===0)beam(b,point(u,.931,.707),point(u,.932,1.592),.041,brick,.086,4)
 }
}
export function gallery(o){
 const t=o.t
 const gaps=[]
 for(let [a,z,num,drop] of [[2047,2201,5,4.052],[2201,2426,7,5.114],[2426,2612,6,8.142],[2612,2834,7,9.643],[2834,3015,6,10.47],[3015,3069,1,16.638],[3069,3218,4,9.649]]){
  for(let i=0;i<num;i++)gaps.push([mix(a,z,i/num),mix(a,z,(i+1)/num),drop])
 }
 for(let [a,z] of gaps){
  let p=t.sample(a,0,-.12),step=p.width/9.79
  let h=max(2.3,p.y-o.depth(p)-2.341)
  o.at('ci_crown',p,-p.heading,step,1,1,p.bank,p.pitch)
  o.at('ci_pier',{x:p.x,y:p.y-5.734,z:p.z},-p.heading,step,h,1)
 }
 for(let i=0;i<gaps.length;i+=4){
  piece(o,'ci_viaduct'+i,b=>{
   for(let [a,z,drop] of gaps.slice(i,i+4))for(let k of [-1,1])spanBetween(o,b,a,z,k,drop)
  },o.model.ci_crown.mat)
 }
}
// An open moon gate of overlapping ceramic sections. Step the block
// joints back behind the rim so the light catches only the bevels.
function moon(b){
 const face=(u,c,h,z)=>{
  const a=u*PI
  return [cos(a)*(13.103+c),1.513+sin(a)*(11.217+h),z]
 }
 const n=52
 for(let k of [-1,1]){
  const layers=[[-.736,-.623,.832,indigo],[-.569,-.493,1.013,gold],[-.411,-.371,1.081,light],[-.345,-.29,1.093,blue],[-.246,-.224,1.028,body,foreGlaze],[.816,.716,1.028,blue],[.966,.839,1.029,light],[1.22,1.11,.899,indigo],[1.557,1.27,.847,slate]]
  for(let i=0;i<n;i++){
   let u=i/n,v=(i+1)/n
   for(let j=0;j<layers.length-1;j++){
    const [r,h,z,c,s=0]=layers[j],[R,H,Z]=layers[j+1]
    b.quad(face(u,r,h,z*k),face(v,r,h,z*k),face(v,R,H,Z*k),face(u,R,H,Z*k),c,.93+.082*sin(u*TAU),s,[u*8,0,v*8,0,v*8,1,u*8,1])
   }
   if(k>0){
    b.quad(face(u,-.736,-.623,.832),face(v,-.736,-.623,.832),face(v,-.736,-.623,-.832),face(u,-.736,-.623,-.832),mist,.918,pattern,[u*6,0,v*6,0,v*6,1,u*6,1])
    b.quad(face(u,1.557,1.27,.847),face(v,1.557,1.27,.847),face(v,1.557,1.27,-.847),face(u,1.557,1.27,-.847),lead,.874,skin.tile)
   }
   if(i%4===2)beam(b,face(u,-.576,-.473,1.114*k),face(u,1.403,1.15,.941*k),.044,amber,.073,6)
  }
 }
 for(let k of [-1,1]){
  const x=k*13.42
  b.clad(skin.brick,x,-1.326,0,4.836,2.787,4.96,slate)
  b.clad(skin.wall,x,.12,0,5.081,.386,5.426,light)
  b.clad(skin.brick,x,1.441,0,4.418,.341,4.485,indigo)
  b.prism(x,1.814,0,4.156,.21,4.273,gold)
  for(let j of [-1,1]){
   let z=j*1.489
   const curl=(p,c,d=.109)=>carved(b,p.map(a=>[k*a[0],a[1],z,a[2]]),c,d,7,3)
   curl([[13.721,3.648,.041],[14.614,8.174,.239],[13.212,11.192,.283],[11.931,11.031,.214],[11.736,10.041,.157],[12.456,9.679,.089],[12.887,10.132,.031]],blue)
   curl([[14.087,4.839,.076],[15.169,9.114,.232],[13.711,12.104,.164],[11.231,12.183,.236],[9.616,13.131,.218],[9.631,14.12,.072],[10.21,14.113,.016]],light)
   curl([[14.081,5.382,.129],[12.837,8.231,.314],[10.061,10.095,.231],[6.814,13.187,.118],[2.13,14.432,.286],[0,14.293,.041]],amber)
   curl([[15.173,6.138,.053],[16.217,8.729,.341],[18.816,8.283,.227],[19.118,7.182,.214],[18.694,6.978,.139],[18.317,7.246,.041]],indigo)
   for(let it=0;it<4;it++){
    let a=.241-.032*it
    let p=face(k>0?a:1-a,.19,.422,1.268*j)
    let y=12.612+1.01*it
    let w=7.497+2.214*it
    carved(b,[p,[k*w,y-2.492,z,.327],[k*(w-.707),y,z+.106,.114],[k*(w-.619),y+.926,z+.121,.023]],it%2?light:blue,.171,7,3)
   }
   let stem=[16.348*k,8.381,z]
   beam(b,stem,[k*16.348,6.346,z],.057,ebony,.046,5)
   lampion(b,16.348*k,5.78,z,2.027)
  }
  beam(b,[x,1.2,.44],[x,6.719,.44],.203,gold,.161,8)
 }
 // A flat-sided roundel of petals, one blue, one picked out in gold,
 // so the set of completed strokes is also visible at road speed.
 for(let dir of [-1,1]){
  const z=dir*1.272
  jewel(b,0,13.425,z,2.111,2.178,.343,indigo,24,12)
  for(let c of [blue,gold,body])ovalArc(b,0,13.425,z+dir*.237,c===blue?2.094:c===gold?1.981:1.859,c===blue?2.094:c===gold?1.981:1.859,c,c===gold?.088:.055,0,TAU,44)
  for(let i=0;i<15;i++){
   let q=TAU*i/15,r=1.858
   const tip=(u,w)=>{
    let d=.16+(r-.16)*u,t=q+.143*(w*2-1)*pow(sin(u*PI),.682)
    return [sin(t)*d,13.425+cos(t)*d,z+dir*(.356+.189*sin(PI*w)+.074*u)]
   }
   for(let j=0;j<4;j++)for(let k=0;k<4;k++){
    const u=j/4,v=(j+1)/4,t=k/4,l=(k+1)/4
    b.quad(tip(u,t),tip(v,t),tip(v,l),tip(u,l),mist,k===0||k===3?1.256:.931,23+i%3,[.362,.377,.463,.377,.463,.617,.362,.617])
   }
  }
  jewel(b,0,13.425,z+dir*.521,.417,.426,.261,'#ffe3a7',14,8,warm)
 }
}
const foreGlaze=24,mist='#c5dce2',amber='#dfac58',lead='#303959'
export function porcelainMoon(o){
 const p=o.t.sample(2977)
 o.at('ci_moon',p,-p.heading)
 for(let k of [-1,1]){
  let q=o.t.sample(2977,k*13.42,-.637)
  q.y=p.y-.737
  o.pad(q,-p.heading,4.66,4.843,'ci_wall')
  for(let dir of [-1,1])o.lightAt(p,-p.heading,k*16.348,5.78,dir*1.489)
 }
}
