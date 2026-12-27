import {pourTime,sideTime} from './timeArts.js'
import {debut,refrain,curtain} from './repertoire.js'
import {screened} from '../fallShade.js'
import {clamp,mod,smooth,mix} from '../data.js'
import {burst} from '../moves.js'
import {KUN_FLIGHT,COPTER_FLIGHT,flight,verticalSpeed} from '../grade.js'
import {nearCut} from '../crossings.js'
import {mend,cleanse,absent} from './binding.js'
import {mark,gap,scale} from './brushwork.js'
import {acquire,announce} from './aim.js'
import {spread} from './duel.js'
const {sin,PI,sign,abs,min,max,sqrt}=Math
const refill=(a,n)=>a.nitro=clamp(a.nitro+n,0,100)
const protect=(a,seconds)=>a.shielded=max(a.shielded,seconds)
const click=(r,a,pitch,k=0)=>{if(!a.bot)r.events.push({type:'touchTone',val:a.id,pitch,side:k})}
const pulse=(b,msg,sec=.514)=>{b.glow=sec;b.msg=msg}
const drawTime=.823
// Single-key orchestration. The release is clocked in simulation
// time, so an audio dropout cannot cost a stroke or a charge.
export const beats=[1.072,2.101,3.116],drums=[1.187,2.787,4.387]
export const psalm=(id,n)=>(id===70?drums:beats)[n]
export const aperture=id=>id===70?.219:.194
export const scenes=['鹿','山','马']
export const nine=[[4,9,2],[3,5,7],[8,1,6]]
function onDeck(map,s,route){
 if(route){
  const f=map.forks[route-1],v=mod(s,map.L)
  if(!f||v<f.s||v>f.e-1)return false
 }
 return !nearCut(map,mod(s,map.L),route,5,5)
}
function addGate(r,a,b){
 // Plan one row on the actual deck. Postpone the row at a break
 // or merge, never score a mark floating above an unconnected road.
 const t=r.map,k=scale(r,a),d=clamp(a.v*1.458,44,95)
 let s=a.s+d/k
 for(let n=0;n<7&&!onDeck(t,s,a.route);n++)s+=9/k
 if(!onDeck(t,s,a.route)){b.row=null;return}
 const q=t.sample(s,0,0,{},a.route)
 let w=clamp((q.left+q.rightEdge-1.7)*.309,2.51,4.457)
 b.row={s,route:a.route,w,x:0}
 b.from=a.s
}
function row(r,a,b,accept){
 const m=b.row
 if(!m||a.route!==m.route){
  if(!m&&b.road===a.route&&b.age<b.stamp)return
  b.stamp=b.age+.337;addGate(r,a,b);return
 }
 b.charge=clamp((a.s-b.from)/(m.s-b.from))
 if(a.s<m.s)return
 const index=clamp(1+Math.round(a.x/m.w),0,2)
 const missed=abs(a.x-(index-1)*m.w)>m.w*.473||a.h>2.913||a.wall||a.hit
 const j=b.j++
 b.inkPath[j]=missed?-1:index
 b.lastGate=m;b.lastColumn=index;b.openAt=b.age
 if(!missed){
  const numeral=nine[j][index]
  b.tally+=numeral
  if(j===2&&b.count===2){
   const [x,y,z]=b.inkPath
   const aligned=x===y&&y===z
   const diag=y===1&&abs(x-z)===2
   if(aligned)protect(a,3.37)
   if(diag)mend(a,.215)
   accept(r,aligned?'守中':diag?'贯角':'换列',aligned?6:diag?12:23,diag?2.32:0,1.942)
  }else accept(r,'过门',4)
  click(r,a,numeral,index-1)
 }else{
  pulse(b,'失门',.341)
  click(r,a,-1,index-1)
 }
 if(j===2){b.fired=true;b.row=null;return}
 addGate(r,a,b)
}
function nearby(r,a,e){
 return e!==a&&!absent(e)&&!e.veil&&!screened(r,e)&&e.route===a.route&&!e.spanFlight
}
function reportPass(r,a,b){
 for(const e of r.actors){
  if(e===a)continue
  const bit=1<<e.slot
  const gapM=gap(r,a,e)*scale(r,a)
  if(!nearby(r,a,e)||abs(e.h-a.h)>1.78||abs(gapM)>43.2){b.flags&=~bit;continue}
  if(gapM>1.614)b.flags|=bit
  if((b.flags&bit)&&gapM<-1.684&&abs(e.x-a.x)<6.417&&a.v>10&&!a.air){
   b.rear=e.slot;b.ready=true
  }
 }
}
export function prelude(r,a,b,input){
 const turn=sign(input.turn||a.steer||-a.x||1)
 b.wake=0;b.correct=0
 if(a.id>=84)return debut(r,a,b,turn,spread)
 switch(a.id){
  case 64:b.launch=drawTime;refill(a,4);announce(r,a,acquire(r,a));break
  case 65:b.folding=false;b.charge=.667;burst(a,.473,1.137);break
  case 66:b.scene=0;b.next=.232;break
  case 67:b.count=2;break
  case 68:
   b.count=1;b.hand=turn;b.strikeAt=0
   pulse(b,'起弦',.466);spread(r,a,.797,turn,0);break
  case 69:b.tinted=-2;a.brace=max(.874,a.brace);break
  case 70:b.chain=0;burst(a,.369,1.23);break
  case 71:b.water=.617;break
  case 72:
   b.side0=abs(a.x)>.928?sign(a.x):turn
   b.stitch=a.x;b.count=1
   spread(r,a,.964,b.side0,0);pulse(b,'落丝')
   break
  case 73:b.reflect=0;b.coating=1;break
  case 74:b.count=1;spread(r,a,1,turn);pulse(b,'送轮');break
  case 75:b.count=1;reportPass(r,a,b);spread(r,a,1,1);pulse(b,'挑枪');break
  case 76:b.corner=0;b.buds=0;break
  case 77:b.count=2;a.brace=max(1.416,a.brace);break
  case 78:
   b.side0=turn;b.sweepAt=1.657;b.count=1
   spread(r,a,1,turn);break
  case 79:protect(a,1.845);refill(a,12);b.inkPath=[-1,-1,-1];addGate(r,a,b);break
  case 80:
   b.spindle=-1;b.tension=0;b.slice=0;b.count=1;burst(a,1.043,1.413)
   spread(r,a,1,turn)
   break
  case 81:b.lift=0;b.glide=0;b.charge=.461;burst(a,.387,1.133);break
  case 82:b.count=1;spread(r,a);break
  case 83:b.scenery=0;break
 }
}
function liveShot(r,a,type){
 for(const shot of r.duel.shots)if(shot.from===a&&shot.mode===type&&!shot.spent)return shot
}
function concert(r,a,b,instant,accept){
 const id=a.id,boat=id===70,j=b.j
 if(j>=3||b.fired)return
 const t=b.age,target=psalm(id,j),v=target-t
 const width=aperture(id)
 b.charge=clamp(1-v/(boat?1.41:.976))
 if(v<=width*.467&&!(b.flags&(1<<j))){
  b.flags|=1<<j
  click(r,a,j+1,boat?0:b.hand*(j===1?-1:1))
 }
 if(v<=0){
  b.strikeAt=t;b.correct|=1<<j
  if(boat){
   ++b.chain
   accept(r,'齐桨',5,j===2?1.961:.769,1.139+.184*b.chain)
  }else{
   const pos=j===1?-b.hand:b.hand
   spread(r,a,j===2?1.194:1.017,pos,j+1)
   accept(r,['挑弦','轮指','扫弦'][j],5,j===2?1.391:0,1.324)
  }
  b.j++;b.charge=0
 }
 if(b.j===3){b.fired=true}
}
function reel(r,a,b,instant,dt,accept){
 if(b.spindle<0){
  if(!liveShot(r,a,'silk')&&b.age>.12){b.fired=true;accept(r,'回丝',9,.951,1.411,0)}
  return
 }
 const e=r.actors[b.spindle],s=e?gap(r,a,e)*scale(r,a):0
 const off=e?abs(a.x-e.x):10
 b.slice=off>3.71?b.slice+dt:max(0,b.slice-dt*1.817)
 if(!e||!nearby(r,a,e)||s>116||s<-.97||abs(a.h-e.h)>2.516||b.slice>.143||e.shield>0||e.guardBeat>0&&e.washCause===2){
  b.cutAt=b.age;b.fired=true;b.spindle=-1
  pulse(b,s<-.97?'越线':'断丝',.348)
  if(s<-.97&&a.v>8)refill(a,6)
  click(r,a,-1)
  return
 }
 if(a.gas&&a.v>9&&off<3.427&&s>1.274){
  const taut=1-smooth(off,1.046,3.447)
  b.charge=clamp(b.charge+dt*(.273+.281*taut))
  a.v+=dt*min(6.448,max(0,e.v+6.041-a.v)*.861)*taut
  refill(a,dt*2.461*taut)
 }
 if(instant||b.charge===1||b.age-b.threadAt>=1.311||b.age>=4.634){
  const f=max(.293,b.charge)
  b.cutAt=b.age;b.fired=true;b.spindle=-1
  accept(r,'收丝',Math.round(3+11*f),.612+1.482*f,1.183+.817*f)
 }
}
function rise(r,a,b,road,hawk,accept){
 if(a.air||a.spanFlight||a.v<9||a.brake||road.span&&!road.span.wet)return false
 const f=b.charge
 b.used=1;b.takeoff=b.age;b.power=f
 flight(a,r.map.sample(a.s,a.x,0,{},a.route),hawk?7.969+3.133*f:8.764+3.263*f,hawk?COPTER_FLIGHT:KUN_FLIGHT)
 b.count=hawk?1:min(3,Math.floor(f*3.01))
 accept(r,hawk?'提翼':'化鹏',4,.517,.899,0)
 return true
}
function ride(r,a,b,road,instant,dt,land,stable,accept){
 const hawk=a.id===81
 if(b.used){
  b.glide=max(0,(b.glide||0)-dt)
  if(hawk&&b.count<2&&a.air&&!a.spanFlight&&!b.joined){
   if((instant||a.air>.302)&&a.air>.094&&a.vy>=-3.21){
    b.glide=.714+.328*b.power
    a.vy=min(max(a.vy,verticalSpeed(a,road)-.9)+3.014,a.vy+5.108)
    accept(r,'回翔',3)
   }
  }
  if(!a.air&&(land||b.age-b.takeoff>.072)){
   b.fired=true;b.landing=b.age;b.glide=0
   const f=b.power
   accept(r,'点水',Math.round(6+13*f),.982+1.324*f,1.159+.783*f+(hawk?0:.089),0)
  }
  return
 }
 if(a.gas&&a.v>12&&stable&&!a.air){
  const gain=hawk?(.371+.073*smooth(a.v,35,72))*(1-.73*a.drift):
   .124+.901*smooth(a.slip,.021,.71)
  b.charge=clamp(b.charge+dt*gain)
 }else if(!stable)b.charge=max(0,b.charge-dt*.297)
 if(!hawk)b.count=min(3,Math.floor(b.charge*3.005))
 // Only take off once. If the track has already launched us, ride
 // that arc. Never splice a second kick into a scripted gap flight.
 if(a.air||a.spanFlight){
  b.used=1;b.joined=true;b.takeoff=b.age;b.power=max(.658,b.charge);if(hawk)b.count=1
  return
 }
 if((instant||b.age>.319)&&rise(r,a,b,road,hawk,accept))return
 if(b.age>1.383){
  b.fired=true;protect(a,1.31)
  accept(r,hawk?'乘风':'借流',14,1.217,1.391,0)
 }
}

function collectInk(r,a,b,flag,accept){
 if(b.scenery&flag)return
 b.scenery|=flag
 b.charge=(b.count+1)/3
 accept(r,flag===1?'绘峰':flag===2?'绘云':'绘江',3)
}
function glaze(r,a,b,accept){
 if(!b.count||b.fired)return
 cleanse(a);mend(a,b.count*.091);b.fired=true;b.tempered=b.age
 if(b.count===3)protect(a,2.877)
 accept(r,b.count===3?'珐琅':'烧蓝',7+7*b.count,.417+.189*b.count,1.093,0)
}
function scroll(r,a,b,accept){
 if(!b.count||b.fired)return
 b.fired=true;b.unroll=b.age
 cleanse(a);mend(a,.102*b.count)
 if(b.count===3)protect(a,2.487)
 accept(r,'收卷',4*b.count,.486+.574*b.count,.749+.399*b.count,0)
}
function stopLamp(r,a,b,accept){
 b.fired=true;b.pauseAt=b.age
 const s=b.scene
 if(s===1)protect(a,2.74)
 if(s===0)mend(a,.117)
 accept(r,['灵鹿','青山','骏马'][s],s===0?26:4,s===2?1.669:0,1.773,0)
}
function clock(r,a,b,accept){
 const n=b.count
 if(!n||b.fired)return
 b.fired=true;b.flowAt=b.age;b.stored=n
 pourTime(r,a,b,n)
 if(n===3){cleanse(a);protect(a,2.671);mend(a,.197)}
 accept(r,n===3?'水清':'分水',n===3?13:n*4,n===3?.924:.583+.659*n,n===3?1.193:.916+.39*n,-n)
}
function disengage(r,a,b,accept){
 if(b.fired)return
 const n=b.count
 b.fired=true;b.stored=n;b.slideAt=b.age
 if(n)accept(r,'抽榫',4*n,.362+.71*n,1.053+.364*n,-n)
}
export function cadenza(r,a,b,accept){
 if(b.fired)return
 if(a.id>=84)return curtain(r,a,b,accept)
 switch(a.id){
  case 66:stopLamp(r,a,b,accept);break
  case 67:disengage(r,a,b,accept);break
  case 69:glaze(r,a,b,accept);break
  case 71:clock(r,a,b,accept);break
  case 76:if(b.count)accept(r,'余香',9*b.count,b.count*.419,1.142+.213*b.count,0);break
  case 83:scroll(r,a,b,accept);break
 }
}
export function movement(r,a,b,dt,road,instant,dx,steer,land,drift,picked,stable,turning,accept){
 if(b.fired){
  if(a.id===71)sideTime(r,a,b)
  if(a.id===71||a.id===83)b.charge=clamp(b.charge-dt*2.196)
  return
 }
 if(a.id>=84)return refrain(r,a,b,dt,road,picked,accept)
 const t=b.age,n=b.count
 switch(a.id){
  case 64:{
   const q=b.charge=clamp(t/drawTime)
   if(instant||t>=b.launch){
    b.power=q;b.loose=t;b.fired=true
    spread(r,a,.832+.399*q,0,q>=.96?1:0)
    b.charge=0
    accept(r,q>=.96?'贯日':'穿杨',q>=.96?9:4,.745,1.23)
   }
   break
  }
  case 65:case 81:ride(r,a,b,road,instant,dt,land,stable,accept);break
  case 66:{
   // The lamp stops on the scene useful *now*, not when a frame
   // happened to be presented. The driver needn't read a selector.
   const desired=a.omen||a.fray>.718||a.hindered||a.eclipse||a.foxBind?1:a.nitro<37?0:2
   if(t>=b.next){
    b.stamp=b.next;b.next+=.232
    b.scene=b.count=t>.583?desired:(b.scene+1)%3
    click(r,a,b.scene+1)
   }
   b.charge=clamp(t/.731)
   if(t>=.731){b.scene=b.count=desired;stopLamp(r,a,b,accept)}
   break
  }
  case 67:
   if((instant||t>5.327)&&n)disengage(r,a,b,accept)
   break
  case 68:case 70:concert(r,a,b,instant,accept);break
  case 69:{
   let add=picked+(n<3&&t>=.224+.662*n?1:0)
   if(a.driftTime>.29&&a.drift>.46&&abs(road.curve)>.00196&&!b.ready){
    b.ready=true;add++
   }
   if(drift){
    if(!b.ready&&b.dist>15)add++
    b.ready=false
   }
   if(add&&n<3){
    b.tinted=t
    accept(r,'填彩',3,0,1,min(3-n,add))
   }
   if((instant||b.count===3&&t-b.tinted>.315)&&b.count)glaze(r,a,b,accept)
   break
  }
  case 71:{
   const previous=b.count
   b.water=clamp(b.water+dt/.938,0,3)
   b.count=Math.floor(b.water)
   b.charge=b.water/3
   if(b.count>previous){click(r,a,b.count);b.dropAt=t}
   if(instant||b.count>=3||b.count>=2&&t-b.dropAt>.212&&!a.omen&&a.fray<.493&&!a.hindered||t>5.9)clock(r,a,b,accept)
   break
  }
  case 72:
   b.ready=a.x*b.side0<-1.218&&abs(a.x-b.stitch)>2.414
   b.charge=b.ready?1:clamp(t/1.19)
   if((instant||b.ready||t>1.19)&&t>.564&&!a.air&&!road.gap){
    spread(r,a,1.203,-b.side0,1);b.fired=true;b.stamp=t
    accept(r,'织兔',14,1.383,1.582)
   }
   break
  case 73:
   if(!b.raised&&(instant||a.omen&&a.eta<.474||t>.698)){
    b.raised=true;b.reflect=t+2.428;b.stamp=t
    click(r,a,1)
   }
   b.charge=b.raised?clamp((b.reflect-t)/2.428):0
   break
  case 74:{
   const m=liveShot(r,a,'spool')
   if(!m){b.fired=true;break}
   if(!m.back){
    b.charge=clamp(m.age/.947)
    if(instant&&m.age>.054)m.recall=true
   }else{
    b.charge=clamp(gap(r,a,m)*m.k/57.4)
   }
   break
  }
  case 75:
   reportPass(r,a,b)
   if(t>1.27||t>.54&&(instant||b.ready)){
    b.fired=true;b.stamp=t;spread(r,a,1.139,-1,1)
    accept(r,'回马',5,.754,1.416)
   }
   break
  case 76:{
   if(turning&&stable&&a.v>=17&&!a.air)b.corner+=dx
   if(!stable)b.corner=0
   const out=!turning&&b.corner>=24
   if(n<3&&b.buds<4&&b.stamp<t&&(t>=.126+b.buds*1.097||stable&&(out||land||drift&&b.dist>16))){
    b.buds++
    b.corner=0;b.stamp=t+.532;b.bloomAt=t
    accept(r,'簪花',4,.552,1.113)
   }
   if(!turning)b.corner=0
   b.charge=clamp(b.corner/24)
   break
  }
  case 77:
   b.charge=clamp((2-n)*.5)
   if((instant||n===0||t>=3.126)&&n<2){
    b.fired=true;b.stored=2-n;b.stamp=t
    accept(r,'开关',6*b.stored,1.041+.717*b.stored,1.273+.381*b.stored,-n)
   }
   break
  case 78:{
   const m=liveShot(r,a,'shadow')
   if(!m){b.fired=true;break}
   if((instant||m.age>.79)&&m.age+.166<m.wait){m.wait=m.age+.166;click(r,a,1,b.side0)}
   b.sweepAt=m.wait
   b.charge=clamp(m.age/m.wait)
   if(m.age>=m.wait){b.fired=true;b.stamp=t;accept(r,'横斜',11,1.425,1.447)}
   break
  }
  case 79:row(r,a,b,accept);break
  case 80:reel(r,a,b,instant,dt,accept);break
  case 82:{
   const m=liveShot(r,a,'surge')
   if(!m){b.fired=true;break}
   b.charge=clamp(m.age/.944)
   if((instant||m.age>=.867)&&m.age<m.life-.243){
    for(let q of r.duel.shots)if(q.mode==='surge'&&q.from===a)q.breakAt=q.age
    b.stamp=t;b.fired=true
    accept(r,'分流',10,1.196,1.337)
   }
   break
  }
  case 83:
   if(turning&&a.v>9)b.march+=dx
   if(b.march>=19||drift)collectInk(r,a,b,1,accept)
   if(a.air>.202||land)collectInk(r,a,b,2,accept)
   if(picked)collectInk(r,a,b,4,accept)
   if(b.count<3&&t>.217+b.count*.897)collectInk(r,a,b,(~b.scenery)&(b.scenery+1),accept)
   if(instant||b.count>=3&&t>=1.379&&b.glow<.196)scroll(r,a,b,accept)
   break
 }
}

// Follow-up decisions use only public tells and this car's own inputs.
// In particular, an AI cannot be on beat by observing future events.
export function playPart(r,u,c,a,b,k,road,future,junction,tight){
 const t=b.age,n=b.count,id=a.id
 if(b.pressed||b.fired||t<.174)return
 switch(id){
  case 64:{
   const close=a.lockSlot>=0&&a.lockRange<27
   c.skill=t>drawTime||close&&t>.379+(.73-k)*.3||t>.654&&a.omen>0
   break
  }
  case 65:case 81:{
   if(b.used){c.skill=id===81&&a.air>.37&&n===1&&!a.spanFlight&&tight<27;break}
   const straight=abs(future.curve)*a.v*a.v<29&&tight<27
   c.skill=straight&&!road.span&&!junction&&a.v>24&&
    (b.charge>.76||t>3.51||a.omen&&a.eta<.472)
   break
  }
  case 67:c.skill=n>0&&!a.omen&&t>5.051+.639*k;break
  case 69:c.skill=n===3||n>0&&(a.leash||a.hindered||t>6.113);break
  case 71:c.skill=n===3&&a.omen>0||n===2&&!a.omen||n>0&&t>5.519;break
  case 73:c.skill=!b.raised&&u.canReact&&a.omen>0&&a.eta<.154+.19*(1-k);break
  case 74:c.skill=!b.retract&&t>(a.lockSlot>=0&&a.lockRange<19?.631:.973);break
  case 75:c.skill=b.ready&&(a.lockSlot>=0||t>3.134);break
  case 77:c.skill=n===0||n===1&&(!a.omen||t>5);break
  case 78:c.skill=t>.542+.564*(1-k);break
  case 80:c.skill=b.spindle>=0&&(b.charge>.681||t>3.983||b.slice>.062);break
  case 82:c.skill=t>.968-.3*k;break
  case 83:c.skill=n===3||n&&t>6.487;break
 }
}
export function followGates(a,u,lane,tight,road,junction){
 const b=a.skill&&a.focus
 if(!b||a.omen||u.blocked||road.span||junction||tight>31||a.air||a.drift>.36)return lane
 if(b.prize)return mix(lane,clamp(b.prize.x,1.84-road.left,road.rightEdge-1.84),.856)
 if(a.id===79&&b.row){
  const m=b.row,j=b.j,side=sign(a.x||lane||1)
  const line=u.i%3===2?1-j:u.i%3===1?j%2:0
  const x=side*line*m.w
  return mix(lane,clamp(x,1.8-road.left,road.rightEdge-1.8),.913)
 }
 return lane
}
