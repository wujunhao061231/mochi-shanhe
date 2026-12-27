import {smooth} from '../data.js'
// One centre crossing per half swing. The delay is read from the real
// projectile, so a change to the tell cannot desynchronise the catch.
export const SWING=.984
export const crossover=t=>Math.sin(Math.PI*t/SWING)
export const tossDirection=t=>Math.sign(Math.cos(Math.PI*t/SWING))
export function guideBall(m,t,x,guided){
 // Blend back to the unbiased path as the silk comes to centre.
 // This also prevents a deflected aim from dragging later sweeps
 // onto the same guardrail as the first contact.
 const half=Math.abs(crossover(t))
 const guide=smooth(half,.081,.718)*(1-smooth(t-m.leadAt,.056,.598))
 return x+(guided-x)*guide
}
export function relay(r,a,b,steer,accept){
 if(b.j>=3)return
 const shot=r.duel.shots.find(m=>m.mode==='ball'&&m.from===a&&!m.spent)
 if(!shot){b.j=3;b.broken=true;return}
 const elapsed=b.age-shot.load
 b.swing=elapsed
 const off=elapsed-SWING*(b.j+1)
 if(off>=-.173&&off<0&&steer===0)b.catching=true
 if(off>=0){
  if(off<.191){
   const steady=!steer||b.catching
   b.j++;b.catching=false
   accept(r,'接球',steady?9:7,b.count===2?1.73:.314,b.count===2?1.86:.91)
  }
 }
}
