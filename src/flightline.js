import * as T from 'three'
import {clamp} from './data.js'

// A jump is a straight chord with a smooth run-up and run-off. Recompute
// true distance along the revised plan so AI, timing and ribbon vertices
// share one geometry. The narrow ends remain untouched at a junction.
function smoothApproach(p,a,q,b,handle0,handle1){
 const d=p.distanceTo(q)
 return new T.CubicBezierCurve3(p,p.clone().addScaledVector(a,d*handle0),
  q.clone().addScaledVector(b,-d*handle1),q)
}
export function runway(src,station,space,options={}){
 const {lead=8,tail=13,back=58,front=65,cant=0,slide=0,shift=0,
   arms=[.355,.319,.316,.354]}=options
 const len=src.getLength()
 const ca=station*len-lead,cb=station*len+space+tail
 const start=Math.max(2,ca-back)/len,end=Math.min(len-2,cb+front)/len
 const points=(d)=>src.getPointAt(d/len)
 const mid=points((ca+cb)*.5)
 const dir=points(cb).sub(points(ca)).normalize().applyAxisAngle(new T.Vector3(0,1,0),cant)
 const side=new T.Vector3(-dir.z,0,dir.x)
 mid.addScaledVector(side,slide).addScaledVector(dir,shift)
 const a=mid.clone().addScaledVector(dir,-(cb-ca)*.5)
 const b=mid.clone().addScaledVector(dir,(cb-ca)*.5)
 const c=smoothApproach(src.getPointAt(start),src.getTangentAt(start),a,dir,arms[0],arms[1])
 const d=smoothApproach(b,dir,src.getPointAt(end),src.getTangentAt(end),arms[2],arms[3])
 const left=ca/len,right=cb/len
 const ret=new T.Curve()
 ret.arcLengthDivisions=1024
 ret.getPoint=(t,v=new T.Vector3())=>{
  if(t<start||t>end)return src.getPointAt(t,v)
  if(t<left)return c.getPoint((t-start)/(left-start),v)
  if(t>right)return d.getPoint((t-right)/(end-right),v)
  return v.lerpVectors(a,b,clamp((t-left)/(right-left)))
 }
 if(!options.rolloff)return ret
 // Average the exit chord by distance, so steering builds up over several
 // wheelbases. The approach and the merge keep their exact tangents.
 const radius=options.rolloff,len1=ret.getLength(),t0=ret.getLengths()[Math.round(right*ret.arcLengthDivisions)]
 const eased=new T.Curve(),v2=new T.Vector3()
 eased.arcLengthDivisions=1024
 eased.getPoint=(u,v=new T.Vector3())=>{
  const s=u*len1
  ret.getPointAt(u,v)
  if(s<=t0-radius-2||s>=len1-3)return v
  const tau=clamp((s-t0-radius-3)/(len1-t0-radius-6))
  const range=radius*(1-tau*tau*(3-2*tau))
  // The integral of a triangular kernel has unit mass. Integrate its
  // two halves at equal station intervals, on both sides of the chord.
  for(let j=1;j<12;j++){
   let du=j*range/(len1*12),w=(12-j)
   v.addScaledVector(ret.getPointAt(u-du,v2),w/12)
   v.addScaledVector(ret.getPointAt(u+du,v2),w/12)
  }
  return v.multiplyScalar(1/12)
 }
 return eased
}

// For a straightened stretch on the main road keep the two adjacent
// stations fixed. The change of length is spread across both easements.
export function alignMain(rows,step,span){
 if(!span)return
 let a=Math.round((span[2]-141)/step),b=Math.round((span[2]+span[3]+169)/step)
 const src=new T.CatmullRomCurve3(rows.slice(a,b+1).map(r=>new T.Vector3(r.x,0,r.z)),false,'centripetal')
 src.arcLengthDivisions=640
 const u=(span[2]/step-a)/(b-a)
 const c=runway(src,u,span[3],{lead:12,tail:33,back:90,front:114})
 for(let i=a+1;i<b;i++){
  let p=c.getPointAt((i-a)/(b-a))
  rows[i].x=p.x
  rows[i].z=p.z
 }
}
