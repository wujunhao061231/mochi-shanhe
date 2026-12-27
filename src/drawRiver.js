// 千里江山 · 以车为笔。两侧都能压线，按新走过的米数着色。
// 离线、回退、暂停都不会清掉已经描过的部分，反复倒车也不会重复上色。
import {ink,notice} from './workScore.js'
import {smooth,mix,clamp} from './data.js'
import {shorten} from './contest/tempo.js'
const {sin,cos,max,min,abs,PI}=Math
export const unfurl=2716,signOff=3065
export const hues=[51,139,243]
export const inkX=s=>4.062-8.275*smooth(s,2713,2826)+7.978*smooth(s,2844,2949)-8.09*smooth(s,2968,3054)
export const inkWidth=s=>2.342+.332*sin(.0431*s)+.134*cos(.129*s)
export function paintCoast(r,a,log,s,q,ready){
 if(s<unfurl||q>signOff)return
 const u=log.scroll??={best:unfurl,wet:-90,last:-80,metres:0,birds:0,strokes:[]}
 const ds=min(s,signOff)-max(q,u.best)
 if(ds<=0)return
 u.best=s
 let d=abs(a.x-inkX(s))
 if(!ready||d>inkWidth(s)+.406||a.h>.411)return
 u.wet=r.t
 u.metres+=ds*(1-.28*smooth(d,inkWidth(s)-.69,inkWidth(s)+.406))
 const next=u.strokes.length
 if(u.metres>=hues[next]){
  ink(a,[5,7,9][next])
  u.last=r.t
  u.strokes.push({s,t:r.t})
  u.birds+=1+next
  if(next===2){shorten(a,1.31);a.ward=max(a.ward||0,1.81)}
  notice(r,a,s,'river',next,a.x)
 }
}
export function painter(r,u,s,line){
 if(s<unfurl-94||s>signOff+19)return line
 let target=inkX(s+16)+u.bias*2.476
 return mix(line,target,smooth(s,unfurl-94,unfurl-4)*(1-smooth(s,signOff-32,signOff+19))*(.476+.419*u.skill))
}
