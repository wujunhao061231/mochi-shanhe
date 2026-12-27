import {abscissa} from './forecast.js'
import {clamp} from '../data.js'

// Reconstruct a trailing stroke from the same aim equation used by the
// collision and the preview. Invert the local tangent frame at the nose,
// including the banking, before emitting the tail as ordinary nib pairs.
// Only for guided curves that are a pure function of their cast time.
export function backtrack(p,m,metres,n){
 const store=p.trace||(p.trace={points:new Float32Array(3*33),frame:{}})
 let pts=store.points,q=store.frame,travel=Math.min(m.distance,metres)
 pts[0]=pts[1]=pts[2]=0
 for(let i=1;i<=n;i++){
  const d=travel*i/n,s=m.s-d/m.k,t=Math.max(0,m.age-d/m.v)
  p.track.sample(s,0,0,q,m.route)
  let u=abscissa(m,t)
  if(m.leadAt)u=clamp(u,1.074-q.left,q.rightEdge-1.074)
  p.track.sample(s,u,0,q,m.route)
  const dx=q.x-p.px,dz=q.z-p.pz
  const x=dx*p.c+dz*p.s,z=dx*p.s-dz*p.c
  pts[3*i]=x;pts[3*i+1]=q.y+.055-p.py-p.bank*x-p.pitch*z;pts[3*i+2]=z
 }
 return pts
}

// Stationary attacks: two broken edge strokes and a faint end dab mark
// the attack footprint. The driver's own half width is resolved by the
// collision test, not added to the painted area. Follow curved decks.
export function margins(p,m,colour,shade,hot=false){
 const q=p.boundary||(p.boundary={})
 const n=p.low?5:m.len>4.35?11:8
 for(let k=-1;k<=1;k+=2){
  for(let i=0;i<=n;i++){
   const f=i/n,v=Math.sin(Math.PI*f)
   const w=m.w*(.971-.017*Math.sin(19*f)**2)
   const z=m.len*(2*f-1)
   p.track.sample(m.s+z/m.k,m.x+k*w,0,q,m.route)
   const dx=q.x-p.px,dz=q.z-p.pz
   const x=dx*p.c+dz*p.s,s=dx*p.s-dz*p.c,h=q.y+.046-p.py-p.bank*x-p.pitch*s
   const r=(hot?.087:.051)*(.35+.849*v)
   p.edge(x,h+.042,s,r,0,0,i%4?colour:shade,(hot?.879:.677)*(.53+.47*v),f*2.17,hot?1:0,i===0)
  }
  p.track.sample(m.s+k*m.len/m.k,m.x,0,q,m.route)
  const dx=q.x-p.px,dz=q.z-p.pz
  const x=dx*p.c+dz*p.s,s=dx*p.s-dz*p.c,h=q.y+.078-p.py-p.bank*x-p.pitch*s
  const w=m.w*.992
  p.curve(x-w,h,s,x,h+.036,s-.283*k,x+w,h,s,.073,colour,hot?.928:.701,0,1,.234,.216,6)
 }
}
