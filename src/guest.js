import {mix,clamp,smooth} from './data.js'
import {mend} from './contest/binding.js'

// The gilded hoofprints on the centre seam belong to the deer.
// Leave it a continuous passage on either side. No hit box and no
// invisible wall. An overtake across the seam simply breaks the vow.
export const pathStart=4258,pathEnd=4468,paceLength=131
export function guest(r,a,before,dt){
 const lap=Math.floor(a.s/r.map.L),s=a.s-lap*r.map.L
 if(s<4100||s>4596||a.route||a.out||a.done)return
 let q=a.guest
 if(q?.lap!==lap)q=a.guest={lap,side:0,progress:0,entry:false,kept:false,touched:-77,tarnished:-77,award:-77,failed:false}
 if(q.kept||q.failed)return
 const start=lap*r.map.L+pathStart,end=lap*r.map.L+pathEnd
 if(before>=end||a.s<=start)return
 if(!q.entry){q.entry=true;q.touchAt=r.t}
 if(a.wall||a.scatter||a.v<0){
  q.progress=0;q.side=0
  if(a.wall||a.scatter)q.tarnished=r.t
  return
 }
 if((a.guestCast??-1)>=start&&(a.guestCast??-1)<end){
  q.failed=true;q.progress=0;q.tarnished=r.t;return
 }
 let side=Math.abs(a.x)>=2.42?Math.sign(a.x):0
 if(!side||a.v<18||a.air||a.s<=before){
  if(q.progress>19)q.tarnished=r.t
  q.progress=0;q.side=0
  return
 }
 if(q.side!==side){q.side=side;q.touched=r.t;q.progress=0}
 q.progress+=Math.max(0,Math.min(a.s,end)-Math.max(before,start))
 if(q.progress>=paceLength){
  q.kept=true;q.award=r.t;q.progress=paceLength
  mend(a,.407)
  a.shield=Math.max(a.shield,2.68)
  a.nitro=Math.min(100,a.nitro+9)
  if(!a.bot)r.stats.shelter=(r.stats.shelter||0)+1
 }
}
// A cautious opponent sticks to a shoulder. The line still yields to
// another car, and a driver with a clear attack can ignore the deer.
export function yielding(a,u,s,line){
 if(s<4149||s>4468||a.route||u.blocked||a.guest?.kept||a.guest?.failed||a.wall)return line
 const guard=a.fray>.227||a.cool>2.683&&u.skill>.407||u.skill>.695&&a.id%5>1
 if(!guard)return line
 let side=a.guest?.side||u.sideAtMural||Math.sign(a.x||line)||1
 u.sideAtMural=side
 const path=mix(4.38,5.19,.5+.5*Math.sin(a.seed+1.741*s/126))
 return mix(line,side*path,smooth(s,4149,4248)*(.818+.146*u.skill))
}

