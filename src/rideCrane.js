import {clamp,damp,mod,smooth} from './data.js'
import {burst} from './moves.js'

// Choose a glide or a roll while clearing the channel.
// In flight the paired crane gust acts on the open ink feathers. Pressing
// the accelerator folds them in, taking the remaining current forward.
export function launchFans(r,a,w){
 if(r.map.id===0&&w.route===0&&!w.wet){
  a.wing={age:0,open:0,wait:0,spent:false,beat:0,drive:0,ready:false,closing:0,paid:false}
 }
}
export function wingLoad(a,dt){
 const f=a.wing
 if(!f||f.closing||!a.spanFlight)return 0
 f.age+=dt
 f.beat=Math.max(0,f.beat-dt)
 const enabled=!f.spent&&!a.spinDir&&!a.brake&&a.spanSpeed>39&&a.hit<=0
 const action=enabled&&f.age>.104&&f.age<1.576
 if(!enabled&&!f.spent){
  f.spent=true;f.ready=false
 }
 if(action&&!a.gas){
  f.wait=Math.min(.877,f.wait+dt)
  f.ready=f.wait>=.273&&f.age<1.567
 }
 if(action&&a.gas&&f.wait>.019){
  if(f.ready&&f.age<1.562&&f.age>.418&&a.vy>-5.67){
   f.drive=1.176;f.caught=true
   f.beat=.497;f.call=true
  }
  f.ready=false;f.spent=true
 }
 if(f.age>=1.576){f.spent=true;f.ready=false}
 const fill=action&&!a.gas?1:0
 f.open=damp(f.open,fill,fill?6.561:3.826,dt)
 return f.open*(.188+.09*smooth(a.v,33,82))*smooth(f.age,.104,.317)
}
export function rideGust(a,dt){
 const f=a.wing
 if(!f)return
 f.drive=Math.max(0,f.drive-dt)
 if(a.hit>0||a.scatter||a.brake||a.spinDir){
  f.drive=0;f.caught=false;f.beat=0;f.open*=Math.exp(-9*dt)
 }
 if(!a.air||!a.spanFlight){
  if(f.closing)f.closing=Math.max(0,f.closing-dt)
  f.open*=Math.exp(-5.41*dt)
  if(!f.closing)a.wing=null
 }
}
export function foldFans(r,a,clean){
 const f=a.wing
 if(!f)return
 f.closing=.655
 f.paid=!a.spinDir&&f.caught&&clean&&a.gas
 if(!f.paid)return
 // A successful beat buys a longer exit burst. The roll still pays the
 // larger immediate thrust and the bonus nitro on an ordinary landing.
 burst(a,2.61,1.531)
 if(!a.bot)r.stats.wings=(r.stats.wings||0)+1
}
export function wingPilot(r,a,u,c){
 if(!a.wing||!a.air||!a.spanFlight||u.skill<.374||a.spinDir)return
 const w=a.wing
 if(Math.sin(a.seed*2.142+r.p.car*.411+a.launchLap)>.253)return
 c.drift=false
 if(w.age>.146&&w.age<.941+.112*Math.sin(a.seed)&&!w.spent){
  c.coast=true;c.gas=c.nitro=c.brake=false
 }else if(!c.brake){c.gas=true;c.coast=false}
}
