import {driveByHand,slideImpulse} from './freeDrive.js'
import {FREE as F} from './handling.js'
import {iceGrip} from './paths/iceWhip.js'
import {relayPower} from './paths/hareRelay.js'
import {scrubLoad} from './driftHands.js'
import {resetAxes,alignAxes,steerArc} from './arcade.js'
import {speedFactor,thrust} from './nitro.js'
import {ROAD,COURSE_TEST as COURSE,DRIFT as D,STEER as S,SCRAPE as W} from './handling.js'
import {bindSilk,support} from './celestialLoom.js'
import {manoeuvre,backing,reverseLimit} from './parking.js'
import {airDrag,passWind} from './airflow.js'
import {gust} from './launch.js'
import {CARS,mix,clamp,smooth,damp} from './data.js'
import {crestFlow} from './paths/wingRoad.js'
import {contactLoad,rubber,gFall,KUN_FLIGHT,COPTER_FLIGHT,RAFT_FLIGHT} from './grade.js'
import {drivetrain} from './transmission.js'

// Local positive yaw, steer, slip and lateral motion are to the right.
// Heading and momentum are integrated independently in arcade.js.
export const mass=a=>CARS[a.id].mass
export function pose(a){
 return resetAxes(Object.assign(a,{
  heldWing:0,wingTurn:null,wingCue:null,brakeWindow:0,brakeHold:0,lateBrake:0,lineBrake:0,freeKey:0,floatSide:0,sailSlip:false,driveSlide:false,arcPush:0,arcRoll:0,rollLoad:0,unwindRear:0,
  driftValid:0,driftSpoiled:false,pendingExit:null,slipRate:0,inkMade:0,inkTurn:0,gapTime:0,waitRelease:false,dryCue:0,
  rubbing:0,railRub:0,exitLock:0,pressVel:0,lastKey:0,strokeGap:1,trimTime:0,reverseHold:0,reverseDrive:false,headingRate:0,velAngle:0,slipAngle:0,tyreAngle:0,tireSlip:0,front:0,rear:0,
  steeringMoment:0,lat:0,rollRate:0,pitchRate:0,lean:0,heave:0,spring:0,
  camber:0,slopePower:1,shoulder:0,steeringInput:0,shift:0,gear:1,clutch:0,load:0,rpm:1150,
  lift:0,normal:1,airEarned:0,airStored:0,airFlow:0,airSlope:0,rollLift:0,airRise:0,recovery:0,slideForce:0,damper:0,spin:0,rollAir:0,spinDir:0,spinEnd:0
 }))
}
function spring(a,axis,velocity,w,z,x,dt){
 let rate=a[velocity]
 rate+=(w*w*(x-a[axis])-2*z*w*rate)*dt
 a[axis]+=rate*dt;a[velocity]=rate
}
export function suspend(a,dt){
 let air=a.air>0
 const torque=(air?0:a.lat)*(a.id===8?.001317:a.id===9?.000589:.000895)*clamp(1+.15*(a.normal-1),.82,1.18)
 spring(a,'roll','rollRate',a.id===8?11.5:a.id===9?16.65:14,.66,clamp(torque,-.098,.098)+(air?0:a.camber),dt)
 spring(a,'lean','pitchRate',16,.7,air?0:clamp(a.acc*.000925,-.049,.034),dt)
 spring(a,'heave','spring',27,.48,air?.028:clamp(-.003-Math.abs(a.lat)*(a.id===8?.000227:.000147)+(1-a.normal)*.024,-.044,.025),dt)
}
export function impactSpeed(a,change){
 if(a.freeDrive)return slideImpulse(a,change)
 a.vx+=change
 a.vx=clamp(a.vx,-Math.max(a.v*.654,4),Math.max(a.v*.654,4))
 a.velAngle=Math.asin(clamp(a.vx/Math.max(a.v,4),-.684,.684))
 if(a.headingDir)alignAxes(a)
}
// A short correction often lands while the car is still sliding in the
// old direction. Keep the full braking effect of opposite lock. Ease
// the new side force as the car straightens, then restore full travel.
// No road position, fork, or target lane enters this calculation.
function handCorrection(a,turn,dt,active){
 if(!active||a.v<9){
  a.lastKey=0;a.strokeGap=1;a.trimTime=0
  return 0
 }
 const pressed=Math.abs(turn)>.84?Math.sign(turn):0
 a.strokeGap=Math.min(1,a.strokeGap+dt)
 a.trimTime=Math.max(0,a.trimTime-dt)
 if(pressed&&pressed!==a.lastKey){
  if(a.lastKey&&a.strokeGap<S.reversalWindow)a.trimTime=S.settle
  a.lastKey=pressed;a.strokeGap=0
 }
 return smooth(a.trimTime,0,.196)*(1-smooth(a.drift,.1,.7))
}
// 只在低速挪车时保留轴距约束。正常行驶采用转向响应、朝向与动量方向，
// 不求解轮胎侧偏力。坡度、受击、风、水和空中控制仍在原有物理步参与。
export function steerStep(r,a,input,dt,road,c){
 const speed=a.v,v=Math.max(11,speed),hands=!a.air&&!a.bot
 const guided=a.skill>0&&a.id===5,lotus=a.skill>0&&a.id===4,assist=guided?2:r.p.assist
 const turn=clamp((input.turn||0)*(a.bot?1:S.sensitivity),-1,1)*(guided?.961:1)
 if(a.freeDrive){
  a.shoulder=clamp((Math.abs(a.x)-(a.x<0?road.left:road.rightEdge)+2.19)/.98)
  a.normal=contactLoad(a,road)
  let force=a.dodge>.13?a.dodgeDir*79.5:0
  if(!a.air)force+=(road.waterLoad||0)+(a.wheelSlide||0)/mass(a)
  if(a.sailWind)force+=a.sailWind*(a.air?.184:.426)/mass(a)
  return driveByHand(a,input,dt,c,force)
 }
 const fast=smooth(speed,9,31)
 const correction=handCorrection(a,turn,dt,hands&&assist)
 const oppose=hands?smooth(-turn*a.vx,S.slow,S.fast):0
 const response=hands?mix(S.rampSlow,S.rampFast+S.opposition*oppose,fast):S.rampSlow
 const reset=hands?mix(11.04,S.recenter,fast):11.04
 const swap=Math.max(13.25,response*(hands?1.546:1.467))
 a.steer=damp(a.steer,turn,turn*a.steer<0?swap:turn?response:reset,dt)
 if(r.map.id===2)bindSilk(r,a,road,turn,dt)
 const edge=(a.x<0?road.left:road.rightEdge)-1.14
 a.shoulder=clamp((Math.abs(a.x)-edge+1.05)/.98)
 a.normal=contactLoad(a,road)
 if(!a.air&&speed<9){
  const before=a.vx
  manoeuvre(a,road,c,dt,assist)
  a.crossAcc=(a.vx-before)/dt
  a.arcRate=0
  a.visualYaw=damp(a.visualYaw,0,18,dt)
  a.visualRoll=damp(a.visualRoll,0,16,dt)
  alignAxes(a)
  return
 }
 const trail=a.id===8&&a.skill>0
 const retain=(a.hinderGrip>0?.81:1)*(a.brace>0?1.093:1)
 const surface=retain*(trail?Math.max(1.12,road.grip):road.grip||1)*(1-(trail?.094:.248)*a.shoulder)
 const grip=c.grip*surface*(lotus?1.2:1)*rubber(a.normal)
 const frame=road.curve*speed*Math.cos(a.velAngle)*Math.cos(a.air?a.airSlope:road.pitch)/(1-clamp(road.curve*a.x,-.35,.35))
 const roadLoad=frame*speed
 const forceScale=a.id===6?1.087:a.id===7?.956:a.id===8?.923:1
 const stick=Math.sign(a.steer)*Math.abs(a.steer)**1.25
 const loose=1-smooth(Math.abs(turn),.018,.181)
 let extra=-9.81*road.bank*(road.spiral?COURSE.spiralBank:1),drive=0
 if(a.air){
  const follow=guided?1:assist===2?.998:assist===1?.784:0
  const tier=assist===2?44:assist===1?71:100
  const safe=assist===2?64:assist===1?18:0
  const nudge=-safe*smooth(Math.abs(a.x)/Math.max(1,edge),.764,1)*Math.sign(a.x)*(1-.612*Math.abs(a.steer))
  const trim=a.id===21&&a.skill?.872:a.jump===2?.76:[8,9,13,RAFT_FLIGHT,KUN_FLIGHT,COPTER_FLIGHT].includes(a.jump)?.687:.39+.264*(a.wing?.open||0)
  const foil=tier*.58*(.843+.607*smooth(speed,54,111))*stick
  const ease=guided?5.1:assist===2?4.67:assist===1?3.88:.815
  drive=a.jump===12?crestFlow(a,roadLoad,assist,follow,nudge,foil*71/tier):
   clamp(roadLoad*follow+trim*(foil+nudge-a.vx*ease),-94,94)
  extra=0
 }else if(a.bot){
  // 对手使用同一组运动向量，切线偏置来自各自的路线规划器。
  drive=roadLoad*(assist===2?.998:.784)+stick*65*grip-a.vx*(assist===2?4.11:3.3)
  if(a.pullSilk>0)drive=support(a,drive,road.bank,roadLoad)
 }else{
  const steering=stick*S.steerForce*forceScale*grip*(1+.084*smooth(Math.abs(a.steer),.487,.989))
  const trim=1-S.trim*correction*smooth(Math.sign(turn)*a.vx,S.trimStart,S.trimEnd)
  const stabilize=mix(S.steady,S.coast,loose)*(assist===2?1.112:assist===1?1:.827)+S.extraDrag*correction
  drive=clamp(steering*trim-a.vx*stabilize,-81*grip,81*grip)
 }
 if(!a.air&&road.waterLoad)extra+=road.waterLoad
 if(a.dodge>.13)extra+=a.dodgeDir*79.5
 if(r.map.crossWind&&a.route===r.map.windRoute)
  extra+=r.map.crossWind(a.s%r.map.L,r.t)*(1.76+.69*clamp(speed*speed/5800))*(a.air?2.756:.713)/mass(a)
 if(!a.air&&a.wheelSlide)extra+=a.wheelSlide/mass(a)
 if(a.sailWind)extra+=a.sailWind*(a.air?5.413:4.391)/mass(a)
 steerArc(a,road,turn,dt,frame,drive,extra,assist,grip)
}
export function propel(r,a,input,dt,road,c,boostPower){
 if(!a.air&&(a.v<0||a.v===0&&!a.gas)){
  backing(a,road,c,dt)
  if(a.v<0){
   let delta=a.v*Math.cos(a.velAngle)*Math.cos(road.pitch)*dt/(1-clamp(a.x*road.curve,a.freeDrive?-.96:-.35,a.freeDrive?.91:.35))
   let distance=reverseLimit(r.map,a,delta,r.t)
   a.s+=distance/road.scale
   a.travel+=Math.abs(a.v)*dt
   a.wheel-=a.v*dt/.377
  }
  return
 }
 let ability=a.skill>0?a.id:-1
 let transmission=drivetrain(a,c,r.p.manual===true,dt,input)
 let cap=c.vmax/3.6*(r.map.short?COURSE.speed:1)
 let flux=[10,10.2,6,8,5,9.5,7,6,8,6][ability]||(ability>=10?c.flux:0)
 let drive=boostPower>0||a.burst>0||ability!==-1
 let wind=r.map.id===6&&!a.route?passWind(a.s%r.map.L,r.t):0
 // Nitro and an exit impulse share the contact patch. Taper the
 // incremental impulse as nitro comes in, never the player's input.
 const pulse=(a.burst>0?a.burstMode:0)*(1-.544*smooth(boostPower,0,1.45))
 const paper=a.inkDrive||0
 let headroom=paper+flux*(ability<0?1:c.force)+9.17*pulse+a.slip*4.7
 let sail=a.gas&&!a.brake&&!a.air?(a.draftSilk||0):0
 let wave=!a.air&&a.gas&&(road.current||a.wave)?(a.wave||0):0
 let robe=a.gas&&!a.brake&&!a.air?(a.pullSilk||0):0
 let top=cap+3.513*robe+6.129*sail+4.637*wave+.826*headroom-4.5*wind*(1-.812*a.slip)
 if(r.p.mode===2&&!input.gas&&!drive)top*=.725
 let slope=Math.sin(a.air?a.airSlope:road.pitch)
 if(ability===8&&slope>0)slope=-.082
 // A governor tapers thrust above the straight-line limit. Gravity,
 // rolling losses and service braking remain independent of the throttle.
 top-=slope*(drive?(a.burst?12:19):27)
 // Stacked boosts still increase thrust, with progressively less
 // extra speed. Leave momentum intact as a boost expires in the air.
 // 氮气单独确定本车本档的平路极速。技能叠加的额外余量仍有软上限。
 if(a.miniLeft>0&&a.gas&&!a.brake)top=Math.max(top,cap*(a.miniLevel===2?D.superMultiplier:D.exitMultiplier))
 if(boostPower){
  const extra=top-cap
  top=cap*speedFactor(a)+(extra>0?5.786*(1-Math.exp(-extra/5.786)):extra)
 }else if(top>cap){
  // 基础极速已超过旧的固定限速，软限幅只压缩叠加在基础极速以上的技能余量。
  top=cap+ROAD.extraSpeed*(1-Math.exp((cap-top)/ROAD.extraSpeed))
 }
 let u=clamp(a.v/cap,0,1.6)
 let torque=c.power*transmission*(.967-.221*u)*(.942-.043*smooth(a.v,16,54))
 let drag=1.66+airDrag(a.v,cap,wind,a.slip)+1.13*u
 // 收油滑行时卸开传动阻力，仍保留风阻和过载损耗。与持续脚刹分开处理。
 const glide=a.freeDrive&&input.coast&&!a.gas&&!a.brake&&!a.air&&a.driftTime?smooth(a.driftTime,0,.19):0
 let acceleration=a.gas?torque-drag:-(3.34+.028*a.v+drag)*mix(1,F.coastLoad,glide)
 if(a.v>top)acceleration=Math.min(acceleration,-1.26-(a.v-top)*.61)
 const transfer=r.map.short?mix(1,COURSE.slideThrust,a.drift):1
 if(a.gas)acceleration+=.922*paper+2.979*robe+3.493*sail+wave*3.291+boostPower*thrust(a)*transfer+9.32*pulse+(ability>=0?4.76*c.force:0)
 let curvature=Math.abs(road.curve)*a.v*a.v
 let cornerLoad=a.freeDrive?Math.abs(a.lat)*.72:Math.max(curvature,Math.abs(a.lat)*.55)
 let grip=c.grip*(road.grip||r.map.course.grip||1)*rubber(a.normal)
 if(ability===8)grip=Math.max(grip,1.113)
 if(ability===77&&!a.focus?.fired)grip*=1.096
 let budget=(33.5+34*a.drift)*grip+(ability===4?20:0)
 // 高速定圆时分摊侧滑损耗，仍由实际横向加速度产生掉速。
 if(a.freeDrive)budget*=1+ROAD.cornerRelief*a.drift*smooth(a.v,F.highStart,F.highFull)
 let scrub=ability===5?0:Math.max(0,cornerLoad-budget)*.546*(road.cut?COURSE.cutScrub:1)
 if(a.brake){
  // 入漂时轮胎本身已有侧滑损耗，分摊制动力，避免脚刹与全部漂移阻力叠加。
  const share=a.freeDrive&&a.driftTime&&!a.air?mix(1,F.brakeShare,a.drift):1
  acceleration=-(S.brakeForce*grip+a.v*.129)*(ability===7?1.149:1)*share
 }else if(!a.air&&acceleration>0)acceleration*=clamp(1+(a.normal-1)*.207,.787,1.036)
 if(a.air>0){
  acceleration*=a.brake?.115:.48
  if(a.wing?.drive&&a.gas)acceleration+=3.587*smooth(a.wing.drive,0,.337)
  if(ability===10&&!a.brake&&a.v<top)acceleration+=13.13
  scrub*=.07
 }else{
  acceleration-=W.shoulder*a.shoulder*(3+12*u)+Math.abs(a.steer)*.58
  // Longer handbrake applications move the rear tyres towards kinetic
  // friction. Keep a clean short rotation useful without permitting the
  // motor to hold its speed indefinitely against the handbrake.
  if(!a.pivot&&!a.driftTime&&input.drift&&!a.brake&&!a.waitRelease){
   const hold=smooth(a.v,3.42,24)
   acceleration-=hold*D.brakeOnly
   acceleration=Math.min(acceleration,3.25-5.04*hold)
  }
  const trail=smooth(a.driftTime||0,.361,1.794)
  const loss=(D.holdLoss+D.angleLoss*clamp(Math.abs(a.slipAngle)*1.48)+D.longLoss*trail)/c.slide
  // The rear contact patch starts rolling again as the slip speed
  // falls. Ease only handbrake scrub under power. Gravity, the service
  // brake and off-throttle deceleration remain separate forces.
  const roll=a.gas&&!a.brake&&input.drift?1-smooth(a.v,14,32):0
  const friction=!a.bot&&a.driftTime?scrubLoad(a,loss):loss
  const winding=road.spiral&&a.driftTime&&a.gas&&!a.brake&&!a.rubbing&&a.slideDir===road.arcSide
  const relief=a.freeDrive?mix(.98,F.apexLoss,smooth(a.driftTime,.09,.52)):winding?mix(1,COURSE.spiralLoss,smooth(a.driftTime,.14,.85)*smooth(a.steer*a.slideDir,.27,.88)):1
  const sliding=a.drift*friction*relief*mix(.769,1,smooth(a.v,14,39))*(1-.474*roll)
  acceleration-=sliding*mix(1,F.coastRoll,glide)
  if(!a.freeDrive&&a.gas&&!a.brake&&!boostPower&&!a.sailSlip&&a.driftTime>1.436){
   const rear=smooth(a.driftTime,1.436,3.127)*smooth(a.v,11,33)
   acceleration=Math.min(acceleration,2.61+6.23*roll-rear*3.924)
  }
  if(r.map.id===2&&a.roadArt?.chase)acceleration+=relayPower(r,a,sliding,dt)
  if(r.map.id===3&&a.roadArt?.whip)acceleration+=iceGrip(r,a,sliding,dt)
  if(!a.freeDrive)acceleration-=Math.abs(a.velAngle)*3.32
  if(road.flurry>0)acceleration-=road.flurry*4.287*smooth(a.v,3,45)
  if(r.map.id===2&&road.pool>0)acceleration-=road.pool*3.734*smooth(a.v,3,51)
  acceleration-=slope*gFall
 }
 if(a.revLimit&&r.p.manual&&!drive)acceleration=Math.min(acceleration,-2.2)
 if(a.v>top)acceleration=Math.min(acceleration,-4.12-(a.v-top)*.932)
 else if(acceleration>0)acceleration*=clamp((top-a.v)/4,.06,1)
 // Displacing water costs energy even at terminal speed.
 if(!a.air&&road.foamRun)acceleration-=road.foamRun*smooth(a.v,2.47,38.4)
 if(!a.air&&a.flour?.live)acceleration-=a.flour.push*smooth(a.v,3.16,24.19)
 if(!a.air&&a.ford?.resistance)acceleration-=a.ford.resistance
 if(a.hindered>0&&!a.air){
  let penalty=(a.snared>0?12.8:8.03)*smooth(a.hindered,0,.41)
  acceleration-=penalty; if(a.v>cap*.829)acceleration=Math.min(acceleration,-.58*penalty)
 }
 if(a.duneDrag>0){
  a.duneDrag=Math.max(0,a.duneDrag-dt)
  if(!a.air&&!a.brake)acceleration-=5.736*smooth(a.duneDrag,0,.691)*smooth(a.v,4,36)
 }
 if(a.winded>0){
  a.winded=Math.max(0,a.winded-dt)
  acceleration-=8.3*smooth(a.winded,0,.32)
 }
 if(a.weak>0&&!a.air)acceleration-=a.weak*7.28
 if(a.dragTime>0&&!a.air&&!a.brake)acceleration-=a.dragLoad*smooth(a.dragTime,0,.243)*smooth(a.v,3,24)
 if(a.leash>0&&!a.air)acceleration-=clamp(13.6*a.leash,0,11.4)
 if(!a.air&&a.wheelPull&&!a.brake&&(a.wheelPull<0||a.gas))acceleration+=a.wheelPull/mass(a)
 // 摩擦随接触时间建立。向道路内打方向时立即释放，不叠加碰撞、震动或损伤。
 if(a.pivot&&a.gas&&!a.brake&&!a.wall){
  const pivot=clamp((F.pivotSpeed-a.v)*8,-17,14.2)
  acceleration=mix(pivot,acceleration,smooth(a.v,F.pivotFade,F.pivotMax))
 }
 const rail=!a.air&&!a.h&&!a.scatter&&!a.wall&&!a.pressVel&&a.rubbing&&a.v>9
 const peeling=a.rubbing&&(input.turn||0)*a.rubbing< -W.release
 if(!rail||peeling)a.railRub=0
 else{
  a.railRub=Math.min(W.peak,(a.railRub||0)+dt)
  const grind=smooth(a.railRub,W.grace,W.peak)
  acceleration-=(r.map.short?.42:1)*grind*(W.drag*smooth(a.v,16,46)+W.relief*smooth(a.v,9,24))
 }
 // 推着护栏走时动能消耗在轮胎和挡墙上。仍留缓慢滚动以便转向和倒车脱困。
 if(a.freeDrive&&a.rubbing&&!a.air&&!a.brake&&a.v>0){
  const normal=clamp(a.rubbing*Math.sin(a.velAngle))
  if(normal>W.pressStart){
   // 掠过墙面只约束横向速度。持续顶墙时才逐渐增加阻力，反打立刻减轻。
   const pressure=smooth(normal,W.pressStart,W.pressFull)
   const limit=(peeling?8:4.25)-a.v
   acceleration=Math.min(acceleration,limit*pressure*(peeling?.64:1.84))
  }
 }
 acceleration+=gust(a,road)-scrub*mix(1,.64,glide)
 // 双刹移重在旋转最剧烈时不重复叠加普通横向过载损耗。继续按住仍能刹停。
 if(a.freeDrive&&a.pinLoad&&a.brake&&!a.air&&!a.rubbing){
  const loaded=mix(F.pinMinBrake,F.pinMaxBrake,smooth(a.v,F.pinFloor,F.pinFloor+19))
  acceleration=mix(acceleration,Math.min(-loaded,acceleration*.14),a.pinLoad*(1-smooth(a.pinAge,F.pinRelease,F.pinRelease+.47)))
 }
 // Rolling resistance eases on the steep slope. Coasting never adds speed.
 if(r.map.id===2&&!a.route&&!a.air&&!a.brake&&!a.gas&&a.s%r.map.L>8313&&a.s%r.map.L<8989&&a.v>22&&road.pitch<-.071&&a.sonar?.friction>0){
  let ease=1-.72*a.sonar.friction
  acceleration=Math.min(-.859,acceleration*ease)
 }
 if(!a.gas&&!a.bot)acceleration=Math.min(acceleration,a.air?0:-.619)
 a.acc=clamp(acceleration,-65,74)
 a.v=clamp(a.v+a.acc*dt,0,121)
 if(!a.v&&!a.air){a.vx=0;a.acc=0;a.headingRate=0}
 let progress=a.v*Math.cos(a.velAngle)*Math.cos(a.air?a.airSlope:road.pitch)
 // 脚下的排木顺流，轮速不变。只有接地给油时借排，悬空、刹车、停驶都不强推。
 if(road.ferry&&a.gas&&!a.brake&&!a.air&&a.h<=.077&&!a.rubbing&&!a.wall&&!a.hit&&a.v>4){
  const tow=road.ferry*smooth(a.v,4,24)
  progress+=tow
  if(a.raft)a.raft.ridden=(a.raft.ridden||0)+tow*dt
 }
 if(road.cut===2){
  const f=r.map.forks[1],u=(a.s%r.map.L-f.s)/f.ds
  progress*=1+1.34*Math.sin(u*Math.PI)**2
 }
 const distance=progress*dt/(1-clamp(a.x*road.curve,a.freeDrive?-.96:-.35,a.freeDrive?.91:.35))
 a.s+=distance/(road.scale||1);a.travel+=a.v*dt
 a.wheel-=a.v*dt/.377
}
