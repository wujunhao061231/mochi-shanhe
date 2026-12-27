// 安澜索桥。相邻桥塔为固定支点。每跨分别积算升沉和扭转，轴荷取全场六车的总和。
// 桥面及缆索在渲染时都从这份本局数据取样。停车只会压低木板，不会获得推进力。
import {clamp,mod,smooth} from '../data.js'
const {sin,cos,tanh,abs,min,max,PI}=Math
export const towers=[8694.2,8847.4,8977.1,9081.3,9192.3]
export const leftBank=towers[0],rightBank=towers.at(-1)
const makeSpring=()=>({h:0,v:0,a:0,f:0,impact:0})
const makeBridge=()=>({
 spans:towers.slice(1).map((end,i)=>{
  const begin=towers[i]
  return {i,begin,end,w:PI/(end-begin),scale:(end-begin)/153.2,main:makeSpring(),roll:makeSpring(),dip:0,tilt:0}
 }),rings:[],active:false,peak:0
})
const sector=(b,s)=>{
 if(s<=leftBank||s>=rightBank)return null
 return b.spans[s<towers[1]?0:s<towers[2]?1:s<towers[3]?2:3]
}
// C² 过塔。跟踪一阶和二阶导数，保留相邻两排桥板的法向变化。
export function bridgeForm(b,s,p={}){
 const span=sector(b,s)
 p.y=p.up=p.a=p.bank=p.vel=p.spin=p.arc=p.twist=p.curve=p.bow=p.delta=p.offset=0
 if(!span)return p
 const u=(s-span.begin)*span.w
 const v=sin(u),slope=span.w*cos(u),w=v*v*v,t=3*v*v*slope,h=6*v*slope*slope-3*span.w**2*w
 const {main,roll}=span
 p.y=w*main.h;p.up=w*main.v;p.a=w*main.a
 p.bank=w*roll.h;p.vel=w*roll.v;p.spin=w*roll.a
 p.arc=t*main.h;p.twist=t*roll.h
 p.curve=h*main.h;p.bow=h*roll.h
 p.delta=t*main.v;p.offset=t*roll.v
 return p
}
export function rigAnlan(map,r){
 const t=Object.create(map)
 t.chart=map
 r.works.an=makeBridge()
 const q={}
 t.sample=(s,x=0,h=0,out={},lane=0)=>{
  const p=map.sample(s,x,h,out,lane)
  p.deckV=p.deckSlope=p.flex=p.flexX=p.flexV=p.flexA=p.flexTurn=0
  p.waterLoad=p.foamRun=0
  if(lane)return p
  const d=mod(s,t.L)
  // 成绩页按 R 重来时保留采样器，不能持有上一场比赛的桥面。
  const b=r.works.an
  if(!b.active||d<=leftBank||d>=rightBank)return p
  bridgeForm(b,d,q)
  p.flex=q.y+x*q.bank
  p.y+=p.flex;p.bank+=q.bank
  p.twist+=q.twist;p.pitch=Math.atan(Math.tan(p.pitch)+q.arc)
  p.vertical+=q.curve+x*q.bow
  p.flexA=q.a+x*q.spin;p.flexV=q.vel;p.flexTurn=q.twist
  p.deckV=q.up+x*q.vel;p.deckSlope=q.delta+x*q.offset
  return p
 }
 return t
}
function spring(q,dt,goal,k,damping,bound,maxTravel){
 // 载荷饱和与回弹限位。冲击以有限加速度传入，避免多车同时落地时扭转叠加。
 // 多辆车相隔数帧落在同一舷时，单独限制冲击项。若连回复力一起饱和，
 // 拍频恰好追上扭转周期时会把仍有轴荷的后车再抛起。
 const load=smooth((abs(q.h)+max(0,q.v*Math.sign(q.h))*.12)/maxTravel,.28,.996)
 const effort=(goal-q.h)*k-q.v*damping*(1+.913*load)
 const incoming=q.h*q.impact>0||q.v*q.impact>0
 const drive=effort+q.impact*(incoming?1-load:1)
 const limit=drive<0&&maxTravel>.08?3.841:bound
 q.a=limit*tanh(drive/limit)
 q.v+=q.a*dt
 q.h+=q.v*dt
 q.impact*=Math.exp(-dt/.074)
}
export function flexBridge(r,dt){
 const b=r.works.an
 for(const v of b.spans)v.main.f=v.roll.f=0
 let loaded=false
 for(const a of r.actors){
  if(a.route||a.scatter||a.air||a.h>.093||a.done||a.out||a.isGhost)continue
  const s=mod(a.s,r.map.L),f=sector(b,s)
  if(!f)continue
  const at=sin((s-f.begin)*f.w)**3
  // 弱耦合载荷。轮胎短时失重时车身仍在悬架上，不能直接消掉整车质量。
  const force=at*(.843+.157*clamp(a.normal??1,.21,1.4))
  f.main.f+=force
  f.roll.f+=force*clamp(a.x/7.16,-1,1)
  if(at>.0001)loaded=true
  if(a.roadArt?.suspension){
   const log=a.roadArt.suspension
   log.bend=max(log.bend,at*(-f.main.h-a.x*f.roll.h))
   log.side=max(log.side,abs(at*f.roll.h))
  }
 }
 if(!b.active&&!loaded)return
 let moving=false
 for(const f of b.spans){
  const g=f.scale**1.187
  spring(f.main,dt,-.357*g*tanh(.642*f.main.f),37.19/g,4.437,7.914,.454*g)
  spring(f.roll,dt,-.029*g*tanh(.817*f.roll.f),68.942/g,6.137,.249,.0347*g)
  const z=f.main,m=f.roll
  b.peak=max(b.peak,abs(z.h)+11*abs(m.h))
  if(abs(z.v)+abs(z.h)+11*(abs(m.h)+abs(m.v))>.000027||abs(z.impact)>.00004)moving=true
 }
 while(b.rings.length&&r.t-b.rings[0].at>2.534)b.rings.shift()
 b.active=loaded||moving||b.rings.length>0
 if(!b.active){
  for(const s of b.spans){
   Object.assign(s.main,makeSpring());Object.assign(s.roll,makeSpring())
  }
 }
}
export function landAnlan(r,a,hard){
 const b=r.works.an,s=mod(a.s,r.map.L),f=sector(b,s)
 if(!f||a.route||a.v<=0||a.scatter||a.isGhost)return
 const lever=clamp(a.x/6.97,-1,1),at=sin((s-f.begin)*f.w)**3
 const impact=at*clamp(hard,.13,1.367)
 f.main.impact-=impact*14.43;f.roll.impact-=impact*lever*1.715
 b.active=true
 b.rings.push({at:r.t,who:a.slot,x:a.x,s,weight:impact})
 if(b.rings.length>8)b.rings.shift()
 if(a.roadArt)a.roadArt.suspension={at:r.t,x:a.x,side:0,bend:0,first:f.i}
 if(!a.bot)r.events.push({type:'turnWork',key:'an',stage:impact>.79?'sag':'down',x:a.x,s})
}

