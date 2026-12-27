// 鸣沙·三兔共耳。每一弯的末端也是下一只兔子的起点。
// 第一只接住左漂，第二只接住右漂，第三只在左弯把三段残留的动能还给车轮。
// 不指定车道，不改横向速度，也不把减速、受击、碰撞或倒车算成可以储蓄的能量。
import {clamp,mix,smooth} from '../data.js'
import {notice} from '../workScore.js'
const {min,max,abs}=Math
export const chase={
 start:9001,cut:9287,end:9427,charge:.852,max:1834,
 // 进度范围、方向、最小单向横移、同侧落点、回送上限
 turns:[
  [9072,9135,-1,4.137,.29,16.18],
  [9141,9206, 1,4.357,.61,18.42],
  [9205,9287,-1,4.164,.28,21.32]
 ]
}
const C=chase
function fall(b){
 b.missed=true
 b.earned=b.share=0
}
export function leaveHares(a){
 const b=a.roadArt?.chase
 if(b&&!b.missed)fall(b)
}
const upset=a=>a.air||a.wall||a.rubbing||a.scatter||a.hit||a.railSide||a.brake||a.rebound>.5||
 a.dodge>.001||a.crowdGrace>.037||a.lineBrake||a.h>.116||a.route
// 只记录手刹在接地期间损失的比动能，单位为 m²/s²。利息为负，回送绝不超过实际扣掉的量。
export function relayPower(r,a,loss,dt){
 const b=a.roadArt?.chase
 if(!b||b.missed||!a.gas||a.v<12||upset(a))return 0
 const s=a.s-a.roadArt.lap*r.map.L
 if(s<C.start||s>C.end)return 0
 if(b.count<3&&a.driftTime&&loss>0&&s<C.cut&&a.slipAngle*a.slideDir>.137){
  const cost=loss*dt*max(0,a.v-.5*loss*dt)
  b.earned=min(C.max,b.earned+cost*C.charge)
 }
 if(!b.count||b.share<=0||a.boost||a.surge||b.count<3&&!a.driftTime)return 0
 const t=r.t-b.t,room=b.high-a.v
 const wish=C.turns[b.count-1][5]*smooth(t,0,.067)*(1-smooth(t,.938,1.314))*smooth(room,0,4)
 const work=min(b.share,wish*dt*(a.v+wish*dt*.5))
 if(work<=0)return 0
 b.share-=work
 b.paid+=work
 return (Math.sqrt(a.v*a.v+2*work)-a.v)/dt
}
export function followHares(r,a,log,s,q,ready){
 if(s<C.start||s>C.end)return
 const b=log.chase??={edge:C.start,count:0,missed:false,x:a.x,dir:0,shift:0,high:0,earned:0,paid:0,share:0,t:-9,marks:[]}
 if(b.missed||s<=b.edge)return
 const old=b.edge;b.edge=s
 const free=ready&&!upset(a)
 if(b.count===3){
  if(!free||!a.gas)b.share=0
  return
 }
 const [lo,hi,side,distance,reach]=C.turns[b.count]
 if(s>hi||q>old+.38||b.count&&(!a.driftTime||!free||!a.gas))return fall(b)
 if(!a.driftTime||!free||!a.gas||a.v<15){
  b.earned=b.dir=b.shift=b.high=0
  return
 }
 if(!b.high)b.high=a.v
 // 换边前允许短暂反打。轮胎实际开始向另一侧滑动，才从这一段最外端起算。
 if(side!==b.dir){b.x=a.x;b.shift=0;b.dir=side}
 if((a.x-b.x)*side<0)b.x=a.x
 if(a.slideDir!==side||a.slipAngle*side<.128)return
 const shift=(a.x-b.x)*side
 b.shift=max(b.shift,shift)
 if(s<lo||shift<distance||a.x*side<reach||a.vx*side<.281)return
 b.marks.push({t:r.t,s,x:a.x,shift,side})
 b.count++;b.t=r.t
 b.share=min(C.max,b.earned+b.share)
 b.earned=0
 notice(r,a,s,'rabbits',['','start','pass','circle'][b.count],a.x)
}
// 电脑驾驶员也取自己的落点，拥挤、制动或被迫减速就退出尝试。
export function rabbitLine(u,s,line){
 if(s<8925||s>9362||u.skill<.468||u.me.roadArt?.chase?.missed)return line
 let aim=4.713-9.73*smooth(s,9032,9102)+10.146*smooth(s,9105,9167)-10.483*smooth(s,9169,9246)
 return mix(line,aim,smooth(s,8925,9013)*(1-smooth(s,9278,9362))*.917)
}
export function passBaton(a,u,s,c){
 if(s<9041||s>9261||a.route||u.skill<.468||u.blocked||a.v<17||c.brake||a.air||a.roadArt?.chase?.missed)return
 c.drift=true;c.nitro=false
 const t=a.roadArt?.chase?.count||0
 if(t===3)return
 // 只有真正滑过上一处落点才反打。转向和手刹经同一物理步进；失手不补判。
 const side=t===1?1:-1
 const mark=t===1?9109:t===2?9173:9050
 if(s>=mark-2.7*u.skill&&a.driftTime&&a.slideDir!==side&&a.x*side<4.74)c.turn=side
 else if(t&&a.slideDir!==side&&a.x*side<1.172)c.turn=clamp(c.turn,-.33,.33)
 else if(!t&&s<9075&&a.x>-.28)c.turn=Math.min(c.turn,-.673)
}
