// 旧里程仍供机关、洞口与存档使用，实际行进、坡度、路书和计时使用新弧长。
// 每段入口、出口的位置和切向保持不变。弯中没有转向引导，也不改动驾驶难度。
import {mountainPlans} from './mountainPlans.js'
import {mix,smooth,clamp} from '../data.js'
const {min,max,abs,sin,cos,hypot,sign,round,PI}=Math
const RAD=PI/180
const delta=(a,b)=>Math.atan2(sin(a-b),cos(a-b))
function bendAngle(a,d){
 const x=d-a.begin,y=a.finish-d
 if(x<=0)return a.start
 if(y<=0)return a.start+a.arc
 const n=min(x,y),u=min(n/a.b,1)
 const v=(n<a.b?a.b*u*u*u*(1-.5*u):n-.5*a.b)/(a.finish-a.begin-a.b)
 const f=x<y?v:1-v
 return a.start+a.arc*(f+a.ink*sin(2*PI*f)/(2*PI))
}
// 同一个弧长映射供路面、物理、引导线与装饰读取。端头 20～40 米接回原车道的尺度。
function chain(k,l,rows,step,total){
 const span=(l-k)*step,margin=min(43,span*.109)
 const s0=rows[k].scale||1,s1=rows[l].scale||1
 const rate=(total-(s0+s1)*margin*.5)/(span-margin)
 const ramp=x=>x*x*x*(1-x*.5)
 const at=d=>d<margin?s0*d+(rate-s0)*margin*ramp(d/margin):
   d>span-margin?total-s1*(span-d)-(rate-s1)*margin*ramp((span-d)/margin):
   rate*d+(s0-rate)*margin*.5
 const station=m=>{
  let left=0,right=span
  for(let j=0;j<26;j++){
   const c=(left+right)*.5
   if(at(c)<m)left=c
   else right=c
  }
  return k*step+.5*(left+right)
 }
 return {at,station}
}
function lay(m,plan,pins){
 const {rows,step}=m,{k,l,shape,tail}=plan
 const p=rows[k],q=rows[l]
 let start=p.heading,dist=0
 const arcs=shape.map(([lead,deg,r,b,ink],i)=>{
  let arc=deg*RAD,begin=dist+lead,finish=begin+abs(arc)*r+b
  const a={start,arc,begin,finish,r,b,ink,side:sign(arc)}
  if(abs(deg)===180){
   a.wall=min(lead,shape[i+1]?.[0]??tail,plan.wall||152)-5
   a.axis=0
   for(let j=0;j<128;j++){
    let d=begin+(finish-begin)*(j+.5)/128
    a.axis+=a.side*sin(bendAngle(a,d)-start)*(finish-begin)/256
   }
   a.half=a.axis-.59
   // 两端急、中段缓的弯心，内路肩要比局部最小曲率半径小，防止路网折叠。
   a.nose=min(a.half,a.r/(1+abs(ink))-.96)
  }
  start+=arc;dist=finish
  return a
 })
 dist+=tail
 const {at,station}=chain(k,l,rows,step,dist)
 const turns=arcs.filter(a=>a.wall)
 for(let [index,a] of turns.entries()){
  // 水滴形回头两侧向外张开。减速笔迹、路牌和分段发车从曲率切换点量起；
  // 隔墙和中央台地依然从两条平行道之间量起。
  const flare=a.ink<-1?(a.b+a.r*Math.acos(-1/a.ink))*.5:0
  const s=station(a.begin+flare),e=station(a.finish-flare)
  const mark={s,e,side:a.side,len:e-s,wall:a.wall,axis:a.axis,half:a.half,r:a.r,
   base:station(a.begin),profile:a.ink,
   runIn:shape[arcs.indexOf(a)][0]+flare,runOut:(shape[arcs.indexOf(a)+1]?.[0]??tail)+flare,
   n:plan.key+index,
   key:plan.key+(index||''),label:plan.label,mid:station((a.begin+a.finish)*.5),
   enter:station(a.begin-a.wall),leave:station(a.finish+a.wall),from:k*step,to:l*step}
  mark.before=d=>station(a.begin+flare-d)
  mark.after=d=>station(a.finish-flare+d)
  if(a.ink){
   const lip=a.nose<a.half?36:0
   mark.span=lip+(a.finish-a.begin)*.5
   mark.rib=u=>[station(a.begin-lip+u*mark.span),station(a.finish+lip-u*mark.span)]
  }
  pins.push(mark)
 }
 let x=p.x,z=p.z,d=0,c=0
 const ascent=[0],locations=[0]
 // 弯鼻及分隔墙两侧标高相同，坡度留在入弯减速、出弯蓄势的路段。
 const level=s=>{
  let freedom=1
  for(let a of turns){
   const gap=max(a.begin-s,s-a.finish)-a.wall-4
   freedom=min(freedom,smooth(gap,0,39))
  }
  return freedom
 }
 for(let j=k+1;j<=l;j++){
  const u=at((j-k)*step),h=(u-d)/6
  const row=rows[j]
  for(let e=0;e<6;e++){
   const pos=d+h*(e+.5)
   if(c+1<arcs.length&&pos>arcs[c].finish)c++
   const yaw=bendAngle(arcs[c],pos)
   x+=h*sin(yaw);z-=h*cos(yaw)
  }
  const i=j-k,f=level((u+d)*.5)
  ascent.push(ascent[i-1]+(u-d)*f)
  locations.push(u)
  d=u
  if(j===l)break
  row.x=x;row.z=z
  if(c+1<arcs.length&&u>arcs[c].finish)c++
  row.heading=bendAngle(arcs[c],u)
  row.scale=(at((i+1)*step)-at((i-1)*step))/(2*step)
 }
 const miss=hypot(q.x-x,q.z-z)
 if(!(miss<.023&&abs(delta(q.heading,start))<.00004))throw Error('山路桩位错开 '+plan.label+' '+miss)
 const up=ascent.at(-1)
 for(let j=k+1;j<l;j++){
  const row=rows[j],i=j-k,d=locations[i],space=min(d,dist-d)
  const shape=smooth(space,0,56)
  const u=ascent[i]/up,v=1-u
  const diff=v*Math.tan(p.pitch)-u*Math.tan(q.pitch)
  row.y=mix(p.y,q.y,u*u*(3-2*u))+up*u*v*diff
  row.curve=delta(rows[j+1].heading,rows[j-1].heading)/(locations[i+1]-locations[i-1])
  row.bank=mix(row.bank,clamp(-.011*row.curve/RAD,-.063,.063)*level(d),smooth(space,0,25))
  row.width=mix(row.width,max(row.width,plan.breadth||13.36),shape)
  for(const a of turns){
   const gap=max(a.begin-d,d-a.finish),wall=gap-a.wall
   // 内缘贴合分隔墙。弯心外侧另留接近一车半的滑移区，避免窄弯靠撞墙通过。
   const w=1-smooth(wall,0,min(turns.length>1?28:53,max(18,space+wall)))
   if(w>0)row.width=mix(row.width,a.half,w)
   const fan=(1-smooth(gap,9,74))*(turns.length>1?.88:1)
   if(fan>0)row.open={side:-a.side,extra:fan*(plan.runoff||4.19)}
   if(w>0){
    // 双折弯有三条平行路面，中间的那段同时贴着两面墙。分别求左右边线。
    const facing=a.side<0?'abutLeft':'abutRight'
    row[facing]={width:mix(a.nose,a.half,smooth(gap,0,36)),w}
   }
   if(wall<=0){
    if(row.divider&&row.divider!==a.side)row.doubleDivider=true
    row.divider=a.side
   }
  }
 }
 for(let j=k+1;j<l;j++)rows[j].pitch=Math.atan2(rows[j+1].y-rows[j-1].y,2*step*rows[j].scale)
}
// 微小的道路起伏不计为一弯。相同方向的复合弯以中间是否存在缓行直线区分。
function countArcs(m){
 let count=0,sweep=0,dir=0,straight=0
 for(let q of m.rows){
  let side=abs(q.curve)>.0035?sign(q.curve):0
  const d=m.step*(q.scale||1)
  if(!side)straight+=d
  if(side&&side!==dir||straight>34){
   if(sweep>.474)count++
   sweep=straight=0;dir=side
  }
  if(side){straight=0;sweep+=d*abs(q.curve)}
 }
 return count+ +(sweep>.474)
}
export function layReturns(m){
 const plans=mountainPlans[m.id]
 if(!plans)return
 const pins=[]
 for(let plan of plans)lay(m,plan,pins)
 const {bounds}=m
 for(let p of m.rows){
  bounds.x0=min(bounds.x0,p.x);bounds.x1=max(bounds.x1,p.x)
  bounds.z0=min(bounds.z0,p.z);bounds.z1=max(bounds.z1,p.z)
 }
 m.hairpins=pins.sort((a,b)=>a.s-b.s)
 m.bendCount=countArcs(m)
 // 飞梭从悬索弯顶横切。场景、触发判定及回放共用弯顶桩。
 if(m.id===6)m.loomMid=m.hairpins.find(a=>a.key==='sui').mid
}
export function dressReturns(m){
 if(!m.bendCount)return
 for(let p of m.rows){
  if(p.open){
   const key=p.open.side<0?'left':'rightEdge'
   p[key]=max(p[key],p.width+p.open.extra)
  }
  for(const [limit,key] of [[p.abutLeft,'left'],[p.abutRight,'rightEdge']]){
   if(limit)p[key]=mix(p[key],limit.width,limit.w)
  }
 }
}
export function turnRewards(m,items,jumps){
 // 与折返争用刹车点的跳台移到出弯后的长直道。跳板长度按实地尺重新换算。
 if(!m.bendCount)return
 for(let q of jumps){
  if(q.route)continue
  const i=Math.round(q.s/m.step)
  const rate=m.rows[i].scale||1
  if(Math.abs(rate-1)>.09)q.len/=rate
 }
 for(let a of m.hairpins){
  let bead=0
  for(let q of items){
   if(q.route||q.s<a.before(110)||q.s>a.after(26))continue
   if(q.kind==='pad'){
    q.s=a.after(58);q.x=a.side*2.6
   }
   if(q.kind==='drop'){
    if(q.s<a.s)q.x=-a.side*mix(5.2,1.9,smooth(q.s,a.before(97),a.s))
    else {
     // 每颗珠子独立排布，避免一串墨珠叠在同一位置。
     const u=bead++%3
     q.s=a.after(22+10*u);q.x=a.side*(2.35-u*.94)
    }
   }
  }
 }
}
