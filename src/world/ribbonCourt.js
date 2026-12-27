import * as T from 'three'
import {TAU} from '../util.js'
import {mod,clamp,smooth,mix} from '../data.js'

// Each row is a loop of glide positions on the lake. The standard
// bearer leads a pair in succession. Spatial lag keeps the curve of
// the line visible, even if the camera stops or changes seats.
export const lines=[
 {speed:7.85,count:18,color:0,gap:5.177,phase:.171,stations:[
 [4831,-34],[4870,-29],[4910,-39],[4950,-27],[4995,-31],[5028,-37],[5016,-59],[4970,-71],[4867,-73],[4826,-63]]},
 {speed:9.78,count:18,color:1,gap:5.713,phase:.968,stations:[
 [5172,39],[5122,47],[5082,32],[5033,28],[4997,47],[4966,32],[4953,36],[4956,66],[4993,72],[5043,61],[5083,53],[5122,66],[5169,73]]},
 {speed:7.881,count:15,color:2,gap:6.216,phase:.681,stations:[
 [5132,-38],[5168,-27],[5207,-37],[5245,-31],[5275,-27],[5296,-45],[5283,-69],[5256,-68],[5228,-55],[5186,-54],[5151,-64]]}
]
export function glideLane(t,d){
 let points=d.stations.map(([s,x])=>{
  let p=t.sample(s,x)
  return new T.Vector3(p.x,17.116,p.z)
 })
 // Round the turns in metres before placing skaters five metres apart.
 let seed=new T.CatmullRomCurve3(points,true)
 seed.arcLengthDivisions=607
 let m=Math.ceil(seed.getLength()/2)
 let pts=Array.from({length:m},(_,i)=>seed.getPointAt(i/m))
 for(let pass=0;pass<37;pass++){
  pts=pts.map((p,i)=>new T.Vector3().addScaledVector(p,.39).addScaledVector(pts[(i+1)%m],.305).addScaledVector(pts[(i+m-1)%m],.305))
 }
 let curve=new T.CatmullRomCurve3(pts,true)
 curve.arcLengthDivisions=537
 const len=curve.getLength(),n=Math.ceil(len/.323)
 let positions=[]
 for(let i=0;i<n;i++)positions.push(curve.getPointAt(i/n))
 const at=(x,p)=>{
  const u=mod(x/len,1)*n,i=Math.floor(u)%n
  return p.lerpVectors(positions[i],positions[(i+1)%n],u-Math.floor(u))
 }
 return {at,len}
}

// Hip, knee and ankle in the skater's frame. The glide edge stays
// flat, while the recovering foot folds up behind the supporting leg.
export function strideAt(time,side){
 const {cos,sin,sqrt,hypot,max}=Math
 const u=sin(time),v=cos(time),lift=max(0,side*v)**2
 const far=.5+.5*side*u
 const x=side*(.144+.502*far)
 const drop=.167*lift
 const z=-.191+.424*far+.247*lift
 const hip=[.148*side+.087*u,.882+.054*v*v,0]
 const foot=[x,.132+drop,z]
 let [a,b,c]=foot.map((q,i)=>q-hip[i])
 let length=hypot(a,b,c),L=length*.5
 let fold=sqrt(max(.01,.525**2-L*L))
 const tx=-.13*side,ty=0,tz=-1
 let dot=(tx*a+ty*b+tz*c)/(length*length)
 let k=fold/hypot(tx-dot*a,ty-dot*b,tz-dot*c)
 const knee=[hip[0]+a*.5+k*(tx-dot*a),hip[1]+b*.5+k*(ty-dot*b),hip[2]+c*.5+k*(tz-dot*c)]
 return {hip,knee,foot,lift,far}
}
