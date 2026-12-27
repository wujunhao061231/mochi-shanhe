import {readDriftAngle} from './driftSetting.js'
import {changeFrame} from './freeDrive.js'
import {bridgeChimes} from './paths/echoPass.js'
import {CLOCK} from './contest/hours.js'
import {unroll,traction,retireRoads,abandonDeck} from './contest/ricePath.js'
import {sediment} from './journeys/flood.js'
import {drumOnBridge} from './journeys/clapper.js'
import {rigging,advanceWork,afterWork} from './roadGames.js'
import {setSills,tipWeirs} from './fishWeir.js'
import {shallows,soundFord,cutFord} from './shadRun.js'
import {paperFrame,rockFrame,dip} from './paperLoom.js'
import {snowBelt,snowTick,reachEye,watchEye,stepCloud} from './plough.js'
import {beatStep,tensions,compress} from './beatDeck.js'
import {crossingOrder} from './sandGate.js'
import {skim} from './lakeStep.js'
import {guest} from './guest.js'
import {rollOnSand,strings} from './sandScore.js'
import {dispatch} from './courier.js'
import {nightSignals} from './nightRelay.js'
import {iceGames} from './iceHunt.js'
import {playBells} from './journeys/echoBells.js'
import {rigAnlan,flexBridge} from './journeys/anlan.js'
import {fasten,releaseLocks,surf} from './journeys/woodRaft.js'
import {newPestles,laySlip,jar} from './journeys/tripWheel.js'
import {drawCase,dropCase} from './journeys/saggar.js'
import {wheelAndFire} from './journeys/firing.js'
import {soundDrums} from './echoDrum.js'
import {keepThread,threadPad} from './silkRoad.js'
import {castOff} from './passage.js'
import {takeLight} from './lanternSwim.js'
import {wheelForce,wingbeat} from './petalWheel.js'
import {bannerRace} from './dragonRace.js'
import {readWind} from './riverWind.js'
import {rinse} from './springs.js'
import {rideGust} from './rideCrane.js'
import {afloat,catchTide} from './jiangCurrent.js'
import {beginCast,shorten} from './contest/tempo.js'
import {contest,sweep,mark,prepare} from './contest/duel.js'
import {reveal,perform,fade} from './contest/skills.js'
import {bind,tickWear} from './contest/binding.js'
import {playQing,followKites,skyRoll,toll,mountainPlaces,followSun,chaseMoon} from './wuSong.js'
import {pedal} from './parking.js'
import {fishTurn,stageTurn} from './reversal.js'
import {beginRun,inspectRun,registerRun} from './segments.js'
import {reachBrocade} from './lanternBascule.js'
import {plant} from './pickup/sowing.js'
import {driverClass} from './opponents.js'
import {controls,field} from './field.js'
import {beforeItems,afterItems} from './pickup/clash.js'
import {startAbility,guideAbility,finishAbility,readAbility} from './abilities.js'
import {activate,sense,afterTravel} from './bespoke.js'
import {ranking,challenges,knockOut,collect,judge,recordResult,challengeKey,single,grid as isGrid} from './challenges.js'
import {cutReady} from './journeys/feibai.js'
import {enterRoute} from './forks.js'
import {settleEdge} from './guardrail.js'
import {followFeather} from './featherTurn.js'
import {pose,steerStep,propel,suspend} from './dynamics.js'
import {stopBoost,tickBoost,readyToFire} from './nitro.js'
import {borrow} from './contest/counter.js'
import {INK} from './handling.js'
import {art,spendInk,signal,burst,decayBurst,eventGain,driftStep,tryExit,nitrous,wallContact} from './moves.js'
import {flight} from './grade.js'
import {vertical} from './air.js'
import {impacts} from './contacts.js'
import {CARS,clamp,smooth,mix,damp,mod,rng} from './data.js'
import {trackFor,angleDelta} from './track.js'

// Distances are metres and seconds. The three travel axes are tangent to the
// road, across it and above it. A car retains transverse momentum as it turns.
export const STEP=1/120
export const keyFor=challengeKey
export function newRace(settings,record=null,roster=null){
 const p={...settings,difficulty:driverClass(settings.difficulty)},map=trackFor(p.track,p.variant),a=CARS[p.car]
 delete p.auto
 if(single(p.mode))p.laps=1
 let race={p,map,works:{},phase:'count',t:0,count:3.35,place:1,events:[],total:map.L*p.laps,
  stats:{rubs:0,clashes:0,parried:0,precise:0,returns:0,borrowed:0,grazes:0,attempts:0,landedSpells:0,wards:0,airCharge:0,beats:0,plumes:0,weaves:0,reversals:0,flights:0,rescues:0,cleanLandings:0,flightBest:0,skillHits:0,longestAir:0,peakHeight:0,longestSlide:0,cuts:0,saved:0,art:0,tricks:0,links:0,blasts:0,speed:0,drift:0,drifts:0,air:0,drops:0,casts:0,seals:[],hits:0,passes:0,chain:0,bestChain:0,bestDrift:0},split:[],lastSplit:0,
  actors:[],collection:new Set(),prevStep:4,currentArea:-1,record,trail:[],tick:0,ghost:null,reverse:false,flash:0,skillPressed:false}
 race.map=map.id===11?rigAnlan(map,race):map.id===10?fasten(map,race):map.id===6||map.id===7?rigging(map):map.id===4?paperFrame(map,race):map.id===3?snowBelt(map,race):map.id===2?tensions(map,race):afloat(map,race)
 if(p.mode===1&&record?.trail?.length>2)race.ghost={id:record.id,...body(record.id,0,0),isGhost:true}
 let grid=isGrid(p.mode)
 race.me=body(p.car,grid?-2.52:0,0)
 race.me.freeDrive=!settings.legacy
 if(race.me.freeDrive)race.me.driftSetting=readDriftAngle()
 race.me.gas=false
 race.me.nitro=INK.start
 race.actors.push(race.me)
 if(grid){
  let types=CARS.map((_,i)=>i).filter(i=>i!==p.car)
  let rand=rng(7829+p.track*7081+p.car*821+p.difficulty*6917)
  for(let n=types.length-1;n>0;n--){let k=Math.floor(rand()*(n+1)),q=types[k];types[k]=types[n];types[n]=q}
  for(let i=0;i<5;i++){
   let ai=body(roster?.[i]??types[i],i%2===0?2.55:-2.55,Math.ceil(i/2)*7.8+(i%2?0:1.12))
   ai.bot=true;ai.seed=(i+1)*5.13
   ai.wait=0
   race.actors.push(ai)
  }
  race.place=6
 }
 if(map.id===10)newPestles(race)
 if(map.id===4){shallows(race);setSills(race)}
 race.timeKey=keyFor(p)
 challenges(race)
 contest(race)
 plant(race)
 if(grid)field(race)
 if(p.mode===2)beginRun(race)
 return race
}
export const exhibitionBody=id=>body(id,0,0)
function body(id,x,s){
 return bind(pose({id,s,x,route:0,mergeTime:0,mergeSide:0,dodge:0,dodgeDir:0,surge:0,surgeSpan:0,surgeReturn:0,link:0,secondary:0,block:0,exit:0,lastTier:0,driftTier:0,driftCharge:0,counterTime:0,flipTime:0,v:0,vx:0,h:0,vy:0,steer:0,yaw:0,pitch:0,roll:0,jump:0,air:0,rampHeight:0,
  nitro:0,boost:false,drift:0,driftTime:0,slideDir:0,driftDist:0,burst:0,burstMode:0,power:0,brake:false,
  skill:0,cool:0,rebate:0,hit:0,shield:0,combo:0,bot:false,done:0,travel:0,slip:0,wheel:0,lastRamp:-9999,fall:0,acc:0,wall:0}))
}
export function cast(r,input={}){
 let a=r.me,car=CARS[a.id]
 if(r.phase!=='run'||a.scatter||a.done||a.out||a.cool>0||a.skill>0)return false
 if(r.map.short){
  if(!cutReady(r,1)||!spendInk(r,'primary',a.id,'挥墨架桥'))return false
  a.pendingCut=1;a.cool=6;r.stats.casts++
  signal(r,'skill','挥墨架桥',6)
  return true
 }
 if(!spendInk(r,'primary',a.id,car.skill))return false
 beginCast(a,car);r.stats.casts++
 if(r.map.id===2)a.guestCast=a.s
 if(a.id===0)a.nitro=Math.min(100,a.nitro+35)
 if(a.id===1)burst(a,car.duration,1.586)
 if(a.id===2){a.shield=car.duration;burst(a,.93,1)}
 if(a.id===3){
  // Keep the launch direction, airtime credit and spin of a jump
  // already in progress. A flying deer can still empower the landing.
  if(!a.air&&!a.spanFlight){
   a.v=Math.max(a.v,32)
   flight(a,r.map.sample(a.s,a.x,0,{},a.route),13.72,2)
  }else a.brace=Math.max(.719,a.brace)
  burst(a,1.6,1.5)
 }
 if(a.id===4)burst(a,1,1)
 if(a.id===5)burst(a,car.duration,1.017)
 activate(a)
 if(a.id>=10)startAbility(r,a)
 reveal(r,a,input)
 unroll(r,a)
 signal(r,'skill',car.skill,car.duration)
 return true
}
export function restore(r){
 let a=r.me
 if(r.phase!=='run'||a.scatter)return
 if(r.weft)r.weft.armed=false
 abandonDeck(r,a)
 stopBoost(a)
 a.reading=a.omen=a.reply=a.parryArc=0
 a.x=0;a.vx=0;a.yaw=0;a.steer=0;a.h=0;a.vy=0;a.driftTime=0;a.drift=0;a.driftDist=a.exit=0;a.air=0;a.v=clamp(a.v,0,28)
 if(a.spanFlight){
  let z=a.spanFlight
  if(mod(a.s,r.map.L)<z.e)a.s=Math.floor(a.s/r.map.L)*r.map.L+z.pre-5/z.scale
 }
 a.lanternRide=null
 if(a.enamel&&!a.enamel.paid)a.enamel=null
 if(a.caseShell)dropCase(a)
 if(a.weaving)a.weaving.held=false
 if(a.face)a.face=null
 a.spanFlight=null;a.y0=undefined
 a.railSide=0;a.splitRub=0
 pose(a);a.hit=.35;a.shield=1;a.jump=0;a.rampHeight=0;a.dodge=0;a.slideDir=0;a.driftCharge=0;a.driftTier=0
 if(a.focus){a.focus.coast=null;a.focus.last=0;a.focus.drop=0}
 signal(r,'reset','已回到赛道')
}
function timer(a,key,dt){a[key]=a[key]<=dt+1e-9?0:a[key]-dt}
function timers(a,dt){
 for(let k of ['skill','cool','hit','shield','fall','wall','combo','secondary','block','dodge','link','exit','mergeTime','inkLow'])timer(a,k,a.eclipse&&(k==='cool'||k==='secondary')?dt*CLOCK.cool:dt)
 decayBurst(a,dt);tickBoost(a,dt)
}
function crossItems(r,from){
 let a=r.me,L=r.map.L,l=Math.floor(a.s/L)
 for(let i=0;i<r.map.items.length;i++){
  let item=r.map.items[i],s=item.s+l*L
  if(!(from<=s&&a.s>s)||(item.route||0)!==a.route||r.collection.has(i))continue
  let kind=item.kind,canReach=kind==='pad'?Math.abs(a.x-item.x)<3.2:Math.abs(a.x-item.x)<2.5
  if(kind==='plume'){
   if(a.air<.172||a.h<1.43)continue
   const dx=(a.x-item.x)/(2.441+.111*item.k)
   let high=a.h+.794-item.h
   const dy=high/(high>0?3.6+.726*item.k:2.906+item.k*.314)
   if(dx*dx+dy*dy>1)continue
   // Arrow-shaped feathers mark the core of the updraught. Only slow
   // to medium jumps get extra lift. At higher speeds it is all ink.
   a.vy+=Math.max(0,Math.min(2.067,(97-a.v)*.104))*(1-.384*Math.abs(dx))
   a.plumes=(a.plumes||0)+1
   r.collection.add(i);r.stats.plumes++
   if(a.plumes===3)shorten(a,3.6)
   eventGain(r,'plume','借风',a.plumes===3?12:5,{order:a.plumes,index:i})
   continue
  }
  if(!canReach&&r.map.id===3&&reachEye(a,item,l))canReach=true
  if(kind==='drop'&&a.skill>0&&(a.id===0||a.id===11&&Math.abs(a.x-item.x)<5.821||a.id===93&&Math.abs(a.x-item.x)<6.381))canReach=true
  if(!canReach||((a.h>(kind==='pad'?1:3))&&kind!=='seal'&&!(a.skill>0&&a.id===0)))continue
  if(r.map.id===3)watchEye(r,a,item)
  if(kind==='drop'){
   const before=a.nitro
   a.nitro=Math.min(100,before+11)
   const amount=a.nitro-before
   r.stats.drops++
   if(item.pond!=null)takeLight(r,a,item)
   // Record the exact row and lateral origin before moving the car again.
   // Pickups, including the one at full reserve, get one shared event.
   const order=r.t-(r.dropAt??-5)<.532?(r.dropOrder||0)+1:1
   r.dropOrder=order;r.dropAt=r.t
   r.events.push({type:'drop',text:'',val:item.x,
    offset:item.x-a.x,s,index:i,order,amount,before,after:a.nitro,time:r.t})
  }else if(kind==='pad'){
   burst(a,1.9,1.25)
   eventGain(r,'pad','乘风',13)
   if(r.map.id===1&&item.route===5)threadPad(r,a,item)
   if(item.kite!=null&&followKites(r,item))burst(a,2.21,1.452)
  }else if(!r.stats.seals.includes(item.which)){
   r.stats.seals.push(item.which);eventGain(r,'seal',r.map.course.landmarks[item.which],22)
  }
  r.collection.add(i)
  if(r.map.id===11)drumOnBridge(r,item)
 }
}
const artSpan=[.764,.909,2.05,.931,2.05,1.18]
function drive(r,input,dt){
 const a=r.me,c=CARS[a.id],road=r.map.sample(a.s,a.x,0,{},a.route)
 let prev=a.s,prior=a.skill,atPress=a.nitro
 timers(a,dt)
 tickWear(a,dt)
 if(prior>0&&!a.skill){if(a.id>=10)finishAbility(r,a);fade(r,a)}
 if(!a.combo)r.stats.chain=0
 if(a.bot)pedal(a,input,dt)
 prepare(r,a,input)
 if(input.skill&&!r.skillPressed&&a.v>=0&&(a.gas||a.v>0))cast(r,input)
 r.skillPressed=!!input.skill
 const oldArt=a.secondary
 if(a.v>=0&&(a.gas||a.v>0))art(r,input)
 if(!oldArt&&a.secondary&&!r.map.short)mark(r,a,'secondary',artSpan[r.p.art||0],a.id,r.p.art||0)
 r.artPressed=!!input.art
 // 同帧 E 或 Z 先扣墨，不能凭扣费前的余量开启氮气。
 atPress=Math.min(atPress,a.nitro)
 if(a.flour?.live)road.grip*=1-jar.grip*a.flour.value
 traction(r,a,road)
 if(r.map.id===3)stepCloud(r,a,road,dt)
 driftStep(r,input,dt,road,c,readyToFire(r,input,atPress))
 if(r.map.id===11)sediment(r,a,road)
 if(r.map.id===0)readWind(r,a)
 if(r.map.id===1)wheelForce(r,a,road,dt)
 steerStep(r,a,input,dt,road,c)
 wallContact(r,a,road)
 if(r.map.id===1&&a.weaving)keepThread(r,a)
 sense(r,a,input,dt)
 if(a.id>=10&&a.skill)guideAbility(r,a,input,dt)
 const fuel=a.nitro
 const power=nitrous(r,input,dt,atPress)
 const burnt=Math.max(0,fuel-a.nitro)
 if(burnt>0){
  if(a.reply>0&&!input.guard)borrow(r,a)
  if(a.bot)r.nextBurn=r.t+a.surge+(2+r.rand()*10)*(1-r.skill)
 }
 if(r.map.id===0){catchTide(a,road,dt);rideGust(a,dt)}
 propel(r,a,input,dt,road,c,power)
 if(a.freeDrive)changeFrame(a,road,r.map.sample(a.s,a.x,0,{},a.route))
 const route=a.route,air=a.air
 enterRoute(r,a,prev,dt)
 if(r.map.id===10&&a.route===6)surf(r,a,prev)
 vertical(r,a,dt,prev)
 if(r.map.id===2){beatStep(r,a,dt);skim(r,a);guest(r,a,prev,dt);strings(r,a,prev);rollOnSand(r,a,prev,dt)}
 if(r.map.id===10){
  if(a.route===4)drawCase(r,a,prev,dt,route)
  else if(mod(a.s,r.map.L)>6450)playBells(r,a,prev,dt)
  else wheelAndFire(r,a,prev,dt)
 }
 if(r.map.id===0)rinse(r,a,prev)
 if(r.map.id===1){reachBrocade(r,a,prev);if(!a.bot)wingbeat(r,a,prev)}
 if(!a.air||!air)a.plumes=0
 afterTravel(r,a,route,air)
 afterWork(r,a,prev,dt)
 followFeather(r,a,prev)
 tryExit(r,a,dt)
 suspend(a,dt)
 if(a.s>prev&&(a.bot||a.s>=r.split.length*r.map.L))crossItems(r,prev)
 readAbility(r,a,air)
 perform(r,a,input,dt,road,air,burnt)
 return prev
}
function player(r,input,dt){
 let a=r.me,prev=drive(r,input,dt)
 if(r.map.id===1)castOff(r)
 if(r.map.id===7){playQing(r,prev);toll(r,prev);followSun(r,dt);chaseMoon(r,prev,dt);mountainPlaces(r,prev);skyRoll(r,prev)}
 if(r.map.id===6&&!a.route&&a.s>prev){
  let s=mod(a.s,r.map.L),lap=Math.floor(a.s/r.map.L)
  // This is a timing line, not a pickup. Stay sideways beneath the
  // loom, then link the exit of that same drift before the open span.
  const beam=lap*r.map.L+r.map.loomMid
  if(prev<beam&&a.s>=beam&&r.weft?.lap!==lap&&a.driftTime>=.35&&a.slideDir<0&&a.wall<=0&&a.hit<=0&&!a.air){
   r.weft={lap,armed:true,begin:r.t-a.driftTime,expires:beam+217}
   signal(r,'warp')
  }
  fishTurn(r,s,lap)
  stageTurn(r,s,lap,prev,dt)
  if(s>=6570&&s<=6676&&r.sun?.lap!==lap&&((a.driftTime>.223&&a.slideDir<0)||a.id===5&&a.skill>0))r.sun={t:r.t,lap}
 }
 r.stats.speed=Math.max(r.stats.speed,a.v*3.6)
 if(r.trial){inspectRun(r,prev,dt);return}
 const stations=r.map.course.milestones
 let distance=mod(a.s,r.map.L)
 let region=stations?distance<stations[1]?0:distance<stations[2]?1:distance<stations[3]?2:3:Math.floor(mod(a.s/r.map.L,1)*4)
 if(region!==r.currentArea){
  r.currentArea=region
  if(r.map.id!==7&&a.s>prev&&a.s>=0&&region>0&&!a.route&&a.h<.15)signal(r,'region',r.map.course.landmarks[region])
 }
 if(a.s>=(r.split.length+1)*r.map.L&&Math.floor(a.s/r.map.L)>Math.floor(prev/r.map.L)){
  let lapEnd=r.t-(a.s-Math.floor(a.s/r.map.L)*r.map.L)/(a.v||1)
  r.split.push(lapEnd-r.lastSplit);r.lastSplit=lapEnd;r.collection.clear()
  if(r.p.mode!==2&&a.s>=r.total){
   a.done=lapEnd;r.phase='finish'
  }else signal(r,'lap','第 '+(r.split.length+1)+' 圈')
 }
}
function rival(r,u,dt){
 const a=u.me
 if(a.wait>0){a.wait-=dt;return}
 if(u.first){
  u.first=false
  a.v=u.brave?8:4
  burst(a,u.brave?.985:.436,u.brave?1.2:.71)
 }
 u.events.length=0;u.t=r.t;u.tick=r.tick
 const last=a.s
 drive(u,controls(r,u,dt),dt)
 if(a.s>=r.total&&!a.done)a.done=r.t-(a.s-r.total)/Math.max(.1,a.v)
 if(Math.floor(a.s/u.map.L)!==Math.floor(last/u.map.L))u.collection.clear()
}
// Keep the time-sampled ghost path signed, but look up its first
// passage at each distance on a non-decreasing prefix maximum.
const clockPaths=new WeakMap()
function reached(path){
 let ticks=clockPaths.get(path)
 if(!ticks||ticks.length!==path.length){
  let best=-Infinity
  ticks=path.map(p=>best=Math.max(best,p[0]))
  clockPaths.set(path,ticks)
 }
 return ticks
}
export function timeAt(record,progress,total){
 const path=record.trail,s=progress*10
 if(!path?.length||s<=0)return 0
 let i=0,j=path.length-1,front=reached(path)
 if(s>front[j]){
  let f=clamp((s-path[j][0])/Math.max(1,total*10-path[j][0]))
  return mix(j*.1,record.time||j*.1,f)
 }
 while(i+1<j){
  let m=(i+j)>>>1
  if(front[m]>=s)j=m
  else i=m
 }
 return (i+(s-path[i][0])/Math.max(1,path[j][0]-path[i][0]))*.1
}
function ghostStep(r){
 let a=r.me
 if(r.tick%12===0&&r.trail.length<8000)r.trail.push([a.s*10|0,a.x*100|0,a.yaw*1000|0,a.h*100|0,a.pitch*100|0,a.route,a.rollAir*100|0])
 let g=r.ghost
 if(!g)return
 if(r.tick%6===0)r.delta=r.t-timeAt(r.record,a.s,r.total)
 let trail=r.record.trail,b=Math.floor(r.t*10),d=r.t*10-b,u=trail[b],v=trail[b+1]
 if(!u||!v){g.done=1;return}
 g.s=mix(u[0],v[0],d)/10;g.x=mix(u[1],v[1],d)/100;g.yaw=u[2]/1000+angleDelta(v[2]/1000,u[2]/1000)*d
 g.h=mix(u[3],v[3],d)/100;g.pitch=mix(u[4],v[4],d)/100
 let spin=(u[6]||0)/100
 g.rollAir=spin+angleDelta((v[6]||0)/100,spin)*d;g.route=u[5]||0
 g.wheel=-g.s/.377
 if(u[5]!==v[5]){
  let z=r.map.forks[(u[5]||v[5])-1]
  if(z){
   let m=mod(g.s,r.map.L)
   g.route=m>=z.s&&m<z.e?z.id:0
   let offset=!!u[5]===(v[0]>=u[0])?z.exitSide*z.outset:z.side*z.inset
   g.x+=offset*((u[5]?1-d:d)-(g.route?1:0))
  }
 }
}
export function step(r,input,dt=STEP){
 if(r.phase==='count'){
  r.nitroPressed=!!input.nitro
  let a=r.me
  a.steer=damp(a.steer,clamp(input.turn||0,-1,1),8,dt)
  a.tyreAngle=.496*a.steer
  r.me.rpm=damp(r.me.rpm,input.gas?5920+335*Math.sin(r.count*26):1220+82*Math.sin(r.count*9),input.gas?5.68:3.92,dt)
  if(input.gas&&!r.startHeld)r.lastPress=r.count
  r.startHeld=!!input.gas
  r.count-=dt
  let n=Math.ceil(r.count)
  if(n!==r.prevStep){r.prevStep=n;signal(r,'count','',n)}
  if(r.count<=0){
   r.phase='run'
   if(r.p.mode===1)ghostStep(r)
   if(input.gas&&!input.brake&&!input.coast){
    let timed=r.lastPress<=.761&&r.lastPress>=.075
    r.me.v=timed?8:4;burst(r.me,timed?.985:.436,timed?1.2:.71)
    if(timed)signal(r,'launch','完美起步')
   }
  }
  return
 }
 if(r.phase!=='run')return
 r.t+=dt;r.tick++
 retireRoads(r)
 advanceWork(r,dt)
 if(r.map.id===11)flexBridge(r,dt)
 if(r.mill){releaseLocks(r,dt);laySlip(r,dt)}
 if(r.map.id===4){rockFrame(r,dt);tipWeirs(r,dt);soundFord(r)}
 let before=r.me.s
 if(r.map.id===2){
  for(const a of r.actors)a.windBefore=a.s
  compress(r,dt)
 }
 if(r.map.id===1||r.map.id===3)for(const a of r.actors)a.lastFlagS=a.s
 pedal(r.me,input,dt)
 beforeItems(r,input,dt)
 player(r,input,dt)
 if(isGrid(r.p.mode)){
  for(let i=1;i<r.actors.length;i++){
   let a=r.actors[i]
   if(!a.out&&(!a.done||a.s<r.total+110))rival(r,r.crews[i-1],dt)
  }
  impacts(r,dt)
  afterItems(r,dt)
  for(let a of r.actors)settleEdge(r.map,a)
  let rank=ranking(r)
  if(rank<r.place&&r.t>1.3){
   r.stats.passes+=r.place-rank
   eventGain(r,'pass','超越',7)
  }
  r.place=rank
  if(r.knock)knockOut(r)
 }else if(r.p.mode===1)ghostStep(r)
 else if(r.scroll)collect(r,input,before)
 else if(r.brush)judge(r,before,dt)
 if(r.map.id===4){dip(r);cutFord(r)}
 if(r.map.id===2)crossingOrder(r,dt)
 if(r.map.id===3){bridgeChimes(r);dispatch(r,dt);iceGames(r);nightSignals(r,dt);snowTick(r,dt)}
 if(r.map.id===1){soundDrums(r);bannerRace(r,dt)}
 sweep(r,dt)
 if(r.phase==='finish')signal(r,'finish','',r.place)
}
export function finishSave(store,r){
 if(r.trial)return registerRun(r,store)
 store.total++
 recordResult(r,store)
 let id=r.p.track
 if(r.p.mode===0){
  let m=['five',id,r.p.difficulty].join('.')
  store.medals[m]=Math.min(r.place,store.medals[m]||7)
 }
 saveSeals(store,r)
}
export function saveSeals(store,r){
 if(r.trial)return
 let id=r.p.track
 for(let which of r.stats.seals)store.seals[id+'-'+which]=true
}
