import {burst} from '../moves.js'
import {mix,smooth,mod} from '../data.js'

// 上桥时压过的瓷片记住选手自己的音。回程三座桥正好按相反顺序经过。
// 每层各有独立里程桩，桥底与桥面在同一平面坐标也不会同时结算。
export const chimes=[
 {above:8077.62,below:9163.31,trial:-1,pitch:392,kind:'bamboo',half:39,rise:16.65},
 {above:7177.32,below:9630.88,trial:1,pitch:493.883,kind:'blue',half:33,rise:15.71},
 {above:6904.6,below:9993.41,trial:-1,pitch:587.33,kind:'moon',half:39,rise:15.62}
]
export const interval=5.46
export const tolerance=2.81
export const keyAt=x=>Math.abs(x)<interval*.5?0:Math.sign(x)
export const remembered=(record,i)=>record?.pitch[i]??chimes[i].trial

function strike(r,a,i,high,k,x){
 const bit=1<<i
 if(high){
  if(k.played&bit)return
  k.played|=bit
  k.pitch[i]=keyAt(x)
 }else{
  if(k.spent&bit)return
  k.spent|=bit
  if(Math.abs(x-interval*remembered(k,i))>tolerance)return
  k.scored|=bit
  k.count++
  // 一声回气、二声护身，三声借势收尾。练习段用预置的左、右、左三张谱。
  a.nitro=Math.min(100,a.nitro+8)
  if(k.count===2)a.shield=Math.max(a.shield,2.42)
  if(k.count===3)burst(a,1.466,1.118)
  if(!a.bot)r.stats.answered=(r.stats.answered||0)+1
 }
 k.stamp[i+(high?0:3)]=r.t
 if(!a.bot)r.events.push({type:'turnWork',key:'porcelainEcho',stage:high?'sing':'answer',
  pitch:chimes[i].pitch,tone:remembered(k,i),n:k.count})
}
export function playBells(r,a,before,dt){
 if(a.route||a.out||a.scatter||a.done||a.s<=before)return
 const L=r.map.L,s=mod(a.s,L)
 if(s<6705||s>10042)return
 const lap=Math.floor(a.s/L)
 if(a.chime?.lap>lap)return
 const k=a.chime?.lap===lap?a.chime:a.chime={lap,farthest:-1,played:0,spent:0,scored:0,
  pitch:[null,null,null],stamp:[-60,-60,-60,-60,-60,-60],count:0}
 const old=Math.max(k.farthest,before-lap*L)
 if(old>=s)return
 k.farthest=s
 if(s-old>3.41||a.v<8||a.wall>.03||a.air||a.h>.211)return
 const high=s<8521
 for(let i=0;i<3;i++){
  const at=high?chimes[i].above:chimes[i].below
  if(old<at&&s>=at){
   // 取车心实际过线瞬间的横向位置，避免高帧率或压线造成同次不同音。
   const x=a.x-a.vx*dt*(s-at)/(a.s-before)
   strike(r,a,i,high,k,x)
  }
 }
}
export function followBells(a,u,s,target){
 if(s<9044||s>10014||a.air||a.route||u.blocked||u.skill<.21)return target
 for(let i=0;i<3;i++){
  const d=chimes[i].below-s
  if(d>136||d< -23)continue
  const w=(1-smooth(d,29,136))*smooth(d,-23,7)*(.677+u.skill*.308)
  return mix(target,remembered(a.chime,i)*interval+.566*u.bias,w)
 }
 return target
}
