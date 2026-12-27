import {screened} from '../fallShade.js'
import {clamp,smooth} from '../data.js'
import {absent} from './binding.js'
import {mark,splash,gap,scale,owner} from './brushwork.js'

export const COST=16,WINDOW=.358,PERFECT=.164,REPLY=2.2,RECOVERY=3.48
// A quick tap commits immediately. Holding G, resetting the car or
// hitting a second lane of a volley does not create another window.
export function returnTo(r,a){
 if(a.reply<=0)return
 let t=r.actors[a.answerTo]
 if(!t||absent(t)||t.route!==a.route||t.veil>0||screened(r,t))return
 if(Math.abs(gap(r,a,t)*scale(r,a))>112)return
 return t
}
export function ready(a){
 return a.nitro>=COST&&!a.parryLock&&!a.reply&&!a.shield&&!a.guardBeat&&!a.veil&&!a.immune&&
  !a.air&&!a.spanFlight&&!a.wall&&!a.scatter&&!a.done&&!a.out&&a.v>7
}
function news(r,a,type,value,side){
 if(!a.bot)r.events.push({type,val:value,side})
}
export function stance(r,a,input,send){
 const tap=input.guard&&!a.parryHeld
 a.parryHeld=!!input.guard
 if(r.actors.length<2||a.scatter||a.out||a.done||a.v<=7)return
 if(a.reply>0){
  if(tap){
   let target=returnTo(r,a)
   if(!target||!send(r,a,target,input.turn||0))return
   a.reply=0
   r.stats.returns++
   mark(r,a,'riposte',.529,a.id,a.replySide)
   news(r,a,'riposte',a.id,a.replySide)
  }
 }else if(tap&&ready(a)){
  r.stats.attempts++
  a.parryArc=WINDOW;a.parryLock=RECOVERY
  a.nitro-=COST
  a.replySide=Math.sign(-a.evasive||input.turn||1)
  mark(r,a,'brace',WINDOW,a.id,a.replySide)
  news(r,a,'brace',a.id,a.replySide)
 }
}
// Only after an accepted nitrous press. The reward is new ink on
// completing the boost, never a way around the minimum charge.
export function borrow(r,a){
 a.reply=0;r.stats.borrowed++
 a.surgeReturn+=27
 mark(r,a,'borrow',.59,a.id,a.replySide)
 news(r,a,'borrow',a.id,a.replySide)
}
export function catchStroke(r,a,missile){
 if(!a.parryArc||!missile)return false
 const from=missile.from,stats=owner(r,a).stats
 const precise=a.parryArc>=WINDOW-PERFECT-1e-8&&!missile.returning
 const side=Math.sign(missile.x-a.x||missile.side||a.replySide||1)
 a.parryArc=0
 a.guardBeat=precise?.784:.409
 a.omen=0
 stats.parried++;stats.wards++
 r.duel.blocked++
 if(precise){
  a.reply=REPLY;a.answerTo=from.slot;a.replySide=side
  stats.precise++;r.duel.precise++
 }
 mark(r,a,precise?'catch':'guard',precise?.799:.539,a.id,side)
 splash(r,precise?'catch':'deflect',a,from.id,side,precise?1.18:.716,.794+a.h,-1.25,side*.87)
 news(r,a,precise?'caught':'deflect',from.id,side)
 return true
}
// Only a deliberate late line change earns ink. A near-miss on the
// other side of the road, parking beside a trail or several blades of
// one volley are not repeatable sources of energy.
export function skim(r,m,a,dz,dx,width){
 const bit=1<<a.slot
 if(a.guardBeat||a.skimLock||a.parryArc||a.scatter||a.veil||a.shield||a.v<17||a.air||a.h>.36)return
 if(!(m.warnMask&bit)||m.mask&bit||Math.abs(dz)>m.len+.1||Math.abs(dx)<width+.031||Math.abs(dx)>width+1.54)return
 if(Math.abs(a.vx)<2.1||dx*a.vx<0||!m.firstX||Math.abs(a.x-m.firstX[a.slot])<.86)return
 const d=-Math.sign(dx)
 a.skimLock=1.584;a.nitro=Math.min(100,a.nitro+8)
 // A skim does not grant immunity. Cutting back into the sword still hurts.
 owner(r,a).stats.grazes++;r.duel.grazes++
 splash(r,'nick',a,m.id,d,.741,.411,-.46,1.01*d)
 news(r,a,'graze',m.id,d)
}

