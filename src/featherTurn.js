import {clamp} from './data.js'
import {cue} from './driveCues.js'
import {SWIFT as F} from './handling.js'

// 主路上的天然弯心。正数向右，负数向左，第二笔是沿路面伸出的长度和横向落点。
// 选弯时错开飞跃、合流和原有机关，方向只决定奖励，不提供横向力。
const ledges=[
 [[436,61,5.37],[-1247,36,3.16],[1857,87,2.33],[3389,44,5.36],[-4205,53,3.51],[-7330,51,3.96]],
 [[1471,37,4.13],[2593,49,4.82],[-3621,55,2.37],[6074,49,5.33],[-6901,39,3.07],[8062,56,3.42]],
 [[735,62,2.93],[-1577,38,4.86],[3102,43,5.24],[-5201,32,4.12],[6117,45,2.36],[-10662,39,3.07]],
 [[-228,51,3.47],[2124,47,4.63],[2916,56,2.09],[-3630,63,5.21],[-6156,61,2.62],[6708,47,3.61],[7506,64,4.49],[11310,43,3.33]],
 [[-1386,64,4.96],[2046,48,2.15],[-3282,52,3.54],[4578,49,2.42],[5838,62,4.75],[6798,45,5.11]],
 [[-804,48,4.35],[1356,64,3.27],[-2106,67,4.83],[3006,47,2.24],[4068,63,3.33],[-4800,58,5.01],[5478,44,2.34],[6912,56,4.12],[8352,47,5.09],[9192,51,3.471]],
 [[618,41,3.28],[-1266,51,2.13],[1830,47,4.36],[2658,54,5.08],[-4248,68,3.03],[4842,63,4.06],[7194,58,4.36],[-8274,51,2.34],[9708,48,3.42]],
 [[660,52,3.41],[2238,49,4.33],[-2802,68,4.21],[3450,52,5.23],[-4140,63,2.45],[-6198,55,2.39],[-8052,48,3.69],[9702,47,4.71],[-10638,58,5.18],[11352,49,2.48]],
 [[-702,58,3.85],[-1908,62,2.311],[2460,47,4.61],[6150,63,4.84],[-7590,49,3.52],[8142,56,2.43],[9156,48,3.36]],
 [[204,54,3.19],[-876,47,2.47],[1692,62,4.56],[2820,58,4.47],[-3482,51,3.35],[5358,63,3.09],[8516,59,4.17],[-9918,61,2.73],[-11022,55,5.11]],
 [[282,57,4.34],[-900,52,3.13],[1452,43,2.71],[2004,51,4.12],[3468,59,5.01],[4740,64,3.23],[5604,65,3.52],[-8772,46,3.29]]
]
export const perches=ledges.map((row,id)=>row.map(([station,delta,end],i)=>{
 const s=Math.abs(station),side=Math.sign(station)
 // 初遇双燕时，金燕和青燕都沿内弯右移，容纳从不同外线入弯的轨迹。
 const practice=id===0&&i===0
 const margin=practice?4.13:F.firstRadius,reach=practice?4.218:F.secondRadius
 return {s,side,x:side*(practice?4.818:4.05),y:side*end,margin,reach,e:s+delta,delta,i}
}))
export function nearFeather(a,t,sight=170,back=52){
 if(a.route)return
 const s=a.s%t.L
 for(const gate of perches[t.id]||[]){
  if(gate.s>s+sight)return
  if(gate.e>=s-back)return gate
 }
}
function minInk(a,n){
 const start=a.nitro
 a.nitro=clamp(start+n,0,100)
 return a.nitro-start
}
function announce(r,g,style){
 const a=r.me
 if(a.bot)return
 a.wingCue={s:g.s,t:r.t,style,side:g.side}
 cue(r,'onSwallow',{side:g.side,style,s:g.s})
}
export function followFeather(r,a,prev){
 // 泼墨漂移与寻章模式本身有计分标记，避免叠在同一弯心。
 if(r.p.mode>=4)return
 const q=a.wingTurn
 const allowed=a.s>prev&&!a.route&&!a.wall&&!a.rubbing&&!a.air&&!a.brake&&!a.hit&&!a.scatter&&a.v>F.minSpeed
 if(q){
  const g=q.g
  if(!allowed||a.s>=q.end+F.secondWidth||r.t-q.t>F.life){
   a.wingTurn=null
   return
  }
  if(!a.driftTime){
   // 松手后仍要车头回正，借风奖励随原有出弯小喷一起结算。
   if(a.pendingExit&&a.pendingExit.side===g.side&&a.s<q.end-F.secondWidth){
    a.pendingExit.swift=g
   }
   a.wingTurn=null
  }else if(a.slideDir!==g.side)a.wingTurn=null
  else if(a.s>=q.end-F.secondWidth&&a.slipAngle*g.side>F.minSlip&&Math.abs(a.x-g.y)<=g.reach){
   a.wingTurn=null
   const earned=minInk(a,F.extra)
   // 已满的部分由青燕衔走。最多留一次，下一喷起步后沿新槽逐渐归还。
   a.heldWing=Math.min(F.extra,(a.heldWing||0)+F.extra-earned)
   r.stats.wingLong=(r.stats.wingLong||0)+1
   announce(r,g,'rise')
  }
  return
 }
 if(!allowed||!a.driftTime||a.driftValid<F.minSlide||!a.gas)return
 const t=r.map,g=nearFeather(a,t,F.firstWidth,0)
 if(!g||a.s<=0||a.slideDir!==g.side||a.slipAngle*g.side<F.minSlip)return
 const pos=Math.floor(a.s/t.L)*t.L+g.s
 if(a.s>pos+F.firstWidth||pos<=(a.wingUsed||0)||Math.abs(a.x-g.x)>g.margin)return
 a.wingUsed=pos
 a.wingTurn={g,end:pos+g.delta,t:r.t}
 r.stats.wingTouch=(r.stats.wingTouch||0)+1
 announce(r,g,'catch')
}
export function springFeather(r,g){
 r.stats.wingShort=(r.stats.wingShort||0)+1
 announce(r,g,'fold')
}
