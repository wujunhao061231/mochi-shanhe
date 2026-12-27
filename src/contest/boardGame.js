// 棋阵与归剑以将来的路面为靶。落点很早就定下，允许变线，不能在支路隔墙命中。
import {clamp,mod} from '../data.js'
import {gap,scale,mark} from './brushwork.js'
import {absent} from './binding.js'
import {screened} from '../fallShade.js'
import {nearCut} from '../crossings.js'
const {min,max,sign,abs}=Math
export const LIBERTY={x:1.316,z:2.721}
const bell=(r,kind,which,side)=>r.duel.channel.push({type:'arrayTone',val:kind,pitch:which,side})
function landing(r,a,t,lead){
 if(!t||!r.duel||a.route!==t.route||absent(t)||t.h>1.75||t.spanFlight||t.veil||screened(r,t))return
 const k=scale(r,a)
 const s=t.s+max(7,t.v)*lead/k
 const z=mod(s,r.map.L)
 if(nearCut(r.map,z,a.route,7,7))return
 const f=r.map.forks[a.route-1]
 if(f&&(z<=f.s||z>=f.e-8/k))return
 const q=r.map.sample(s,0,0,{},a.route)
 return {q,s}
}
export function enclose(r,a,b,add,t){
 if(!b)return false
 const lead=.816
 const aim=landing(r,a,t,lead)
 if(!aim)return false
 const {s,q}=aim
 const w=min(1.937,(q.left+q.rightEdge)*.141)
 const x=clamp(a.lockX,w+.268-q.left,q.rightEdge-w-.268)
 const roomR=q.rightEdge-x,roomL=q.left+x
 const side=abs(roomR-roomL)>1.037?sign(roomR-roomL):sign(a.steer||-x||1)
 const reach=min(4.706,(side<0?roomL:roomR)-LIBERTY.x-.07)
 if(reach<w+2.15)return false
 const m=add(r,a,{mode:'board',s,x,origin:x,w,h:1.042,len:6.145,i:0,side,v:0,wait:lead-.093,aimed:t.slot,
  life:lead+.497,power:1.071,liberty:x+side*reach,breath:0})
 if(!m)return false
 b.chess={side,closing:m.wait,pin:x,reward:m.liberty}
 return true
}
export function awardSpace(r,m,a,dz){
 const bit=1<<a.slot
 if(m.breath&bit||a.v<8||a.spanFlight||a.air||a.h>.183||m.age<.14||abs(dz)>LIBERTY.z||((a.x-m.liberty)/LIBERTY.x)**2+(dz/LIBERTY.z)**2>1)return
 m.breath|=bit
 m.mask|=bit
 a.nitro=clamp(a.nitro+9,0,100)
 mark(r,a,'borrow',.523,m.id,m.side)
 if(!a.bot)bell(r,48,-1,m.side)
 r.duel.audit?.('liberty',m,a,9)
}
// 蓄满的一阵从预先锁住的剑线上方归鞘。快放仍是低飞的三排，威力较小。
export function swordRain(r,a,t,power,add){
 const b=a.focus
 if(!b||!b.locked||b.launch<.927||!t||t.slot!==b.marked)return false
 const d=gap(r,a,t)*scale(r,a)
 if(d<3||d>144)return false
 const aim=landing(r,a,t,.683)
 if(!aim)return false
 const {q,s}=aim
 const x=clamp(b.lineX,1.376-q.left,q.rightEdge-1.376)
 const m=add(r,a,{mode:'swordRain',s,x,origin:x,w:1.495,len:6.24,h:1.38,v:0,wait:.611,life:1.184,i:2,power:power*.943,
   side:sign(x-a.x||1),aimed:t.slot})
 return !!m
}
export function fallNote(r,m,t0){
 if(t0>=m.wait||m.age<m.wait||!(m.mode==='swordRain'||m.mode==='board'||m.mode==='foxGate'))return
 const a=r.me
 if(m.from!==a&&(m.route!==a.route||abs(gap(r,a,m))*m.k>58))return
 if(r.t-(r.duel.impactNote??-2)>.112){
  bell(r,m.id,1,sign(m.x-a.x||m.side))
  r.duel.impactNote=r.t
 }
}

