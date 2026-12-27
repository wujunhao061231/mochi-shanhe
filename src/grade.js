import {resetAirCredit} from './hangtime.js'
import {clamp} from './data.js'

// The road coordinate is horizontal arclength, while speed is measured
// tangent to the deck. Smooth derivatives over several wheelbases, then
// reuse them at every suspension substep.
// A skill may reuse a launch impulse, but it owns neither a water-skip
// record nor a drum platform. A real bridge can still take over midair.
export const KUN_FLIGHT=10,COPTER_FLIGHT=11,RAFT_FLIGHT=14
export const gFall=19.8
export function gradients(rows,delta,closed=true){
 const n=rows.length,k=Math.ceil(7.3/delta)
 for(let i=0;i<n;i++){
  let a=closed?i-k:Math.max(i-k,0),b=closed?i+k:Math.min(i+k,n-1)
  let before=rows[(a+n)%n],after=rows[b%n],p=rows[i]
  let run=(b-a)*delta*(closed?p.scale||1:1)
  p.vertical=(after.pitch-before.pitch)*Math.cos(p.pitch)/run
  p.twist=(after.bank-before.bank)/run
 }
}
export function contactLoad(a,p){
 if(a.air)return 0
 let tangent=a.v*Math.cos(a.velAngle)/(1-clamp(a.x*p.curve,-.3,.3))
 let change=(p.vertical*tangent+2*(p.deckSlope||0))*tangent
 if(p.flex||p.flexA)change+=p.flexA+a.vx*(a.vx*p.flexX+2*(p.flexV+p.flexTurn*tangent))
 return Math.cos(p.pitch)+change/gFall
}
export function rubber(load){
 // Even unloaded, the front tyres have a little authority from aero.
 return clamp(1+(load-1)*(load>1?.125:.423),.568,1.21)
}
export function verticalSpeed(a,p){
 let tangent=a.v*Math.cos(a.velAngle)/(1-clamp(a.x*p.curve,-.35,.35))
 const roll=clamp(p.twist*a.x,-.061,.061)
 return tangent*(Math.sin(p.pitch)+roll*Math.cos(p.pitch))*(1-.051*a.drift)+p.bank*a.vx+(p.deckV||0)
}
export function flight(a,p,kick,kind){
 let slope=verticalSpeed(a,p)
 a.y0=p.y
 a.vy=slope+kick
 a.h=Math.max(.017,a.h)
 resetAirCredit(a)
 a.air=.0001;a.jump=kind
 a.airSlope=p.pitch
 a.rollLift=p.bank
 a.airRise=kick
 a.lastRamp=a.s
 a.rampHeight=0
}
export function canSpin(a,road){
 return a.air>0&&a.jump!==RAFT_FLIGHT&&a.jump!==4&&(a.jump!==8||a.skims?.n===3)&&!a.spinDir&&a.air<.648&&a.vy-verticalSpeed(a,road)>1.77
}
export function canLift(t,a,p){
 if(t.short)return false
 if(p.span&&!p.span.wet&&((a.s%t.L)<p.span.e+6/p.scale))return false
 if(t.id<5||a.fall>0||a.wall>0||a.v<49||a.lastRamp>a.s-74||a.mergeTime>0)return false
 let load=contactLoad(a,p)
 if(load>-.039)return false
 // Predict the tangent's clearance to reject sub-wheelbase blips and
 // merge seams that would otherwise continually retrigger landings.
 let dt=.277,rate=a.v*Math.cos(a.velAngle)*Math.cos(p.pitch)/(1-clamp(a.x*p.curve,-.35,.35))/p.scale
 let q=t.sample(a.s+dt*rate,a.x+dt*a.vx,0,{},a.route)
 return p.y+verticalSpeed(a,p)*dt-.5*gFall*dt*dt-q.y>.255
}
