import {castCase,landCase} from './journeys/saggar.js'
import {carryGlaze,sealGlaze} from './journeys/glazeRace.js'
import {stopBoost} from './nitro.js'
import {resolveAir} from './sandScore.js'
import {mod,clamp,smooth,mix} from './data.js'
import {flight,gFall,verticalSpeed} from './grade.js'
import {launchFans,foldFans} from './rideCrane.js'
import {readSky} from './wuSong.js'
import {signal,burst,eventGain} from './moves.js'

// Acceleration along the physical length of the wind ramp. The wind is
// strongest on a slow car. Braking is still able to bring the car to rest.
export function gust(a,road){
 const w=road.span
 if(!w||w.wet||a.air||a.brake||!a.gas||a.v<.51)return 0
 const s=mod(a.s,w.loop)
 if(s<w.pre||s>=w.s)return 0
 const k=(s-w.pre)/(w.s-w.pre)
 const cap=w.min+(w.drop?10:w.soar?15:12)
 return clamp((cap*cap-a.v*a.v)/(2*Math.max(7,(1-k)*w.run)),0,w.drop?19:39)*smooth(k,0,.14)
}
export function startFlight(r,a,road,dt){
 const w=road.span
 if(!w||w.wet||a.spanFlight)return false
 const s=mod(a.s,r.map.L)
 // The exact take-off seam still supports parked tyres. Rounding after a
 // lap can put a resting axle a few ulps beyond it. Deeper into a gap the
 // gravity / recovery path must still run even if an impact killed speed.
 if(s<w.s||s>=w.e||(!a.air&&a.v<=0&&s-w.s<1e-6))return false
 let speed=a.v*Math.cos(a.velAngle)*Math.cos(w.slope)
 let now=a.air>0
 let initial=now?a.vy:verticalSpeed(a,road)
 const height=now?Math.max(0,(a.y0??road.y)+a.h-w.y1):0
 let approach=w.y2-w.y1-height
 let time=w.space/Math.max(speed,1)
 const dirty=!!a.wall||Math.abs(a.yaw)>.594||Math.abs(a.velAngle)>.26
 // A downward break follows the exit tangent. Arched bridges and cloud
 // launches supply a visible upward gust. Momentum carries the car on.
 let lift=0,ideal=0
 if(w.soar){
  let base=1.322+.683*smooth(w.space,29,79)
  const duration=Math.min(2.27,Math.max(Math.min(1.96,time)+.31,base+.34*clamp(speed/106)))
  ideal=approach/duration+gFall*duration*.5
  let required=(approach+1.574)/Math.max(time,.196)+gFall*time*.5
  lift=Math.max(0,Math.min(41,Math.max(ideal,required))-initial)
 }else if(!w.drop){
  let duration=Math.min(1.79,Math.max(1.035,time+.34))
  ideal=approach/duration+gFall*duration*.5
  const required=(approach+.891)/Math.max(time,.184)+gFall*time*.5
  lift=Math.max(0,Math.min(21.11,Math.max(ideal,required))-initial)
 }
 let oldY=a.vy,kind=w.drop?6:w.soar?5:7
 if(!now)flight(a,road,lift,kind)
 else{
  a.jump=kind
  a.vy=oldY+lift
  a.airSlope=w.slope
 }
 // Only the travelling part of the current substep is spent off the edge.
 let past=clamp((s-w.s)*w.scale/Math.max(.1,speed),0,dt)
 a.h=height+w.y1-road.y-a.vy*(dt-past)+road.bank*a.x
 a.y0=road.y
 // For the instrument use the true height of this point on the lip.
 // The changing, invisible collision chord is not ground under the car.
 a.launchY=r.map.sample(w.s,a.x,0,{},a.route).y
 a.spanFlight=w;a.launchLap=Math.floor(a.s/r.map.L)
 if(r.map.id===10){carryGlaze(r,a,w);castCase(r,a,w)}
 launchFans(r,a,w)
 a.spanClean=!dirty;a.spanSpeed=speed;a.spanTravel=a.travel
 a.lastRamp=a.s
 if(!a.bot){
  r.stats.flights++
  signal(r,'takeoff',w.title,kind)
 }
 return true
}
export function fallBack(r,a,road){
 const w=a.spanFlight
 if(!w)return false
 let pos=mod(a.s,r.map.L)
 if(pos<w.s||pos>=w.e)return false
 if(a.h>-.23&&a.air<3.54){a.h=Math.max(.0001,a.h);return true}
 // A deliberate stop right at a broken edge can miss the far lip.
 // Return to the last safe span with enough runway to try again.
 a.s=(a.launchLap||0)*r.map.L+w.pre-7/w.scale
 a.x=a.h=a.yaw=a.vx=a.vy=a.air=a.spin=a.rollAir=a.slipAngle=a.velAngle=0
 a.headingRate=a.steer=a.tireSlip=a.spinDir=a.driftTime=a.drift=a.slideDir=0
 a.v=a.bot||a.gas?24:0;a.hit=.541;a.shield=.688;a.rampHeight=0;a.lastRamp=-9999
 if(a.enamel&&!a.enamel.paid)a.enamel=null
 if(a.caseShell?.held)a.caseShell.held=false
 a.wing=null;a.railSide=0;a.splitRub=0;a.spanFlight=null;a.jump=0;a.y0=undefined;a.pitch=0;a.burst=0;stopBoost(a)
 if(!a.bot){r.stats.rescues++;a.combo=0;signal(r,'recover','回到引桥')}
 return true
}
import {landAnlan} from './journeys/anlan.js'
export function rewardLanding(r,a,p,hard){
 let w=a.spanFlight
 if(!w)return false
 a.spanFlight=null
 if(r.map.id===11&&!w.route&&w.kind==='soar')landAnlan(r,a,hard)
 const center=Math.abs(a.x)<=Math.max(1.82,.416*p.width)
 const clean=a.spanClean&&center&&Math.abs(a.velAngle)<.16&&Math.abs(a.yaw)<.331&&a.spanSpeed>=w.min-1
 const travel=Math.max(0,a.travel-a.spanTravel)
 if(!a.bot){
  readSky(r,a,w,clean)
  r.stats.flightBest=Math.max(r.stats.flightBest,travel)
  if(clean){
   r.stats.cleanLandings++
   eventGain(r,'precision','踏云',12,{distance:travel,style:w.kind})
  }
 }
 if(clean&&!w.mini)burst(a,1.574,1.091)
 // 伏龙栈只把现有的精准落地传给龙首与云气，不另加速度或可重复蓄气。
 if(clean&&r.map.id===11&&w.route===4)a.cloudTouch=r.t
 if(r.map.id===3&&!w.route){
  a.icePulse={t:r.t,s:mod(a.s,w.loop),x:a.x,clean,lap:Math.floor(a.s/w.loop)}
  if(!a.bot&&clean)r.stats.summon=(r.stats.summon||0)+1
 }
 if(r.map.id===10){sealGlaze(r,a,w,clean);landCase(r,a,w)}
 if(r.map.id===2)resolveAir(r,a,w,clean)
 foldFans(r,a,clean)
 return clean
}
