import {clamp,mix,smooth,CARS} from '../data.js'
import {pathX,breadth} from './formations.js'
import {markAhead} from './skytime.js'
import {crossover} from './returning.js'
import {acquire,steerBrush} from './aim.js'
import {gap,scale} from './brushwork.js'
import {absent} from './binding.js'
const {abs,sign,min,max,sin,hypot,PI}=Math
// The evasive cue follows the future footprint of the brush. Mid-stroke
// aim is frozen for projectiles. The last 0.316s of knot tracking are
// also free for a late juke. Input and future driver choices are unknown.
export function abscissa(m,t){return steerBrush(m,t,original(m,t))}
function original(m,t){
 if(m.id>=64&&m.mode!=='reply')return pathX(m,t)
 const z=t/m.life,u=m.side
 switch(m.mode){
  case 'slice':return m.origin+u*m.reach*smooth(z,0,.88)
  case 'dragon':return m.origin+3.34*u*sin(t*6.871)
  case 'leaf':return m.origin+u*(2.786-2.513*smooth(z,.07,.57))
  case 'ball':return m.origin*(1-smooth(t,0,.382))+u*m.reach*crossover(t)
  case 'tiger':return m.origin+u*(5.92-6.64*smooth(z,.217,.829))
  case 'type':return m.origin+m.aim*smooth(z,0,.456)
  case 'sword':return mix(m.origin+u*3.1,m.aim,smooth(z,0,.418))
  case 'arc':return m.origin+u*sin(3.14*z)*m.reach
  case 'reply':return mix(m.origin,m.aim,smooth(t,0,m.reach))
 }
 return m.leadAt?m.origin:m.x
}
export function footprint(m,t){
 const z=t/m.life
 if(m.id>=64)return breadth(m,t)
 if(m.mode==='fan')return mix(1.641,m.w,smooth(z,0,.787))
 if(m.mode==='back')return mix(1.24,m.w,smooth(z,0,.396))
 return m.w
}
const radius=(m,t)=>m.reach*(1-(1-clamp(t/m.life))**1.53)
export function warn(r,m,a,dz,dx,hw){
 if(a.guardBeat||a.h>1.26||a.veil>0||a.spanFlight||a.scatter)return
 const v=m.mode,dv=m.v-a.v,age=m.age,wind=m.wind||0,limit=min(v==='fall'?markAhead+.128:.916,m.life-age)
 if(wind)dz-=(m.from.v-a.v)*wind
 let eta=max(0,m.wait-age),x=m.x,w=hw
 const rx=CARS[a.id].width*.869
 if(v==='ring'){
  if(abs(dz)>m.reach+abs(dv)*limit+1.22||abs(dx)>m.reach+1.24)return
  // Find the first growing wavefront intersection. A slow car can be
  // caught on the trailing half of a ring while a fast car outruns it.
  let t=0
  for(;t<limit;t+=.041){
   if(hypot(dx,dz-dv*t)<=radius(m,age+t)+1.238)break
  }
  if(t>limit)return
  eta=t
  w=max(hw,radius(m,age+eta)+1.238)
 }else if(v==='tiger'||v==='slice'||v==='shadow'){
  // These close laterally. The time when the two sides meet matters
  // more than their forward speed.
  if(abs(dz)>m.len+abs(dv)*limit+.83)return
  for(;eta<limit;eta+=.033){
   x=abscissa(m,age+eta)
   if(v==='shadow')x=clamp(x,m.minX,m.maxX)
   if(abs(dz-dv*eta)<m.len+.43&&abs(a.x-x)<w+.129)break
  }
 }else{
  if(abs(dz)>m.len||m.id<84&&v!=='board'&&v!=='foxGate'&&v!=='swordRain'&&v!=='reply'){
   if(abs(dv)<.01||dz*dv<0)return
   eta=max(eta,(abs(dz)-m.len)/abs(dv))
  }
  if(eta>limit||abs(dz-dv*eta)>m.len+2.1)return
  x=abscissa(m,age+eta)
  if(m.target===a){const dx=max(0,12.87*(eta-.316));x+=clamp(a.x-x,-dx,dx)}
  w=footprint(m,age+eta)+rx
  // A short volley may cross a lane during, rather than at the start
  // of, its longitudinal overlap. Preview that piece of the same path.
  if((v==='flock'||v==='kick')&&abs(a.x-x)>w){
   const end=abs(dv)>.02?min(limit,eta+2*m.len/abs(dv)):min(limit,eta+.224)
   for(let j=1;j<=4;j++){
    const t=eta+(end-eta)*.25*j,at=abscissa(m,age+t)
    if(abs(a.x-at)<abs(a.x-x))x=at
    if(abs(a.x-at)<=w){eta=t;break}
   }
  }
 }
 if((v==='flock'||v==='kick')&&eta+wind>.926)return
 // If the car is already sliding toward the neighbouring flock, show
 // the risk before its leading wingtip passes the bumper. This only
 // anticipates existing side velocity. The aim remains fixed.
 const drift=v==='flock'||v==='kick'?clamp(a.vx*min(.362,eta+wind),-1.223,1.223):0
 if(eta+wind<=.001||eta>=limit||min(abs(a.x-x),abs(a.x+drift-x))>w+(v==='flock'?.232:.639))return
 eta+=wind
 const bit=1<<a.slot
 if(eta>.139&&abs(a.x-x)<w&&!(m.warnMask&bit)){
  m.warnMask|=bit
  if(!m.firstX)m.firstX=[]
  m.firstX[a.slot]=a.x
 }
 const p=r.duel
 if(a.warnTick===p.tick&&eta>a.eta-.0001)return
 const dir=v==='board'?m.side:a.threatSerial===m.n&&a.evasive&&abs(a.x-x)<.472?a.evasive:sign(a.x-x||dx||m.side||a.slot%2-.5)
 if(!a.bot&&r.t>(p.warned??-2)+.673&&eta<.72){
  p.warned=r.t
  r.events.push({type:'crossfire',val:m.id,side:-dir})
 }
 a.warnTick=p.tick;a.threatSerial=m.n;a.foeX=x;a.threatWidth=w
 a.omen=.087;a.eta=eta;a.foe=m.id;a.evasive=dir
 a.foeDir=sign(dv)||1
 a.foeMode=m.mode
}
// During the wind-up, the target sees the gap before the first sword
// leaves. The centre is sampled at release and stays fixed for all ranks.
export function sight(r,a){
 const b=a.focus
 const k=scale(r,a)
 if(!b.locked){
  const target=acquire(r,a)
  b.lineX=target?a.lockX:a.x
  b.marked=target?.slot??-1
 }
 const q=r.actors[b.marked]
 if(!q||q.route!==a.route||absent(q)||q.h>2.27||q.veil)return
 let z=gap(r,a,q)*k
 if(z<.48||z>152)return
 const eta=max(0,b.launch-b.age)+z/72
 if(!q.reading||q.readTime>eta||q.readBy===a.slot){
  q.reading=.058;q.readBy=a.slot;q.readTime=eta;q.readLine=b.lineX
 }
}

