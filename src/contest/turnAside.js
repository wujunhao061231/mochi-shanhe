import {clamp,smooth,mix} from '../data.js'
import {sides,ivory,milk,honey,gold,cinnabar,ink} from './paper.js'
import {glint,light,curl,droplet} from './filaments.js'
import {vane,shard,mica,stroke,grain,cycle,glimmer,emerge,origin,resonance} from './emanations.js'
import {goose,northern,spunHare,mint,tide,night,crest} from './flightBeasts.js'
const {PI,sin,cos,max,min,abs,sqrt}=Math
const tau=PI*2,flat=PI*.5
import {woodKey} from './silkStage.js'
import {petalsOfLight} from './metalAndWater.js'
import {blossom} from './banners.js'
const rose=[.999,.633,.769],leaf=[.227,.481,.364],frost=[.77,.91,.99],coal=[.234,.219,.241]
function unkey(p,h,t,u,a,k){
 const [dark,deep,mid,pale,rim]=p.w
 const x=k*(1.631+.119*h.remain),y=.761+.361*h.remain,z=-1.839
 glint(p,x,y,z,.851,honey,1-smooth(t,.064,.414),-.291*k)
 for(let i=0;i<3;i++){
  const v=i-1,X=x+k*(.331+.933*u+.517*v)*u,Y=y+.776*v*u+.616*sin(PI*t)-.578*t*t,Z=z-.836*u
  woodKey(p,X,Y,Z,k*(v*1.212+t*(1.914+.414*v)),.877-.371*t,i===1?mid:i===0?deep:rim,pale,dark,a)
  stroke(p,x,y,z,X+.231*k,Y-.366,Z-.217,X,Y,Z,.086,gold,honey,a,14)
 }
 for(let j=0;j<(p.low?5:19);j++){
  const l=grain(h.n,j),v=clamp((t-.117*l.i)*1.161),f=emerge(v)
  const X=x+k*(.317+1.214*l.l)*f,Y=y+(l.sn+.579)*f-.811*v*v,Z=z-.331*l.m-.814*v
  shard(p,X,Y,Z,.068+.072*l.j,l.th+f*5.137,v*7,j%2?rim:mid,honey,glimmer(v))
 }
}
function silvered(p,h,t,u,a,k){
 const [dark,deep,mid,pale,rim]=p.w
 const reflection=h.cause==='mirror',X=1.417*k,Y=1.157,Z=-1.973
 const r=.263+.984*u
 const o=origin(p,h.owner,k,.137,1.491,1.643)
 if(!p.visor)petalsOfLight(p,o.x,o.y,o.z,.549+.688*u,k*t,rim,a)
 petalsOfLight(p,X,Y,Z,r,k*t,mint,a)
 const w=reflection?.289:.167
 stroke(p,k*3.39,.711,-3.61,k*1.037,.46,-2.664,X,Y,Z,w,deep,milk,a,10)
 if(reflection){
  const end=k*(1.366+.927*u)
  for(let i=0;i<3;i++){
   const y=Y+.516*i*u
   stroke(p,o.x,o.y,o.z,X,y,-2.233,end,y+.191,3.173*u,.116-.022*i,i===0?mid:i===1?ivory:gold,mint,a,10)
  }
 }
 glint(p,X,Y,Z-.12,1.031,honey,1-smooth(t,.119,.632),-.296*k)
 for(let j=0;j<(p.low?7:24);j++){
  const q=grain(h.n,j),v=clamp((t-.137*q.v)*1.176),f=emerge(v)
  const theta=q.th+k*v*1.774,R=.368+f*(.54+1.047*q.d)
  const x=X+cos(theta)*R,y=Y+sin(theta)*R*.779-v*v*.439,z=Z+.881*q.sn-.834*v
  if(y<.08)continue
  shard(p,x,y,z,.064+.143*q.i,theta+v*2.11,v*6.29,j%4?mint:gold,milk,glimmer(v))
  if(!(j%7))glint(p,x,y,z-.057,.268,ivory,glimmer(v),theta)
 }
}
function scatterPetals(p,h,t,u,a,k){
 const [dark,deep,mid,pale,rim]=p.w
 const j=h.remain,s=j===1?-1:1,X=s*(1.778+(j===2?.579:0)),Y=.711+.16*sin(3.17*h.castAge+s)+(j===2?.754:.157),Z=-1.983-.133*s
 const dx=k*1.367-X
 const x=X+dx*smooth(t,.014,.286),y=Y+.732*sin(PI*u),z=Z-.654*sin(PI*t)
 const f=1-smooth(t,.127,.51)
 stroke(p,X,Y,Z,X+dx*.615,Y+1.213,Z-.976,x,y,z,.174,leaf,gold,a,12)
 blossom(p,x,y,z,.414+.233*u,k*u*2.73,f,1)
 for(let i=0;i<(p.low?6:23);i++){
  const q=grain(h.n,i),v=clamp((t-.061-.073*q.w)*1.174),w=emerge(v)
  const X=x+(k+q.cs)*w*(.716+.864*q.i),Y=y+w*(q.sn+.381)*1.279-v*v*.978
  const Z=z-1.119*v+.537*q.m
  const theta=q.th+5.41*k*v
  if(Y<.021)continue
  const c=i%3===2?rose:i%3===1?mid:pale
  const size=.047+.067*q.i
  p.oval(X,Y,Z,size*1.751,size,c,glimmer(v),theta,cos(4.37*v),11,7)
  if(!p.low)vane(p,X,Y,Z-.012,size*.721,size*1.739,theta+.089,q.i+.524,c,pale,glimmer(v),11,.814)
 }
}
function rime(p,h,t,u,a,k){
 const [dark,deep,mid,pale,rim]=p.w
 const o=origin(p,h.owner,k,.934,1.916,-.954)
 const X=k*(1.717+.537*u),Y=.696+.119*sin(t*6.287),Z=-1.846
 stroke(p,o.x,o.y,o.z,k*1.971,.171,-.361,X,Y,Z,.254,deep,frost,a,14)
 stroke(p,X,Y,Z,k*(2.696+.74*u),.41,-2.186,k*(1.968+.53*u),1.887+.467*u,-2.753,.316,pale,honey,a,14)
 glint(p,X,Y,Z,.973,honey,1-smooth(t,.061,.453),.22*k)
 for(let i=0;i<2;i++){
  p.ring(X,.127,Z,.812+1.077*u+.41*i,1.217+.486*u,.132-.079*i,i?rim:frost,a,flat,.037,t*4.41,4.74,14,21,true)
 }
 for(let i=0;i<(p.low?9:36);i++){
  const q=grain(h.n,i),v=clamp((t-.159*q.l)*1.274)
  const x=X+k*(1.971*q.cs+.373)*emerge(v),y=.33+sin(PI*v)*(.514+1.537*q.w),z=Z-.519*q.sn-.48*v
  if(i%4)mica(p,x,y,z,.028+.053*q.j,k*2.18*q.cs,3.44-5.991*v,i%3?frost:mid,glimmer(v),milk)
  else shard(p,x,y,z,.113+.173*q.w,t*6.729+q.th,v*5.882,i%2?coal:mint,ivory,glimmer(v))
 }
}
export function releaseLayer(p,h,t){
 const k=h.side||1,u=emerge(t),a=1-smooth(t,.116,.897)
 const method=h.id===67?unkey:h.id===73?silvered:h.id===76?scatterPetals:rime
 method(p,h,t,u,a,k)
 return true
}
