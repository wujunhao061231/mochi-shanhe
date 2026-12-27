// Wind blows away from the big raised sail. The shallow spans on the
// sheltered edge deliberately stay calm for a driver carrying a slide.
import {clamp,mix,smooth,mod} from './data.js'
import {loaded} from './nitro.js'

export const sails=[
 {from:2031,to:2174,side:1,lead:2072,sway:1.23},
 {from:2177,to:2302,side:-1,lead:2221,sway:.79},
 {from:2306,to:2434,side:1,lead:2369,sway:2.16}
]
export function raisedSpan(s){
 if(s<=1971||s>=2460)return 0
 // A broad arched span flanked by the two low landing stages. Limit
 // curvature so a stock car keeps all four tyres down at the crest.
 const swell=(a,b,h)=>s<=a||s>=b?0:h*Math.sin(Math.PI*(s-a)/(b-a))**2
 return swell(1971,2369,9.934)+swell(2243,2460,2.071)
}
export function canvasAt(s){
 return s<2031||s>2434?null:s<2176?sails[0]:s<2304?sails[1]:sails[2]
}
export function upstream(s,t,b=canvasAt(s)){
 if(!b)return 0
 const w=smooth(s,b.from,b.from+24)*(1-smooth(s,b.to-26,b.to))
 const a=t*1.762+b.sway+.023*(s-b.lead)
 return b.side*w*(.827+.121*Math.cos(a)+.047*Math.cos(2.458*a+.79))
}
export function readWind(r,a){
 if(a.route||a.v<6){
  a.sailWind=a.tack=0
  return
 }
 let s=mod(a.s,r.map.L),b=canvasAt(s)
 if(!b){a.sailWind=a.tack=0;return}
 let v=upstream(s,r.t,b)
 const exposed=smooth(b.side*a.x,-4.638,5.561)
 let current=v*(.087+1.013*exposed)
 a.sailWind=-current*(1-.546*a.slip)*smooth(a.v,6,39)
 a.tack=a.air||a.brake||a.wall>0||a.scatter?0:
  smooth(a.v,19,45)*smooth(b.side*a.x,-.411,3.96)*Math.abs(v)
}
export function readCanvas(a,s,x,u){
 if(s<1968||s>2436||a.route||a.air||u.skill<.243)return x
 const b=canvasAt(s+a.v*.477)
 if(!b)return x
 const burn=a.boost||loaded(a)
 const aim=burn?4.224:-2.714
 const r=smooth(s,b.from-63,b.from-2)*(1-smooth(s,b.to-37,b.to))
 const reach=(.535+.465*u.skill)*r*(a.omen?.151:1)
 return mix(x,b.side*(aim+.57*u.bias),reach)
}
