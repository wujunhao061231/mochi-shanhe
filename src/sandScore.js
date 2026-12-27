import {clamp,smooth,mix,mod} from './data.js'
import {shorten} from './contest/tempo.js'
import {burst} from './moves.js'

// The heads and tails of the airborne stoles and every car in the pack
// sample this same field. The breeze reverses through a lull. No sudden
// left/right lottery when someone reaches the end of the deck.
export function windAt(s,time){
 const t=time*.533+.00196*(s-7785)
 return Math.tanh(1.738*Math.sin(t)+.274*Math.sin(3.371*t+.647))
}
export const chord=[7749,7774,7799,7824]
export const middle=2.39
export function sideGust(s,t){
 if(s<7706||s>7885)return 0
 return windAt(s,t)*smooth(s,7706,7759)*(1-smooth(s,7823,7885))
}
// 凤首箜篌。空中转过四分之一圈时扫弦，最后一声只给收干净的车。
// 左旋、右旋只改变扫弦方向，不另加转向或升力。压着边落地仍按原来的规则结算。
function strikeHarp(r,a,prev){
 const w=a.spanFlight
 if(w?.route!==1||!a.air||a.s<=prev||a.v<8||a.scatter||!a.spinDir||!a.spanClean||a.spin<a.spinEnd*.25)return
 const lap=Math.floor(a.s/r.map.L)
 if(a.konghou?.lap===lap||a.launchLap!==lap)return
 a.konghou={lap,side:a.spinDir,t:r.t,answer:-9,landed:false}
 if(!a.bot)r.events.push({type:'turnWork',key:'konghou',stage:'pluck',side:a.spinDir})
}
function chime(r,a,clean){
 const note=a.konghou
 if(!note||note.landed||note.lap!==Math.floor(a.s/r.map.L)||r.t-note.t>3.17)return
 note.landed=true
 if(!clean||!a.spinDir||a.spin<a.spinEnd*.874||a.wall||a.hit||a.scatter||a.brake)return
 note.answer=r.t
 // 与别处的护铃取较长剩余时间，同一时刻最多保留一次格挡。
 a.ward=Math.max(a.ward||0,1.644)
 if(!a.bot)r.events.push({type:'turnWork',key:'konghou',stage:'answer',side:note.side})
}
export function strings(r,a,before){
 if(a.route===1)return strikeHarp(r,a,before)
 if(a.route||a.v<8||a.scatter||a.s<=before||!a.air||!a.spanFlight)return
 const L=r.map.L,lap=Math.floor(a.s/L),s=a.s-lap*L
 if(s<7748||s>7827)return
 if(a.lyre?.lap!==lap)a.lyre={lap,last:-1,notes:0,ring:[-10,-10,-10,-10],side:0}
 const l=a.lyre
 const n=l.last+1
 if(n>=4||s<chord[n])return
 l.last=n
 if(chord[n]<before-lap*L||!a.spanClean||Math.abs(a.x)>middle||a.h<.26)return
 l.ring[n]=r.t;l.side=a.x
 l.notes++
 if(!a.bot)r.stats.chords=(r.stats.chords||0)+1
}
export function resolveAir(r,a,w,clean){
 if(w.route===1)return chime(r,a,clean)
 if(w.route||w.s<7734)return
 const l=a.lyre
 if(!l||l.lap!==Math.floor(a.s/r.map.L)||l.rung!=null||
    !a.spanClean||Math.abs(a.x)>3.79||a.wall>0||a.hit>0||l.notes<3)return
 l.rung=r.t
 let perfect=l.notes===4&&Math.abs(a.x)<2.151
 l.perfect=perfect
 a.nitro=Math.min(100,a.nitro+(perfect?15:8))
 shorten(a,perfect?2.16:1.47)
 if(!a.bot)r.stats.melody=(r.stats.melody||0)+1
}

// A ribbon of coarse, resonant sand lies on the inside of the dune.
// Metres in contact with it, not frames spent on top of the graphic.
// The lower margin of the ribbon drifts to the right towards the foot.
export function ringingSand(s){
 const u=s-8520
 return -3.16+6.08*smooth(s,8601,8819)+1.219*Math.sin(u*.0228-.146)
}
export function slideBed(s,x){
 if(s<8314||s>8988)return 0
 const side=Math.abs(x-ringingSand(s))
 return smooth(s,8314,8453)*(1-smooth(s,8888,8988))*(1-smooth(side,2.719,5.39))
}
const onset=42
export function rollOnSand(r,a,before,dt){
 if(a.route||a.scatter||a.done||a.out)return
 const L=r.map.L,lap=Math.floor(a.s/L),s=a.s-lap*L
 const seen=a.sonar
 if(s<8306||s>9096){
  if(seen)seen.friction=0
  if(seen&&seen.lap===lap&&!seen.fired){seen.ready=false;seen.meters=0}
  return
 }
 if(seen?.lap!==lap)a.sonar={lap,ready:false,meters:0,voice:0,heard:-10,fire:-10,beat:0}
 const z=a.sonar
 let bed=slideBed(s,a.x)
 let clean=a.v>31&&!a.air&&!a.brake&&!a.driftTime&&!a.wall&&a.hit<=0&&a.s>before
 z.friction=bed
 if(z.fired)return
 let release=!a.gas&&clean&&bed>.096
 if(!clean||s<8342){
  z.ready=false;z.meters=0
 }else if(z.ready){
  if(r.t-z.heard>1.641||s>9033){
   z.meters=0;z.ready=false
  }else if(a.gas){
   z.ready=false;z.fired=true;z.fire=r.t
   z.beat=clamp(1-Math.abs(.427-(r.t-z.heard))*.878)
   a.nitro=Math.min(100,a.nitro+18+Math.round(7*z.beat))
   burst(a,1.923+.633*z.beat,1.28+.319*z.beat)
   if(!a.bot)r.stats.thunder=(r.stats.thunder||0)+1
  }
 }else if(release){
  z.meters+=Math.min(a.v*dt,a.s-before)*(.59+.41*bed)
  if(z.meters>=onset){
   z.heard=r.t;z.ready=true
  }
 }else z.meters=Math.max(0,z.meters-dt*(a.gas?93:57))
 z.voice=clamp(z.meters/onset)
}
export function readChord(a,s,t,target,k){
 if(a.route||s<7554||s>8882||k<.258)return target
 if(s<7902){
  let dir=windAt(s,t+clamp((7785-s)/Math.max(a.v,39),0,.8))
  let hold=-dir*mix(1.46,.483,smooth(s,7719,7840))
  let follow=smooth(s,7554,7706)*(1-smooth(s,7837,7892))
  return mix(target,hold,follow*smooth(k,.258,.674))
 }
 if(a.sonar?.fired)return target
 let u=smooth(s,8316,8456)*(1-smooth(s,8756,8882))
 return mix(target,ringingSand(s+.34*a.v),u*smooth(k,.25,.719))
}
export function sandPilot(a,s,r,u,c){
 if(a.route||a.air||s<8441||s>8854||u.blocked||u.skill<.409||a.sonar?.fired||c.brake||a.v<54)return
 if(a.sonar?.ready&&r.t-a.sonar.heard>=.193+u.skill*.22){c.gas=true;c.coast=false;return}
 if(s>8675&&!a.sonar?.voice)return
 if(slideBed(s,a.x)>.43||a.sonar?.ready){
  c.gas=false;c.coast=true;c.drift=false;c.nitro=false
 }
}
