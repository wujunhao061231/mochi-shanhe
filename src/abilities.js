// A skill observes the real racing events. Steering, speed and the
// collision impulse continue to use the common vehicle model.
import {CARS,clamp,smooth} from './data.js'
import {burst,signal,eventGain} from './moves.js'
import {resetHindrance} from './pickup/catalog.js'
import {impactSpeed} from './dynamics.js'
import {parting} from './contest/brushwork.js'
import {flight} from './grade.js'

export const charges=[0,0,0,0,0,0,3,2,0,3,0,3,7,2,2,0,0,0,3,0,0,1,3,3,...CARS.slice(24).map(c=>c.stages||0)]
function celebrate(r,word,gain,t,level,step=1){
 const a=r.me,b=a.focus
 b.msg=word;b.glow=.65;b.count+=step
 r.stats.skillHits++
 eventGain(r,'resonate',word,gain)
 if(t>0)burst(a,t,level)
}
function dash(r,a,b,turn){
 const p=r.map.sample(a.s,a.x,0,{},a.route)
 const side=b.previous?-b.previous:Math.sign(turn||-a.x||1)
 const counter=b.count===1
 // The shears close on their own. Only the opening stroke can
 // sidestep, and only when requested with steering and room to spare.
 if(!counter&&Math.abs(turn)>.21&&!a.air&&(side>0?p.rightEdge-a.x:p.left+a.x)>3.83){
  a.dodgeDir=side;a.dodge=.22
  impactSpeed(a,side*5.27)
 }
 a.shield=Math.max(.575,a.shield)
 b.previous=side;b.lock=.311
 celebrate(r,counter?'双剪':'穿花',counter?13:6,counter?1.54:.902,counter?1.87:1.21)
}
export function startAbility(r,a){
 const b=a.focus,st=r.stats
 Object.assign(b,{charge:0,up:false,previous:0,lock:0,wait:0,step:0,since:0,fired:false,notes:0,
  lastGear:a.gear,tricks:st.tricks,links:st.links,drifts:st.drifts,drops:st.drops,hits:st.hits,slips:0})
 if(a.id===10)burst(a,1.274,1.244)
 if(a.id===14){
  a.shield=Math.max(a.skill,a.shield);b.lastHit=0
  burst(a,.74,.96)
 }
 if(a.id===15){
  let low=a.nitro<20,fuel=Math.max(0,64-a.nitro)
  celebrate(r,low?'星涌':'流光',fuel,low?2.326:1.02,low?2.023:1.29)
 }
 if(a.id===19){signal(r,'drum');celebrate(r,'擂鼓',5,1.046,1.263)}
 if(a.id===21&&!a.air&&!a.spanFlight){
  a.v=Math.max(24,a.v)
  flight(a,r.map.sample(a.s,a.x,0,{},a.route),11.94,6)
  burst(a,1.372,1.46)
 }
 if(a.id===22){
  resetHindrance(a)
  b.petals=3
  burst(a,1.1,1.077)
 }
}
export function finishAbility(r,a){
 let b=a.focus
 if(!b)return
 if(a.id===14&&b.count<2){
  let n=2-b.count
  celebrate(r,'归璧',12*n,0,0,n)
 }
 if(a.id===20&&!b.fired)releaseSteam(r,b)
}
function releaseSteam(r,b){
 b.fired=true;b.pourAt=b.age
 const u=b.charge
 celebrate(r,u>.983?'沸泉':'出汤',Math.round(9+16*u),.67+u*1.546,1.07+.57*u)
 b.charge*=.15
}
export function guideAbility(r,a,input,dt){
 const b=a.focus
 b.lock=Math.max(0,b.lock-dt);b.wait=Math.max(0,b.wait-dt)
 if(a.id===12&&b.count<7){
  let rise=b.lastGear<a.gear&&a.v>9&&!a.brake
  b.lastGear=a.gear
  b.held+=dt*(a.v>35&&Math.abs(a.slipAngle)<.121?1.162:1)
  if(!b.lock&&(rise||b.held>=.637)){
   b.held=0;b.lock=.19
   b.last=a.gear;b.count++;b.glow=.389;b.msg=''
   a.nitro=Math.min(100,a.nitro+3)
   signal(r,'pluck','',b.count)
   if(b.count===7)celebrate(r,'七弦齐鸣',9,2.274,1.781,0)
  }
  b.charge=b.held/.637
 }
 if(a.id===13){
  if(b.count<2&&!b.lock&&(!b.count||b.age>=.887))dash(r,a,b,input.turn||0)
 }
 if(a.id===14&&b.count<2){
  let touch=a.hit>0||a.wall>0||a.crowdGrace>0
  if(touch&&!b.lastHit&&!b.lock){
   celebrate(r,'回震',9,1.554,1.91)
   parting(r,a,Math.sign(a.x||1),'body')
   b.lock=.341
  }
  b.lastHit=touch
 }
 if(a.id===17){
  const draft=a.slip>.135
  if(!b.lock&&b.count<2)b.charge=clamp(b.charge+dt*(.348+a.slip*.785+.068*smooth(a.v,30,63)))
  if(b.charge>.99&&(!draft&&b.previous||Math.abs(a.steer)>.137||b.wait===0&&b.fired)){
   celebrate(r,'满帆',18,1.526,1.584)
   b.charge=0;b.lock=.715;b.fired=false
  }else if(!b.fired&&b.charge>.99){b.wait=.35;b.fired=true}
  b.previous=draft
 }
 if(a.id===18&&b.count<3){
  b.held+=dt*(a.v>=150/3.6&&!a.wall&&!a.hit?1.278:1)
  b.hits=r.stats.hits
  if(b.held>=2-1e-6){
   b.held=0;celebrate(r,'月满',8,.896,1.153+b.count*.169)
  }
  b.charge=b.count===3?1:clamp(b.held*.5)
 }
 if(a.id===20){
  if(!b.fired){
   b.charge=clamp(b.charge+dt*(1.854+.835*a.drift))
   if(b.charge===1)releaseSteam(r,b)
  }else b.charge=Math.max(0,b.charge-dt*.55)
 }
 b.up=!!input.skill
}
function write(r,b,flag){
 if(b.slips&flag||b.count>=3)return
 b.slips|=flag;b.count++;b.lastSlip=flag;b.written=b.age
 if(b.count===3)celebrate(r,'成章',22,2.343,1.925,0)
 else{
  b.glow=.435;b.msg=b.count===1?'起笔':'承接'
  signal(r,'pluck','',b.count*2)
 }
}
export function readAbility(r,a,air){
 if(a.id<10||!a.skill||!a.focus)return
 const b=a.focus,st=r.stats,land=air>.401&&!a.air&&!a.spanFlight
 switch(a.id){
  case 10:
   if(land&&air>=.5)celebrate(r,'云归',12,clamp(1.13+air,.93,3.535),1.916)
   break
  case 11:
   if(b.count<3&&(b.drops<st.drops||b.age>=.472+b.count*1.126)){
    let final=b.count===2
    celebrate(r,final?'龙门':'点鳞',final?11:4,final?1.958:.583,final?1.815:1.148)
   }
   break
  case 16:
   if(b.count<3&&(b.age>1.244+b.count*1.63||b.links<st.links||st.drifts>b.drifts)&&!b.lock){
    b.lock=.643
    const joined=b.links<st.links||st.drifts>b.drifts
    celebrate(r,'过梭',joined?11:6,joined?1.377:.842,joined?1.783:1.253)
   }
   break
  case 21:
   if((land||!a.air&&b.age>.147)&&!b.count)celebrate(r,'双燕',st.tricks>b.tricks?17:9,1.318,1.371)
   break
  case 22:
   if(st.drifts>b.drifts&&b.petals>0)celebrate(r,'莲开',12,1.275,1.355,0)
   break
  case 23:
   if(st.drifts>b.drifts)write(r,b,1)
   if(land)write(r,b,2)
   if(a.boost||b.links<st.links)write(r,b,4)
   if(st.drops>b.drops)write(r,b,8)
   if(b.count<3&&b.age>=.32+b.count*.943)write(r,b,(~b.slips)&(b.slips+1))
   break
 }
 b.tricks=st.tricks;b.links=st.links;b.drifts=st.drifts;b.drops=st.drops
}
