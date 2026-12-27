// 天门·回雁环。高栈和低路是同一块连续曲面。
// 外侧榫板到达迎风口时翻起，冲量沿板面法向分解。触地、失速和离地仍交还底盘。
import {smooth,clamp,mix,mod} from '../data.js'
import {flight} from '../grade.js'
import {burst} from '../moves.js'
import {ink,notice} from '../workScore.js'
const {min,max,abs,sin,cos,atan,tan,asin,sqrt,sign}=Math
export const flightDeck={a:11067,b:11197,c:11309,d:11457,hem:3.47,rise:.0327,fold:11258,mark:-8.16,release:11441,kind:12,limit:22.6}
const f=flightDeck
const envelope=s=>smooth(s,f.a,f.b)*(1-smooth(s,f.c,f.d))
const span=x=>clamp(-x-f.hem,0,f.limit)
// 外檐加宽后不再用越来越陡的抛物线。把曲率缓慢卸到零，
// 让边沿近似直板，保留坡高、斜率和法向载荷的连续性。
const knee=14.218,runout=1.136
function leaf(w){
 const d=w-knee
 if(d<=0)return w*w
 return knee*(knee+2*d)+2*runout*(d+runout*Math.expm1(-d/runout))
}
export function skyRise(s,x){
 if(x>=-f.hem||s<=f.a||s>=f.d)return 0
 let w=span(x)
 return leaf(w)*f.rise*envelope(s)
}
export function skyGrade(p,s,x){
 // 调用者会复用采样对象，离开这段不能残留横坡、法向载荷或风力。
 p.lip=p.flex=p.flexX=p.flexV=p.flexA=p.flexTurn=0
 if(x>=-f.hem||s<=f.a||s>=f.d)return
 const w=span(x),gain=envelope(s),a=envelope(s-1.316),b=envelope(s+1.316)
 const tail=w>knee?Math.exp((knee-w)/runout):1
 const z=f.rise*leaf(w),derivative=(b-a)/2.632,fall=-2*f.rise*(w>knee?knee+runout*(1-tail):w)
 p.y+=p.flex=z*gain
 p.bank+=fall*gain
 p.pitch=atan(tan(p.pitch)+z*derivative)
 p.vertical+=z*(a+b-2*gain)/(1.316*1.316)
 p.flexX=2*f.rise*gain*tail
 p.flexTurn=fall*derivative
 p.lip=smooth(w,1.6,6.1)*gain
 p.grip+=.103*p.lip
}
export function skyVault(r,a,log,s,q,ready){
 if(s<f.a||q>f.release)return
 const b=log.bow??={far:f.a,wind:-99,kick:-99,down:-99,done:false,bad:false}
 if(b.done)return
 const dt=max(0,s-max(b.far,q))
 b.far=max(b.far,s)
 if(a.scatter||a.rebound>.5){b.done=true;return}
 if(b.kick>0){
  if(a.railSide||a.wall||a.rubbing||a.hit)b.bad=true
  if(a.air){
   b.peak=max(b.peak,a.h)
   b.flew=max(b.flew,a.air)
   if(a.lastRamp!==b.jump||a.jump!==f.kind)b.done=true
   return
  }
  b.done=true
  b.down=r.t;b.landed=s
  // 落地点按整车压住的瓦面判，飞过去没有额外奖励。
  if(b.bad||!ready||a.brake||a.h>.086||b.peak<1.09||b.flew<.38)return
  b.shift=a.x-b.from
  if(a.x>=-3.28&&a.x<=5.765&&b.shift>6.249){
   b.clear=true
   ink(a,10)
   burst(a,2.327,1.961)
   notice(r,a,s,'plume','land',a.x)
   r.stats.highCross=(r.stats.highCross||0)+1
  }else notice(r,a,s,'plume','touch',a.x)
  return
 }
 if(s>=f.fold&&q>=f.fold){b.done=true;return}
 if(!dt||!ready||a.brake||!a.gas||a.v<24||a.hit||a.railSide)return
 if(b.wind<0&&s>=11165&&s<f.fold&&a.x<-7.443){
  b.wind=r.t
  burst(a,1.587,1.392)
  notice(r,a,s,'plume','catch',a.x)
 }
 if(q>=f.fold||s<f.fold||a.x>f.mark||a.v<31||a.h>.117||a.folio)return
 const p=r.map.sample(a.s,a.x)
 // 风轮推起迎风侧，掠过边角的车只得到较短的一跃。
 const height=smooth(-a.x,7.84,11.016)
 const slant=clamp(-p.bank,.12,1.15)
 // 翎板迎轮向上，榫头有一段行程吸收顺板的冲量，避免横向驶上去时又把爬坡速度算一遍。
 const drive=clamp(-a.vx,-13.42,17.31)
 const power=(11.56+4.154*height)*(.76+.24*smooth(a.v,31,62))
 const normal=power/sqrt(1+slant*slant)
 const up=max(6.223,normal-drive*slant*.615)
 const thrust=normal*slant+drive*.586
 flight(a,p,up,f.kind)
 a.vx=clamp(a.vx+thrust,-a.v*.47,a.v*.47)
 a.velAngle=a.freeDrive&&Math.cos(a.velAngle)<0?Math.PI-asin(a.vx/a.v):asin(a.vx/a.v)
 b.kick=r.t;b.peak=0;b.flew=0;b.from=a.x;b.jump=a.lastRamp;b.bank=atan(p.bank)
 b.height=height;b.v0=a.v
 r.map.raised={t:r.t,side:a.x,force:height}
 notice(r,a,s,'plume','launch',a.x)
}
// 圆崖升流托起车身，翎面遇风才有舵效。横向只算力，保持手动落点，不追任何车道中心。
export function crestFlow(a,load,assist,follow,side,foil){
 const arc=assist===0?.873:assist===2?.998:.954
 const lift=assist===0?.733:.846
 const drag=assist===0?2.983:assist===2?4.076:3.833
 const air=lift*(foil+side-drag*a.vx)
 return clamp(load*max(follow,arc)+air,-105,105)
}
export function upperRail(r,u,s,line){
 if(s<11066||s>=f.fold||u.skill<.51)return line
 let a=u.me
 if((a.slot+Math.floor(a.s/r.map.L))%3!==0&&!(u.skill>.746&&a.slot===1))return line
 const x=-11.637+min(2.3,max(0,s-11233)*.042)
 return mix(line,x,smooth(s,11066,11198))
}
