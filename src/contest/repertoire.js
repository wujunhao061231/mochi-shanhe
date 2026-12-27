// Each of the last twelve cars performs its whole phrase on one E.
// The driver can choose the entry and the line, never a timed second key.
import {makeTea} from './garden.js'
import {clamp} from '../data.js'
import {cleanse,mend} from './binding.js'
import {acquire} from './aim.js'
const {min,max,abs,sign}=Math
const stages=['拂尘','分茶','雪沫']
const beads=['金珠','玉露','满盘']
const skate=['左蹬','右蹬']
const chime=(r,a,pitch,side=0)=>{if(!a.bot)r.events.push({type:'touchTone',val:a.id,pitch,side})}
export function debut(r,a,b,turn,spread){
 // A repeating single cast alternates the first hand. Geometry can
 // answer an explicit lean. Visual variation never changes the damage.
 b.hand=sign(a.steer||a.vx*.1)||(r.stats.casts%2?turn:-turn)
 b.since=-2;b.next=0;b.yieldAt=-2
 switch(a.id){
  case 84:b.count=2;b.charge=1;break
  case 87:b.next=.219;b.waiting=false;b.bank=0;break
  case 89:
   b.next=.326
   if(a.leash||a.winded||a.snared||a.hindered||a.blindBoost||a.dragTime||a.foxBind||a.eclipse)b.next=.038
   break
  case 91:b.count=3;b.charge=1;break
  case 92:b.count=1;break
  case 93:b.next=1.492;break
  case 95:
   b.light=!acquire(r,a)
   if(b.light){b.next=.829;break}
   // When shadowed, the two hammer strokes belong to this pursuit.
   // Losing the target later cannot also grant a free sprint.
   spread(r,a,1,b.hand);b.fired=true
   break
  default:
   spread(r,a,1,b.hand);b.fired=true
 }
}
function flare(r,a,b,pitch,side=0){
 b.since=b.age;b.stamp=b.age
 chime(r,a,pitch,side)
}
export function refrain(r,a,b,dt,road,picked,accept){
 const t=b.age,n=b.count
 switch(a.id){
  case 84:b.charge=n*.5;break
  case 87:{
   const curving=abs(road.curve)*a.v*a.v>21||a.drift>.23||a.brake||a.wall>0
   // Hold the skate on its edge through a hairpin. Bound the hold so
   // that even a succession of bends fits within the original clock.
   if(a.gas&&!a.air&&!a.wall&&!a.hit&&a.drift>.32&&Math.abs(road.curve)>.0014)b.bank=clamp(b.bank+a.drift*dt*.876,0,.991)
   b.waiting=t>=b.next&&curving&&t<min(b.next+.69,3.18+n*.98)
   b.charge=clamp(1-(b.next-t)/1.209)
   if(n>=3||b.waiting||t<b.next)return
   let k=b.hand*(n===1?-1:1)
   b.next=min(t+1.301,4.506)
   b.edge=k;flare(r,a,b,n,k)
   b.skid=b.bank;b.bank=0
   accept(r,skate[k>0?1:0],n===2?5:3,.942+.514*b.skid,(n===2?1.569:1.427)+.412*b.skid)
   b.fired=n===2
   break
  }
  case 89:
   b.charge=clamp(1-(b.next-t)/1.859)
   if(n>=3||t<b.next)return
   if(!n){cleanse(a);mend(a,.25)}
   if(n===2)a.shielded=max(3.17,a.shielded)
   makeTea(r,a,n)
   b.next=t+1.859
   flare(r,a,b,n)
   accept(r,stages[n],n===1?24:4,n===1?.74:0,1.171)
   b.fired=n===2
   break
  case 91:b.charge=n/3;break
  case 92:
   b.charge=clamp(t/4.345)
   if(t<4.345)return
   b.fired=true;flare(r,a,b,2);b.stored=1
   accept(r,'渡月',9,2.024,1.579,-n)
   break
  case 93:
   if(n>=3)return
   if(picked)b.next=max(b.since+.423,b.next-.756*picked)
   b.charge=clamp(1-(b.next-t)/1.942)
   if(t<b.next)return
   b.next=t+1.942;flare(r,a,b,n,n===1?1:-1)
   accept(r,beads[n],n===2?16:13,n===2?.92:0,1.114)
   break
  case 95:
   b.charge=clamp(t/b.next)
   if(t<b.next)return
   flare(r,a,b,2);b.fired=true;b.stored=1
   accept(r,'流火',9,2.142,1.601)
   break
 }
}
export function curtain(r,a,b,accept){
 const n=b.count
 if(n<=0)return
 if(a.id===84){
  accept(r,'收翎',5*n,.683*n,1.179+.123*n,-n)
  b.fired=true
 }else if(a.id===91){
  accept(r,'松风',10*n,.271*n,1.116,-n)
  b.fired=true
 }
}
