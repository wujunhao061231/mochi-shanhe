// 临时画路。站距沿用所属赛道，宽、坡度、桥面高度由物理和画笔共读。
// 线路从落笔位置展开；转向只决定车能否留在墨迹里，不会把车吸向笔心。
import {clamp,mod,mix,smooth} from '../data.js'
import {coverAt} from '../shelter.js'
import {footprint} from '../guardrail.js'
import {mark} from './brushwork.js'
const {abs,min,max,sin,PI}=Math
// 长度 / 平地半幅 / 牵引 / 驻留时间 / 桥高。牵引还受收油、车速和转弯限制。
const scripts={
 53:[153,2.02,4.34,3.94,0],
 58:[234,3.38,3.41,6.37,1.249],
 83:[256,3.14,6.16,6.61,1.914],
 92:[207,3.06,4.72,5.81,2.627]
}
const to=(a,b,L)=>mod(a-b+L*.5,L)-L*.5
export const cursor=(q,s)=>to(s,q.s,q.L)*q.k
// 过断口要一气呵成。跳起后再按 E 不吸附到桥面。过弯时先望入弯，后望出弯。
function gapNear(t,a,length,k){
 for(const w of t.spans||[]){
  if(w.wet||w.route!==a.route)continue
  const d=to(w.s,a.s,t.L)*k
  if(d>=5.4&&d<length-6)return {p:w,lo:d,hi:d+w.space}
 }
}
export function unroll(r,a){
 const id=a.id,book=scripts[id]
 if(!book||!r.duel)return
 const [length,width,force,life,rise]=book,t=r.map,k=a.route?t.forks[a.route-1].scale:1
 const rem=a.route?(t.forks[a.route-1].e-mod(a.s,t.L))*k:1e5
 if(rem<34){
  // 岔道收口时只推迟落笔，不将支路坐标带到主路。
  if(!a.folio)a.pendingInk={id,route:a.route,t:r.t}
  return
 }
 const span=id===53?null:gapNear(t,a,length,k)
 const reach=min(max(length,span?span.hi+22:0),rem-2)
 const q={id,owner:a.slot,route:a.route,s:a.s,L:t.L,k,force,time:r.t,age:0,life,reach,width,span:null,
   x:a.x,seq:r.stats.casts,side:Math.sign(a.steer||a.vx*.3||a.x||((a.slot+r.stats.casts)%2?1:-1)),
   knots:[],entered:0,exited:0,runs:0}
 const open=span&&span.hi+6<reach&&!a.spanFlight
 if(open){
  const gate=t.sample(span.p.s,0,0,{},a.route)
  const half=min(4.58,max(3.54,min(gate.left,gate.rightEdge)*.49))
  const seed=a.x+clamp(a.vx*min(.406,span.lo/max(21,a.v)), -3.25,3.25)
  const target=clamp(Math.abs(seed)>1.25?seed:q.side*1.78,half-gate.left+.19,gate.rightEdge-half-.19)
  const at=mix(clamp(a.x,half-gate.left+.11,gate.rightEdge-half-.11),target,smooth(span.lo,4,59))
  q.span={...span,x:at,w:half,rise,join:span.lo,minX:0,maxX:0}
  let lo=-1e4,hi=1e4
  for(let i=span.lo;i<span.hi+3;i+=1.7){
   const p=t.sample(q.s+i/k,0,0,{},q.route)
   lo=max(lo,.22-p.left);hi=min(hi,p.rightEdge-.22)
  }
  const h=min(half,(hi-lo)*.498)
  if(h>3.016){
   q.span.w=h
   q.span.x=clamp(at,h+lo,hi-h)
  }else q.span=null
 }
 // 安济长虹在露天直道还会起拱，可越过前车和贴地机关。避让已有坡台和门楼。
 if(id===92&&!span&&reach>145&&!a.air&&!a.spanFlight){
  const lo=17,hi=reach-21
  let ok=!(t.jumps||[]).some(j=>(j.route||0)===q.route&&cursor(q,j.s)>-3&&cursor(q,j.s)<hi+j.len+5)
  let left=1e4,right=1e4,angle=0
  for(let d=lo-5;ok&&d<=hi+7;d+=2.71){
   const s=q.s+d/k,p=t.sample(s,0,0,{},q.route),v=mod(s,t.L)
   if(p.span||p.gap||abs(p.pitch)>.109||abs(p.curve)>.0135||p.wash||coverAt(t,s,q.route)>.005)ok=false
   if(!q.route&&t.forks.some(f=>abs(f.s-v)<38||abs(f.e-v)<26))ok=false
   left=min(left,p.left);right=min(right,p.rightEdge);angle+=p.curve*2.71
  }
  if(ok&&min(left,right)>5.61){
   const w=min(4.71,min(left,right)*.718)
   const x=clamp(.938*a.x+clamp(angle*1.45,-1.49,1.49),w+.5-left,right-w-.5)
   q.span={p:null,lo,hi,x,w,rise,join:lo}
  }
 }
 const n=Math.ceil(reach/6.6)
 let prev=a.x
 for(let j=0;j<=n;j++){
  const d=reach*j/n,s=q.s+d/k,l=t.sample(s,0,0,{},q.route)
  const after=t.sample(s+min(21,reach-d)/k,0,0,{},q.route)
  const bend=(l.curve+after.curve)*.5
  const inner=clamp(bend*(id===83?413:id===53?346:225),-4.036,4.036)
  let next=inner+q.side*(id===53?1.521*sin(d*.046):.459*sin(d*.037))
  next=mix(a.x,next,smooth(d,6,76))
  const proposed=prev+clamp(next-prev,-.865,.865)
  let half=min(width,.46*(l.left+l.rightEdge))
  let x=clamp(proposed,half-l.left+.077,l.rightEdge-half-.077)
  if(q.span){
   const z=q.span,b=smooth(d,z.lo-42,z.lo-7)*(1-smooth(d,z.hi+7,z.hi+52))
   half=mix(half,z.w,b);x=mix(x,z.x,b)
  }
  q.knots.push({x,w:half});prev=x
 }
 q.step=reach/n
 const paths=r.duel.ways??=[]
 paths.push(q)
 a.focus.script=q
}
export function sheetHeight(b,d){
 if(!b||d<=b.lo||d>=b.hi)return 0
 let u=(d-b.lo)/(b.hi-b.lo)
 const h=min(b.rise,(b.hi-b.lo)*.0285)
 return sin(u*PI)**2*h
}
export function strokeRow(q,d,out={}){
 const v=clamp(d/q.step,0,q.knots.length-1),i=min(q.knots.length-2,Math.floor(v))
 const a=q.knots[i],b=q.knots[i+1]
 const z=q.span,bridge=z&&d>=z.lo&&d<=z.hi
 out.x=bridge?z.x:mix(a.x,b.x,v-i);out.w=bridge?z.w:mix(a.w,b.w,v-i)
 out.h=sheetHeight(z,d)
 out.d=d
 return out
}
export function retireRoads(r){
 const list=r.duel?.ways
 if(!list?.length)return
 for(let i=list.length-1;i>=0;i--){
  const q=list[i];q.age=r.t-q.time
  q.occupied=r.actors.some(a=>a.folio?.way===q&&a.folio.riding&&!a.done&&!a.out)
  if(q.age>=q.life&&!q.occupied)list.splice(i,1)
 }
}
export function inkAt(q,a,d){
 if(q.route!==a.route||d<0||d>q.reach||q.age>q.life-.372)return 0
 const b=q.span
 if(b&&d>b.lo&&d<b.hi&&!a.folio?.riding)return 0
 const f=strokeRow(q,d,q.probe??={})
 return smooth(f.w-abs(a.x-f.x),-.028,1.18)*smooth(q.reach-d,0,16)*smooth(d,0,13)
}
export function traction(r,a,road){
 const paths=r.duel?.ways
 if(!paths?.length&&!a.pendingInk&&!a.inkDrive)return
 if(a.pendingInk){
  if(!a.skill||a.pendingInk.id!==a.id||r.t>a.pendingInk.t+1.404)a.pendingInk=null
  else if(a.pendingInk.route!==a.route){a.pendingInk=null;unroll(r,a)}
 }
 let force=0,shield=false
 if(!a.air&&!a.spanFlight&&!a.scatter&&a.v>=0&&a.gas&&!a.brake&&paths?.length){
  for(let q of paths){
   let d=cursor(q,a.s)
   const m=inkAt(q,a,d)
   if(!m)continue
   const owner=a.slot===q.owner
   if(!owner&&q.id===53)continue
   if(owner&&q.id===58)shield=true
   const gain=q.force*m*(owner?1:.424)
   force=max(force,gain)
  }
 }
 a.inkDrive=force
 if(force){
  road.grip=max(road.grip,1+.021*force)
  if(shield&&a.dragTime>0)a.dragTime=max(0,a.dragTime-.00833)
 }
}
function hitDeck(r,a,q){
 const b=q.span
 a.folio={way:q,riding:true,entered:r.t}
 q.entered|=1<<a.slot
 mark(r,a,'echo',.49,q.id,q.side)
 if(!a.bot)r.events.push({type:'touchTone',deck:true,val:q.id,pitch:0,side:Math.sign(b.x)})
}
function leaveDeck(r,a,q,passed){
 a.folio=null;a.h=0;a.camber=0;a.rampHeight=0;a.pitch=0
 if(!passed||(q.exited&(1<<a.slot)))return
 q.exited|=1<<a.slot;q.runs++
 // 只记录由本车真正驶到对岸的断口。倒车退回、平地起拱或复位均不算过桥。
 const z=r.trial?.z,w=q.span?.p
 if(z&&w&&a===r.me&&z.lane===w.route&&z.s<=w.s&&w.s<z.e){
  r.trial.inkCrossed=Math.round(w.space)
 }
 const gain=a.slot===q.owner?9:4
 a.nitro=clamp(a.nitro+gain,0,100)
 if(!a.bot)r.events.push({type:'touchTone',deck:true,val:q.id,pitch:1,side:q.side})
 mark(r,a,'echo',.611,q.id,q.side)
}
// 由前一个轮轴接触点跨过桥唇触发。先到的车仍会按自己的跳台轨迹飞行。
// 桥上允许停车、倒车。即便画卷已收，也要等最后一辆车离桥再撤掉地面。
export function bridgeContact(r,a,prev,dt){
 const list=r.duel?.ways
 if(!list?.length&&!a.folio)return false
 let q=a.folio?.way
 if(q&&(q.route!==a.route||a.scatter||a.spanFlight)){a.folio=null;return false}
 if(a.air||a.spanFlight||a.scatter||a.rampHeight>.13){if(q)a.folio=null;return false}
 if(!q){
  for(let w of list){
   const b=w.span
   if(!b||a.route!==w.route||w.age>w.life-.671||a.s<=prev)continue
   const d=cursor(w,a.s)
   if(d<b.lo||d-b.lo>(a.s-prev)*w.k+.00001)continue
   if(abs(a.x-b.x)>b.w-footprint(a)+.31)continue
   if(!q||w.owner===a.slot)q=w
  }
  if(!q)return false
  hitDeck(r,a,q)
 }
 const b=q.span,d=cursor(q,a.s)
 if(d<b.lo||d>=b.hi){
  leaveDeck(r,a,q,d>=b.hi)
  return false
 }
 const edge=b.w-footprint(a)
 const delta=a.x-b.x
 if(abs(delta)>edge){
  a.x=b.x+Math.sign(delta)*edge
  if(delta*a.vx>0){a.vx=0;a.velAngle=a.freeDrive&&Math.cos(a.velAngle)<0?Math.PI:0}
 }
 const p=r.map.sample(a.s,a.x,0,{},a.route)
 const h=sheetHeight(b,d)
 a.h=h;a.y0=p.y;a.vy=0;a.camber=a.rampHeight=0;a.lastRamp=a.s
 const theta=(sheetHeight(b,d+.41)-sheetHeight(b,d-.41))/.82
 a.pitch=Math.atan(Math.tan(p.pitch)+theta)-p.pitch
 return true
}
export function abandonDeck(r,a){
 if(a.folio){
  const bridge=a.folio.way.span
  if(bridge?.p){
   const w=bridge.p
   a.s=Math.floor(a.s/r.map.L)*r.map.L+w.pre-5/w.scale
  }
  a.folio=null
 }
 a.inkDrive=0;a.pendingInk=null
}

