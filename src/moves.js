import {springFeather} from './featherTurn.js'
import {DRIFT as D,INK,NITRO,radians,SWIFT as F} from './handling.js'
import {readHands,slideName} from './driftHands.js'
import {cue} from './driveCues.js'
import {MIN_INK,FULL_INK,SHORT,LONG,stopBoost,readyToFire,tierFor} from './nitro.js'
import {clamp,mix,damp,smooth,mod,CARS,ARTS} from './data.js'
import {flight,gFall,verticalSpeed,canSpin} from './grade.js'
import {FREE,SCRAPE as W} from './handling.js'
import {impactSpeed} from './dynamics.js'
import {cutReady} from './journeys/feibai.js'
import {footprint,aboveFence,holdEdge,glideAlong} from './guardrail.js'
export function signal(r,type,text='',val=0){r.events.push({type,text,val})}
export function eventGain(r,kind,text,amt,props=null){
 let a=r.me
 a.nitro=clamp(a.nitro+amt,0,100)
 a.combo=4
 r.stats.chain++;r.stats.bestChain=Math.max(r.stats.bestChain,r.stats.chain)
 signal(r,kind,text,amt)
 if(props)Object.assign(r.events.at(-1),props)
}
// A short launch can sit inside a longer draft. Preserve both expiry
// times, applying only the strongest live impulse. The common case needs
// no array, and a covered impulse can be discarded immediately.
export function burst(a,duration=1,level=1){
 if(duration<=0||level<=0)return
 if(!a.burst||duration>=a.burst&&level>=a.burstMode){
  a.burst=duration;a.burstMode=level;a.burstQueue=null
  return
 }
 let lines=a.burstQueue
 if(!lines){
  if(a.burst>=duration&&a.burstMode>=level)return
  lines=a.burstQueue=[{time:a.burst,strength:a.burstMode}]
 }
 for(const p of lines)if(p.time>=duration&&p.strength>=level)return
 let n=0
 for(const p of lines)if(p.time>duration||p.strength>level)lines[n++]=p
 lines.length=n
 lines.push({time:duration,strength:level})
 a.burst=Math.max(a.burst,duration)
 a.burstMode=Math.max(a.burstMode,level)
}
export function decayBurst(a,dt){
 if(a.burst<=dt+1e-9){
  a.burst=a.burstMode=0;a.burstQueue=null
  return
 }
 a.burst-=dt
 const lines=a.burstQueue
 if(!lines)return
 let n=0,level=0
 for(const p of lines){
  if(p.time<=dt+1e-9)continue
  p.time-=dt
  level=Math.max(level,p.strength)
  lines[n++]=p
 }
 a.burstMode=level
 if(n<2)a.burstQueue=null
 else lines.length=n
}
// 先确认冷却和触发条件，才从同一个墨槽扣费。追招不重复扣。
export function spendInk(r,slot,id,name){
 const a=r.me,cost=INK[slot]
 if(a.nitro+1e-9<cost){
  a.inkLow=.25
  cue(r,'onInkLow',{slot,need:cost-a.nitro})
  return false
 }
 a.nitro=Math.max(0,a.nitro-cost)
 cue(r,'onSkillCast',{slot,id,skill:name,cost})
 return true
}
export function art(r,input){
 const a=r.me,i=r.p.art||0
 if(!input.art||a.secondary>0||a.air||r.artPressed||i===1&&a.folio)return
 if(r.map.short){
  if(!cutReady(r,2)||!spendInk(r,'secondary',i,'折卷穿山'))return
  a.pendingCut=2;a.secondary=6;r.stats.art++
  signal(r,'art','折卷穿山',6)
  return
 }
 let v=ARTS[i]
 if(i===3&&a.nitro>97||!spendInk(r,'secondary',i,v.name))return
 if(i===0){
  a.dodgeDir=Math.sign(input.turn||-a.x||1);a.dodge=.31
  a.shield=Math.max(.46,a.shield)
  impactSpeed(a,a.dodgeDir*8.61)
 }else if(i===1){
  a.v=Math.max(25,a.v)
  flight(a,r.map.sample(a.s,a.x,0,{},a.route),10.34,3)
 }else if(i===2){
  a.shield=Math.max(a.shield,2.05);a.block=2.05
 }else if(i===3){
  a.nitro=clamp(a.nitro+32,0,100)
 }else if(i===4){
  burst(a,2.05,1.754)
 }else if(i===5){
  mend(a,.55);cleanse(a);a.brace=Math.max(1.18,a.brace)
 }
 a.secondary=v.cd;r.stats.art++
 r.events.push({type:'art',text:v.name,val:v.cd,tech:i,side:a.dodgeDir||1})
}
// 每次有效手势只能经历一次 Entry → Hold → Exit。反打不依赖按键抬起的先后。
const entrySpeed=D.minKmh/3.6
function phase(a,name){
 a.driftPhase=name;a.phaseTime=0
}
function startSlide(r,a,side){
 phase(a,'Entry')
 a.slideDir=side;a.exitSide=0;a.counterExit=0;a.switchHeld=0
 // 旧弯的小喷在跨过原行进方向时结算，不阻塞新弯的转向。
 if(!a.freeDrive||a.pendingExit?.side!==-side)a.pendingExit=null
 a.driftValid=a.driftDist=a.driftCharge=a.driftTier=a.counterTime=a.flipTime=0
 a.driftSpoiled=false
 a.flickGap=a.flickLeft=0;a.flickSide=side;a.flickSpent=false
 cue(r,'onDriftStart',{side,style:slideName(a)})
}

// 按有效侧滑时间蓄气。过弯预算跟随真实弯向，短暂松键或反打不能刷新。
// 不从赛道位置得出目标车道，直道拉手刹没有弯道收益。
function refill(r,a,c,p,dt,lotus){
 const k=p.curve,load=Math.abs(k)*a.v*a.v
 const bend=Math.abs(k)>.00185?Math.sign(k):0
 const direction=bend===a.slideDir
 const grip=smooth(a.normal??1,.128,.841)
 // 有效的制动过弯也能蓄墨，仍需顺弯、真实侧滑和足够车速，直刹没有收益。
 const free=(!a.brake||a.freeDrive&&a.v>entrySpeed)&&!a.wall&&!a.rubbing&&(a.h<.146||a.folio)
 const angle=smooth(Math.abs(a.slipAngle),radians(3.3),radians(D.inkAngleDeg))
 const powered=free?grip*angle:0
 // 轻擦期间暂停蓄墨，脱离后可接着漂，重撞仍会中断本段。
 if(!free&&!(a.freeDrive&&a.rubbing&&!a.wall&&!a.hit)&&!(a.lineBrake&&!a.wall&&!a.rubbing&&(a.h<.146||a.folio)))a.driftSpoiled=true
 if(free&&grip>.36&&angle>.085&&(a.bot||direction&&load>1.8&&a.slipAngle*bend>0))a.driftValid+=dt
 if(!direction||!powered||!a.bot&&a.slipAngle*bend<=0)return
 if(a.inkTurn!==bend){
  a.inkTurn=bend
  a.inkMade=0
 }
 const appetite=1+(c.slide-1)*.18
 const valid=powered*smooth(load,1.8,D.bendLoad)*smooth(a.v,entrySpeed,entrySpeed+11.9)
 const rate=D.inkPerSecond*valid*(a.driftPhase==='Hold'?1:.322)*appetite*(lotus?2:1)*(a.driveSlide?D.powerGain:1)
 const available=Math.max(0,D.bendBudget-a.inkMade)
 const gain=Math.min(dt*rate,available)
 a.inkMade+=gain
 a.nitro=clamp(a.nitro+gain,0,FULL_INK)
 a.driftCharge=clamp(a.driftCharge+gain/MIN_INK)
 const tier=a.driftCharge>=.94?3:a.driftCharge>=.578?2:a.driftValid>.201&&a.driftCharge>=.091?1:0
 if(tier>a.driftTier)signal(r,'charge','',tier)
 a.driftTier=Math.max(tier,a.driftTier)
}
function releaseSlide(r,a,reason,clean){
 const duration=a.driftTime,meters=a.driftDist,level=a.driftTier,side=a.slideDir
 const qualified=clean&&(duration>=D.exitMin&&a.driftValid>.068||!!a.wingTurn)
 const superMini=qualified&&reason==='counter'&&duration>D.superAfter+1e-8
 phase(a,'Exit')
 a.exitSide=side;a.releasedSide=false;a.exitRate=a.arcRate;a.counterExit=+(reason==='counter');a.switchHeld=0
 a.recovery=1
 a.flickGap=a.flickLeft=a.flickSide=0
 if(qualified){
  a.pendingExit={time:D.exitWindow,side,meters,superMini}
  a.exit=a.id===16&&a.skill?1:D.linkWindow;a.lastTier=level
  r.stats.drifts++
  eventGain(r,'drift','行云',0,{duration,meters,level,superMini})
 }else if(clean&&duration>.481&&meters>=12){
  r.events.push({type:'driftMark',text:'',duration,meters,level:0})
 }
 cue(r,'onDriftEnd',{duration,meters,qualified,reason,valid:a.driftValid,superMini})
 a.driftValid=a.driftTime=a.driftDist=a.driftTier=a.driftCharge=0
 a.sailSlip=false;a.driveSlide=false;a.lateBrake=0;a.lineBrake=0
}
export function miniBoost(r,a,superMini=false,landing=false,q={}){
 const level=superMini?2:1
 const duration=superMini?D.superSeconds:landing?D.landingSeconds:q.swift?F.exitSeconds:D.exitSeconds
 const gain=superMini?D.superAcceleration:q.swift?F.exitForce:D.exitAcceleration
 if(level>=a.miniLevel||!a.miniLeft){
  a.miniLevel=level;a.miniSpan=a.miniLeft=duration
 }
 if(superMini)a.superWindow=D.superWindow
 burst(a,duration,gain/9.32)
 if(q.swift)springFeather(r,q.swift)
 const payload={duration,side:q.side||0,meters:q.meters||0,swift:!!q.swift,superMini,landing}
 // 保留原来的特效总线，供已经装入的音效和墨迹共用。
 cue(r,'onExitBoost',payload)
 cue(r,superMini?'onSuperMiniBoost':'onMiniBoost',payload)
 const k=superMini?'superMinis':'minis'
 r.stats[k]=(r.stats[k]||0)+1
}
export function tryExit(r,a,dt){
 const q=a.pendingExit
 if(!q)return
 q.time-=dt
 const switching=a.freeDrive&&a.driftTime>0&&a.slideDir===-q.side
 if(q.time<0||a.brake||a.hit||a.wall||a.rubbing||a.air||a.h>.146&&!a.folio||a.scatter||(a.driftTime&&!switching)||a.v<=entrySpeed){
  a.pendingExit=null;a.linkPress=0
  return
 }
 if(switching){
  if(a.driftAngle*q.side>0)return
 }else if(Math.abs(a.driftAngle)>radians(D.exitAngleDeg)||Math.abs(a.slipRate)>D.exitRate)return
 a.pendingExit=null
 miniBoost(r,a,q.superMini,false,q)
}
export function driftStep(r,input,dt,road,c,nitro=readyToFire(r,input)){
 const a=r.me,turn=clamp(input.turn||0,-1,1)
 const steer=Math.abs(turn)>D.turnThreshold?Math.sign(turn):0
 const pressed=!!input.drift
 const air=a.air>0
 if(pressed&&!r.driftPressed&&canSpin(a,road)){
  const upward=a.vy-verticalSpeed(a,road)
  a.spinDir=steer||1;a.spin=0;a.spinEnd=clamp((upward+Math.sqrt(upward*upward+2*gFall*a.h))/gFall-.11,.36,.83)
  signal(r,'trick','凌空回旋',a.spinDir)
 }
 r.driftPressed=pressed
 if(!pressed)a.waitRelease=false
 // 氮气仅改变动力。玩家保持手刹就延续本次漂移，漂移计时、蓄墨和换向不重置。
 if(a.bot&&nitro&&pressed)a.waitRelease=true
 if(Math.abs(road.curve)<.00185){
  a.gapTime+=dt
  if(a.gapTime>D.resetArc){a.inkTurn=0;a.inkMade=0}
 }else a.gapTime=0
 if(a.miniLeft>0){
  a.miniLeft=Math.max(0,a.miniLeft-dt)
  if(!a.miniLeft)a.miniLevel=0
 }
 a.superWindow=Math.max(0,a.superWindow-dt)
 if(a.brake||a.wall||a.scatter||a.hit||a.v<1){
  a.superWindow=a.linkPress=0
  a.pendingExit=null
 }
 a.phaseTime+=dt
 // 静止不能原地打转。极低速的手刹掉头由转向节和车速共同控制，不吸附到 180°。
 a.pivot=!!(a.freeDrive&&pressed&&!input.brake&&steer&&a.v>=0&&a.v<FREE.pivotMax&&!air&&!a.waitRelease)
 const moving=a.v>(a.pivot?FREE.handMin:entrySpeed)&&!air&&!a.wall&&!a.blockDrift&&!a.scatter
 const active=a.driftTime>0
 // S / ↓ / LT 配方向可直接减速入漂。只在地面前进时合并意图，
 // 不伪造空格输入，避免刹车触发腾空回旋、低速掉头或倒挡漂移。
 const brakeTurn=a.freeDrive&&moving&&a.brake&&input.brake&&Math.abs(turn)>(active?D.turnThreshold:FREE.brakeTurn)
 const holdDrift=pressed||brakeTurn
 const clean=moving&&!a.rubbing&&!a.brake&&!input.brake&&!a.hit&&!a.driftSpoiled
 const reverse=active&&turn*a.slideDir< -D.counterThreshold&&!a.bot
 // 换向是驾驶输入，和出弯小喷的奖励条件分开。踩刹车反打只换边，不同时给推力。
 const counter=reverse&&!a.lineBrake&&(a.freeDrive?moving:clean)
 const nextSide=a.driftPhase==='Exit'&&steer===-a.exitSide
 let drifting=a.bot?pressed&&!nitro&&!a.waitRelease&&moving&&(active||steer||Math.abs(road.curve)>.0025):readHands(r,input,dt,a,moving,steer,holdDrift)
 if(active&&(counter||!drifting)){
  const reason=counter?'counter':nitro&&a.bot?'nitro':clean?'release':'interrupted'
  releaseSlide(r,a,reason,clean)
  drifting=false
 }else if(!active&&a.driftPhase==='Exit'){
  const hold=a.freeDrive?FREE.transferTime:nextSide?mix(D.transferDelay,D.bendTransfer,smooth(steer*road.curve,.0018,.009)):D.returnTime
  const resumed=a.sailSlip||holdDrift&&steer&&(!a.counterExit||nextSide)
  // 收了一半又主动拉回手刹，可以接同向第二个弯。放弃尚未结算的旧喷，避免刷喷。
  if(a.freeDrive&&resumed&&!nextSide&&a.phaseTime>=.077&&a.pendingExit){
   a.pendingExit=null;a.linkPress=0
  }
  if(resumed&&(!a.pendingExit||a.freeDrive&&nextSide)&&a.phaseTime>=(a.sailSlip?.025:nextSide?hold:.077)){
   if(nextSide)cue(r,'onDriftShift',{side:steer,style:'switch'})
  }else{
   drifting=false
   if(a.phaseTime>=D.returnTime&&!a.pendingExit){
    phase(a,'Idle');a.slideDir=0;a.counterExit=0;a.exitSide=0
   }
  }
 }
 if(drifting){
  if(!active)startSlide(r,a,steer||Math.sign(road.curve))
  if(a.bot&&steer*a.slideDir<0){
   a.flipTime+=dt
   if(a.flipTime>.32){a.slideDir=steer;a.flipTime=0}
  }else a.flipTime=0
  a.driftTime+=dt
  a.driftDist+=a.v*dt
  if(a.driftPhase==='Entry'&&a.driftTime+1e-9>=D.entryTime){
   phase(a,'Hold')
   cue(r,'onDriftHold',{side:a.slideDir,angle:a.driftAngle,style:slideName(a)})
  }
  refill(r,a,c,road,dt,a.skill>0&&a.id===4)
  r.stats.longestSlide=Math.max(a.driftTime,r.stats.longestSlide)
  r.stats.drift+=a.v*dt;r.stats.bestDrift=Math.max(r.stats.bestDrift,a.driftDist)
 }
 const response=drifting?D.entryDamping:a.counterExit?D.counterDamping:D.releaseDamping
 a.drift=damp(a.drift,drifting?1:0,response,dt)
 a.recovery=a.driftPhase==='Exit'?1-smooth(a.phaseTime,0,D.returnTime):0
}
export function nitrous(r,input,dt,atPress=r.me.nitro){
 const a=r.me,w=r.weft
 const tap=input.nitro&&!r.nitroPressed
 let fire=readyToFire(r,input,atPress)
 // 反打与 Shift 落在同一物理步时，等车头回正再消耗，最多等到本次退漂结束。
 if(fire&&a.pendingExit?.superMini){a.linkPress=D.exitWindow;fire=false}
 if(a.linkPress>0){
  a.linkPress=Math.max(0,a.linkPress-dt)
  if(!a.pendingExit&&a.superWindow>0){
   fire=!!(a.gas&&!a.brake&&!a.scatter&&!a.surge&&!a.eclipse&&!a.blindBoost&&a.nitro>=MIN_INK)
   a.linkPress=0
  }
 }
 a.dryCue=Math.max(0,(a.dryCue||0)-dt)
 if(tap&&atPress<MIN_INK&&!a.surge&&a.gas&&!a.blindBoost&&!a.eclipse&&!a.scatter){
  a.dryCue=NITRO.dryCue
  cue(r,'onNitroLow',{need:MIN_INK-atPress})
 }
 // Latch the edge even below the threshold or during a brake. Holding a
 // key through a pickup, a countdown or a second refill never spends it.
 r.nitroPressed=!!input.nitro
 // 飞梭认同一次有效的左漂。漂移中点刹控速不打断引丝，出弯后再刹车仍会断开。
 if(w?.armed&&(a.s>w.expires||a.wall>0||a.hit>0||(a.brake&&!a.driftTime)||a.air||(!a.driftTime&&!a.exit)||a.driftTime&&(a.slideDir>=0||r.t-a.driftTime>w.begin+.021)))w.armed=false
 if(a.blindBoost>0||a.brake||a.v<0||a.scatter){
  if(a.surge||a.boost||a.drawWind)stopBoost(a)
  return 0
 }
 if(a.eclipse){a.boost=false;return 0}
 let start=false
 if(fire){
  const spent=a.nitro
  a.surgeSpent=spent
  a.splashNitro=a.superWindow>0
  a.superWindow=a.linkPress=0
  a.surgeTier=tierFor(Math.min(atPress,spent))
  const full=a.surgeTier===2
  a.dryCue=0
  a.nitro=0
  a.surge=a.surgeSpan=full?LONG:SHORT
  a.surgeReturn=0
  start=true
  if(full)r.stats.blasts++
  if(a.exit>.001){
   // Keep the earned drift impulse. A clean link scores for brocade
   // techniques without adding a second nitrous multiplier.
   const craft=w?.armed
   if(craft){
    w.armed=false;w.t=r.t
    r.stats.weaves=(r.stats.weaves||0)+1
    a.surgeReturn=12
   }
   a.exit=0;a.link=craft?1.62:1.3;r.stats.links++
   signal(r,'chain',craft?'飞梭连喷':'出弯连喷',craft?1:0)
  }else signal(r,'boost','氮气加速')
  Object.assign(r.events.at(-1),{surgeSpan:a.surgeSpan,surgeTier:a.surgeTier,splash:a.splashNitro})
  cue(r,'onNitroActivate',{duration:a.surgeSpan,spent,tier:a.surgeTier,splash:a.splashNitro})
  if(a.splashNitro)r.stats.splashes=(r.stats.splashes||0)+1
  cue(r,full?'onFullNitro':'onNormalNitro',{duration:a.surgeSpan,spent,tier:a.surgeTier})
 }
 a.boost=a.surge>0&&!!a.gas
 if(a.tack||a.drawWind){
  const target=a.boost?a.tack||0:0
  a.drawWind=damp(a.drawWind||0,target,target?11:6.3,dt)
  if(target>.021)a.drawSide=Math.sign(a.x||1)
  if(!target&&a.drawWind<.006)a.drawWind=0
  if(target>0){
   // The raised sails gather ink for the next tank. Do not resize the
   // current shot and keep the empty gauge visible on the trigger frame.
   const earned=Math.min(dt*7.66*target,FULL_INK-a.nitro-a.surgeReturn)
   if(earned>0){
    if(start)a.surgeReturn+=earned
    else a.nitro+=earned
    a.sailSave=(a.sailSave||0)+earned
   }
  }
 }
 if(!a.surge&&a.v>4&&!a.brake&&!a.driftTime&&!input.drift&&!a.wall&&!a.rubbing&&!a.air){
  const coast=a.gas?1:.312
  a.nitro=Math.min(FULL_INK,a.nitro+dt*smooth(a.v,4,19)*(.76*coast+Math.min(1.6,r.stats.chain*.18)+a.slip*6.8))
 }
 return a.boost?1:0
}
import {loseCase} from './journeys/saggar.js'
export function wallContact(r,a,road){
 // Resolve the swept width even when the approach carries no energy.
 // The aerial corridor owns the first contact through touchdown.
 const reach=footprint(a),flying=aboveFence(a)
 if(flying||a.railSide){
  a.rubbing=0
  holdEdge(a,road,flying,reach)
  if(flying||a.railSide)return
 }
 if(r.map.short)return glideAlong(r,a,road)
 const left=(road.left??road.width)-reach,right=(road.rightEdge??road.width)-reach
 // A new ticket requires daylight, not just another physics tick. Do
 // not count changes of the bumper envelope during a drift as new blows.
 if(a.rubbing&&(a.rubbing>0?right-a.x:left+a.x)>.214)a.rubbing=0
 if(a.x<=right&&a.x>=-left)return
 const s=a.x>right?1:-1,guard=a.shield>0||a.skill>0&&a.id===5
 a.x=s>0?right:-left
 if(a.vx*s<=0)return
 // Discount lateral velocity imparted by another racer. A driver
 // steering into the same wall still pays for their own approach.
 const normal=Math.max(0,a.vx*s-Math.max(0,(a.pressVel||0)*s)),speed=Math.abs(a.v)
 a.pressVel=0
 const threshold=1.38+.93*smooth(speed,8,45)
 const fresh=a.rubbing!==s
 a.rubbing=s
 // If the player is already tangent to the rail, constrain only the
 // outward component. A held steering input still drags on the shoulder.
 if(!fresh||normal<threshold||speed<=1){
  if(a.freeDrive)a.vx=0
  else impactSpeed(a,-a.vx)
  if(a.headingRate*s>0)a.headingRate*=.68
  return
 }
 // 车尾甩得再大也不以车头角度加罚。浅角擦碰不锁住漂移，氮气按原时间燃烧。
 const strength=smooth(normal,threshold,W.fullNormal)
 const hard=normal>=W.hardNormal
 if(!a.wall){
  const shell=!guard&&a.caseShell&&loseCase(r,a,s)
  if(!guard&&!shell){
   const roots=a.id===91&&a.skill>0&&a.focus?.count>0&&!a.railGrace
   const cost=(roots?.364:1)*(W.minLoss+W.loss*strength)
   a.v*=1-cost
   if(hard){
    a.hit=Math.max(a.hit,W.stun*strength)
    a.exit=a.combo=0
    r.stats.hits++
    railPressure(r,a,strength,normal,speed)
   }else r.stats.rubs++
   r.events.push({type:'hit',rail:true,text:'擦碰护栏',val:s,force:.09+.34*strength})
  }else if(!shell&&(a.block||a.id===2))eventGain(r,'guard','格挡 · 回气',14)
  if(hard)a.wall=W.stun*strength
 }
 if(a.freeDrive){
  impactSpeed(a,-.82*a.vx)
  a.vx=0
  a.recovery=Math.max(a.recovery,.19*strength)
  return
 }
 const rebound=normal*(.042+.072*strength)
 impactSpeed(a,-s*Math.min(rebound,speed*.22)-a.vx)
 if(a.yaw*s>0)a.yaw*=.89-.19*strength
 const away=.048+.19*strength
 if(a.headingRate*s>-away)a.headingRate=-s*away
 a.recovery=Math.max(a.recovery,.19*strength)
 a.drift*=1-.106*strength
}

import {railPressure,cleanse,mend} from './contest/binding.js'
