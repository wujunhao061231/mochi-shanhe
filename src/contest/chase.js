import {clamp,smooth,mix} from '../data.js'
import {scale,gap,mark,owner} from './brushwork.js'
import {absent} from './binding.js'
import {announce,lead} from './aim.js'
import {screened} from '../fallShade.js'
const {min,max,abs,sign}=Math
function inside(r,s,route,x){
 const p=r.map.sample(s,0,0,{},route)
 return clamp(x,1.103-p.left,p.rightEdge-1.103)
}
// Clocked techniques mark the actual stretch of paving where the
// blow will land. Changing speed, changing deck or turning can beat it.
export function pursuit(r,a,b,power,hand,add){
 const k=scale(r,a),rear=a.id===88||a.id===95
 const x=b?a.lockX:a.x,d=b?gap(r,a,b)*k:rear?-21:25
 const v=b?max(0,b.v):max(9,a.v)
 const near=abs(d)<15,travel=max(a.v,6)
 const first=sign((b&&abs(b.vx)>1.16?b.vx:0)||-x||hand)
 function ground(mode,t,offset,w,len,life,wait,i,side,h=1.24){
  const s=a.s+(d+v*t)/k
  let aim=inside(r,s,a.route,x+offset)
  if(i&&abs(offset)>2&&abs(aim-x)<1.567)aim=inside(r,s,a.route,x-offset)
  return add(r,a,{mode,s,x:aim,origin:aim,v:0,side:sign(aim-x)||side,
   i,power,life:t+life,impact:t,wait:t-wait,len,w,h,aim,castTime:r.t})
 }
 switch(a.id){
  case 85:
   ground('axe',.736,0,1.689,4.85,.452,.118,0,-first)
   ground('axe',1.518,first*3.969,1.515,5.177,.48,.126,1,first)
   break
  case 86:{
   const speed=max(travel+67,v+49),air=clamp((d-1.273+(v-a.v)*.328)/(speed-v),.036,2.25)
   add(r,a,{mode:'kick',s:a.s+1.273/k,power,side:hand,i:0,v:speed,aim:x,
    w:1.148,len:2.616,h:1.534,life:2.293,reach:air,windup:.328})
   break
  }
  case 88:{
   const t=b?.861:1.072
   ground('whelk',t,0,2.164,6.694,1.653,.129,0,hand,.889)
   break
  }
  case 90:
   ground('chalk',.706,first*.614,1.657,3.156,.642,.148,0,first,.715)
   ground('chalk',2.226,-first*.745,1.512,3.156,.714,.167,1,-first,.715)
   break
  case 94:{
   const speed=max(travel+57,v+44)
   // The side flocks cross the target's shoulders. Holding exactly
   // between them is possible, until the centre flock closes the gap.
   for(let i=0;i<3;i++){
    const side=i===2?0:i?-hand:hand,delay=[.288,.925,1.713][i]
    const reach=clamp((d-1.07+(v-a.v)*delay)/(speed-v),.052,2.257)
    const offset=side*(near?3.177:3.347),origin=a.x+side*2.672
    add(r,a,{mode:'flock',s:a.s+1.07/k,i,power,side,hand,
     x:origin,origin,v:speed,reach,windup:delay,aim:x+offset,len:3.173,
     w:i===2?1.304:1.013,h:1.529,life:2.371})
   }
   break
  }
  case 95:
   ground('bloom',.717,0,1.835,5.361,.625,.121,0,-first)
   ground('bloom',1.694,first*3.022,2.062,5.505,.713,.134,1,first)
   break
 }
}
export function secondKick(r,m,victim,add){
 const a=m.from
 if(absent(a)||a.route!==m.route)return
 const b=a.focus
 a.nitro=min(100,a.nitro+(m.i?9:7))
 if(b&&a.skill&&m.cast===owner(r,a).stats.casts){
  b.count++;b.since=b.age;if(!m.i)b.returnAt=b.age
  b.glow=.51;b.msg=m.i?'赶月':'传鞠'
  mark(r,a,'echo',.52)
 }
 if(m.i)return
 let goal,d,k=m.k,price=Infinity
 for(const q of r.actors){
  if(q===a||q===victim||q.route!==m.route||absent(q)||q.veil||q.rebound||q.spanFlight||q.h>1.876||screened(r,q))continue
  const delta=gap(r,victim,q)*k
  const weight=abs(delta)+abs(q.x-victim.x)*1.531
  if(abs(delta)>42||weight>price||abs(q.x-victim.x)>9.433)continue
  price=weight;goal=q;d=delta
 }
 if(!goal)return
 // Rebound from the struck car, never from the caster. A finite flight
 // time also gives a side-by-side opponent time to parry the second arc.
 const time=clamp(.41+abs(d)*.009,.432,.819),v=goal.v+d/time
 const other=add(r,a,{mode:'kick',s:victim.s,v,origin:victim.x,x:victim.x,
  aim:lead(goal,time),side:-m.side,i:1,life:time+.316,wait:time-.098,
  w:1.021,len:2.196,h:1.423,power:.852,reach:time,mask:1<<victim.slot,
  back:d<0,cast:m.cast})
 if(other)announce(r,a,goal,true)
}
export function flyingX(m,t){
 const z=clamp(t/m.reach)
 return mix(m.origin,m.aim,smooth(z,0,.842))+m.side*Math.sin(Math.PI*z)*(m.mode==='flock'?1.127:.842)
}
