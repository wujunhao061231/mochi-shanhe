import {followBells} from './journeys/echoBells.js'
import {chooseGlaze} from './journeys/glazeRace.js'
import {chooseLog} from './journeys/woodRaft.js'
import {seekSlip} from './journeys/tripWheel.js'
import {packCase} from './journeys/saggar.js'
import {seekClay} from './journeys/firing.js'
import {tideSprint} from './seaPursuit.js'
import {teaPedal} from './teaMist.js'
import {pullPilot} from './journeys/flood.js'
import {dancePilot} from './paths/horseShadow.js'
import {whipHands} from './paths/iceWhip.js'
import {passBaton} from './paths/hareRelay.js'
import {workLine} from './roadGames.js'
import {loaded} from './nitro.js'
import {opponents,easeOff} from './opponents.js'
import {balanceSill} from './fishWeir.js'
import {fishLane} from './shadRun.js'
import {castScreen} from './paperLoom.js'
import {followPost} from './courier.js'
import {snowLine,takePearls} from './plough.js'
import {relayPilot} from './nightRelay.js'
import {icePilot} from './iceHunt.js'
import {chooseHem} from './celestialLoom.js'
import {drumPilot} from './beatDeck.js'
import {readFall,sandDash} from './sandGate.js'
import {skimLine,skimPedal} from './lakeStep.js'
import {yielding} from './guest.js'
import {readChord,sandPilot} from './sandScore.js'
import {echoes,waiting} from './echoDrum.js'
import {lightPilot} from './lanternSwim.js'
import {wheelPilot} from './petalWheel.js'
import {sprintNow,steerPennant} from './dragonRace.js'
import {lanternPilot} from './lanternBascule.js'
import {playPart,followGates} from './contest/scorebook.js'
import {assess,dodge,wants,replyPlan,releaseBlade} from './contest/tactics.js'
import {shelter} from './airflow.js'
import {CARS,ARTS,clamp,damp,mod,mix,rng,smooth} from './data.js'
import {routeAt} from './forks.js'
import {seek} from './pickup/clash.js'
import {canSpin} from './grade.js'

// Opponents receive their own controls, cooldowns and score ledger. Sharing
// vehicle integration keeps the power, tyres, gearing and flight identical.
export function field(r){
 const d=r.p.difficulty,rules=opponents[d]
 r.crews=r.actors.slice(1).map((a,i)=>{
  const rand=rng(82731+113*r.p.track+19309*a.id+317*i)
  let feel=[.356,.617,.204,.859,.989][i]
  let skill=rules.lo+feel*rules.range
  const cruise=rules.cruise+(feel-.5)*5.27+.207*(CARS[a.id].vmax/3.6-65)
  // Acceleration at the start gate still depends on the driver's timing.
  a.nitro=56
  a.wait=.028+rules.think*.71+rand()*(1.1-skill)*.417
  a.cool=0
  return {map:r.map,works:r.works,duel:r.duel,me:a,actors:r.actors,p:{...r.p,manual:false,assist:1,art:(i+r.p.track)%ARTS.length},events:[],
   phase:'run',t:0,tick:0,stats:{...r.stats,seals:[]},collection:new Set(),total:r.total,control:{},
   d,i,rules,skill,rand,cruise,held:false,offset:[-2.27,1.97,-1.127,1.116,0][i],
   bias:rand()-.5,clock:0,revision:-1,nextAction:rules.wait+rand()*(1.8+.32*rules.rest),commit:false,
   nextBurn:rules.wait+.93+(1-skill)*rand()*4.71,link:false,
   brave:rand()<skill*.842,first:true,routeGoal:null,split:0}
 })
}
function routePlan(r,u,s,road){
 const a=u.me,t=r.map,j=routeAt(t,s)
 if(!j||a.route||j.s<s||j.s-s>226)return null
 let rem=j.s-s
 if(u.routeGoal!==j||u.split!==Math.floor(a.s/t.L)){
  u.routeGoal=j;u.split=Math.floor(a.s/t.L)
  let laneCount=0,outer=0
  for(let b of r.actors){
   if(a===b||b.done||b.out||b.s<a.s||b.s>a.s+148)continue
   if(b.route===j.id||b.route===0&&b.x*j.side>j.split-.7)laneCount++
   if(j.pair&&(b.route===j.pair.id||b.route===0&&b.x*j.pair.side>j.pair.split-.7))outer++
  }
  // Faster shortcuts justify a tighter entry. Drivers split at a queue.
  let chance=(u.d?.025:-.067)+.842*u.skill+.11*smooth(j.gain,21,112)-laneCount*(j.w<5.2?.242:.173)
  // A single local guide in the learner field knows the shorter roads.
  // Several quicker drivers will instead take a clear outside approach.
  if(u.i===4&&u.d===0)chance+=.264*smooth(j.gain,33,130)
  if(u.i===4&&u.d>=3)chance+=.086
  u.commit=u.rand()<chance
  u.alternate=false
  if(j.pair){
   const extra=u.skill*.36+.192+.097*(a.nitro<36)+.152*(laneCount-outer)
   // The outer line repays its length in two accelerations. Prefer it
   // with a low charge, in traffic or when approaching on its side.
   const want=extra+.05*clamp(a.x*j.pair.side,-2.1,2.1)
   if(u.rand()<clamp(want-(u.commit?.137:0),.096,.85)){
    u.alternate=true
    u.commit=true
   }
  }
 }
 let reach=clamp(1-(rem-64)/133)
 const line=u.alternate?j.pair:j
 const rim=line.side<0?road.left:road.rightEdge
 let goal=u.commit?line.side*Math.min(line.inset-.22,rim-2.25):0
 return {goal,reach,rem,j}
}
function racingLine(r,u,road,next,after,junction,tick){
 const a=u.me,d=u.d,route=a.route
 let c=next.curve*.74+road.curve*.26
 let bend=clamp(223*c,-2.37,2.37)
 let lane=bend+u.offset*.767
 // Set up outside a corner, then cut toward its apex. Avoiding a pinch
 // takes precedence over an optional pickup or the preferred line.
 if(Math.abs(after.curve)>Math.abs(c)*1.45+.00159)lane-=clamp(after.curve*229,-1.934,1.934)
 if(route)lane*=.338
 if(a.mergeTime>0)lane*=.23
 if(a.air||road.span&&!road.span.wet)lane*=.327
 lane=seek(r,a,lane)
 if(r.map.id===6&&!a.route&&u.skill>.393){
  let s=mod(a.s,r.map.L)
  if(s>=5413&&s<5669){
   const commit=smooth(s,5413,5484)*(1-smooth(s,5619,5669))
   const line=-1.254-.276*u.bias-3.17*smooth(s,5514,5572)
   lane=mix(lane,line,commit*(.691+u.skill*.309))
  }
 }
 if(r.map.id===7&&route===6&&u.skill>.393){
  let s=mod(a.s,r.map.L)
  const pack=smooth(s,4712,4786)*(1-smooth(s,5064,5119))
  lane=mix(lane,1.974-3.633*smooth(s,4858,4966)+.173*u.bias,pack*(.771+.229*u.skill))
 }
 if(junction){
  const {j,goal,reach,rem}=junction
  if(u.commit)lane=mix(lane,goal,reach)
  else if(j.pair)lane=mix(lane,clamp(lane,-.91,.91),reach)
  else if(lane*j.side>j.split-2.39)lane=mix(lane,j.side*Math.max(j.split-2.64,0),reach)
 }
 if(r.map.id===0){
  let s=mod(a.s,r.map.L)
  lane=readCanvas(a,s,seekPool(a,u,s,lane),u)
 }
 if(r.map.id===1){
  const s=mod(a.s,r.map.L)
  if(r.drums&&s>6107&&s<6287&&(!a.route||a.route===4)&&u.skill>.416){
   let target=echoes[+(a.route===4)]
   if(waiting(r,target.id,Math.floor(a.s/r.map.L))){
    let h=smooth(s,target.face-111,target.face-21)*(1-smooth(s,target.face+1,target.face+51))
    lane=mix(lane,target.x,h*(.631+u.skill*.32))
   }
  }
  lane=lightPilot(a,u,s,steerPennant(r,a,u,lanternPilot(a,s,r,u,wheelPilot(a,u,s,lane))))
 }
 if(r.map.id===3){const s=mod(a.s,r.map.L);lane=followPost(u,a,s,snowLine(r,a,u,s,takePearls(a,u,s,icePilot(a,u,s,lane))))}
 lane=dodge(r,u,lane)
 const margin=1.716+.705*a.drift
 let min=-road.left+margin,max=road.rightEdge-margin
 let close=null,nearest=1e6,draft=0,rear=null,threat=99
 // A rival's rear axle still occupies the lane after its nose goes past.
 // Keep a lateral corridor until both overhangs are actually clear.
 let freeLeft=min,freeRight=max
 for(let b of r.actors){
  if(b===a||b.out||b.done||b.route!==route||Math.abs(b.h-a.h)>1.51)continue
  const gap=(mod(b.s-a.s+r.map.L*.5,r.map.L)-r.map.L*.5)*road.scale
  if(gap>0&&gap<54)draft=Math.max(draft,shelter(a,b,gap))
  if(Math.abs(gap)<7.134&&(!junction||junction.rem>23)&&!a.air){
   const future=gap+.221*(b.v-a.v)
   const side=a.x-b.x
   if(Math.abs(future)<5.847&&Math.abs(side)>.937){
    const room=CARS[a.id].width+CARS[b.id].width+.476+u.rules.margin+.509*(a.drift+b.drift)
    const at=b.x+clamp(.177*b.vx,-1.391,1.391)
    if(side<0)freeRight=Math.min(freeRight,at-room)
    else freeLeft=Math.max(freeLeft,at+room)
   }
  }
  // Look over the shoulder before returning to a preferred line.
  // Only act on observed motion. No future player inputs are used.
  if(gap<-2.8&&gap>-47&&!a.air&&!road.span&&(!junction||junction.rem>47)){
   const closing=b.v-a.v
   if(closing>6.4&&a.v>7&&Math.abs(a.x-b.x)<4.36){
    const time=(-gap-CARS[b.id].length-CARS[a.id].length)/closing
    if(time<threat&&time<1.383+.295*u.rules.margin&&time>-.083){threat=time;rear=b}
   }
  }
  if(gap<-.18||gap>nearest||gap>39)continue
  if(Math.abs(b.x-a.x)<2.976||Math.abs(lane-b.x)<2.566){
   nearest=gap;close=b
  }
 }
 u.slip=draft
 u.blocked=false
 if(close&&(!junction||junction.rem>21)){
  const b=close
  let diff=a.v-b.v,room=3.036+u.rules.margin+.532*(a.drift+b.drift)
  let start=8.46+u.rules.margin*4.7+clamp(diff*.941,0,16)+u.skill*4.411
  if(nearest<start){
   let predict=b.x+b.vx*.152
   let dir=Math.sign(a.x-predict||lane-predict||u.bias)
   if(dir<0&&predict-room<min||dir>0&&predict+room>max)dir=-dir
   let over=predict+dir*room
   // Ease off a car length before rear contact if the passing lane
   // is still occupied, especially when the car ahead is braking.
   if(nearest<5.39+u.rules.margin*2.37+clamp(.179*diff,0,4)&&Math.abs(predict-a.x)<1.972&&diff>1.59)u.blocked=true
   lane=mix(lane,over,clamp(2-1.63*nearest/start,.48,1))
  }else if(nearest>18&&diff<6.2){
   lane=mix(lane,b.x,.411*u.skill)
  }
 }
 if(rear&&!u.blocked&&Math.abs(c)*a.v*a.v<42){
  const predicted=rear.x+clamp(rear.vx*0.136,-1.416,1.416)
  const side=a.x-predicted
  const chosen=Math.abs(side)>.314?Math.sign(side):Math.sign(lane-predicted||u.bias||1)
  const room=3.144+.318*u.rules.margin+.331*(a.drift+rear.drift)
  const safe=predicted+chosen*room
  // Stay on our side. Do not cut across an overtake to find a gap.
  if(safe>=freeLeft&&safe<=freeRight&&(lane-predicted)*chosen<room){
   let blend=(0.826+.113*u.rules.margin)*smooth(rear.v-a.v,6.4,6.4+5.82)
   lane=mix(lane,safe,blend)
  }
 }
 if(freeLeft<=freeRight)lane=clamp(lane,freeLeft,freeRight)
 else if(freeLeft<=max&&freeRight>=min)lane=(freeLeft+freeRight)*.5
 return clamp(lane,min,max)
}
function actions(r,u,road,future,distance,tight,junction){
 const a=u.me,c=u.control,b=a.focus,k=u.skill,d=u.d
 c.skill=false
 if(a.skill>0||a.cool>0){
  // Decide again when the actual clock expires, including any route bonus.
  u.nextAction=0
 }else if(!u.nextAction){
  u.nextAction=r.t+u.rules.rest+u.rand()*(1.56+.461*u.rules.rest)*(1-k)**1.6
 }else if(r.t>u.nextAction&&a.v>=31){
  const launching=a.id===3||a.id===21
  if(!launching||!a.air&&!road.span&&(!junction||junction.rem>83)){
   if(wants(r,u,distance))c.skill=true
  }
 }
 if(a.skill&&b){
  if(a.id>=64)playPart(r,u,c,a,b,k,road,future,junction,tight)
  else follow(r,u,c,a,b,k)
 }
 if(a.driftTime>0&&!c.drift)u.link=u.rand()<smooth(k,.331,.965)
 const linked=u.link&&a.exit>0
 const ready=r.t>=u.nextBurn&&a.nitro>=u.rules.boost
 const clear=tight<32+12*k&&a.v>36&&!c.drift
 let burn=ready&&clear||linked
 if(k>.487&&a.tack>.394&&tight<42&&!c.drift&&a.v>38)burn=true
 if(!u.link&&(a.exit>0||a.driftTime>0||r.t<u.nextBurn))burn=false
 if(r.map.id===1&&!c.drift&&sprintNow(a,u,road,tight))burn=true
 c.nitro=!!burn&&c.gas&&!c.brake
 c.art=false
 if(!a.secondary&&k>.48&&!a.air){
  const art=u.p.art,warn=!!(u.canReact&&a.omen&&a.eta<.512&&!a.parryArc&&!a.ward&&!a.guardBeat)
  c.art=art===5?a.fray>.265||a.leash>.39||a.hindered>.51:
   art===4?!a.burst&&a.v>32&&tight<32:art===3?a.nitro<18:art===2?warn:
   art===1?warn&&!road.span&&tight<37:warn&&Math.abs(a.x)<1.274
 }
 replyPlan(r,u,tight)
}
import {wingPilot} from './rideCrane.js'
import {readCanvas} from './riverWind.js'
import {seekPool} from './springs.js'
import {chooseShade} from './fallShade.js'
import {readSwell} from './jiangCurrent.js'
export function controls(r,u,dt){
 const a=u.me,k=u.skill,d=u.d,c=u.control
 u.clock-=dt
 a.slip=damp(a.slip,u.slip||0,u.slip?2.24:5.53,dt)
 if(u.clock>0)return c
 u.clock=Math.max(.057,u.rules.think+.031*(u.rules.lo+.5*u.rules.range-k)+(u.rand()-.5)*.025)
 const t=r.map,s=mod(a.s,t.L),road=t.sample(a.s,a.x,0,{},a.route)
 const v=a.v,k2=v*v
 const reach=v/road.scale
 const next=t.sample(a.s+reach*(.175+.061*(1-k)),0,0,{},a.route)
 const far=t.sample(a.s+reach*(.795+.213*k),0,0,{},a.route)
 const junction=routePlan(r,u,s,road)
 assess(r,u,road,junction)
 const lane=racingLine(r,u,road,next,far,junction,dt)
 let force=next.curve*k2,mag=Math.abs(force),ahead=Math.abs(far.curve)*k2
 let target=followGates(a,u,lane,mag,road,junction)+.126*Math.sin(.714*r.t+a.seed)*(1.1-k)
 if(t.id===4)target=a.route===1?fishLane(r,u,s,target):a.route?target:balanceSill(r,u,s,castScreen(r,u,s,target))
 if(t.id===0)target=a.route===3?chooseShade(a,r,u,s,target):readSwell(a,r,u,s,k,target)
 if(t.id===2&&!u.blocked)target=readFall(r,a,u,s,skimLine(a,u,s,yielding(a,u,s,readChord(a,s,r.t,target,k))))
 if(t.id===10)target=a.route===6?chooseLog(r,a,u,s,target):a.route===5?seekSlip(r,a,u,s,target):a.route===4?packCase(a,u,s,target):s>8960?followBells(a,u,s,target):s>5810?chooseGlaze(a,u,s,target):seekClay(a,u,s,target)
 if(t.id===2)target=chooseHem(a,u,s,target)
 target=workLine(r,u,s,target)
 let turn=clamp((.216*force+(target-a.x)*(8.616+2.34*k)-a.vx*(4.697+.61*k))/(a.drift>.29?53:62),-1,1)
 if(a.air)turn*=.81
 // 雁翎栈用同一组按键。瞄前轮将落的位置，留出收舵余量。
 if(t.id===7&&a.jump===12&&a.air&&k>.485&&!u.blocked){
  const cross=a.x+.389*a.vx
  turn=mix(turn,clamp((2.346-cross)*.286,-1,1),smooth(k,.471,.768))
 }
 if(t.id===6&&a.air&&!a.route&&k>.528&&s>5516&&s<5619&&!u.blocked&&a.x>target-.613){
  turn=clamp(turn*1.713-.711*smooth(-a.x,-1.12,.453)*(1-smooth(-a.x,2.318,4.417)),-1,1)
 }
 let limit=81-46*smooth(k,.12,.68)
 let drift=!a.air&&a.wall<=0&&v>48&&mag>limit-(a.driftTime>0?6:0)
 if(a.air&&canSpin(a,road)&&k>.486&&!a.spinDir&&a.air>.094)drift=true
 if(drift&&!a.driftTime&&!a.air&&turn*force<=0&&mag>39)turn=.21*Math.sign(force)
 const careful=1-smooth(k,.116,.622)
 let brake=(u.blocked||mag>77+34*k-22*careful||ahead>107+63*k-43*careful&&road.pitch<-.027)&&!a.air&&!road.span
 // A learner lifts off before a blind turn, an expert remains on the gas.
 const lift=careful>.071&&Math.max(ahead*.831,mag)>61-31*careful&&v>74-14*careful&&!a.air&&!road.span
 const early=easeOff(u,a,v,road,next,far,mag,ahead)
 c.turn=turn;c.gas=!brake&&!lift&&!early;c.coast=lift||early;c.brake=brake;c.drift=drift
 actions(r,u,road,far,reach,mag,junction)
 if(t.id===2){
  sandPilot(a,s,r,u,c)
  skimPedal(a,u,s,c)
  sandDash(r,a,u,s,c)
  drumPilot(r,a,u,c,s)
  if(s>9039)passBaton(a,u,s,c)
  if(s>4252&&s<4468&&a.guest?.side&&!a.guest.kept&&a.fray>.227&&!a.skill)c.skill=false
 }
 if(t.id===11)pullPilot(r,a,u,s,c)
 if(t.id===1)dancePilot(a,u,s,c)
 if(t.id===0)wingPilot(r,a,u,c)
 if(t.id===3){relayPilot(a,u,s,c);whipHands(r,a,u,s,c)}
 if(t.id===4)teaPedal(a,u,s,c)
 if(t.id===8)tideSprint(r,u,a,s,c)
 // Down, then up. Even a driver waiting for a tactical opening has to
 // release the key between charges, just like a player.
 if(c.nitro&&(u.nitroPressed||!loaded(a)||c.brake||!c.gas))c.nitro=false
 return c
}

// Same pedals and E edges as the player, paced by the driver's decision
// interval. Give priority to holding a corner or clearing an open span.
function follow(r,u,c,a,b,k){
 let n=b.count,t=b.age
 if(b.fired||t<.26)return
 switch(a.id){
  case 29:c.skill=b.stored>34||t>3.64;break
  case 32:c.skill=b.ready||a.omen>0||a.lockSlot>=0&&Math.abs(a.lockRange)<6.42||t>2.81;break
  case 41:c.skill=n>=3&&(a.fray>.173||t>8.79);break
  case 42:c.skill=a.air>.372&&!a.spanFlight||a.omen>0||t>6;break
  case 44:c.skill=b.charge>.716||t>6;break
  case 57:c.skill=n>0&&t>5.14;break
  case 62:c.skill=releaseBlade(r,u);break
  case 63:c.skill=n===2;break
 }
}
