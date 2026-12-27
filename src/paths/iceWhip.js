// 长城 · 盘龙雪垄。抽冰尜的绳是贴冰的软绳。车尾向右甩过绳线，冰尜起转。
// 这条车辙允许后车追着前车借行。只减少手刹滑动的耗速，不施加转向和位置校正。
import {clamp,mix,smooth} from '../data.js'
import {notice} from '../workScore.js'
const {min,max,abs,sin}=Math
export const reel={
 enter:4480,ready:4531,catch:4576,cut:4622,finish:4760,pivot:4619,
 // 后轴勾绳范围 / 打尜的最小有效距离 / 自转时间 / 冰痕向前传播速度
 reach:-2.17,pull:4.79,spin:5.78,front:156.2,
 half:4.871,loss:.775,max:12.7,
 // 预算以免掉的手刹损失计，单位 m/s。后车只借辙可获少量，自行再抽一次则接近开路者。
 lead:9.26,follow:3.19,strike:6.71
}
const W=reel
export const coilX=s=>-2.946+7.073*smooth(s,4581,4635)-7.411*smooth(s,4635,4718)+4.6*smooth(s,4725,4780)
export function carved(w,t,s){
 if(!w||s<w.s-8||s>W.finish)return 0
 const d=t-w.t
 return smooth(d-max(0,s-w.s)/W.front,0,.141)*(1-smooth(d,W.spin-1.448,W.spin))*(1-smooth(s,W.finish-21,W.finish))
}
const fail=a=>a.air||a.route||a.h>.116||a.scatter||a.done||a.hit||a.railSide||a.wall||a.rubbing||
 a.dodge>.001||a.crowdGrace>.037||a.brake||a.lineBrake||!a.gas||a.v<15.77
export function cutCord(a){
 const b=a.roadArt?.whip
 if(b){b.loose=true;b.caught=false;b.factor=0}
}
export function strikeIce(r,a,log,s,q,ready){
 if(s<W.enter||s>W.finish+2)return
 const tail=a.x-1.743*sin(a.yaw)
 const b=log.whip??={edge:q,start:tail,tail,length:0,best:0,draw:0,dist:0,saved:0,factor:0,stamp:-21}
 if(s<=b.edge||b.loose)return
 const stop=!ready||fail(a)
 if(s>W.finish||q>b.edge+.083||b.caught&&stop)return cutCord(a)
 b.edge=s;b.tail=tail
 if(b.snapped){
  if(!stop&&a.driftTime&&a.slideDir===1&&s<W.cut+11)b.best=max(b.best,tail-b.start)
  return
 }
 if(s<W.ready||stop)return
 if(!a.driftTime||s>W.cut||!a.drift){
  if(b.caught)cutCord(a)
  return
 }
 if(!b.caught){
  if(s>W.catch||tail>W.reach)return
  b.caught=true;b.start=tail;b.hook=r.t
  notice(r,a,s,'top','thread',tail)
 }
 b.start=min(tail,b.start)
 b.length=max(0,tail-b.start)
 b.draw=clamp(b.length/W.pull)
 if(a.slideDir!==1||a.slipAngle<.138||a.vx<.823||s<4563)return
 // 后轴和车身都须有真实横移，原地摆车头、撞墙回弹和倒着进弯都不能抽响。
 b.best=max(b.best,b.length)
 if(b.length<W.pull||a.x-b.start<W.pull-.291)return
 b.snapped=true;b.caught=false;b.stamp=r.t;b.s=s;b.draw=1
 const live=r.works.iceTop
 const loaded=live&&r.t-live.t<W.spin
 b.borrowed=!!loaded
 if(!loaded)r.works.iceTop={t:r.t,s,x:tail,v:a.vx,car:r.actors.indexOf(a)}
 notice(r,a,s,'top',loaded?'chime':'strike',tail)
}
export function iceGrip(r,a,cost,dt){
 const log=a.roadArt,b=log?.whip,w=r.works.iceTop
 if(!b)return 0
 b.factor=0
 if(!w||b.loose||!a.driftTime||fail(a)||a.boost||a.surge||cost<=0)return 0
 const s=a.s-log.lap*r.map.L
 if(s<W.enter||s>=W.finish||s<b.edge-.006||r.t-w.t>=W.spin)return 0
 const k=carved(w,r.t,s)*(1-smooth(abs(a.x-coilX(s)),W.half*.41,W.half))*smooth(abs(a.slipAngle),.103,.382)
 if(k<=0)return 0
 const limit=r.actors[w.car]===a?W.lead:b.snapped?W.strike:W.follow
 const budget=limit-b.saved
 if(budget<=.000001)return 0
 const returned=min(budget/dt,k*min(W.max,cost*W.loss)*(.19+.81*smooth(budget,0,1.151)))
 b.factor=k;b.saved+=returned*dt;b.dist+=k*a.v*dt
 if(b.dist>4.16&&!b.skated){
  b.skated=true
  if(!b.snapped)notice(r,a,s,'top','chime',a.x)
 }
 return returned
}
export function whipLine(r,u,s,line){
 if(s<4442||s>4778||u.skill<.471)return line
 const use=carved(r.works?.iceTop,r.t+.41,s+14)>.14
 const x=use?coilX(s+12):1.71-8.66*smooth(s,4492,4543)+10.62*smooth(s,4554,4623)-6.64*smooth(s,4624,4707)
 return mix(line,x+u.bias*1.137,smooth(s,4442,4492)*(1-smooth(s,4694,4778))*.918)
}
export function whipHands(r,a,u,s,c){
 if(s<4516||s>4676||u.skill<.471||a.route||u.blocked||c.brake||a.v<23||a.air||a.wall)return
 const b=a.roadArt?.whip,opened=carved(r.works?.iceTop,r.t+.49,s+19)>.16
 if(b?.loose)return
 if(!opened&&s<4618||opened&&s<4676){
  c.drift=true;c.nitro=false
  if(!opened){
   if(s<4552&&a.x>-5.01)c.turn=-1
   else if(s>4552&&a.x<1.207)c.turn=1
  }
 }
}

