// 飞白 · 平面街机控制。米、秒、弧度。道路坐标里 x 向右，z 向前。
// 两个单位向量独立积分。轨道切线转动时一起换基，夹角不随赛道改变。
// 碰撞/分岔/腾空使用 yaw 和 velAngle 的物理投影，模型附加角只交给渲染。
import {clamp,mix,damp,smooth} from './data.js'
import {DRIFT as D,STEER as S,radians} from './handling.js'
import {lateralCurve,brakeLoad} from './driftHands.js'
const {sin,cos,abs,max,min,atan2}=Math
function set(u,t){u.x=sin(t);u.z=cos(t)}
function advance(u,t){
 const c=cos(t),s=sin(t),x=u.x
 u.x=x*c+u.z*s;u.z=u.z*c-x*s
}
function between(a,b){return atan2(a.x*b.z-a.z*b.x,a.x*b.x+a.z*b.z)}
export function alignAxes(a){
 // 护栏、撞车、倒车和回到赛道会直接改变角度。用相同的投影重新起算，
 // 没有插值到道路中线的步骤，原有的横向位置也不参与该操作。
 set(a.headingDir,a.yaw);set(a.velocityDir,a.velAngle)
 a.driftAngle=between(a.headingDir,a.velocityDir)
 a.slipAngle=a.driftAngle
}
export function resetAxes(a){
 a.headingDir={x:0,z:1};a.velocityDir={x:0,z:1}
 a.arcRate=a.visualYaw=a.visualRoll=a.modelLoad=a.driftAngle=0
 a.slipRate=a.liftLoad=a.liftAge=a.slideArc=a.releaseTime=0;a.freshEntry=false
 a.pinAge=a.pinLoad=0
 a.flickGap=a.flickLeft=a.flickSide=0;a.flickSpent=false
 a.driftPhase='Idle';a.phaseTime=a.exitSide=a.switchHeld=a.counterExit=0
 a.miniLeft=a.miniSpan=a.miniLevel=a.superWindow=a.linkPress=0
 a.splashNitro=false;a.inkLow=0;a.exitRate=0
 alignAxes(a)
 return a
}
const bound=radians(D.maxSlipDeg)
const sweep=radians(D.angleLimit)
// 同向长按控制转弯半径，小幅回舵可以放宽出弯线。在长弯中用局部曲率
// 限制定圆半径，禁止根据车与路中心的距离修方向，直道上也能自由转弯。
function handArc(a,road,turn,bend){
 const s=a.slideDir,t=a.driftTime,v=a.v
 const pressure=clamp(s*(.697*turn+.303*a.steer))
 const hand=smooth(pressure,.01,1)
 const rate=mix(D.yawLow,D.yawHigh,smooth(v,D.lowSpeed,D.highSpeed))
 const bite=smooth(a.slipAngle*s,radians(2),radians(D.holdAngle))
 const free=s*D.freeRate-a.vx*D.freeDamping/max(v,12)
 const angular=s*rate*(.838+.162*bite)
 const curve=s*road.curve
 const zone=road.arcSide===s?1:smooth(curve,.0016,.0062)
 const factor=lateralCurve(a)
 const arc=angular*(1-.926*smooth(s*a.velAngle,radians(16),sweep))
 // 给前轴留一个切入角。窄线与长弯逐步收小，宽阔的练习弯允许更深切入。
 const width=min(road.width||9,15)
 const room=smooth(width,6.12,15)
 const aim=radians(mix(D.opening,D.wideOpening,room))
 const settle=1-smooth(t,D.pointTime,D.holdTime)
 // 到弯内护栏前只收敛朝外的速度，不把横向位置拉回中线。
 const roomIn=width-s*a.x
 const margin=road.arcSide===s?smooth(roomIn,2.98,4.88):1
 const slide=aim*(road.arcSide===s?settle*margin:.035+.965*settle)
 const stiffness=D.trackRate*mix(1,.61,room)
 const angle=s*slide*mix(.75,1.12,hand)
 const sweepRate=bend+(angle-a.velAngle)*stiffness
 const round=mix(arc,clamp(sweepRate,-rate,rate),zone)
 // 反打小于触发值时，只收住旧侧。强反打由 Exit 状态接管。
 const want=road.arcSide===s?mix(free,bend+(round-bend)*factor,hand):mix(free,round,hand)*factor
 const limit=rate*(1+.38*brakeLoad(a))
 return clamp(want,-limit,limit)
}
export function steerArc(a,road,turn,dt,frame,drive,extra,assist,grip){
 const v=max(10,a.v),before=a.vx,active=a.driftTime>0&&!a.air
 const exit=a.driftPhase==='Exit'&&!a.air
 const side=active?a.slideDir:exit?a.exitSide:0
 alignAxes(a)
 const beta=a.driftAngle
 let force=drive/v,goal=0,front=S.yawResponse,delay=0,rate=S.response
 let intensity=0
 if(a.air){
  front=7.6;rate=29
 }else if(active){
  const held=clamp(side*turn),entry=1-smooth(a.driftTime,.04,D.entryTime)
  intensity=a.sailSlip?.26:clamp(.09+.74*held+.17*entry+.13*brakeLoad(a))
  goal=side*radians(a.sailSlip?D.floatSlip:mix(mix(D.looseAngle,D.holdAngle,held),D.entryAngle,entry)+2.8*brakeLoad(a))
  front=mix(D.holdDamping,D.entryDamping,entry)
  delay=D.angleLag
  rate=D.arcDamping
  if(a.lineBrake){
   // 漂中踩刹车保持世界切线，保留横置车身。内外弯均不追路。
   force=a.arcRate=0;goal=a.lineBrake;delay=0
  }else if(!a.bot){
   force=handArc(a,road,turn,frame)
  }
 }else if(exit){
  // 退漂先对齐两个向量。反打短按只收尾，持续反打可接反向漂移。
  front=a.counterExit?D.counterDamping:D.exitDamping
  const lose=smooth(a.phaseTime,.028,D.returnTime)
  const steering=abs(turn)>.118&&!a.counterExit
  const glide=a.exitRate*(1-smooth(a.phaseTime,0,.146))
  // 同侧方向键常比手刹晚抬一拍。先消解残留转角，再恢复连续转向。
  // 单独再次按方向时仍能换线，反打用另一条更快的回正曲线。
  if(turn*a.exitSide<.1)a.releasedSide=true
  const soft=!a.releasedSide&&turn*a.exitSide>0?.044+.956*smooth(a.phaseTime,D.retakeAt,D.retakeFull):1
  force=mix(glide,force,a.counterExit?.124*lose:steering?soft*(.56+.44*lose):lose*lose)
  rate=25
 }
 if(road.cut&&!a.air){
  // 只有主动施放的墨桥/折卷提供切线跟随。横向仍可用方向键调整。
  force=frame+clamp((turn*.09-a.velAngle)*6,-.9,.9)
  a.arcRate=force
 }
 const maxRate=road.cut?Math.abs(frame)+1:active?clamp((92+20*grip)/v,1.24,2.4)+.413*brakeLoad(a):S.limit
 a.arcRate=damp(a.arcRate,clamp(force,-maxRate,maxRate),rate,dt)
 if(a.lineBrake&&active)a.arcRate=0
 // 车头决定转向，行进向量迟一步。起漂角由二者的真实夹角取得，
 // 不用视觉车壳的角度加速或碰撞。只积分单位向量，绝不把横速度叠加到总速。
 const error=clamp(goal,-bound,bound)-beta
 const steer=clamp(a.arcRate+error*front,-4.61,4.61)
 const lag=active&&side*error>0?Math.min(Math.max(0,side*a.arcRate)*.76,side*error*delay)*side:error*delay
 const actual=clamp(a.arcRate-lag,-maxRate,maxRate)+extra/v
 advance(a.headingDir,(steer-frame)*dt)
 advance(a.velocityDir,(actual-frame)*dt)
 let orientation=atan2(a.headingDir.x,a.headingDir.z)
 let velocity=atan2(a.velocityDir.x,a.velocityDir.z)
 const maxV=a.bot?assist===2?21.75:25:assist===2?23:assist===1?28:33
 const normal=Math.asin(clamp(maxV/v,.14,.714))
 // 退漂回到抓地上限时不剪掉上一帧尚未消失的余角。
 const limit=active||exit?max(sweep,normal):max(normal,abs(a.velAngle)-dt*1.912)
 velocity=clamp(velocity,-limit,limit)
 const old=a.yaw
 a.velAngle=velocity
 const diff=clamp(orientation-velocity,-bound,bound)
 a.yaw=clamp(velocity+diff,-1.343,1.343)
 a.headingRate=(a.yaw-old)/dt+frame
 alignAxes(a)
 a.slipRate=(a.driftAngle-beta)/dt
 a.vx=sin(velocity)*a.v
 a.x+=a.vx*dt
 a.crossAcc=(a.vx-before)/dt
 a.lat=actual*v
 // 视觉侧滑是附加的 15~26.2° 和小侧倾。缓入缓出，不会传给轮胎或护栏。
 const weight=active?smooth(a.driftTime,0,D.entryTime*.866):0
 a.modelLoad=damp(a.modelLoad,weight,active?D.modelDamping:front,dt)
 const arc=side*radians(mix(D.modelMinDeg,D.modelMaxDeg,intensity))*weight
 a.visualYaw=damp(a.visualYaw,arc,active?D.modelDamping:front,dt)
 a.visualRoll=damp(a.visualRoll,side*radians(D.modelRollDeg)*weight,11.2,dt)
 a.tyreAngle=clamp(atan2(a.arcRate*2.72,v)-.72*a.driftAngle-.72*a.visualYaw,-.534,.534)
 a.tireSlip=damp(a.tireSlip,a.air?0:clamp(abs(a.driftAngle)*1.8+abs(a.steer)*.076+a.drift*.434+.18*smooth(abs(a.lat),49,83)),11,dt)
}

