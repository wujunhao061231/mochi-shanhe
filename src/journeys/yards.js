// All settlements use local coordinates along the surveyed cross-section.
// In contrast to a nearest-station test, each foundation is also tested
// against the low roads on the other side of a crossing.
import {rng,mix,clamp,mod} from '../data.js'
import {edge} from '../forks.js'
import {PI,TAU} from '../util.js'
const {sin,cos,abs,hypot,min,max}=Math
export const beside=(p,theta,x,y,z)=>({x:p.x+x*cos(theta)+z*sin(theta),y:p.y+y,z:p.z+z*cos(theta)-x*sin(theta)})
export function yards(o){
 const {at,t,terrain,lights,clear}=o,R=rng(521200+t.id*369),plots=new Map()
 const depth=p=>terrain.at(p.x,p.z)
 function pos(s,side,off,dy=0,lane=0){
  const a=t.sample(s,0,0,{},lane),w=side*edge(a,side)
  return {x:a.x+(w+side*off)*a.right,y:a.y+a.bank*w+dy,z:a.z+(w+side*off)*a.sin,theta:-a.heading-side*PI*.5,road:a}
 }
 const free=(p,r,claim=false)=>{
  let x=Math.floor(p.x/43),z=Math.floor(p.z/43),n=Math.ceil((r+36)/43)
  for(let i=x-n;i<=x+n;i++)for(let j=z-n;j<=z+n;j++)for(let q of plots.get(i*10000+j)||[]){
   if(abs(q.y-p.y)>18)continue
   if((p.x-q.x)**2+(p.z-q.z)**2<(r+q.r)**2)return false
  }
  if(claim){
   let k=x*10000+z
   if(!plots.has(k))plots.set(k,[])
   plots.get(k).push({x:p.x,y:p.y,z:p.z,r})
  }
  return true
 }
 function sampleLot(p,yaw,w,d){
  let floor=Infinity,top=-Infinity
  for(let x of [-.5,0,.5])for(let z of [-.5,0,.5]){
   let a=beside(p,yaw,x*w,0,z*d)
   let h=depth(a)
   floor=min(floor,h)
   top=max(top,h)
  }
  return [floor,top]
 }
 function pad(p,yaw,w,d,type,drop=0){
  const [base]=sampleLot(p,yaw,w,d)
  const height=max(.81,p.y-base+1.167)
  at(type,{x:p.x,y:p.y-drop,z:p.z},yaw,w,height,d)
 }
 function near(s,side,delta=0,lane=0){
  const f=lane?t.forks[lane-1]:null
  if(f)return (s-f.s)*f.scale<42+delta||(f.e-s)*f.scale<41+delta
  return t.forks.some(row=>row.side===side&&abs(row.s-s)<41+delta||row.exitSide===side&&abs(row.e-s)<33+delta)
 }
 function occupied(p,yaw,w,d,gap=1.3){
  if(clear.rim(p,hypot(w,d)*.5+gap))return false
  for(let x of [-.42,-.14,.14,.42])for(let z of [-.41,0,.41]){
   if(!clear.rim(beside(p,yaw,x*w,0,z*d),hypot(.145*w,.195*d)+gap))return true
  }
  return false
 }
 const points=lights
 function light(p,yaw,x,y,z,strength=1){
  let q=beside(p,yaw,x,y,z)
  if(strength>1)t.hearths.push(q)
  else points.push(q)
  return q
 }
 return {...o,R,depth,free,sampleLot,pad,pos,near,occupied,lightAt:light}
}
