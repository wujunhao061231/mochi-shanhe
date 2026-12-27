import {mod,clamp,mix,smooth,damp} from './data.js'
const {abs,max,min,sign,atan,tan}=Math
export const rimFrom=9861,rimTo=10513,warp=7.73
const power=s=>smooth(s,rimFrom,9992)*(1-smooth(s,10363,rimTo))
// A shallow trough at the crown of the long bridge. Use identical
// metre coordinates in the tyre solver, the road mesh and its bindings.
export function silkRise(s,x){
 if(s<=rimFrom||s>=rimTo)return 0
 let u=max(0,min(11.862,abs(x))-1.91)
 return power(s)*.0316*u*u
}
export function silkTouch(p,s,x){
 p.hem=0
 if(s<=rimFrom||s>=rimTo)return
 let u=max(0,min(11.862,abs(x))-1.91)
 if(u===0)return
 let c=power(s),a=power(s-1.95),b=power(s+1.95)
 let k=.0316*u*u
 p.y+=k*c
 p.bank+=sign(x)*.0632*u*c
 p.pitch=atan(tan(p.pitch)+k*(b-a)/3.9)
 p.vertical+=k*(a+b-2*c)/(1.95*1.95)
 p.hem=c*smooth(u,2.192,3.946)*(1-smooth(u,7.79,8.513))
}
// The wind supports the car only on the dyed strip of a rising
// selvage. Releasing the throttle, steering inward or braking cuts
// the coupling. A hard approach still carries through into the rail.
export function bindSilk(r,a,p,turn,dt){
 const s=mod(a.s,r.map.L)
 if(a.route||s<rimFrom||s>rimTo){
  a.pullSilk=0
  return
 }
 const lap=Math.floor(a.s/r.map.L)
 const q=a.stole?.lap===lap?a.stole:(a.stole={lap,side:0,load:0,span:0,held:0,marked:0,chain:-10})
 const side=sign(a.x)
 const ready=a.v>29&&!a.wall&&!a.air&&!a.scatter&&a.hit<=0&&a.gas&&!a.brake&&a.drift<.17&&p.hem>.041
 const catchable=ready&&abs(a.vx)<19.8&&turn*side>=-.28
 const k=side<0?1:2
 const clear=!(q.marked&k)
 if(catchable&&q.side!==side){q.side=side;q.load=0;q.span=0;q.held=0}
 const reserve=1-smooth(q.span,118,192)
 let target=catchable?reserve*p.hem*(1-.79*smooth(turn*side,.15,.94)):0
 if(!ready||q.side!==side||turn*side<-.28)q.load=0
 else q.load=damp(q.load,target,target>q.load?16.54:22.64,dt)
 a.pullSilk=q.load
 if(q.load>.51&&abs(a.x)>5.186&&abs(a.vx)<11.9){
  let meters=dt*a.v*Math.cos(a.velAngle)
  q.span+=meters
  q.held+=meters
  if(!a.bot)r.stats.riding=(r.stats.riding||0)+meters
  if(q.held>=53&&clear){
   q.marked|=k;q.chain=r.t;q.from=side
   if(q.marked===3)a.nitro=min(100,a.nitro+12)
   else a.shield=max(a.shield,1.8)
   if(!a.bot)r.stats.stoles=(r.stats.stoles||0)+1
  }
 }else if(q.load<.116){
  q.held=0
  if(abs(a.x)<3.9)q.span=0
 }
}
// The band is elastic in the lateral direction. Blend with the tyre
// solver instead of snapping the steering, heading or offset to a line.
export function support(a,raw,grade,bend){
 const w=a.pullSilk
 const dx=warp*sign(a.x)-a.x
 const settle=clamp(21.72*dx-7.827*a.vx,-56,56)
 return mix(raw,bend+settle-.38*grade,w*.875)
}
export function chooseHem(a,u,s,target){
 if(a.route||s<9925||s>10486||u.blocked||u.skill<.46)return target
 const r=Math.sin(a.seed*7.528+.185)
 if(abs(r)<.42)return target
 const side=r<0?-1:1
 let k=smooth(s,9925,10001)*(1-smooth(s,10229,10302))
 return mix(target,side*warp,k)
}
