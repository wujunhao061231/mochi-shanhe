import {clamp,damp,mod,smooth} from './data.js'
import {red} from './transmission.js'
import {gFall} from './grade.js'
import {opening} from './lanternBascule.js'
import {flank} from './leaps.js'

// The signed wheel speed is positive in the direction of the bonnet.
// Below walking / manoeuvring speed the rolling constraint replaces the
// tyre-slip solver, which is singular at zero longitudinal velocity.
export function manoeuvre(a,road,car,dt,assist){
 const v=a.v, speed=Math.abs(v), dir=Math.sign(v)
 const lock=.496-.173*smooth(speed,4,11)
 a.tyreAngle=a.steer*lock
 a.tireSlip=0
 a.front=0;a.rear=0
 if(!speed){
  // Static friction and hill hold. Leave both position and yaw alone.
  a.vx=a.lat=a.headingRate=a.slipAngle=0
  a.velAngle=a.yaw
  return
 }
 const axle=car.wheelbase
 const tangent=Math.tan(a.tyreAngle)
 const beta=Math.atan(.495*tangent)
 const omega=road.curve*Math.cos(a.yaw+beta)/(1-clamp(a.x*road.curve,-.35,.35))
 // A rolling front axle follows the driver's lock, including in reverse.
 const curvature=Math.cos(beta)*tangent/axle
 const rack=curvature+(a.bot?omega*(assist===2?.998:assist===1?.784:0)-(1-Math.abs(a.steer))*(assist===2?.286:assist===1?.175:.086)*dir*a.yaw:0)
 a.headingRate=v*rack
 a.yaw=clamp(a.yaw+v*(rack-omega)*dt,-1.107,1.107)
 a.velAngle=clamp(a.yaw+beta,-1.181,1.181)
 a.slipAngle=a.yaw-a.velAngle
 a.vx=v*Math.sin(a.velAngle)
 a.lat=v*v*rack
 a.x+=a.vx*dt
}

// S brakes the forward gears first. A brief neutral detent lets a
// driver stop cleanly. Both pedals hold, W brakes a moving reverse gear.
export function pedal(a,input,dt){
 const brake=!!input.brake,gas=!!input.gas&&!input.coast
 const ground=!a.air&&!a.spanFlight
 const select=!a.bot&&brake&&!gas&&ground&&a.v<=0
 a.reverseHold=select?Math.min(.32,(a.reverseHold||0)+dt):0
 a.reverseDrive=select&&(a.v<0||a.reverseHold>=.173)
 a.brake=a.v<0?gas:brake&&!a.reverseDrive
 a.gas=gas&&!brake&&a.v>=0
}

export function backing(a,p,car,dt){
 const prior=a.v,thrust=a.reverseDrive
 const grip=clamp(car.grip*p.grip,.66,1.24)
 const grade=gFall*Math.sin(p.pitch)
 if(a.brake){
  a.v=Math.min(0,a.v+Math.max(9,23.62*grip-grade)*dt)
 }else if(thrust){
  const fraction=clamp(-a.v/11.12)
  const force=clamp(10.29*grip+grade,4.35,15.26)
  a.v=Math.max(-11.12,a.v-force*(1-fraction**2)*dt)
 }else{
  a.v=Math.min(0,a.v+clamp(5.22-grade,2.46,11.5)*dt)
 }
 if(a.v>-.012)a.v=0
 a.acc=(a.v-prior)/dt
 const on=a.v<0
 a.gear=on?-1:1
 a.revLimit=false;a.shift=0;a.clutch=0
 a.rpm=damp(a.rpm,red(a.id)*(.131+(thrust?.116:0)-a.v*.038),12,dt)
 a.load=damp(a.load,thrust?.631:.057,12,dt)
}

// A driver backing up cannot launch backwards across a one-way chasm.
// Stop with the rear wheels still on the landing. A steep jump also has
// a closed vertical rear face, but the sides are open for passing.
export function reverseLimit(t,a,distance,time=0){
 const s=mod(a.s,t.L),scale=t.forks[a.route-1]?.scale||1
 let clearance=-Infinity
 for(let w of t.spans)if(w.route===a.route&&!w.wet&&s>=w.e)clearance=Math.max(clearance,(w.e-s)*scale+1.881)
 for(let j of t.jumps){
  if((j.route||0)!==a.route||s<=j.s||Math.abs(a.x-j.x)>j.w*.5+.31)continue
  if(j.lever||j.hoist){
   const rise=j.h*flank(j,a.x)*(j.hoist?opening(time,j.hoist):1)
   if(rise<=.121)continue
  }
  clearance=Math.max(clearance,(j.s-s)*scale+1.812)
 }
 if(distance>=clearance)return distance
 a.v=0;a.vx=0;a.acc=0;a.gear=1;a.reverseDrive=false
 return Math.min(0,clearance)
}
