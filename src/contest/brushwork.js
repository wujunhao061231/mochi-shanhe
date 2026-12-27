import {mod} from '../data.js'
export const scale=(r,a)=>a.route?r.map.forks[a.route-1].scale:1
export const gap=(r,m,a)=>(mod(a.s-m.s+r.map.L*.5,r.map.L)-r.map.L*.5)
export const owner=(r,a)=>a.bot?r.crews?.[a.slot-1]||r:r
// Owner-attached calligraphy and road-space impact ink have separate
// budgets so a busy six-car impact cannot remove a readable warning.
// Paint events are clocked by physics and deliberately kept separate
// from cooldown, resource totals and the timing of a second press.
export function impression(a,cause,direction=0){
 a.washCause=cause;a.washSide=direction;a.washBeat=.637
}
export function mark(r,a,kind='echo',life=.72,id=a.id,side=0){
 const p=r.duel
 if(!p)return
 if(kind==='guard'||kind==='catch')impression(a,2,side)
 else if(kind==='borrow'||kind==='echo'||kind==='secondary')impression(a,3,kind==='secondary'?0:side)
 if(p.marks.length>=40)p.marks.shift()
 const msg={n:++p.serial,id,kind,life,age:0,side,owner:a}
 p.marks.push(msg)
 return msg
}
export function splash(r,kind,a,id,side,power=1,h=.46,delta=0,drift=0,speed=a.v,tool=-1){
 const p=r.duel
 if(!p)return
 const k=scale(r,a),drops=p.drops
 if(drops.length>=28)drops.shift()
 let life=kind==='nick'?.392:kind==='bump'?.326:kind==='part'?.624:.718
 const msg={n:++p.serial,id,kind,life,tool,age:0,side,power,route:a.route,k,owner:a,
  s:a.s+delta/k,x:a.x+drift,h,speed}
 drops.push(msg)
 return msg
}
export function ageInk(r,dt){
 const p=r.duel.drops
 for(let i=p.length-1;i>=0;i--)if((p[i].age+=dt)>=p[i].life)p.splice(i,1)
}


// An actual layer may be spent on contact with the fence,
// without invoking ward(). Keep this response independent of the
// immunity timer so contact cannot silently negate a second spell.
export function parting(r,a,side,reason){
 const b=a.focus
 const h=mark(r,a,'guard',.727,a.id,side)
 if(!b||!h)return
 h.cause=reason;h.remain=b.petals??b.count;h.castAge=b.age
 b.yieldAt=b.age;b.yieldSide=side
 if(!a.bot)r.events.push({type:'wardTone',val:a.id,side})
 return h
}
