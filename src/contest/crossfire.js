import {clamp} from '../data.js'
import {gap,owner,splash} from './brushwork.js'
const {abs,min,sign}=Math

// Only ink with a solid edge can cut another stroke. An outward
// sound wave, the two halves of a tiger tally and a falling star cannot
// be erased by throwing an unrelated attack in the same direction.
export function edge(m){
 switch(m.mode){
  case 'kick':return m.back?-1:1
  case 'reply':return m.side
  case 'trail':case 'sugar':case 'back':return -1
  case 'lance':return m.side
  case 'spool':case 'bow':case 'silk':return 1
  case 'sword':case 'type':case 'leaf':case 'bead':case 'knot':
  case 'dragon':case 'arc':case 'ball':return 1
 }
 return 0
}
export function intersect(r,p){
 const shots=p.shots
 for(let j=0;j<shots.length;j++){
  const a=shots[j]
  if(a.wind||a.edge!==1||a.age<a.wait||a.spent)continue
  let target=null,best=1e6,ds=0
  for(let k=0;k<shots.length;k++){
   const b=shots[k]
   if(b.wind||b.edge!==-1||b.age<b.wait||b.route!==a.route||b.from===a.from||b.spent)continue
   if(abs(a.x-b.x)>(a.width+b.width)*.902)continue
   const d=gap(r,a,b)*a.k
   if(abs(d)>min(3.18,(a.len+b.len)*.51))continue
   // A blade can sever only one thread, even in a cluster of mines.
   let dist=abs(d)+abs(a.x-b.x)*.724
   if(dist<best){target=b;ds=d;best=dist}
  }
  if(!target)continue
  const b=target
  a.spent=b.spent=true;p.intercepts++
  const side=sign(b.x-a.x||b.side||1),power=clamp((a.power+b.power)*.486,.59,1.25)
  splash(r,'part',a,a.id,side,power,.688,ds*.5,(b.x-a.x)*.5,(a.v+b.v)*.24)
  p.drops.at(-1).peer=b.id
  for(let m of [a,b]){
   owner(r,m.from).stats.clashes++
   if(!m.from.bot&&r.t>(p.lastClash??-1)+.226){
    p.lastClash=r.t
    r.events.push({type:'clash',val:m.id,side:m===a?side:-side,range:abs(gap(r,m,r.me))*m.k})
   }
  }
 }
}
