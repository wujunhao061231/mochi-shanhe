import {DRIFT as D,FREE,radians} from './handling.js'
import {clamp,smooth,damp,mix} from './data.js'
import {cue} from './driveCues.js'

// 对玩家的手刹意图只判一次。输入不指定目标道路，不修改位置。
// brakeWindow 记录入漂之前的一次点刹。持续刹车及倒车都不预存该动作。
// freeKey 记录两键松开的间隔。惯性漂移必须由玩家再次按回同一个方向。
// 空格按住，起漂轻点方向、短暂回中、再按同侧。只承认第一次放舵，避免连续修线误触。
function flick(r,a,steer,dt,allow){
 a.flickLeft=Math.max(0,a.flickLeft-dt)
 if(!allow||a.driftTime>FREE.flickTap+FREE.flickPause||steer===-a.flickSide){
  a.flickSpent=true;a.flickGap=0
  if(!allow)a.flickLeft=0
  return
 }
 if(a.flickSpent)return
 if(!steer){
  if(a.driftTime<FREE.flickBegin||!a.flickGap&&a.driftTime>FREE.flickTap)a.flickSpent=true
  a.flickGap+=dt
 }else if(a.flickGap){
  if(a.flickGap>=FREE.flickBegin&&a.flickGap<=FREE.flickPause&&Math.abs(a.lastTurn||0)<.1){
   a.flickLeft=FREE.flickHold
   cue(r,'onDriftShift',{side:steer,style:'flick'})
  }
  a.flickSpent=true;a.flickGap=0
 }
}
export function readHands(r,input,dt,a,can,steer,hand){
 const active=a.driftTime>0
 const brake=!!input.brake
 const ready=can&&!a.waitRelease
 const steady=ready&&a.gas&&!brake&&!a.hit&&!a.rubbing
 a.driveSlide=false
 if(a.freeDrive&&active)flick(r,a,steer,dt,steady&&hand&&!a.lateBrake&&!a.sailSlip&&a.v>FREE.transitionEnd)
 a.lateBrake=Math.max(0,(a.lateBrake||0)-dt)
 if(!active&&can&&!hand&&brake){
  a.brakeHold=(a.brakeHold||0)+dt
  a.brakeWindow=a.brakeHold<=D.brakeMax?D.brakeMemory:0
 }else{
  a.brakeHold=0
  a.brakeWindow=can?Math.max(0,(a.brakeWindow||0)-dt):0
 }
 if(!steady||hand||steer&&steer!==a.floatSide){
  a.freeKey=0;a.floatSide=0
 }else a.freeKey=Math.max(0,(a.freeKey||0)-dt)
 if(active&&a.sailSlip&&hand&&ready){
  a.sailSlip=false
  cue(r,'onDriftShift',{side:a.slideDir,style:'hand'})
 }
 if(active&&!hand&&!a.sailSlip&&steady&&!steer&&!a.lateBrake&&
    a.driftTime>=D.floatMin&&a.driftTime<=D.floatMax&&
    a.slipAngle*a.slideDir>radians(1.18)&&Math.abs(a.slipAngle)<=radians(a.freeDrive?FREE.maxSlip:D.floatDeg)){
  a.freeKey=D.floatMemory
  a.floatSide=a.slideDir
 }
 const glide=steady&&!hand&&steer&&(active?a.sailSlip&&steer===a.slideDir:a.freeKey>0&&steer===a.floatSide)
 const slide=!!(glide||ready&&hand&&(active||steer))
 a.sailSlip=!!glide
 if(!slide){
  a.lineBrake=0;a.lateBrake=0
  return false
 }
 if(!active){
  a.lateBrake=a.brakeWindow&&!brake&&!glide?D.brakeSpan:0
  a.brakeWindow=a.brakeHold=a.freeKey=a.floatSide=0
 }
 // 仅保留 Tab 对照版的直线侧滑。自由驾驶的制动始终允许玩家改变走线。
 if(!a.freeDrive&&hand&&brake&&active&&a.driftTime*1000>=D.lineMinMs&&
   (a.lineBrake||Math.abs(a.slipAngle)>radians(D.lineMinDeg))){
  if(!a.lineBrake){
   // 记录车身相对速度的角度。此后不跟方向盘或赛道转，惯性沿切线向前。
   const limit=radians(D.maxSlipDeg)
   a.lineBrake=clamp(a.slipAngle,-limit,limit)
   a.lateBrake=0
   cue(r,'onDriftShift',{side:a.slideDir,style:'line'})
  }
 }else a.lineBrake=0
 a.driveSlide=!a.lineBrake&&steady&&!!(a.surge>0||a.burst>.05&&a.burstMode>.61)
 return true
}
export const brakeLoad=a=>smooth(a.lateBrake||0,0,D.brakeSpan)
export const slideName=a=>a.freeDrive&&a.brake?'brake':a.sailSlip?'glide':a.lateBrake?'trail':a.driveSlide?'push':'hand'
export function lateralCurve(a){
 if(a.sailSlip)return D.floatArc
 return (1+(D.brakeCurve-1)*brakeLoad(a))*(a.driveSlide?D.powerArc:1)
}
export function scrubLoad(a,base){
 if(a.lineBrake)return base*.045
 if(a.sailSlip)return D.floatDrag*base
 const bite=1-smooth(a.driftTime,0,D.entryTime)
 // 初段短促失速，定圆后用较轻的滑动损耗保住油门响应。
 return base+D.entryLoss*bite+D.brakeLoss*brakeLoad(a)
}
