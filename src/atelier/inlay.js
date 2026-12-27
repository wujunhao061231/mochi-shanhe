import {PI,TAU} from '../util.js'
import {curve,DRY,TRACE,WASH} from './quill.js'

// Closed edges for fitted timbers. Matrix maps the three local axes in
// metres. A fine secondary band runs inside the painted, bevelled rim.
export function join(b,center,dimensions,c,shade,o={},axes){
 const signs=[[1,0,0],[0,1,0],[0,0,1]]
 let M=axes||signs
 const point=(a,p,q,u,v,d)=>{
  let h=[]
  h[a]=d;h[p]=u;h[q]=v
  return center.map((x,j)=>x+M[0][j]*dimensions[0]*h[0]+M[1][j]*dimensions[1]*h[1]+M[2][j]*dimensions[2]*h[2])
 }
 for(let a=0;a<3;a++)for(let sign of [-1,1]){
  let p=(a+1)%3,q=(a+2)%3
  let n=b.lod?1:3
  b.add(n,n,(u,v)=>point(a,p,q,(u*2-1)*.923,(v*2-1)*.923,sign),c,{shade,...o})
  for(let j=0;j<4;j++){
   const line=[[1,1],[-1,1],[-1,-1],[1,-1],[1,1]]
   b.add(1,1,(u,v)=>{
    let [x,y]=line[j+u]
    return point(a,p,q,x*(.923+.037*v),y*(.923+.037*v),sign*(1-.04*v))
   },o.edge||shade,{shade:c,...o})
  }
 }
}
// Edge-following filaments use the same u parameter as their wash.
export function rib(b,surface,v,c,r,o={}){
 const n=o.n||(b.lod?13:28)
 let p=Array.from({length:n+1},(_,j)=>{
  let t=j/n,pt=surface(t,v)
  return [pt[0],pt[1]+(o.lift??.005),pt[2]+(o.back||0),r*(.139+.861*Math.sin(PI*t)**.58)]
 })
 b.line(p,c,r,{m:b.lod?3:4,mode:TRACE,...o,n})
}
export function band(b,center,r,z,c,shade,o={}){
 b.add(o.n||(b.lod?14:28),3,(u,v)=>[center[0]+r*Math.cos(TAU*u),center[1]+z*(v-.5),center[2]+r*Math.sin(TAU*u)],
  c,{shade,mode:TRACE,...o})
}
// A stroke sampled on a curved parent, with the pressure set along it.
export function emboss(b,surface,points,c,o={}){
 let x=curve(points),n=o.n||(b.lod?11:26)
 b.add(n,b.lod?2:4,(u,v)=>{
  let [s,t,w]=x(u),a=x(Math.max(0,u-.013)),d=x(Math.min(1,u+.013))
  let dx=d[0]-a[0],dy=d[1]-a[1],k=w*(v*2-1)/Math.max(.0001,Math.hypot(dx,dy))
  let [X,Y,Z]=surface(s-dy*k,t+dx*k)
  return [X+(o.side||0),Y+(o.lift??.007),Z+(o.back||0)]
 },c,{mode:DRY,...o})
}
