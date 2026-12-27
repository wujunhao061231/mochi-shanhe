import {CLOCK} from './contest/hours.js'
import {NITRO as N} from './handling.js'

// 档位在按下时锁定，随后倒计时按固定速率消耗。下一槽可以同时蓄气。
// 档位独立于时长，调成相同时长时也能区分大小满。
export const MIN_INK=N.half,FULL_INK=N.capacity
export const SHORT=MIN_INK/N.normalBurn,LONG=FULL_INK/N.fullBurn
export const STRIKE=N.launchTime
export const reading=a=>Math.max(0,Math.min(FULL_INK,Math.floor(a.nitro)))
export const loaded=a=>a.nitro>=MIN_INK&&!a.surge&&!a.blindBoost&&!a.eclipse
export const isFull=a=>a.surgeTier>0?a.surgeTier===2:a.surgeSpan===LONG
export const tierFor=ink=>ink>=FULL_INK?2:ink>=MIN_INK?1:0
export const readyToFire=(r,input,ink=r.me.nitro)=>!!(input.nitro&&!r.nitroPressed&&r.me.gas&&!r.me.brake&&r.me.v>=0&&!r.me.scatter&&ink>=MIN_INK&&loaded(r.me))

// 在同款车、平路、无技能和尾流的条件下，二档的目标极速精确按一档倍数设定。
export const speedFactor=a=>N.normalSpeed*(isFull(a)?N.fullOverNormal:1)*(a.splashNitro?N.splashSpeed:1)
export function boostKick(a){
 if(!a.boost||!isFull(a)||STRIKE<=0||a.surge<=a.surgeSpan-STRIKE)return 0
 const t=Math.max(0,(a.surgeSpan-a.surge)/STRIKE)
 return (1-t)*(1-t)*(1+2*t)
}
export function thrust(a){
 const extra=a.splashNitro?N.splashForce*Math.max(0,1-(a.surgeSpan-a.surge)/N.splashKick):0
 return extra+(isFull(a)?N.fullAcceleration+N.launchExtra*boostKick(a):N.normalAcceleration)
}
export function stopBoost(a){
 a.splashNitro=false
 a.timeWater=0
 a.surge=a.surgeTier=a.surgeSpan=a.surgeReturn=0
 a.boost=false
 a.drawWind=0
}
export function tickBoost(a,dt){
 if(!a.surge)return
 if(a.eclipse){a.eclipse.held+=dt;return}
 let delta=dt
 if(a.timeWater>0&&a.surge<=CLOCK.slowEnd){
  const q=Math.min(a.timeWater,dt*CLOCK.slowRate)
  a.timeWater-=q;delta-=q
 }
 a.surge=Math.max(0,a.surge-delta)
 if(a.heldWing>0&&a.surgeSpan-a.surge>.159){
  const returned=Math.min(a.heldWing,38*dt,Math.max(0,FULL_INK-a.nitro))
  a.nitro+=returned
  a.heldWing=Math.max(0,a.heldWing-returned)
 }
 if(a.surge>1e-9)return
 if(a.surgeReturn>0)a.nitro=Math.min(FULL_INK,a.nitro+a.surgeReturn)
 stopBoost(a)
}
