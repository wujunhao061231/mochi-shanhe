// 珠落千金. The travelling beads are the receipt for a real transfer.
// Their strings follow the road's bank and grade, including a fork.
// Neither a deflection nor an empty target can send beads back.
import {clamp,smooth,mix} from '../data.js'
import {gap,scale} from './brushwork.js'
import {gold,honey,ivory,sides} from './paper.js'
import {fleck} from './ravel.js'
import {light,glint} from './filaments.js'
const {abs,sin,cos,sqrt,PI}=Math
const lacquer=[.357,.091,.045],red=[.883,.202,.096],amber=[1,.597,.193]
export function reckon(p,h,r,hood){
 const a=r.actors[h.source],b=h.owner
 if(!a||!b||a.scatter||a.out||a.done||!h.debit||a.route!==b.route)return
 const ds=gap(r,b,a),span=abs(ds)*scale(r,a)
 if(span>139||p.n>37940)return
 const t=h.age
 if(t<.041)return
 const table=p.receipt||(p.receipt={sample:{},strip:new Float32Array(7*23)})
 const q=table.sample,S=table.strip
 const small=p.low,n=small?9:18,count=small?1:h.debit>8?3:h.debit>4?2:1
 const y=a.h+.793
 p.at(r.map,a,h.id,0,.19*a.yaw,1)
 const s=h.side||1,first=hood&&a===r.me,from=hood&&b===r.me
 const mount=p.socket(a,0,1.139,2.063,2)
 const z=first?3.94:mount.z,curve=s*(1.794+smooth(span,9,54)*1.71)
 const pull=clamp((t-.037)/.505)
 const bend=clamp(span*.018,.16,1)
 const countTravel=clamp((t-.026)/.443)
 let pathStop=1
 for(let i=0;i<=n;i++){
  const t=i/n,f=t*t*(3-2*t),w=sin(PI*t)
  const v=b.s+t*ds
  r.map.sample(v,0,0,q,a.route)
  if(q.gap){pathStop=0;break}
  const off=clamp(mix(b.x+h.dx*.74,a.x+(first?s*1.376:0),f)+w*curve,.43-q.left,q.rightEdge-.43)
  const dx=q.x+off*cos(q.heading)-p.px,dz=q.z+off*sin(q.heading)-p.pz
  const X=dx*p.c+dz*p.s,Z=dx*p.s-dz*p.c
  const Y=q.y+.117+q.bank*off-p.py-X*p.bank-Z*p.pitch+mix(.967+b.h,first?y:mount.y,f)
  const j=i*7
  S[j]=X+(first?0:mount.x*f);S[j+1]=Y+w*(.662+bend*.813);S[j+2]=Z+mix(from?4:-2.347,z,f)
  S[j+3]=t;S[j+4]=w
 }
 if(!pathStop)return
 const a1=1-smooth(t,.39,.73)
 for(let k=0;k<(small?1:3);k++)for(let i=0;i<=n;i++){
  const j=i*7,u=S[j+3],w=S[j+4],X=S[j],Z=S[j+2]
  const Y=S[j+1]+(k===1?.06:k===2?-.18*w:0)
  const width=(k===0?.122:k===1?.029:.016)*(.48+w*.577)
  const f=smooth(u,pull-.331,pull-.134)*(1-smooth(u,countTravel,countTravel+.119))
  const intensity=(.163+.813*f)*a1*(from?.716:1)
  p.edge(X,Y,Z-.02*k,width*.792,width,0,k===0?lacquer:k===1?honey:gold,intensity,u*4,k===0?14:2,i===0)
 }
 for(let row=0;row<count;row++){
  const u=clamp((t-.052-.065*row)/.431),g=u*u*(2.789-1.789*u)
  if(!u)continue
  const j=Math.min(n-1,Math.floor(g*n)),t0=g*n-j,a0=j*7
  const w=sin(PI*g),pos=row===0?0:row===1?1:-1
  const dest=p.socket(a,s*row*.164,1.139,2.063,1)
  const shiftX=first?s*row*.169:dest.x-mount.x
  const shiftY=first?.073*pos:dest.y-mount.y,shiftZ=first?0:dest.z-mount.z
  const X=mix(S[a0],S[a0+7],t0)+shiftX*g+s*pos*.486*w
  const Y=mix(S[a0+1],S[a0+8],t0)+shiftY*g+pos*w*.281+.196*w*sin(7.11*g+row)
  const Z=mix(S[a0+2],S[a0+9],t0)+shiftZ*g
  const r=(.196+.137*w+.163*smooth(span,28,78)*(1-g))*(1-.562*g)
  const tone=row===1?red:row===2?lacquer:amber
  const tilt=.42*cos(8*u+row),v=.261*s*w
  const opacity=1-smooth(t,.573+.068*row,.739)
  const st=u<1?1:opacity
  light(p,X,Y,Z,r*2.13,honey,.598*st)
  p.ring(X,Y,Z,r*1.063,r*.824,r*.622,lacquer,st,tilt,v,0,2*PI,7,13)
  p.ring(X,Y,Z-.061,r,r*.765,r*.378,tone,st,tilt,v,0,2*PI,6,13)
  p.ring(X,Y,Z-.073,r*1.121,r*.899,r*.128,honey,st,tilt,v,.13,3.27,2,11,true)
  if(!p.low)glint(p,X-.61*r,Y+.56*r,Z-.138,.641*r,honey,st,.419)
  for(let i=0;i<(small?4:11);i++){
   const f=clamp((u-.038*i)),k=f*f*(2.789-1.789*f)*n,o=Math.min(n-1,Math.floor(k)),d=k-o,l=o*7
   const x=mix(S[l],S[l+7],d)+s*pos*.258+cos(i*1.876+row)*.321
   const y=mix(S[l+1],S[l+8],d)+.309*sin(i*2.31+u*7.1)
   const z=mix(S[l+2],S[l+9],d)
   fleck(p,x,y,z,.073*s,.041,.118,r*(1-i*.066)*.258,i%3?honey:ivory,st*clamp(2.72*f))
  }
  if(u>.856){
   const open=smooth(u,.856,1),ax=first?s*(1.376+row*.169):dest.x,ay=first?y+.073*pos:dest.y
   glint(p,ax,ay,z-.1,.368*open,honey,opacity,.08)
   for(let k of sides)p.curve(ax,ay,z-.113,ax,ay+k*.131,z-.09,ax,ay+k*.347*open,z-.047,.022,ivory,opacity,2)
  }
 }
}
