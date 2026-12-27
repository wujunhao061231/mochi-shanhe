import {clamp,mix,mod,smooth} from '../data.js'
import {burst} from '../moves.js'
// 飞虹台两侧是两种选择。飞行与碰撞继续走通用跳台，安全落地后才结算釉色。
export const enamel={vermilion:-1,celadon:1,seam:.699,at:6072,full:13,seconds:2.151,thrust:1.464}

export function carryGlaze(r,a,w){
 if(!w.soar||w.route||w.title!=='窑火飞虹')return
 const lap=a.launchLap
 if(a.enamel&&(a.enamel.lap>lap||a.enamel.lap===lap&&a.enamel.paid))return
 const side=Math.abs(a.x)<enamel.seam?0:Math.sign(a.x)
 a.enamel={lap,side,start:r.t,finish:-50,paid:false,firstX:a.x}
 if(side&&!a.bot)r.events.push({type:'turnWork',key:'porcelainSky',stage:'takeoff',side})
}
export function sealGlaze(r,a,w,clean){
 const j=a.enamel
 if(!w.soar||!j||j.lap!==a.launchLap||j.paid||a.s<j.lap*r.map.L+w.e||r.t-j.start>5.016||a.hit>.012||a.scatter)return
 j.finish=r.t
 j.paid=true
 if(j.side===0)return
 if(j.side===enamel.celadon){
  const n=Math.min(100-a.nitro,enamel.full)
  a.nitro+=n
  j.saved=n
  if(!a.bot)r.stats.celadon=(r.stats.celadon||0)+n
 }else{
  // 正常空翻有自己的落地奖励。合并为一段稍长的小喷，避免叠乘峰值。
  burst(a,enamel.seconds,enamel.thrust)
  if(!a.bot)r.stats.kilnRush=(r.stats.kilnRush||0)+1
 }
 if(!a.bot)r.events.push({type:'turnWork',key:'porcelainSky',stage:'land',side:j.side})
}
export function chooseGlaze(a,u,s,line){
 if(s<5940||s>6078||u.skill<.239||a.route||a.air||u.blocked)return line
 const want=a.nitro<48?enamel.celadon:a.nitro>86?enamel.vermilion:((a.id+(u.bias>0?1:0))%2?1:-1)
 const target=want*(3.877+.853*u.bias)
 return mix(line,target,(.431+.422*u.skill)*smooth(s,5940,6014))
}
