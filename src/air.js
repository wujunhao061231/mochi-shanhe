import {bridgeContact} from './contest/ricePath.js'
import {underpass} from './cloudReach.js'
import {rebound} from './lakeStep.js'
import {fishLaunch,lanternLift} from './lanternSwim.js'
import {opening,working,liftForce} from './lanternBascule.js'
import {wingLoad} from './rideCrane.js'
import {keepMoon} from './wuSong.js'
import {inFlight,touchCredit,resetAirCredit} from './hangtime.js'
import {aboveFence,holdEdge} from './guardrail.js'
import {apron,flank} from './leaps.js'
import {startFlight,fallBack,rewardLanding} from './launch.js'
import {clamp,damp,mod} from './data.js'
import {signal,burst,eventGain,miniBoost} from './moves.js'
import {gFall,verticalSpeed,flight,canLift} from './grade.js'

export function vertical(r,a,dt,prev=a.s){
 if(bridgeContact(r,a,prev,dt))return
 // The width can change underneath a car in flight, especially at a
 // fork. Apply the limit on the new deck before computing its height.
 const flying=aboveFence(a)
 if(flying||a.railSide)holdEdge(a,r.map.sample(a.s,0,0,{},a.route),flying)
 const p=r.map.sample(a.s,a.x,0,{},a.route),s=mod(a.s,r.map.L)
 let ground=0,hit=null,rise=0,leaf=0,high=0
 for(let j of r.map.jumps){
  if(j.lever&&j.h<.054)continue
  if((j.route||0)!==(a.route||0))continue
  let d=s-j.s
  if(d>=-j.len&&d<=0&&Math.abs(a.x-j.x)<j.w*.5+.05&&a.lastRamp<a.s-30){
   rise=flank(j,a.x)
   high=j.h
   if(j.hoist){leaf=opening(r.t,j.hoist);high*=leaf}
   ground=high*apron(1+d/j.len)*rise
   if(rise>.0001){hit=j;break}
  }
 }
 startFlight(r,a,p,dt)
 const slope=verticalSpeed(a,p)
 if(a.air>0){
  if(a.y0===undefined)a.y0=p.y
  a.air+=dt
  // The umbrella changes descent, never the launch arc or clearance of a gap.
  let drop=a.vy<slope&&a.id===42&&a.skill&&!a.focus?.fired&&!a.spanFlight
  const glide=a.id===81&&a.skill&&a.focus?.glide>0&&!a.spanFlight
  let gravity=gFall*(drop?.562:glide?.47:1-wingLoad(a,dt))*(a.lanternRide?1-lanternLift(a,dt)/gFall:1)
  if(r.map.id===7)gravity=underpass(a,s,gravity,slope)
  if(a.wing?.call){a.wing.call=false;if(!a.bot)signal(r,'wingbeat')}
  if(drop&&a.vy-slope<-8.18)a.vy+=(slope-8.18-a.vy)*clamp(4*dt)
  a.h+=(a.vy-.5*gravity*dt)*dt+a.y0-p.y
  a.vy-=gravity*dt;a.y0=p.y
  const fallSpeed=a.vy-slope
  const tip=Math.atan2(a.vy,Math.max(17,a.v*Math.cos(a.airSlope)))
  // Retain take-off attitude then meet the road at the landing pitch.
  const align=fallSpeed<0?clamp((3-a.h)/3):0
  a.pitch=damp(a.pitch,clamp(tip-p.pitch,-.354,.323)*(.858-.74*align),9.45,dt)
  if(a.spinDir){
   a.spin+=dt
   let u=clamp(a.spin/a.spinEnd)
   a.rollAir=(u*u*(3-2*u))*a.spinDir*2*Math.PI
  }
  inFlight(r,a,dt)
  if(a===r.me&&!a.spanFlight?.drop)r.stats.peakHeight=Math.max(r.stats.peakHeight,a.airPeak||0)
  if(fallBack(r,a,p)){if(!a.air)resetAirCredit(a);return}
  if(a.h<=ground&&(fallSpeed<=.32||a.h<-.063)){
   const q=a.jump===8?rebound(r,a,p):null
   if(q?.next)return
   const elapsed=a.air
   let timed=elapsed+(q?.elapsed||0),trick=!!a.spinDir&&a.spin>=a.spinEnd*.874
   const hard=clamp(Math.abs(fallSpeed)/15,.12,1.31)
   const natural=a.jump===4
   const runway=a.spanFlight
   const precision=rewardLanding(r,a,p,hard)
   if(r.cassia)keepMoon(r,a)
   a.lanternRide=null
   a.h=ground;a.air=0;a.vy=0;a.jump=0;a.fall=.29;a.spinDir=0;a.spin=0;a.rollAir=0
   a.spring=-2.613*hard;a.pitchRate=-.585*hard;a.pitch*=.178
   if(!natural||timed>.47){
    if(runway?.mini)miniBoost(r,a,false,true)
    else if(q?.clear)burst(a,trick?2.25:1.875,trick?1.796:1.612)
    else if(!natural)burst(a,trick?1.812:timed>1.36?1.362:.961,trick?1.482:.811)
    else burst(a,.39,.663)
    if(a===r.me){
     r.stats.air+=timed;r.stats.longestAir=Math.max(timed,r.stats.longestAir)
     if(trick)r.stats.tricks++
     eventGain(r,'land',trick?'回旋落地 · 凌空加速':'凌空 '+timed.toFixed(1)+' 秒',touchCredit(a,elapsed,natural,trick)+(q?.clear?7:0),{duration:timed,trick,hard,natural,precision,peak:a.airPeak,stored:a.airStored+(q?.stored||0),skim:q?.clear})
    }
   }else if(a===r.me){
    r.stats.air+=timed;r.stats.longestAir=Math.max(timed,r.stats.longestAir)
    r.events.push({type:'land',text:'掠过坡顶',duration:timed,trick:false,hard,natural,val:0,stored:a.airStored})
   }
   resetAirCredit(a)
  }
 }else{
  a.h=ground;a.y0=p.y
  a.pitch=damp(a.pitch,hit?Math.atan(high*rise/(hit.len*p.scale)):0,21.6,dt)
  if(a.v>0&&a.rampHeight>.121&&ground===0){
   const departing=a.fromLeaf
   let kick=Math.min(a.v*.276,clamp(a.v*.106+2.05,4,12.2))*(a.slopePower??1)*Math.cos(a.velAngle)
   if(departing)kick=liftForce(a,departing)
   a.h=a.rampHeight
   if(r.map.id===1)kick=fishLaunch(r,a,kick)
   flight(a,p,kick,1)
   if(a===r.me){
    signal(r,'jump','飞跃')
    a.rampTime=r.t
   }
  }else if(!hit&&canLift(r.map,a,p)){
   flight(a,p,.072,4)
  }
 }
 // A glancing wheel gets less lift and one short roll impulse.
 a.camber=0
 if(hit){
  a.slopePower=hit.power*(.246+.754*rise)
  a.camber=clamp((flank(hit,a.x+.57)-flank(hit,a.x-.57))*.186*ground,-.174,.174)
 }
 if(hit?.hoist&&!a.air){
  const f=a.fromLeaf??={}
  f.fraction=leaf*rise;f.ratio=high*rise/hit.len
  f.up=rise*working(r.t,hit.hoist)
 }else if(a.fromLeaf)a.fromLeaf=null
 a.rampHeight=ground
 if(!flying&&aboveFence(a))holdEdge(a,p,true)
}
