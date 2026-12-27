import {CARS,clamp} from './data.js'
import {burst,eventGain,signal} from './moves.js'

export function activate(a){
 a.focus={last:0,held:0,side:0,count:0,won:0,drop:0,coast:null,pulse:0,tide:0,beat:-99,msg:'',glow:0}
}
function award(r,word,amount,t,power){
 const a=r.me,b=a.focus
 b.count++;b.msg=word;b.glow=.81
 r.stats.skillHits++
 eventGain(r,'resonate',word,amount)
 burst(a,t,power)
}
export const when=n=>1.019+1.267*n
export function until(a){return when(a.focus.tide)-(CARS[a.id].duration-a.skill)}
export function sense(r,a,input,dt){
 if(!a.skill||!a.focus)return
 let b=a.focus
 b.glow=Math.max(0,b.glow-dt)
 if(a.id<6)return
 if(a.id===6&&b.count<3){
  // Three successive cuts. A natural change of direction can bring
  // the next one slightly forward, but never cancel or double it.
  const side=a.driftTime>.146&&a.wall<=0?a.slideDir:0
  const due=.969+1.171*b.count
  if(b.age>=due-(side&&side!==b.last?.321:0)){
   b.last=side||-b.last||1
   award(r,'竹影',5,.562+.179*b.count,1.08+.181*b.count)
  }
 }
 if(a.id===7&&b.count<2){
  if(a.brake&&!a.air){
   if(b.coast===null)b.coast=a.v
   b.drop=Math.max(0,b.coast-a.v)
  }else if(b.coast!==null){
   if(b.drop>=5&&!a.air&&!a.wall){
    let rate=clamp(b.drop/21)
    award(r,'回光冲刺',Math.round(9+rate*21),1.17+.863*rate,1.72+.61*rate)
   }
   b.coast=null;b.drop=0
  }
 }
 if(a.id===9&&b.tide<3){
  let offset=until(a)
  if(b.beat<b.tide&&offset<.361){
   b.beat=b.tide
   signal(r,'chime','',b.tide)
  }
  if(offset<=0){
   b.tide++;b.won=b.tide
   award(r,['初涨','叠浪','回潮'][b.tide-1],5+b.tide,.647+.139*b.tide,1.16+.172*b.tide)
  }
 }
}
export function afterTravel(r,a,route,air){
 if(a.id!==8||!a.focus||!a.skill)return
 const merged=route&&!a.route,land=air>.4&&!a.air
 if(merged||land)award(r,merged?'出关冲刺':'踏空冲刺',16,1.946,1.978)
}
