// 三张正式图与回锋共用同一组弧线单位。主道保持每米一桩。
// 曲线只描述地面。驾驶输入、氮气与玩家行进方向都不读取这里的弯号。
import river from './riverBends.js'
import market from './marketBends.js'
import silk from './silkBends.js'
import {clamp,mix,smooth} from '../data.js'
const {sin,cos,abs,min,max,sign,PI}=Math
const plans=[river,market,silk]
const dot=q=>q*q*q*(1-q*.5)
function integral(a,x){
 const d=x-a.s,l=a.len,b=a.b,back=l-d
 if(d<=0)return a.heading
 if(back<=0)return a.heading+a.sweep
 const u=(d<b?b*dot(d/b):back<b?l-b-b*dot(back/b):d-.5*b)/(l-b)
 return a.heading+a.sweep*(u+a.shape*sin(2*PI*u)/(2*PI))
}
// 桥洞与回程已在离线定线时一起求解，避免为拼合首尾临时扳动车头。
export function surveyScroll(id,L){
 const plan=plans[id]
 if(!plan)return
 let heading=0
 const turns=plan.map(([mid,deg,r,b,shape],i)=>{
  const sweep=deg*PI/180,len=abs(sweep)*r+b
  const a={n:i+1,mid,deg,r,b,shape,sweep,heading,len,s:mid-len*.5,e:mid+len*.5,side:sign(deg),pin:r<20}
  heading+=sweep
  return a
 })
 for(let [i,a] of turns.entries()){
  const before=turns[i-1],next=turns[i+1]
  a.run=(next?.s??(L+turns[0].s))-a.e
  a.lead=a.s-(before?.e??0)
  if(a.pin){
   a.wall=min(a.run,a.lead,168)-10
   a.enter=a.s-a.wall
   a.leave=a.e+a.wall
  }
 }
 const hairpins=turns.filter(a=>a.pin),rows=[]
 let x=0,z=0,j=0
 for(let i=0;i<L;i++){
  while(j+1<turns.length&&i>turns[j].e)j++
  const a=turns[j],h=integral(a,i)
  const row={x,z,heading:h}
  if(i>=a.s&&i<a.e)row.bend=a
  rows.push(row)
  // 两个半米中点积分，即使贴着发卡弯内墙也不把弦当成圆切线。
  for(let d of [.25,.75]){
   const yaw=integral(a,i+d)
   x+=.5*sin(yaw);z-=.5*cos(yaw)
  }
 }
 const seam=Math.hypot(x,z)
 if(seam>.02)throw Error('赛道未闭合 '+id+' / '+seam)
 return {rows,turns,hairpins,seam}
}
// 两向共用的窄墙上不摆店铺、灯柱。半径较大的物件还要给墙根留出缓冲。
export const nearMedian=(t,s,k,pad=0)=>t.hairpins?.some(a=>a.side===k&&s>a.enter-pad&&s<a.leave+pad)
const interval=(s,a,b,fade)=>smooth(s,a-fade,a)*(1-smooth(s,b,b+fade))
// 收进旧城门、鼓面和洞窟的口径，弯外放宽。折返去程、回程必须同高。
// 保留桥面与活动机关的物理宽度，不能让画面能开过的地方被隐形墙挡住。
const fixed=[
 [[5440,5910],[6084,7080],[7440,7959],[8080,8270]],
 [[5220,5586],[6163,6265],[6620,7754],[7840,8660],[8735,9690],[9761,9916]],
 [[1625,1699],[2080,2490],[3310,3393],[5031,5346],[5519,5852],[7575,7927],[8310,9033],[9170,9493],[9905,10436]]
]
export function shapeScroll(t){
 const {rows,turns,hairpins,id}=t
 const half=[13.62,12.77,13.14][id]
 for(let a of hairpins){
  const centre=rows[Math.round(a.mid)].y
  for(let i=Math.floor(a.enter-109);i<a.leave+110;i++){
   const p=rows[i]
   const level=interval(i,a.enter-5,a.leave+5,94)
   p.y=mix(p.y,centre,level)
   p.bank*=1-level
  }
 }
 let j=0
 for(let i=0;i<rows.length;i++){
  const p=rows[i],prev=rows[(i+rows.length-1)%rows.length],next=rows[(i+1)%rows.length]
  p.pitch=Math.atan2(next.y-prev.y,2)
  if(turns[j+1]&&i>(turns[j].e+turns[j+1].s)*.5)j++
  let locked=0
  for(const [s,e] of fixed[id])locked=max(locked,interval(i,s,e,76))
  let bend=0
  for(let q=max(0,j-1);q<min(turns.length,j+2);q++)bend=max(bend,interval(i,turns[q].s-3,turns[q].e+6,62))
  const base=max(p.width,half+.33*cos(i*6*PI/t.L))
  p.width=mix(base+1.21*bend,p.width,locked)
  p.bank=mix(clamp(p.bank,-.076,.076),p.bank,locked)
  for(const pin of hairpins){
   const q=interval(i,pin.enter,pin.leave,61)
   if(q>0)p.width=mix(p.width,14.96,q)
   if(i>=pin.enter&&i<=pin.leave)p.divider=pin.side
  }
 }
}
// 入弯外抛与出弯反打共用这片缓冲。已经由岔口打开的路肩不二次叠加。
export function runoff(t){
 const {rows,turns,forks}=t
 for(const a of turns){
  const side=a.side,key=side>0?'left':'rightEdge'
  const margin=a.pin?4.52:abs(a.deg)>=103?2.27:1.47
  for(let i=Math.floor(a.s-68);i<=a.e+68;i++){
   const p=rows[i]
   if(!p||p.incoming||p.divider===-side)continue
   let space=interval(i,a.s+4,a.e-6,66)
   for(const f of forks){
    if(f.side===-side)space*=smooth(abs(i-f.s),145,185)
    if(f.exitSide===-side)space*=smooth(abs(i-f.e),140,180)
   }
   for(const [s,e] of fixed[t.id])space*=1-interval(i,s,e,63)
   if(space>0)p[key]=max(p[key],p.width+space*margin)
  }
 }
 for(const pin of t.hairpins){
  const key=pin.side===-1?'left':'rightEdge'
  for(let i=Math.floor(pin.enter-80);i<=pin.leave+80;i++){
   const p=rows[i],u=interval(i,pin.enter-35,pin.leave+35,45)
   p[key]=mix(p[key],min(14.96,p[key]),u)
  }
 }
}
// 旧弯心现在可能位于扇面、鼓心或并道口。加速纹留给出弯，给晚起漂留出刹车区。
// 依据原道具的米桩重新摆放，岔路、机关给出的奖励和四枚画印仍按各自规则处理。
const launchPads=[
 [[1369,1355,-3.1],[2259,2351,3.4],[4931,4976,2.6],[5822,5871,4],[6712,6756,-3.4]],
 [[475,383,-5.6],[2245,2330,3.6],[4015,3868,4.8],[4901,4974,-3.5],[5786,5849,-3.1],[7556,7689,3],[4819,4795,-2.81]],
 [[477,483,3.2],[3140,3184,4.7],[5711,5944,-2.86],[7578,7631,-3.6],[9354,9580,-3.4]]
]
export function setRewards(t,items){
 for(const q of items){
  if(q.route||q.pond!=null)continue
  if(q.kind==='pad'){
   const dest=launchPads[t.id].find(([from])=>abs(q.s-from)<1)
   if(dest){q.s=dest[1];q.x=dest[2]}
   continue
  }
  if(q.kind!=='drop')continue
  for(const a of t.hairpins){
   const d=q.s-a.s
   if(d< -132||d>150)continue
   if(d<0)q.x=-a.side*mix(5.1,1.7,smooth(d,-99,-24))
   else if(d<74){q.s+=53;q.x=a.side*2.2}
   else q.x=a.side*mix(1.6,4.4,smooth(d,74,143))
  }
 }
}
