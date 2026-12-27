// 玩家转向只有本车速度、车轮、输入和碰撞的反馈。这里没有赛道、横向坐标或目标切线。
// 角度使用周期表示，跨过 ±π 后仍在同一条世界线前进。
import {FREE as F,radians as rad} from './handling.js'
import {clamp,damp,mix,smooth} from './data.js'
import {alignAxes} from './arcade.js'
import {brakeLoad} from './driftHands.js'
const {sin,cos,abs,atan2,sign,max}=Math
export const wrap=x=>atan2(sin(x),cos(x))
export function driveByHand(a,input,dt,c,external=0){
 const v=a.v,speed=abs(v),raw=clamp(input.turn||0,-1,1),side=a.slideDir
 const active=a.driftTime>0&&!a.air
 const before=a.vx,slip=wrap(a.yaw-a.velAngle)
 const same=raw*a.steer>0
 a.steer=damp(a.steer,raw,raw===0?F.unwind:same?F.wheelResponse:25,dt)
 if(abs(a.steer)<.0001)a.steer=0
 a.turnAge=raw===0?0:(raw*a.lastTurn>0?a.turnAge:0)+dt
 a.lastTurn=raw
 const hand=clamp(side*(raw*.71+a.steer*.29))
 const entry=active?1-smooth(a.driftTime,.04,F.entryTime):0
 const trail=brakeLoad(a),braking=input.brake||!a.gas
 const pedal=smooth(speed,3,10)
 // 收油产生短时前轴载荷，逐渐建立和消退。只在入漂同侧有舵量时转为更紧的弧线。
 const corner=active&&!a.sailSlip&&!a.pivot
 // 只响应玩家双刹和打舵时长。任何地方都能甩头，过了半圈仍可继续转。
 const pressing=corner&&input.brake&&input.drift&&hand>.32&&raw*side>.32
 a.pinAge=pressing?(a.pinAge||0)+dt:0
 a.pinLoad=smooth(a.pinAge,F.pinDelay,F.pinBuild)*smooth(speed,13,25)*smooth(hand,.32,.86)
 const loadIn=corner&&(input.coast||input.brake)&&hand>.1
 a.liftAge=loadIn?(a.liftAge||0)+dt:0
 // 脚刹已使车速和转弯半径同时下降，附加的前轴载荷比单纯收油小。
 const biteIn=input.brake?F.brakeBite:F.coastBite
 const sustain=input.brake?F.brakeGrip:F.coastGrip
 const frontShift=loadIn?mix(biteIn,sustain,smooth(a.liftAge,.07,F.coastTime))-1:0
 a.liftLoad=corner?damp(a.liftLoad||0,frontShift,loadIn?F.coastRise:F.coastFall,dt):0
 // 低速由轴距和最大转角限定半径，高速平滑趋近最大角速度。
 // 转向量只由当前输入及本车状态决定。松方向键仅令角速度趋零，保留已有航向。
 const rackRadius=c.wheelbase/Math.tan(F.parkingLock)
 // 挪车时保留打满的机械转角，驶离低速区后逐渐减小舵比。
 const fast=smooth(speed,F.highStart,F.highFull)
 // 撞停后只在主动向墙外打方向时提高低速舵比。松手或离墙即恢复，绝不代打方向。
 const peel=a.rubbing&&a.rubbing*raw<0&&!a.air&&v>0?1-smooth(speed,9,24):0
 const yawLimit=mix(mix(F.crawlRate,F.gripRate*mix(1,F.highGrip,fast),smooth(speed,4,15)),F.wallTurn,peel)
 const radiusGrip=Math.sqrt(Math.hypot(rackRadius**2,(speed/yawLimit)**2))
 const tip=mix(F.tipIn,1,smooth(a.turnAge,0,F.steerRamp))
 const grip=mix(1,1.08,clamp((c.grip-1)*3))
 let k=raw*tip*grip*(braking?F.steerBrake:1)/radiusGrip,target=0
 let response=raw?F.steerIn:F.steerOff,front=F.regrip,loadTurn=0
 if(active){
  if(a.driftTime<=dt*1.01){
   a.slideArc=0
   a.releaseTime=F.releaseFade
   // 换边时后轮已在滑，避免把第一次甩尾冲量叠加给内侧的反向漂移。
   a.freshEntry=abs(slip)<.06&&a.modelLoad<.12&&trail===0
  }
  const speedLoad=smooth(speed,F.transitionStart,F.transitionEnd)
  const attack=corner&&a.freshEntry?speedLoad:0
  const flick=smooth(a.flickLeft||0,0,F.flickHold*.68)*smooth(F.flickHold-(a.flickLeft||0),0,.065)
  const bite=(F.turnAttack-1)*attack*entry+a.liftLoad*speedLoad+F.flickGain*flick
  // 整个滑杆范围都改变实车弧线。默认角沿用原半径，普通转向和手刹掉头不变。
  const requested=a.driftSetting??F.slip
  const reference=F.fullRadius+(F.slip-requested)*F.radiusPerDegree*hand*speedLoad
  // 点刹的收紧量随载荷消退。中高速的半径随车速缓变，防止刹慢后满舵突然切进内墙。
  const delta=speed-F.baseSpeed,near=clamp(delta,0,F.radiusBand)
  const radius=reference+F.speedSlope*near+F.outerSlope*(delta-near)-F.trailRadius*trail
  // 松开时延续一点转向惯性。摇杆微动只按舵量恢复，不能让 2% 的输入跳成三成满舵。
  const intent=clamp(side*raw)
  a.releaseTime=Math.min((a.releaseTime??F.releaseFade)+dt,F.releaseFade*(1-intent))
  const turn=mix(F.coastLock*(1-smooth(a.releaseTime,.024,F.releaseFade)),1,hand)
  const power=a.sailSlip?.62:a.driveSlide&&!a.surge?.932:1
  // 手刹掉头到高速定圆在角速度域衔接，避免中速下漂移半径突然变大。
  const rate=mix(F.slideRate*F.fullRadius/reference,speed/radius,smooth(speed,F.slideBlend,F.rollBlend))
  const arc=mix(2.76,rate,smooth(speed,F.pivotFade,F.slideBlend))
  const lock=Math.min(F.handLock/c.wheelbase,arc/max(speed,.1))
  k=side*turn*lock*power*mix(1,F.brakingTuck,trail)
  k*=1+hand*bite
  const deepRadius=F.pinRadius+.065*(F.slip-requested)
  // 刹车持续一段时间后，后轮回抓，降低持续转速，给松键和补方向留时间。
  // 不看车头已转的角度，不锁定退出方向。
  const carry=mix(1,F.pinCarry,smooth(a.pinAge,F.pinEase,F.pinSettle))
  const tight=carry*Math.min(1/deepRadius,F.pinRate/Math.max(1,speed))
  k=mix(k,side*turn*tight,a.pinLoad)
  // 短弯先让前轮带出方向，持续沿同一侧划弧时车尾才逐步展开。
  const span=rad(F.arcFull)
  const turning=max(0,side*a.arcRate)
  a.slideArc=Math.min(span,(a.slideArc||0)+turning*dt*intent)
  const depth=smooth(a.slideArc,rad(F.arcStart),span)
  const full=mix(F.lowSlip,requested*mix(F.firstLoad,1,depth),speedLoad)
  const lockLoad=clamp(a.liftLoad/max(.001,F.coastGrip-1))*hand*speedLoad
  // 微松方向先放宽走线，车尾保留与实际转速成比例的侧滑，回按不从头起漂。
  const retained=clamp(turning/max(.01,arc))*F.retainSlip
  const pressure=mix(hand,max(hand,intent,retained),speedLoad)
  const angle=mix(F.loose,full,pressure)+2.7*trail+F.coastSlip*lockLoad+F.flickAngle*flick*hand
  target=side*rad(a.sailSlip?9:Math.min(F.maxSlip,angle))
  loadTurn=lockLoad
  response=mix(F.holdRate,mix(F.baseEntry,F.driftStart,attack),entry)
  response=mix(response,F.coastEntry,Math.max(flick,lockLoad))
  // 高速入弯保持响应距离，二次打舵承接上一段的滑动。
  response*=1+fast*.17
  // 保留手刹、只松开方向时，先放开弧线再收车尾，给内侧险情留出修正空间。
  response=mix(F.relaxRate,response,smooth(intent,0,.12))
  response=mix(response,F.pinBite,a.pinLoad)
  front=F.slipResponse
 }else if(a.driftPhase==='Exit'){
  // 退漂时只消除车头和速度的夹角，轻点反打收尾，持续反打继续转弯。
  k*=a.counterExit?smooth(a.phaseTime,0,.044):1
  response=F.turnOut
  front=a.counterExit?F.counterResponse:F.releaseResponse
 }else if(a.air){
  k*=.18;front=6.8
 }
 if(a.pivot){
  const rackLock=a.steer*F.handLock/c.wheelbase
  k=active?sign(rackLock)*Math.min(abs(rackLock),abs(k)):rackLock
  response=22
 }
 const lock=active?mix(2.76,F.pinRate,a.pinLoad):1.91
 const desired=clamp(v*k,-lock,lock)
 const across=desired*a.arcRate<0
 a.arcRate=damp(a.arcRate,desired,across?(active?F.switchRate:F.steerAcross):response,dt)
 if(!v||abs(a.arcRate)<.00001)a.arcRate=0
 const omega=a.arcRate+external/max(10,speed)
 // 从当前角速度继续转动。方向键松开、重新按入、反打、点氮气都不重设摆尾进度。
 // 换边跨过零度前沿用反打速度，不必先停在正中再起一次漂。
 const crossing=active&&side*slip<0
 const counter=!active&&a.driftPhase==='Exit'&&a.counterExit
 // 轻点保持原先的细小摆动。按稳后逐渐提高摆速，反打换边沿用上一弯的角动量。
 const ramp=a.freshEntry?smooth(a.driftTime,F.softTap,F.swingTime):1
 const swingLimit=mix(F.tipDegPerSec,mix(F.slipDegPerSec,F.coastDegPerSec,loadTurn),ramp)
 const limit=active?swingLimit:counter?F.counterDegPerSec:F.exitDegPerSec
 const vmax=rad(crossing?mix(limit,F.switchSpeed,smooth(abs(slip),0,rad(24))):limit)
 const err=target*pedal-slip
 const wanted=vmax*Math.tanh(err*(active?F.angleGain:F.releaseGain)/vmax)
 const prior=a.slipRate||0
 // 逼近目标时提前卸掉角速度，松键后不向另一边二次弹回。
 const settle=mix((active?F.angleGain:F.releaseGain)*3.8,front,smooth(abs(err),rad(2),rad(14)))
 // 松键当帧不直接套用满阻尼，尤其起漂未完成时，先消掉向外的摆速再收尾。
 // 不插值车头角度，换边时仍能从当前转速连续通过零点。
 const easing=!active&&a.driftPhase==='Exit'&&!a.air?1-smooth(a.phaseTime,0,F.releaseRamp):0
 // 只在同侧重新打舵时卸掉向回摆的惯性。略过坐标变换产生的微小舍入速度。
 const retake=active&&!crossing&&raw*side>0&&prior*side< -rad(2)&&err*side>0
 const responseRate=retake?max(settle,F.retakeResponse):mix(settle,Math.min(F.releaseStart,settle),easing)
 const rate=damp(prior,wanted,responseRate,dt)
 const beta=slip+(prior+rate)*.5*dt
 const old=a.yaw
 a.velAngle=wrap(a.velAngle+omega*dt)
 a.yaw=wrap(a.velAngle+beta)
 a.headingRate=wrap(a.yaw-old)/dt
 a.slipRate=rate
 a.vx=sin(a.velAngle)*v
 a.x+=a.vx*dt
 a.crossAcc=(a.vx-before)/dt
 a.lat=omega*v
 alignAxes(a)
 a.modelLoad=damp(a.modelLoad,active?1:0,active?12:front,dt)
 // 车模侧滑以两向量的真实夹角为主，额外偏航只作轻微点缀。
 const load=clamp(beta/rad(F.slip),-1,1)
 a.visualYaw=damp(a.visualYaw,rad(F.body)*load,16,dt)
 a.visualRoll=damp(a.visualRoll,rad(F.lean)*load,10,dt)
 const wheel=active||a.pivot?Math.atan(k*c.wheelbase):Math.atan(a.steer*c.wheelbase/radiusGrip)
 a.tyreAngle=clamp(wheel-beta*.84,-.57,.57)
 a.tireSlip=damp(a.tireSlip,a.air?0:clamp(abs(beta)*1.64+.18*smooth(abs(a.lat),49,83)),11,dt)
}
// 路面参数只在移动后用于换坐标。两向量同转，车的世界航向不因路面弯曲而变化。
export function changeFrame(a,from,to){
 const delta=wrap(to.heading-from.heading)
 a.velAngle=wrap(a.velAngle-delta);a.yaw=wrap(a.yaw-delta)
 a.vx=sin(a.velAngle)*a.v
 alignAxes(a)
}
// 碰撞冲量只改变横分量，保留沿路速度的正负。asin 会将逆行车强迫转向前方。
export function slideImpulse(a,change){
 const old=a.velAngle
 const z=a.v*cos(old)
 const x=a.vx+change
 if(abs(a.v)<.05){a.vx=0;return}
 a.velAngle=wrap(atan2(x*sign(a.v),z*sign(a.v)))
 a.vx=sin(a.velAngle)*a.v
 alignAxes(a)
}
