// The dislodged pigment is lighter than the whole emblem. These small
// moving shapes share the main brush's depth buffer and draw call.
// Motion is sampled from the skill clock; replay speed changes neither
// the path nor the count. No animation uses the opponents' random deck.
import {clamp,smooth,rng} from '../data.js'
import {honey,milk,ivory,gold,ink,sides} from './paper.js'
import {fleck} from './ravel.js'
import {light,glint} from './filaments.js'
const {abs,PI,min,max,sin,cos,sqrt}=Math
const gen=rng(4505749)
const sample=Array.from({length:313},(_,j)=>{
 const f=j*2.399963+gen()*.462
 return {cs:cos(f),sn:sin(f),i:gen(),j:gen(),l:gen(),m:gen(),d:gen(),w:gen(),v:gen(),th:f%(2*PI)}
})
export const grain=(seed,n)=>sample[(seed*41+61*n)%313]
export const cycle=f=>f-Math.floor(f)
export const emerge=u=>1-(1-clamp(u))**3
export const glimmer=(f,h=.32)=>smooth(f,0,.127)*(1-smooth(f,1-h,1))
// A specular facet turns over its longitudinal axis. Use two separate
// veins for petals and a pierced, tapered tip for paper and feathers.
export function vane(p,x,y,z,w,len,theta,bank,c,rim,f,style=11,splay=0){
 if(f<.026||w<.004)return
 const dx=cos(theta),dy=sin(theta),flat=cos(bank),fold=sin(bank)
 const n=p.low?3:6
 for(let j=0;j<=(p.low?0:1);j++){
  for(let i=0;i<=n;i++){
   const v=i/n,u=2*v-1,arch=1-u*u
   const twist=w*arch*splay,weight=w*arch*(j===0?1:.142)*(.727+.539*v)
   const a=x+dx*u*len-dy*twist,b=y+dy*u*len+dx*twist
   p.edge(a,b,z+twist*fold-j*.017,-weight*dy*flat,weight*dx*flat,weight*fold,
    j?rim:c,f,v,j?2:style,!i)
  }
 }
}
export function shard(p,x,y,z,d,theta,spin,c,h,f){
 const dx=d*cos(theta),dy=d*sin(theta)
 const nx=-dy*cos(spin)*.416,ny=dx*cos(spin)*.416
 p.edge(x-dx,y-dy,z,.002,.002,0,c,f,0,10,true)
 p.edge(x+dx*.117,y+dy*.117,z+.061,nx,ny,d*.593*sin(spin),c,f,.5,10)
 p.edge(x+dx,y+dy,z-.011,.003,.004,0,h,f,1,10)
 if(!p.low)fleck(p,x+nx*.5,y+ny*.5,z-.037,.641*dx,.68*dy,.014,.156*d,h,f)
}
export function mica(p,x,y,z,r,vx,vy,c,a,h=honey){
 if(a<.027||r<.002)return
 const dx=vx*r,dy=vy*r
 fleck(p,x,y,z,dx,dy,-r*.721,r,c,a)
 if(p.low)return
 const X=x+dx*.712,Y=y+dy*.712
 if(r>.033)light(p,X,Y,z-.016,r*4.947,c,a*.369)
 fleck(p,X,Y,z-.024,.28*dx,.29*dy,-r*.14,r*.574,h,a*.977)
}
export function stroke(p,x,y,z,bx,by,bz,ex,ey,ez,w,c,h,f,kind=14,gilt=1){
 if(f<.024)return
 p.curve(x,y,z,bx,by,bz,ex,ey,ez,w,c,f,kind,0,.413,.013,p.low?5:10)
 if(!p.low&&h)p.curve(x,y,z-.032,bx,by+.486*w,bz-.026,ex,ey,ez-.011,w*.182,h,f*gilt,2,0,.221,.016,9)
}
// Normalized source coordinates of shoulder ornaments on each body.
// They are projected after suspension motion, never frozen to a lane.
export function origin(p,a,k,x=.815,y=.833,z=1.771){
 if(!p.visor)return p.socket(a,k*x,y,z,k>0?6:7)
 const table=p.glass||(p.glass=[{},{},{}]),o=table[k+1]
 o.x=k*(1.179+.324*x);o.y=.384+y*.47;o.z=.793-z*.089
 return o
}
export function resonance(a,b){
 const t=b.age
 const flash=1-smooth(t,.174,.849)
 const pulse=max(smooth(b.glow||0,.029,.633),smooth(a.washBeat||0,.101,.62))
 return max(flash,pulse,.513*smooth(b.charge||0,.272,1))
}
