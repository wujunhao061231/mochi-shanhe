// 黄山枫灯沿天索连续行进。灯的位置用比赛时间计算，回放、同场对手和画面共享同一把尺。
import {clamp,smooth,mix,mod} from './data.js'
import {notice,ink} from './workScore.js'
import {shorten} from './contest/tempo.js'
import {burst} from './moves.js'
const {sin,cos,min,max,abs,PI,floor}=Math
export const pine=6008,apex=6656,link=108,run=17.239,room=2.978
export const rope=t=>run*t+42
export const railX=s=>-4.341*sin((s-6186)*PI/192.61)
export const station=(i,t)=>pine+mod(rope(t)+i*link,apex-pine)
export const hang=s=>13.684+.823*cos((s-pine)*PI/36)
export const sway=(s,t)=>.107*sin((s-pine)*.0562-2.74*t)
export const netX=(s,t)=>railX(s)+3.53*sin(sway(s,t))
export function passLift(r,a,log,s,q,ready,dt){
 if(s<pine||q>=apex)return
 // 在灯和赛车两条轨迹的交点插值，不按某一帧的包围盒重叠结算。
 let phase=rope(r.t),number=floor((s-pine-phase)/link)
 let p=pine+phase+number*link
 if(p<pine+6||p>=apex-6||q>=p-run*dt||(!ready&&!(a.air>0&&!a.wall&&a.h<6.9))||a.v<=run+1.5)return
 const h=log.high??={count:0,last:-1,t:-22,flash:-1}
 if(p<h.last+.671*link)return
 h.last=p
 let lead=(s-p)/max(.001,s-q-run*dt),t=r.t-lead*dt
 let x=netX(p-lead*run*dt,t)
 if(abs(x-a.x+lead*a.vx*dt)>room)return
 h.count++
 h.t=t;h.flash=mod(number,6);h.pos=p
 let level=h.count
 ink(a,level===3?7:4)
 if(level===2)shorten(a,1.381)
 if(level===3)burst(a,1.036,1.121)
 if(level===4)a.ward=max(a.ward||0,1.633)
 notice(r,a,p,'maple',level,a.x)
}
export function lampPilot(r,u,s,line){
 let a=u.me
 if(s<pine-142||s>apex-9||a.v<run+8||u.skill<.318)return line
 let phase=rope(r.t),d=mod(pine+phase-s,link)
 if(d<.017)d=link
 const old=a.roadArt?.high?.last
 for(let i=0;i<2;i++){
  let p=s+d,e=d/max(a.v-1.132-run,12.18)
  let at=p+e*run
  if(at<pine+6||old&&at<old+link*.713){d+=link;continue}
  if(at>apex-6||e>3.164)return line
  let aim=netX(at,r.t+e)+u.bias*1.202
  return mix(line,aim,(.554+.416*u.skill)*(1-smooth(e,1.11,3.164)))
 }
 return line
}
