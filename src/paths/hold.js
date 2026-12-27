// 刺桐 · 十三舱。左舷压舱，下一道右舷涌水。踩上右舷同时打开末道左舷。
// 舱门与浪头属于赛场，按键、行车方向和横向速度始终由本车决定。
import {clamp,mix,smooth} from '../data.js'
import {flight} from '../grade.js'
import {notice} from '../workScore.js'
const {abs,min,max}=Math
export const hatches=[
 {s:4641,x:-5.28,r:3.04},
 {s:4814,x:5.16,r:3.33},
 {s:4939,x:-5.223,r:3.37}
]
export const tide={wait:.112,rate:174.2,stay:4.27,linger:.56,first:6.753,last:8.193}
export const surgeLag=i=>tide.wait+(hatches[i+1].s-hatches[i].s)/tide.rate
export function wetTime(u,i,t){
 if(!u||i<0||!u[i])return -100
 return t-u[i].t-surgeLag(i)
}
export const crestAlive=(u,i,t)=>{
 const v=wetTime(u,i,t)
 return v>=0&&v<tide.stay
}
function pour(r,a,i,x,log){
 const h=hatches[i],state=r.works.bilge??=[null,null]
 const b=log.bilge??={count:0,pressed:0,kicks:[],first:0,lift:0}
 b.pressed|=1<<i
 if(!b.first)b.first=r.t
 b.last=r.t;b.index=i
 let ride=i>0&&crestAlive(state,i-1,r.t)&&a.v>=21
 if(ride){
  // 只给一记向上的冲量。原有的坡面、重力、空中操舵、落地和蓄气继续解这次飞跃。
  let aim=1-.173*smooth(abs(x-h.x),.751,h.r)
  let strength=i===2?tide.last:tide.first
  const kick=strength*aim*(1-.118*smooth(a.v,63,90))
  flight(a,r.map.sample(a.s,a.x,0,{},a.route),kick,13)
  const w=state[i-1]
  const f={t:r.t,source:w.slot,slot:a.slot,x,side:i===1?1:-1,kick,phase:i}
  w.lift=f;w.carried++
  b.lift=r.t;b.count++;b.kicks.push(f)
  notice(r,a,h.s,'hold',i===1?'foamy':'breaker',x)
 }
 if(i===2)return
 const old=state[i]
 // 水不会因第三人紧贴过去重置到上一道舱。每道舱在本轮浪退完后才复位。
 if(!old||wetTime(state,i,r.t)>=tide.stay){
  state[i]={slot:a.slot,x,t:r.t,carried:0,lift:null}
  if(!ride)notice(r,a,h.s,'hold','batten',x)
 }else if(!ride)notice(r,a,h.s,'hold','wake',x)
}
export function beamTide(r,a,log,s,q,ready,dt){
 if(s<4599||s>=5020||a.route)return
 for(let i=0;i<3;i++){
  const v=hatches[i],key=1<<(4+i)
  if(s<v.s||q>=v.s||log.bits&key)continue
  log.bits|=key
  const x=a.x-a.vx*dt*clamp((s-v.s)/max(.0001,s-q))
  if(!ready||!a.gas||a.v<17||a.brake||a.hit||a.scatter||a.railSide||a.h>.216||a.rebound>.58||a.crowdGrace>.041||abs(x-v.x)>v.r)continue
  pour(r,a,i,x,log)
 }
}
export function floodLine(r,u,s,line){
 if(s<4552||s>4940||u.skill<.405||u.i===4)return line
 const i=s<=4641?0:s<=4814?1:2,v=hatches[i]
 if(i===2&&(!r.works.bilge?.[1]||u.routeGoal===4))return line
 const early=smooth(s,v.s-(i===0?87:115),v.s-38)
 return mix(line,v.x+u.bias,early*(.344+.522*u.skill))
}
