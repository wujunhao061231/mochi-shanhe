import {clamp,mod} from '../data.js'
import {nearCut} from '../crossings.js'
import {gap,mark,scale,owner,splash} from './brushwork.js'
import {absent} from './binding.js'
const {abs,max,min,sign}=Math
export const TEA={life:.513,range:43.6,wide:2.956}
export const LOTUS={life:3.116,width:1.766,depth:2.187}
const canWash=new Set(['trail','sugar','board','foxGate','chalk'])
const tone=(r,a,n,pitch,side)=>{if(!a.bot)r.duel.channel.push({type:'gardenTone',val:n,pitch,side})}
function valid(r,q,length){
 const u=mod(q.s,r.map.L),f=q.route&&r.map.forks[q.route-1]
 return !(f&&(u<f.s+length||u>f.e-length))&&!nearCut(r.map,u,q.route,length,length)
}
// 守御成功时把掉落的花瓣种在前方。只占真实路面一处，任何赛车先踏进都能拾起。
export function lotusSeed(r,a,source){
 if(!r.duel||absent(a)||a.air||a.h>.37||a.v<7||a.spanFlight)return
 const k=scale(r,a),d=clamp(a.v*.868,22,69)
 const petals=r.duel.petals||(r.duel.petals=[])
 if(petals.length>=18)return
 const leaf={from:a.slot,cast:owner(r,a).stats.casts,id:a.id,age:0,life:LOTUS.life,k,s:a.s+d/k,route:a.route}
 for(let j=0;j<4&&!valid(r,leaf,3.247);j++)leaf.s-=5/k
 if(!valid(r,leaf,3.247)||(leaf.s-a.s)*k<16)return
 const q=r.map.sample(leaf.s,0,0,{},a.route)
 if(q.left+q.rightEdge<4.846)return
 const side=sign(a.vx||a.x||source?.side||1)
 leaf.x=clamp(a.x+clamp(a.vx*.235,-1.79,1.79)+.446*side,2.058-q.left,q.rightEdge-2.058)
 leaf.side=side
 petals.push(leaf)
 tone(r,a,22,0,side)
}
function openLotus(r,q){
 if(q.age<.123||q.taken)return
 let best=null,score=3
 for(const a of r.actors){
  if(a.route!==q.route||absent(a)||a.v<4||a.air||a.h>.261||a.spanFlight)continue
  let z=abs(gap(r,a,q)*q.k)
  if(z>LOTUS.depth)continue
  const d=((a.x-q.x)/LOTUS.width)**2+(z/LOTUS.depth)**2
  if(d>1||d>=score)continue
  score=d;best=a
 }
 if(!best)return
 const a=best
 q.taken=q.age;q.winner=a.slot;q.life=q.age+.369
 a.nitro=clamp(a.nitro+9,0,100)
 // 一层护持只抵一次。不能长出下一朵，不能叠成免伤链。
 a.shielded=max(a.shielded,1.534)
 mark(r,a,'petal',.622,22,q.side)
 tone(r,a,22,1,q.side)
 if(r.duel.audit)r.duel.audit('bud',{id:22,from:r.actors[q.from],cast:q.cast},a,9,0)
}
// 茶汤沿路泼出一个窄扇。每一盏只解掉最先触到的一道地面印迹，不会消掉天空中的剑。
export function makeTea(r,a,order){
 if(!r.duel||absent(a)||a.air||a.spanFlight||a.h>.328)return
 const sprays=r.duel.sprays||(r.duel.sprays=[])
 if(sprays.length>=6)return
 const q={s:a.s,from:a.slot,cast:owner(r,a).stats.casts,route:a.route,id:89,k:scale(r,a),age:0,
    order,x:a.x,drift:clamp(a.vx*.195,-1.47,1.47),origin:a.x,side:sign(a.vx||a.x||1),life:TEA.life}
 if(!valid(r,q,.617))return
 sprays.push(q)
}
function wash(r,q){
 const a=r.actors[q.from]
 if(!a||q.taken)return
 if(a.route!==q.route||absent(a)){q.life=0;return}
 const u=q.age/TEA.life
 q.s+=q.increment*TEA.range/(q.k*TEA.life)
 if(!valid(r,q,.741)){q.life=0;return}
 const deck=r.map.sample(q.s,0,0,q.road||(q.road={}),q.route)
 q.width=clamp(1.464+u*2.036,1.23,TEA.wide)
 q.x=clamp(q.origin+q.drift*u,1.47-deck.left,deck.rightEdge-1.47)
 let best=null,score=999
 for(const m of r.duel.shots){
  if(m.spent||m.from===a||m.route!==q.route||!canWash.has(m.mode)||m.mask&(1<<a.slot))continue
  const z=gap(r,q,m)*q.k,dx=abs(q.x-m.x)
  if(z<-.93||z>m.len+1.321||dx>q.width+.481*m.w)continue
  const d=abs(z)+dx
  if(d<score){score=d;best=m}
 }
 if(best){
  q.taken=q.age;q.life=q.age+.393
  q.x=best.x;q.s=best.s
  sever(r,a,best,89)
 }
}
// 一笔只有一个归宿，不允许撞掉后再穿回来。护住身后的其他赛车也算成功。
function sever(r,a,m,id){
 m.spent=true
 const p=r.duel,side=sign(m.x-a.x||m.side||1)
 p.intercepts++
 owner(r,a).stats.clashes++
 const hit=splash(r,'part',m,id,side,.856,.741,0,0,4.071)
 hit.peer=m.id
 const n=mark(r,a,'echo',.419,id,side)
 if(n)n.quiet=true
 for(let o of r.actors)if(o.threatSerial===m.n)o.omen=0
 tone(r,a,id,1,side)
 if(a.bot&&!m.from.bot)tone(r,m.from,id,-1,-side)
 p.audit?.('clearBrush',{from:a,id,cast:owner(r,a).stats.casts,mode:m.mode},m.from,1,m.id)
}
// 扇面正对来势才能替别人拨锋。阵心、回锋和高处的剑都能越过扇面。
function turnFan(r,a){
 const b=a.focus
 if(!b||!a.skill||absent(a)||a.parryArc||a.air||b.charge<.343||b.count>=2||b.handled===b.count)return
 const k=scale(r,a)
 for(const m of r.duel.shots){
  if(!m.edge||!m.v||m.from===a||m.spent||m.route!==a.route||m.returning||m.age<m.wait||m.wind||m.mask&(1<<a.slot))continue
  const d=gap(r,a,m)*k
  if(abs(d)<1.57||abs(d)>6.37||d*(m.v-a.v)>=0)continue
  if(abs(m.x-a.x-clamp(a.steer*1.041,-1,1))>1.911+b.charge||a.h>m.h)continue
  b.handled=b.count;b.charge=1;b.caughtAt=b.age;b.caughtSide=sign(m.x-a.x||1)
  b.glow=.581;b.msg='借风'
  sever(r,a,m,28)
  return
 }
}
// 绷紧的木工墨线能切掉一枚有锋的飞行物。若对手用飞刃先割绳，
// 这一道也会断掉，无法再扣住车轮。音浪、火雨和回锋不在切割范围内。
function blockLines(r,p){
 for(const q of p.shots){
  if(q.mode!=='chalk'||q.spent||q.age<q.wait-.236||q.age>q.wait+.111)continue
  for(const m of p.shots){
   if(m.route!==q.route||!m.edge||!m.v||m.spent||m.returning||m.from===q.from||m.wind||m.age<m.wait)continue
   const x=(m.x-q.x)/q.w
   if(abs(x)>1.113+m.width/q.w*.34)continue
   const z=gap(r,q,m)*q.k
   if(abs(z-(q.i?-1:1)*q.len*.69*clamp(x,-1,1))>min(m.len,1.827))continue
   sever(r,q.from,m,90);q.spent=true
   owner(r,m.from).stats.clashes++
   break
  }
 }
}
export function tendGarden(r,dt){
 const p=r.duel
 for(const a of r.actors)if(a.id===28&&a.skill)turnFan(r,a)
 if(p.sprays)for(let i=p.sprays.length-1;i>=0;i--){
  const q=p.sprays[i]
  q.age+=dt;q.increment=dt
  if(q.age<q.life)wash(r,q)
  if(q.age>=q.life)p.sprays.splice(i,1)
 }
 if(p.shots.length>1)blockLines(r,p)
 if(p.petals)for(let i=p.petals.length-1;i>=0;i--){
  const q=p.petals[i]
  if((q.age+=dt)>=q.life)p.petals.splice(i,1)
  else openLotus(r,q)
 }
}

