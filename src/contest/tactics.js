import {loaded} from '../nitro.js'
import {clamp,mix,smooth,CARS} from '../data.js'
import {twoWays,selected,reach} from './aim.js'
import {ready,returnTo} from './counter.js'
import {gap,scale} from './brushwork.js'
const {abs,max,min,sign}=Math
const waitGuard=new Set([2,5,14,22,25,28,32,41,42,44,57,67,73,77,84,91,92])
const waitLine=new Set([0,6,9,15,16,19,21,27,29,31,35,40,43,48,51,52,53,56,62,64,68,72,74,75,78,80,82,85,86,88,90,94])
// Read the same information as the player's two edge strokes. Delayed
// recognition and one roll per attack, never a fresh dodge roll per tick.
export function assess(r,u,road,junction){
 const a=u.me,k=u.skill
 u.turnAside=false;u.canReact=false
 if(!a.omen||a.guardBeat||a.air||a.shield||a.ward||a.scatter||a.veil||a.rebound)return
 if(a.threatSerial!==u.lastThreat){
  u.lastThreat=a.threatSerial
  u.reactAt=r.t+.036+(.79+.39*u.rand())*(1-k)*.331
  // If a cast was already signalled, the rival can be anticipating it.
  for(let q of a.calls)if(q?.id===a.foe&&q.aimed&&q.until>r.t&&q.since+.223<r.t)u.reactAt-=.143
  const guard=ready(a)&&k>.239&&u.rand()<.121+k*(u.i%2?.671:.424)
  u.defence=guard?2:u.rand()<k*.897?1:0
  u.parryAt=.134+(1-k)*.181+(u.rand()-.43)*(.084+.218*(1-k))
 }
 if(r.t<u.reactAt||a.parryArc)return
 u.canReact=true
 if(!u.defence||u.defence===2&&ready(a))return
 if(junction&&junction.rem<68||road.span||a.drift>.28||abs(road.curve)*a.v*a.v>52)return
 let side=a.evasive,room=side>0?road.rightEdge-a.x:road.left+a.x
 let width=a.threatWidth+.57,goal=a.foeX+side*width
 // Read only the nearer gap. A rival may pick the wrong one if the
 // second wave or a side-by-side car is already filling it.
 if(a.foeMode==='sword')goal=a.foeX+side*2.249
 if(a.eta<.152||room<2.417||abs(goal-a.x)>7||goal<1.91-road.left||goal>road.rightEdge-1.91)return
 u.turnAside=true;u.evade=goal;u.holdLine=r.t+.293
}
export function dodge(r,u,lane){
 const a=u.me
 if(!a.air&&!a.guardBeat&&!a.veil&&!a.parryArc&&(u.turnAside||r.t<u.holdLine)){
  return mix(lane,u.evade,.627+.348*u.skill)
 }
 return lane
}
export function wants(r,u,v){
 const a=u.me,id=a.id,t=r.t-u.nextAction,k=u.skill
 const end=r.total-a.s<224
 if(reach[id])twoWays(r,a)
 if(end||k<.149)return true
 if(waitGuard.has(id)){
  if(a.omen&&u.canReact||a.warning||a.fray>.47||a.leash||a.snared)return true
  if(id===44&&a.lockSlot>=0)return true
  return t>1.254+4.227*k
 }
 if(waitLine.has(id)){
  const b=selected(r,a)
  if(!b)return t>3.29+3.96*k
  // Delay a throw against visible defences, or use the opening as the
  // shield fades. No access to the other driver's keys or private plan.
  const eta=a.lockETA+(id===62?.573:.171)
  const guard=max(b.guardBeat,b.shield,b.ward,b.parryArc)
  if(guard>eta-.137&&t<3.87&&k>.243)return false
  if((id===15||id===0)&&a.nitro>82&&t<1.016)return false
  if(id===19&&a.lockRange>23&&v>0&&a.v>b.v+2&&t<1.33)return false
  if(id===56&&!b.surge&&b.nitro<23&&t<1.16)return false
 }
 if(id===13||id===36||id===32||id===50)return a.lockSlot>=0||t>1.327+2.429*k
 return true
}
export function releaseBlade(r,u){
 let a=u.me,b=a.focus,t=b.age,k=u.skill
 if(b.locked)return false
 let v=selected(r,a)
 if(!v)return t>1.393
 if(v.parryArc>.03||v.shield>a.lockETA||v.ward>a.lockETA)return false
 if(a.lockRange<14&&k>.427||a.omen&&a.eta<.417)return t>.311
 return t>.539+k*.662&&abs(v.vx)<5.1||t>1.416
}
export function replyPlan(r,u,tight){
 const c=u.control,a=u.me,k=u.skill
 c.guard=false
 if(a.reply>0){
  c.nitro=false;c.art=false
  if(a.reply>1.92||a.parryHeld)return
  let b=returnTo(r,a)
  let want=b&&b.shield<.117&&!b.ward&&abs(gap(r,a,b)*scale(r,a))>6
  if(want&&u.i!==2&&u.i!==4&&abs(c.turn)<.57)c.guard=true
  else if(loaded(a)&&!c.brake&&c.gas&&tight<44&&!u.nitroPressed)c.nitro=true
  else if(want&&a.reply<.711)c.guard=true
  return
 }
 if(a.parryArc){c.art=false;return}
 if(!a.omen||!u.canReact||!u.defence||a.shield||a.ward||a.guardBeat)return
 if(c.skill&&waitGuard.has(a.id)||a.skill&&a.id===73&&!a.focus?.fired&&a.focus?.coating){c.art=false;return}
 if(u.defence===2&&ready(a)){
  c.art=false
  if(a.eta<u.parryAt&&!a.parryHeld)c.guard=true
  if(a.nitro<27||c.guard)c.nitro=false
 }
}
