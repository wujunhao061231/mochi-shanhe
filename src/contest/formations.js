// A formation owns its position, footprint and lifetime. Exactly the
// same parametric centreline is used by contact, forecasts and the brush.
// All distances are local road metres, including on alternate decks.
import {pursuit,flyingX} from './chase.js'
import {clamp,smooth,mix} from '../data.js'
import {gap,scale,mark,owner} from './brushwork.js'
import {absent} from './binding.js'
import {burst} from '../moves.js'
const {abs,max,min,sign,sin,cos,PI}=Math
const both=[-1,1]
const bank=(r,s,x,route,edge)=>{
 const q=r.map.sample(s,0,0,{},route)
 return clamp(x,edge-q.left,q.rightEdge-edge)
}
export function formation(r,a,chosen,power,side,i,add){
 if(a.id>=84)return pursuit(r,a,chosen,power,side,add)
 const k=scale(r,a),place=d=>a.s+d/k
 const bx=chosen?a.lockX:a.x
 const ahead=chosen?gap(r,a,chosen)*k:24
 const targetSpeed=chosen?clamp(chosen.v,0,100):max(11,a.v)
 const aim=clamp(bx,a.x-7.417,a.x+7.417)
 const velocity=max(0,a.v)
 const mode=a.id
 switch(mode){
  case 64:{
   const q=a.focus?.power??.91
   return add(r,a,{mode:'bow',power,side,i,s:place(1.716),aim,
    reach:clamp(a.lockETA*.567,.084,.49),
    v:velocity+88+18*q,w:1.43-.282*q,len:2.521,h:1.461,life:1.531,
    remaining:i===1?2:1})
  }
  case 68:{
   // The road becomes a fretboard. Pegs stay fixed when the other
   // driver moves off-line. The fourth stroke blooms along the string.
   const strike=i===3?.564:.514
   const s=place(max(6,ahead+strike*targetSpeed))
   let x=bank(r,s,bx,a.route,1.1)
   const w=i===3?4.72:1.426+.14*i
   return add(r,a,{mode:'chord',s,x,origin:x,v:0,side:side||1,i,power,w,
    len:4.373,h:i===3?1.472:.981,wait:strike-.087,life:strike+.526})
  }
  case 72:{
   const s=place(-4.817)
   let k=side||sign(a.x||1)
   const x=bank(r,s,a.x+clamp(bx-a.x,-1.24,1.24)+(i?1.513:.614)*k,a.route,.861)
   return add(r,a,{mode:'sugar',s,x,origin:x,side:k,v:0,i,power,
    w:2.129,len:3.707,h:.806,wait:.126,life:5.479})
  }
  case 74:{
   const d=clamp(aim-a.x,-6.789,6.789)
   return add(r,a,{mode:'spool',origin:a.x,side:side||1,i,power,w:1.027,
    len:2.391,h:1.157,life:3.112,v:velocity+62,reach:clamp(a.lockETA,.087,.919),
    aim:a.x+d,recall:false,back:false,flip:.947})
  }
  case 75:{
   const dir=i===1?-1:1
   return add(r,a,{mode:'lance',power,side:dir,i,w:1.528,h:1.373,len:3.368,life:dir===1?.734:.816,
    aim,reach:clamp(abs(ahead)*.017,.114,.427),s:place(1.427*dir),
    v:velocity+(dir===1?47:-53)})
  }
  case 78:{
   // Project a moving shadow on a virtual dial that keeps the initial
   // speed of the sighted car. No later steering changes the dial.
   const s=place(clamp(ahead,3.671,82))
   const q=r.map.sample(s,0,0,{},a.route)
   const pivot=clamp(bx,2.237-q.left,q.rightEdge-2.237)
   const dir=side||1
   const d=min(5.619,max(1.886,(dir===1?q.rightEdge-pivot:q.left+pivot)-.514))
   return add(r,a,{mode:'shadow',s,origin:pivot,x:pivot+dir*d,side:dir,power,i,
    reach:d,w:1.019,h:.978,len:6.267,v:targetSpeed,wait:1.657,life:2.913})
  }
  case 80:
   return add(r,a,{mode:'silk',aim,power,side:side||1,v:velocity+65,
    w:1.474,len:2.523,h:1.17,reach:clamp(a.lockETA*.714,.134,.589),life:1.712})
  case 82:{
   // True gap, including a car's half-width. The aim assist lays one
   // bank across the predicted line; the river never covers its centre.
   const bankSide=sign(bx-a.x||side||a.steer||1)
   const x=chosen?clamp(bx-bankSide*2.973,a.x-4,a.x+4):a.x
   for(let k of both){
    add(r,a,{mode:'surge',power,side:k,origin:a.x,x:a.x+k*2.513,aim:x,
     v:velocity+57,reach:clamp(a.lockETA*.675,.153,.471),h:1.367,
     len:3.476,w:1.026,life:1.939,breakAt:5})
   }
   break
  }
 }
}
export function pathX(m,t){
 const s=m.side
 switch(m.mode){
  case 'kick':case 'flock':return flyingX(m,t)
  case 'lance':return mix(m.origin,m.aim,smooth(t,0,m.reach))
  case 'bow':case 'silk':
   return mix(m.origin,m.aim,smooth(t,0,m.reach))
  case 'spool':
   if(m.back)return mix(m.crestX,m.catchX,smooth(t,m.flip,m.home))
   return mix(m.origin,m.aim,smooth(t,0,m.reach*.711))+s*1.929*sin(PI*clamp(t/m.reach))
  case 'shadow':{
   const theta=m.wait
   return m.origin+s*mix(m.reach,-4.858,smooth(t,theta,theta+.81))
  }
  case 'surge':{
   const f=smooth(t,0,m.reach)
   return mix(m.origin,m.aim,f)+s*(2.513+.46*f+3.539*smooth(t,m.breakAt,m.breakAt+.591))
  }
 }
 return m.x
}
export function breadth(m,t){
 if(m.mode==='whelk')return m.w+2.625*(1-smooth(t,.14,m.wait))
 if(m.mode==='bloom')return m.w*(1-.234*smooth(t,m.impact+.123,m.life))
 if(m.mode==='chord'&&m.i===3)return mix(1.37,m.w,smooth(t,m.wait-.173,m.wait+.071))
 if(m.mode==='surge')return m.w+.196*smooth(t,m.breakAt,m.breakAt+.367)
 return m.w
}
// The return is a real second leg. A car hit going out is masked, and
// a player diving into a branch cannot collect the spindle through a wall.
export function wheel(r,m,dt){
 const a=m.from,b=a.focus
 if(!b||!a.skill||absent(a)||a.route!==m.route)return false
 const d=gap(r,a,m)*m.k
 if(!m.back&&(m.recall||m.age>=m.flip)){
  m.back=true;m.flip=m.age;m.crestX=m.x;m.catchX=a.x
  m.home=m.age+clamp(d*.011,.051,.973)
  m.edge=-1;b.glow=.371;b.msg='回轮';b.retract=b.age
  if(!a.bot)r.duel.channel.push({type:'touchTone',val:74,pitch:1,side:-m.side})
 }
 if(!m.back)return true
 m.v=a.v-61
 if(d>5.97)m.catchX+=clamp(a.x-m.catchX,-dt*17,dt*17)
 if(d>2.361)return true
 const ok=abs(a.x-m.x)<2.983&&a.h<1.426&&!a.spanFlight
 b.fired=true;b.glow=.539;b.msg=ok?'接轮':'脱线';b.charge=0
 if(ok){
  b.count=2;a.nitro=clamp(a.nitro+16,0,100)
  burst(a,1.061,1.301)
  owner(r,a).stats.skillHits++
  mark(r,a,'echo',.573)
  if(!a.bot)r.duel.channel.push({type:'resonate',text:'接轮',val:16})
 }
 return false
}
export function tether(r,from,a){
 const b=from.focus
 if(!b||!from.skill||absent(from)||from.route!==a.route)return
 b.spindle=a.slot;b.tension=0;b.charge=0;b.threadAt=b.age;b.slice=0
 b.glow=.46;b.msg='连线'
 if(!from.bot)r.events.push({type:'touchTone',val:80,pitch:1,side:sign(a.x-from.x)})
}
