import {fanPasses} from '../paths/riceFan.js'
import {earnThunder,groundThunder,passCurrent} from './conduction.js'
import {lotusSeed,tendGarden} from './garden.js'
import {shade,moveSun} from './timeArts.js'
import {afterFirst} from './relief.js'
import {enclose,awardSpace,swordRain,fallNote} from './boardGame.js'
import {attachFox,resolveFox,foxGate} from './borrowFace.js'
import {secondKick} from './chase.js'
import {stopBoost} from '../nitro.js'
import {screened} from '../fallShade.js'
// Everything in this file runs at the fixed physics rate. There are no
// render callbacks, wall-clock timers or random rolls in hit detection.
import {clamp,smooth,mod,mix,CARS} from '../data.js'
import {formation,tether,wheel} from './formations.js'
import {landAt,markAhead,starHalfWidth} from './skytime.js'
import {tossDirection} from './returning.js'
import {nearCut} from '../crossings.js'
import {trace,release,evaporate} from './passage.js'
import {recoil} from './recoil.js'
import {burst,signal} from '../moves.js'
import {absent,cover,mend,bruise,cushion} from './binding.js'

import {scale,gap,owner,mark,splash,ageInk,impression,parting} from './brushwork.js'
import {acquire,selected,announce,guide,observe,twoWays,lionWave} from './aim.js'
import {edge,intersect} from './crossfire.js'
import {abscissa,footprint,warn} from './forecast.js'
import {takesShadow} from '../paths/horseShadow.js'
import {stance,catchStroke,skim} from './counter.js'
export {mark}
const gain=(a,n)=>a.nitro=clamp(a.nitro+n,0,100)
const which=(a,m)=>Math.sign(a.x-m.x||m.side||a.slot%2-.5)
export function contest(r){
 r.duel={channel:r.events,shots:[],tails:[],marks:[],drops:[],tick:0,serial:0,hits:0,precise:0,grazes:0,intercepts:0,casts:0,blocked:0,activePeak:0}
 for(let i=0;i<r.actors.length;i++)r.actors[i].slot=i
}
export function prepare(r,a,input){observe(r,a);stance(r,a,input,reply)}
export function reply(r,a,target,turn,windup=0,force=1){
 // Snapshot the opposing line. A lunging car can lean the return, but
 // the stroke has no homing after it leaves the brush.
 const d=gap(r,a,target)*scale(r,a),dir=Math.sign(d||1)
 const aim=target.x+clamp(target.vx*.103,-1.37,1.37)+turn*1.38
 announce(r,a,target,true)
 return add(r,a,{mode:'reply',returning:true,x:a.x,aim,reach:Math.max(.08,Math.abs(d)*.638/67),
  side:dir,w:1.087,h:1.102,len:2.45,life:1.77,v:target.v+dir*67.38,power:.928*force,windup,
  s:place(r,a,dir*1.924)})
}
export function ahead(r,a,range=135){
 let best=null,k=scale(r,a)
 for(let b of r.actors){
  if(b===a||absent(b)||b.route!==a.route||b.veil>0||screened(r,b)||b.h>2.32)continue
  let d=gap(r,a,b)*k
  if(d<1.08||d>range)continue
  best=b;range=d
 }
 return best
}
function supported(r,m){
 const t=r.map,s=mod(m.s,t.L),f=m.route&&t.forks[m.route-1]
 if(f&&(s<f.s||s>=f.e))return false
 return !nearCut(t,s,m.route,.37,.45)
}
// A shot carries an ink brush, a centreline and a hit mask. Several
// strokes of the same spell may overlap but never stack their penalties.
function add(r,a,data){
 const p=r.duel,k=scale(r,a)
 if(!p||p.shots.length>=60)return
 const m={n:++p.serial,cast:owner(r,a).stats?.casts||0,id:a.id,from:a,s:a.s+2.43/k,route:a.route,k,
  x:a.x,origin:a.x,w:1.22,len:2.16,h:1.05,age:0,distance:0,life:1.637,v:Math.max(102,a.v+59),
  side:0,i:0,target:null,mask:0,warnMask:0,firstX:null,spent:false,mode:'arrow',power:1,wait:0,start:0,reach:0,aim:0,
  ...data}
 if(!supported(r,m))return
 m.edge=edge(m)
 m.wind=m.windup??windup(m)
 m.load=m.wind
 if(!m.returning){
  const goal=selected(r,a)
  guide(r,a,m,goal)
  if(r.map.id===1&&(m.mode==='flock'||m.mode==='surge'||m.edge&&m.v!==0&&m.mode!=='trail'&&m.mode!=='sugar'&&m.mode!=='back')){
   const fixed=a.id===62&&a.skill&&a.focus?.locked
   m.paperAim=fixed?a.focus.marked:(m.target||goal)?.slot
  }
 }
 p.shots.push(m)
 p.audit?.('throw',m)
 p.activePeak=Math.max(p.activePeak,p.shots.length)
 return m
}
// The wind-up belongs to the travelling wave, not to the driver.
 // A very close defender still gets a beat before the brush arrives.
function windup(m){
 switch(m.mode){
  case 'fan':case 'dragon':case 'bead':case 'leaf':case 'knot':case 'ball':case 'arc':case 'type':return .218
  case 'back':case 'slice':return .183
  case 'bow':case 'spool':case 'silk':return .199
  case 'surge':return .258
  case 'lance':return .233
  case 'ring':return m.id===50?0:.156
  default:return 0
 }
}
const place=(r,a,metres)=>a.s+metres/scale(r,a)
const dual=[-1,1]
export function spread(r,a,power=1,side=0,order=0){
 if(!r.duel)return
 const id=a.id
 const fixed=id===62&&a.skill&&a.focus?.locked
 const chosen=fixed?r.actors[a.focus.marked]:id===75&&order===1?acquire(r,a,-42):twoWays(r,a)
 announce(r,a,chosen)
 if(id>=64)return formation(r,a,chosen,power,side,order,add)
 const trail=(width,length,life,x=a.x,i=0,metres=-3.94)=>add(r,a,{mode:'trail',s:place(r,a,metres),x,v:0,wait:.086,
   w:width,len:length,h:.61,life,power,side,i,hand:Math.sign(x-a.x)})
 const peal=(reach,life,base=a.v,push=1)=>add(r,a,{mode:'ring',s:a.s,v:base,life,reach,power:power*push,h:1.21,side})
 const fan=(width,reach,life=.91)=>add(r,a,{mode:'fan',w:width,reach,life,power,side,v:a.v+reach/life})
 switch(id){
  case 0:
   for(let sign of dual)add(r,a,{mode:'dragon',side:sign,life:1.865,w:.957,v:a.v+56.18})
   break
  case 1:trail(1.34,3.1,4.38,a.x+side*.795,order);break
  case 2:peal(8.53,.508);break
  case 3:case 13:case 32:case 36:{
   const reach=id===36?9.36:id===32?7.86*power:id===3?7.53:6.517
   for(let direction of dual){
    if(id===36&&direction!==side)continue
    add(r,a,{mode:'slice',x:a.x,s:a.s,w:1.42,len:id===13?4.62:5.86,reach,side:direction,v:a.v+(id===13?6.33:0),life:.487,power})
   }
   break
  }
  case 4:trail(1.67,4.6,5.17,a.x,order);break
  case 6:
   for(let n of dual)add(r,a,{mode:'leaf',side:n,w:.896,power,life:1.382,v:a.v+71})
   break
  case 9:fan(4.036+power*.839,59,1.123);break
  case 12:fan(order===7?8.19:2.318,order===7?72:53,1.032);break
  case 15:{
   const target=chosen
   const k=scale(r,a),s=target?gap(r,a,target)*k:31
   let x=target?a.lockX:a.x
   // Predict once, then leave a fixed mark on the asphalt for a sidestep.
   let d=s+Math.max(0,target?.v??a.v)*markAhead
   add(r,a,{mode:'fall',w:starHalfWidth,len:7.18,h:1.64,s:place(r,a,d),x,v:0,life:landAt+.522,wait:landAt,power})
   break
  }
  case 16:trail(2.769,3.71,4.658,a.x,order);break
  case 19:fan(lionWave.width,lionWave.reach,lionWave.duration);break
  case 21:
   for(let sign of dual)trail(1.028,4.38,3.257,a.x+sign*2.184,order)
   break
  case 27:{
   const target=chosen
   const reach=target?gap(r,a,target)*scale(r,a):28
   const d=clamp(reach,6,84)
   let aim=target?a.lockX:a.x
   for(let sign of dual)add(r,a,{mode:'tiger',life:1.37,wait:.247,s:place(r,a,d),w:1.027,len:5.33,
    v:Math.max(0,target?.v??a.v),origin:aim,x:aim+5.92*sign,side:sign})
   break
  }
  case 29:case 40:
   add(r,a,{mode:'back',s:place(r,a,-3.16),v:id===40?Math.min(18,a.v*.29):-15.08,
    w:(id===40?4.6:4.934)*power,life:id===40?2.254:1.969,side,power,h:.947})
   break
  case 30:peal(14.59*power,.798);break
  case 31:case 52:{
   const target=chosen
   add(r,a,{mode:id===31?'knot':'bead',target,x:a.x,w:id===31?1.17:.83,life:2.06,v:Math.max(108,a.v+63.48),power,side,i:order})
   break
  }
  case 35:fan(4.57*power,41*power,.789);break
  case 38:peal(24.13,1.086);break
  case 43:{
   let q=r.map.sample(a.s,0,0,{},a.route)
   const span=clamp(Math.min(q.left,q.rightEdge)-1.52,2.4,6.54)
   add(r,a,{mode:'ball',reach:span,side:side||1,w:1.219,v:a.v+22.1,life:3.416,h:1.181})
   break
  }
  case 44:fan(5.17*power,75*power,1.18);break
  case 48:{
   if(!order&&enclose(r,a,a.focus,add,chosen))break
   const q=r.map.sample(a.s,0,0,{},a.route)
   let x=side*Math.min(3.61,(side>0?q.rightEdge:q.left)*.427)
   trail(2.021,3.03,7.52,x,order)
   break
  }
  case 50:peal(10.346*power,.483,0);trail(2.56*power,4.44,2.781,a.x,0,-.1);break
  case 51:add(r,a,{mode:'type',w:1.284,x:a.x,aim:side*2.817,v:a.v+65.28,life:1.75,i:order,power,side});break
  case 53:add(r,a,{mode:'arc',side,reach:6.34*power,w:2.201*power,v:a.v+59.18,life:1.085,power});break
  case 56:
   if(!order&&a.focus&&foxGate(r,a,a.focus,add,chosen))break
   trail(1.542,3.724,5.614,a.x,order)
   break
  case 62:{
   // Three real lanes with daylight in between. Each single stroke
   // carries several visible blades. The second and third sets close in.
   let t=chosen
   if(order===2&&swordRain(r,a,t,power,add))break
   const aim=a.skill&&a.focus?.locked?a.focus.lineX:(t?a.lockX:a.x)
   const span=[4.982,4.482,4.013][order]
   for(let sign=-1;sign<=1;sign++){
    const x=a.x+sign*3.1
    add(r,a,{mode:'sword',side:sign,x,aim:aim+sign*span,i:order,w:.683,
     h:1.351,power,life:1.63,v:Math.max(96,a.v+72.19),s:place(r,a,1.26)})
   }
   break
  }
 }
}


// Used by both the six roadside charms and car powers. A deflection
// never consumes two wards, even if two attacks arrive on the same tick.
export function ward(r,a,kind,missile){
 const shield=cover(a)
 if(shield==='immune')return 1
 if(catchStroke(r,a,missile))return 1
 const b=a.skill>0&&a.focus,id=a.id
 let bell=false,word='',ink=0
 if(shield==='guard'){
  if(a.block>0||id===2)ink=9
  if(b&&id===2&&!b.retort){b.retort=true;spread(r,a,1.04);word='兽面回震'}
  if(b&&id===14){
   if(b.count<2){b.count++;ink=9;burst(a,1.27,1.68)}
   mend(a,.191);word='璧合'
  }
 }else if(shield==='thunder'){
  groundThunder(r,a,b,true);word='化雷'
 }else if(shield==='veil'){
  word='遁影'
 }else if(shield==='peacock'){
  b.count--;b.charge=b.count*.5;ink=13;word='落翎'
 }else if(shield==='pine'){
  b.count--;b.charge=b.count/3;ink=5;word='蟠根'
 }else if(shield==='bridge'){
  b.count=0;b.fired=true;b.since=b.age;ink=16;word='落拱'
  a.shield=Math.max(a.shield,1.48);mend(a,.227)
 }else if(shield==='mortise'){
  b.count--;ink=8;word='退榫'
 }else if(shield==='mirror'){
  b.fired=true;b.coating=0;b.count=1;b.mirrorAt=b.age;word='还光'
  const e=missile?.from
  if(e&&!missile.returning&&e.route===a.route&&!absent(e)&&!e.veil&&!screened(r,e)&&Math.abs(gap(r,a,e)*scale(r,a))<=113){
   reply(r,a,e,0)
   owner(r,a).stats.returns++
  }
 }else if(shield==='lotus'){
  b.petals--;b.petalfall=b.age;ink=5;word='莲护'
  lotusSeed(r,a,missile)
 }else if(shield==='fan'){
  b.charge=clamp(b.charge+.42);word='借风'
 }else if(shield==='rain'){
  b.unfurled=true;b.rainAt=b.age;ink=7;word='听雨'
 }else if(shield==='yin'){
  b.count=1;b.charge=1;word='纳阴'
 }else if(shield==='layer'){
  b.count--;ink=id===57?11:5;word=id===25?'承托':id===41?'丰收':'玄甲'
 }else if(shield==='shelter'){
  a.shielded=0;word='护持';ink=6
 }else if(shield==='bell'){
  bell=true;a.ward=0;ink=17;burst(a,.981,1.19)
 }else if(kind==='spell'&&r.map.id===1&&takesShadow(r,a,missile)){
  const b=a.roadArt.lamp
  if(b.source===missile.n){
   r.duel.blocked++;owner(r,a).stats.wards++
   mark(r,a,'guard',.483,a.id,b.side)
  }
  return 1
 }else{
  // Receiving a real, unblocked blow hastens a single upcoming cup.
  // Only perform it next tick, after the incoming effect has resolved.
  if(b&&id===89&&!b.fired&&b.count<3)b.next=Math.min(b.next,b.age+.089)
  return 0
 }
 if(ink)gain(a,ink)
 if(word&&b){b.msg=word;b.glow=.555}
 a.guardBeat=.691
 if(r.duel){
  r.duel.blocked++
  owner(r,a).stats.wards++
  const k=Math.sign((missile?.x??a.x)-a.x||missile?.side||missile?.dir||a.x||1)
  const native=b&&(
   shield==='guard'?id===2||id===14||b.guardUntil>b.age:
   shield==='shelter'?id===54&&b.hangUntil>b.age:
   shield!=='bell'&&shield!=='veil')
  if(native)parting(r,a,k,shield)
  else mark(r,a,'guard',.562,id,k)
  if(!a.bot&&kind==='spell')signal(r,'deflect',word||'格挡',a.id)
 }
 return bell?2:1
}
function strike(r,m,a,dx){
 a.omen=0
 const blocks=r.duel.blocked
 if(ward(r,a,'spell',m)){
  if(r.duel.blocked>blocks)r.duel.audit?.('blocked',m,a)
  if(!m.from.bot&&r.duel.blocked>blocks){
   r.events.push({type:'repelled',val:m.id,side:Math.sign(a.x-m.from.x||1),target:a.slot})
   mark(r,a,'turned',.414,m.id,m.side||which(a,m))
  }
  return
 }
 const u=owner(r,a),car=m.from,i=m.id
 // Neither a burst of five blades nor a pile of charms grants a stun lock.
 a.guardBeat=1.197
 const resistance=cushion(r,a,-which(a,m),'spell')
 const repeat=afterFirst(m,a)
 const power=clamp(m.power,.47,1.37)*(a.brace>0?.608:1)*resistance*repeat
 let side=which(a,m),push=0,slow=.069,cut=.18,debit=0
 if(m.returning){push=3.92;slow=.085;cut=.141}
 else switch(i){
  case 0:
   a.leash=.783;slow=.082;push=4.27
   // The paired waves can pass through a whole group. Only the first
   // unguarded car returns a crest, once per cast, never on a parry.
   if(m.cast>0&&!absent(car)&&car.lastTide!==m.cast&&owner(r,car).stats.casts===m.cast){
    car.lastTide=m.cast
    gain(car,9)
    burst(car,.898,.881)
    mark(r,car,'undertow',.774,0,side)
    if(!car.bot)r.events.push({type:'waterReturn',side})
   }
   break
  case 1:a.leash=.945;slow=.031;cut=.116;break
  case 2:case 3:case 13:case 32:
   push=(i===13?6.39:7.23);slow=.042;cut=i===32?.268:.186;side=m.side||side;break
  case 4:case 40:case 53:case 56:
   a.hinderGrip=1.536*power;push=2.34;slow=.046;cut=.128
   if(i===40)a.smokeTime=.957
   if(i===56){a.leash=.474;attachFox(r,m,a)}
   break
  case 6:slow=.082;push=3.75;cut=.214;break
  case 9:push=6.91;slow=.047;break
  case 12:cut=.159*power;slow=.085;break
  case 15:slow=.121;cut=.284;a.burst=0;break
  case 16:case 31:a.leash=i===16?.904:1.391;slow=.044;cut=.146;break
  case 19:{
   let k=1-.64*clamp(m.age/m.life)
   push=8.58*k;slow=.119*k;cut=.227*k
   if(!absent(car)){gain(car,4);m.i++;burst(car,1.193+Math.min(m.i,3)*.283,1.48)}
   break
  }
  case 21:push=3.06;slow=.056;cut=.149;a.leash=.589;break
  case 27:slow=.132;cut=.292;a.burst=0;break
  case 29:a.hinderGrip=1.17*power;a.leash=.849;slow=.071;break
  case 30:a.leash=.881;slow=.043;cut=.112;break
  case 35:push=5.17;slow=.069;cut=.171;break
  case 36:side=m.side;a.burst=0;push=6.81;slow=.038;break
  case 38:a.blindBoost=1.15;stopBoost(a);slow=.08;break
  case 43:side=tossDirection(m.age)*m.side;push=7.86;slow=.048;break
  case 44:push=6.32;slow=.099;cut=.211;break
  case 48:slow=.124;cut=.126;break
  case 50:push=5.77;slow=.09;cut=.237;break
  case 51:slow=.117;cut=.239;break
  case 52:{
   debit=Math.min(12,a.nitro);gain(a,-debit);gain(car,debit);slow=.037;cut=.118
   if(debit>0&&car.focus){
    car.focus.closeBooks=car.focus.age+.483
    car.focus.entrySide=side;car.focus.receipts=debit
   }
   break
  }
  case 62:slow=.112;cut=.284;push=3.126;a.burst=0;break
  case 64:
   slow=m.i?.124:.077;cut=m.i?.247:.136;push=2.469
   if(m.i)a.burst=0
   break
  case 68:
   slow=m.i===3?.093:.049;cut=m.i===3?.189:.107
   if(m.i===3){push=5.47;a.burst=0}else a.leash=.396
   // 琴音的回响每次起奏最多回来一次，多车同时中弦也不叠加。
   if(m.cast>0&&!absent(car)&&car.lastChord!==m.cast&&owner(r,car).stats.casts===m.cast){
    car.lastChord=m.cast
    gain(car,6);burst(car,1.163,1.253)
    mark(r,car,'echo',.68,68,side)
   }
   break
  case 72:slow=.048;cut=.139;a.leash=1.093;a.hinderGrip=.789;break
  case 74:
   slow=m.back?.098:.066;push=m.back?6.21:4.19;cut=.163
   side=m.back?-side:side
   break
  case 75:slow=m.i?.099:.064;push=m.i?7.63:3.113;cut=m.i?.238:.156
   if(m.i)a.burst=0
   break
  case 78:slow=.096;cut=.161;shade(r,m,a,side,power);break
  case 80:slow=.044;cut=.129;a.leash=.556;tether(r,car,a);break
  case 82:
   slow=.056;push=6.633;side=m.side;cut=.164;a.hinderGrip=.657
   break
  case 85:
   push=m.i?5.127:3.092;slow=m.i?.126:.113;cut=.21
   a.hinderGrip=m.i?.413:.267
   earnThunder(r,m,a)
   break
  case 86:
   push=m.i?4.118:4.862;slow=m.i?.081:.099;cut=.147
   secondKick(r,m,a,add)
   break
  case 88:
   side=-side;push=4.397;slow=.086;a.leash=.893;cut=.133
   break
  case 90:{
   if(!a.lines)a.lines=[]
   const twice=m.i&&m.cast>0&&a.lines[car.slot]===m.cast
   a.lines[car.slot]=m.i?0:m.cast
   slow=twice?.083:.054;push=1.733;cut=.119
   if(twice){
    a.blindBoost=1.211;stopBoost(a)
    a.burst=a.burstMode=0;a.burstQueue=null
   }else a.hinderGrip=.395
   break
  }
  case 94:{
   if(!a.flocks)a.flocks=[]
   const echo=m.cast>0&&a.flocks[car.slot]===m.cast
   a.flocks[car.slot]=m.cast
   slow=echo?.032:m.i===2?.095:.076
   push=echo?1.419:4.946;cut=echo?.059:.166
   break
  }
  case 95:slow=.119;push=4.917;cut=.202;a.leash=.376;break
 }
 if(repeat<1){
  a.leash*=Math.sqrt(repeat)
  a.hinderGrip*=Math.sqrt(repeat)
  a.smokeTime*=repeat
 }
 if(resistance<1){
  a.hinderGrip*=resistance;a.leash*=resistance;a.smokeTime*=resistance;a.blindBoost*=resistance
 }
 const v0=a.v,force=recoil(a,m,side,power,slow,push)
 r.duel.audit?.('tag',m,a,(v0-a.v)*3.6,force)
 a.brushHit=.371
 r.duel.hits++
 const hitter=owner(r,car)
 hitter.stats.landedSpells++
 if(!car.scatter)impression(car,m.returning?4:1,Math.sign(a.x-car.x||side))
 if(!a.air)impression(a,-1,-side)
 if(!car.bot)r.events.push({type:'landedSpell',text:CARS[i].brush,val:i,side:Math.sign(a.x-car.x||side),force,
  target:a.slot,range:gap(r,car,a)*m.k,mode:m.mode,debit})
 if(!a.bot)r.events.push({type:'tagged',text:CARS[i].brush,val:i,side,force,mode:m.mode,debit})
 const blot=mark(r,a,'blot',.775,i,side)
 blot.source=car.slot;blot.mode=m.mode;blot.force=force
 blot.debit=debit;blot.dx=clamp(-dx,-1,1);blot.variant=m.i;blot.back=m.back
 if(i===90)blot.sealed=!!m.i&&a.blindBoost>=1.2
 const drop=splash(r,'impact',a,i,-side,clamp(power*(.48+cut*2.39),.563,1.45),.864+a.h,-1.814,-side*.531)
 drop.source=car.slot;drop.force=force;drop.mode=m.mode
 if(!car.bot)r.duel.contact=r.t
 if(!a.bot)r.duel.stung=r.t
 bruise(u,a,cut*power,'spell')
}
function advance(r,m,dt){
 let v=m.mode
 if(m.wind>0){
  let delta=Math.min(dt,m.wind)
  m.wind-=delta
  if(m.v)m.s+=m.from.v*delta/m.k
  if(!supported(r,m))return false
  dt-=delta
 }
 m.age+=dt
 if(!m.v&&r.works.huskWaves&&fanPasses(r,m,dt))return false
 if(!m.v&&m.wait)fallNote(r,m,m.age-dt)
 if(m.age>=m.life||v==='shadow'&&m.age>m.wait+.913)return false
 if(v==='spool'&&!m.wind&&!wheel(r,m,dt))return false
 let t=m.age,z=t/m.life
 if(m.v){
  m.s+=dt*m.v/m.k
  if(!supported(r,m))return false
  m.distance+=dt*m.v
 }
 let rad=0
 if(v==='ring')rad=m.reach*(1-(1-z)**1.53)
 else if(v==='fan')m.len=2.54
 else if(v==='bead'||v==='knot'){
  const b=m.target
  if(!b||absent(b)||b.route!==m.route||b.veil>0||screened(r,b)||gap(r,m,b)*m.k<Math.max(12,(m.v-b.v)*.316))m.target=null
  else m.x+=clamp(b.x-m.x,-12.87*dt,12.87*dt)
 }else m.x=abscissa(m,t)
 if(v==='flock'||v==='kick'||v==='tiger'||v==='ball'||v==='sword'||v==='reply'||m.leadAt||v==='surge'||v==='shadow'||v==='spool'||v==='lance'||v==='bow'||v==='silk'){
  let q=r.map.sample(m.s,0,0,m.deck||(m.deck={}),m.route)
  if((v==='sword'||v==='surge')&&(m.x<.157-q.left||m.x>q.rightEdge-.157))return false
  if(v==='shadow'){
   m.minX=.511-q.left;m.maxX=q.rightEdge-.511
  }
  const edge=v==='sword'||v==='surge'?.143:v==='shadow'?.511:1.074
  m.x=clamp(m.x,-q.left+edge,q.rightEdge-edge)
 }
 m.radius=rad
 let width=footprint(m,t)
 m.width=width
 return true
}
function hitTest(r,m){
 const {mode:v,age:t,width,radius:rad}=m
 for(let j=0;j<r.actors.length;j++){
  const a=r.actors[j]
  if(a===m.from||m.route!==a.route||absent(a)||m.mask&(1<<j))continue
  const dz=gap(r,m,a)*m.k,dx=a.x-m.x
  if(Math.abs(dz)>Math.max(v==='fall'?114:80,rad))continue
  if(v==='board'){
   awardSpace(r,m,a,dz)
   if(m.mask&(1<<j))continue
  }
  let hw=width+CARS[a.id].width*.869
  let hit=v==='ring'?dx*dx+dz*dz<=(rad+1.238)**2:Math.abs(dz)<=m.len&&Math.abs(dx)<=hw
  if(!hit||t<m.wait||m.wind>0){
   warn(r,m,a,dz,dx,hw)
   if(!m.wind&&v!=='ring'&&v!=='board'&&t>=m.wait)skim(r,m,a,dz,dx,hw)
   continue
  }
  if(a.h>m.h||a.spanFlight)continue
  m.mask|=1<<j
  strike(r,m,a,dx)
  if(v==='bow'&&--m.remaining<=0)return false
  if(v==='foxGate'||v==='kick'||v==='lance'||v==='silk'||v==='sugar'||v==='knot'||v==='bead'||v==='reply'||v==='trail'&&m.id!==50)return false
 }
 return true
}
export function sweep(r,dt){
 const p=r.duel
 if(!p)return
 p.tick++
 passCurrent(r,dt)
 moveSun(r,dt)
 resolveFox(r,dt)
 ageInk(r,dt);evaporate(p,dt)
 for(let i=p.marks.length-1;i>=0;i--){
  const q=p.marks[i]
  if(q.debit>0&&!r.actors[q.source].scatter&&q.owner.route===r.actors[q.source].route){
   const origin=r.actors[q.source]
   // Resolve on the same simulation tick as the bead arriving at its
   // rod. A paused race cannot generate a disconnected audio receipt.
   for(let j=0;j<3&&q.debit>4*j;j++){
    const at=.483+j*.065
    if(q.age<at&&q.age+dt>=at){
     if(!origin.posted)origin.posted=[0,0,0]
     origin.posted[j]=.327
     if(!origin.bot)p.channel.push({type:'beadSeat',val:j,side:q.side})
    }
   }
  }
  if((q.age+=dt)>=q.life)p.marks.splice(i,1)
 }
 // Move the whole volley before resolving intersections. A response
 // generated on impact starts moving on the following tick.
 const n=p.shots.length
 let pos=false,neg=false
 for(let i=0;i<n;i++){
  const m=p.shots[i]
  if(!advance(r,m,dt)){m.spent=true;continue}
  if(m.wind)continue
  if(!m.from.bot&&!m.sounded&&m.mode!=='foxGate'&&m.mode!=='board'&&m.mode!=='swordRain'&&m.mode!=='trail'&&m.mode!=='sugar'&&m.mode!=='chord'&&m.mode!=='shadow'&&m.age>0&&
     (m.id<84||m.v||m.age>=m.wait-.136)){
   m.sounded=true
   if(r.t-(p.threw??-1)>.104){
    p.threw=r.t
    p.channel.push({type:'flyingBrush',val:m.id,side:m.side,mode:m.mode,order:m.i})
   }
  }
  trace(m)
  if(m.edge===1)pos=true
  if(m.edge===-1)neg=true
 }
 tendGarden(r,dt)
 if(pos&&neg)intersect(r,p)
 for(let i=n-1;i>=0;i--){
  let m=p.shots[i]
  if(m.spent||!hitTest(r,m)){release(p,m);p.shots.splice(i,1)}
 }
}
