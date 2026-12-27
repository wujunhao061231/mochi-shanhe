import {mountainPlans} from './journeys/mountainPlans.js'
// Rule sets operate on the common progress coordinate. Gates that cut across
// a fork always have a second instance on the alternate path.
import {turns} from './paths/routes.js'
import {pouchOn} from './pickup/catalog.js'
import {nearCut} from './crossings.js'
import {clamp,smooth,mod,CN} from './data.js'
import {signal,eventGain,burst} from './moves.js'

import {journeys} from './journeys/atlas.js'
export const verses=['千峰染翠一棹穿云','汴水浮灯虹桥听鼓','沙鸣古道月照飞天','霜凝古垒雪落雄关','雨疏竹影帆入烟洲','松迎晓日枫映流霞','剑门叠翠栈入青云','暮染群峰天门悬月','刺桐花暖碧海归帆','千重水镜稻浪连云']
verses.push(...journeys.map(j=>j.poem))
export const titleVerse=i=>verses[i].slice(0,4)+'　'+verses[i].slice(4)
export const single=mode=>mode>=3
export const grid=mode=>mode===0||mode===3
// Times prior to each rerouting stay visible as earlier editions. Only
// a trail generated on the current centre lines can drive the ghost.
const alignment={3:'xuewan',4:'fuyang',5:'danxia',6:'shuling',7:'huiyan',9:'pantian'}
function bracket(p,old,hall=false,archive=false){
 const key=[p.mode,p.track,single(p.mode)?1:p.laps,p.assist]
 if(!old)key.push(hall?'v3':'v4')
 const surface=(hall?['q3','bm','sa','yan']:['q3','bm','sa',old?'':'yan2'])[p.track]
 if(!old&&!hall&&!archive&&alignment[p.track])key.push(alignment[p.track])
 else if(surface)key.push(surface)
 if(p.mode===1)key.push('b2')
 if(p.mode===3)key.push(p.difficulty)
 if(pouchOn(p))key.push('v',p.mode===0?p.difficulty:0)
 else if(p.mode===0&&!old)key.push('plain',p.difficulty)
 return key.join('.')
}
// Old runs are read-only reference times. Never use them as a target
// ghost or compare their split times with the new transmission.
// Before instant discharge there were three opponent levels and an
// analog boost. Preserve the times, but do not replay a different lap.
export const threeGradeKey=p=>bracket(p,false,false,p.track!==4)
export const bendKey=p=>bracket(p,false)+(grid(p.mode)?'.five':'.press')
export const scrollKey=p=>bendKey(p)+'.z1'
export const challengeKey=p=>p.variant==='feibai'?'feibai.v1.'+p.assist:(p.track<3||mountainPlans[p.track])?bendKey(p)+'.s2':turns[p.track]?.length?bendKey(p)+'.p1':scrollKey(p)
export const earlierKey=p=>bracket(p,false,false,true)
export const formerKey=p=>bracket(p,true)
export const hallKey=p=>bracket(p,false,true)
export function makeCuts(t){
 let cuts=[]
 for(let i=1;i<=4;i++){
  const mid=i/5*t.L
  let s=Math.round(mid),merit=Infinity
  for(let j=Math.round(mid-282);j<mid+282;j+=4){
   let penalty=Math.abs(j-mid)+Math.abs(t.sample(j).curve)*3200
   if(t.forks.some(f=>j>f.s-120&&j<f.e+113))penalty+=414
   if(t.forks.some(f=>Math.min(Math.abs(f.s-j),Math.abs(f.e-j))<125))penalty+=555
   if(nearCut(t,j,0,86,171))penalty+=1606
   if(t.jumps.some(a=>j>a.s-60&&j<a.s+113))penalty+=325
   if(t.items.some(a=>Math.abs(j-a.s)<24))penalty+=65
   if(Math.abs(j-Math.round(j/t.L*4)*t.L/4)<86)penalty+=320
   if(penalty<merit){merit=penalty;s=j}
  }
  cuts.push(s)
 }
 cuts.push(t.L)
 return cuts
}
export function makeScroll(t){
 // Three brush letters are on a specific byway, the rest use the main line.
 // Prefer clear sight lines away from landings and from the two junctions.
 const mandatory=[[0,2,3],[0,1,3],[0,1,3],[0,3,5],[0,1,3],[0,2,4],[1,3,4],[0,2,3],[1,2,4],[0,2,4],...journeys.map(j=>j.letters)][t.id]
 const result=[]
 function quality(s,i,f){
  if(nearCut(t,s,i,39,143))return 2400
  const x=s/t.L
  let penalty=Math.abs(t.sample(s,0,0,{},i).curve)*3700
  if(!i&&t.forks.some(z=>s>=z.s-121&&s<=z.e+127))penalty+=110
  if(t.jumps.some(z=>i===(z.route||0)&&s>=z.s-100&&s<=z.s+156))penalty+=210
  if(t.items.some(z=>i===(z.route||0)&&Math.abs(s-z.s)<(z.kind==='seal'?75:39)/(f?.scale||1)))penalty+=100
  if(result.some(z=>Math.abs(z.s-s)<415))penalty+=148
  if(Math.abs(x-Math.round(x*4)/4)*t.L<76)penalty+=115
  return penalty
 }
 for(let n of mandatory){
  const f=t.forks[n]
  let best=Infinity,chosen=f.s+f.ds*.55
  for(let u=.325;u<.779;u+=.022){
   let s=f.s+f.ds*u
   let cost=quality(s,f.id,f)+Math.abs(u-.59)*100
   if(cost<best){best=cost;chosen=s}
  }
  result.push({route:f.id,s:Math.round(chosen),x:0,f})
 }
 for(let n=0;n<5;n++){
  let best=Infinity,chosen
  for(let s=357;s<t.L-178;s+=11){
   let f=t.forks.find(f=>s>=f.s-143&&s<=f.e+130)
   if(f&&mandatory.includes(f.id-1)&&s>=f.s-145&&s<=f.e+45)continue
   if(f&&Math.min(Math.abs(f.s-s),Math.abs(f.e-s))<123)continue
   let dist=Math.min(s*1.386,(t.L-s)*1.67,...result.map(z=>Math.abs(z.s-s)))
   let weight=quality(s,0)-dist
   if(weight<best){best=weight;chosen=s}
  }
  let f=t.forks.find(f=>chosen>f.s&&chosen<f.e)
  result.push({route:0,s:chosen,f})
 }
 let j=0
 return result.sort((a,b)=>a.s-b.s).map((c,i)=>({
  ...c,i,word:verses[t.id][i],x:c.route?0:[-4.1,3.8,-3.3,4.2,-4][(j++ + t.id)%5],state:0
 }))
}
export function makeDriftCourse(t){
 // Sample turn radius over a band to ignore tiny wiggles at control knots.
 let candidates=[]
 for(let z of [null,...t.forks]){
  let route=z?.id||0
  for(let s=z?z.s+140:240;s<(z?z.e-80:t.L-169);s+=11){
   if(nearCut(t,s,route,55,144))continue
   if(t.jumps.some(j=>(j.route||0)===route&&s>j.s-24&&s<j.s+125))continue
   if(!z&&t.forks.some(f=>Math.min(Math.abs(s-f.s),Math.abs(s-f.e))<114))continue
   let p=t.sample(s,0,0,{},route)
   let bend=.45*p.curve+.275*(t.sample(s-35,0,0,{},route).curve+t.sample(s+35,0,0,{},route).curve)
   if(Math.abs(bend)<.00275)continue
   candidates.push({s,route,x:clamp(p.width*.425,1.7,4)*Math.sign(bend),bend})
  }
 }
 candidates.sort((a,b)=>Math.abs(b.bend)-Math.abs(a.bend))
 let gates=[]
 for(let q of candidates){
  if(gates.some(g=>g.route===q.route&&Math.abs(g.s-q.s)<365))continue
  if(!q.route&&gates.filter(g=>!g.route).length>=Math.round(t.L/562))continue
  gates.push(q)
 }
 return gates.sort((a,b)=>a.s-b.s)
}
export function challenges(r){
 const {map:t,p,me}=r,mode=p.mode
 if(mode===3)r.knock={gates:makeCuts(t),round:0,log:[],active:6}
 if(mode===4)r.brush={gates:makeDriftCourse(t),remaining:Math.ceil(t.metres/53.34)+12,score:0,combo:0,peak:0,pending:0,bank:0,streak:0,sign:0,hits:0,ink:0,work:0,counter:0,angle:0,last:-1e4,targets:[1.28,2.95,5.58].map(x=>Math.round(x*t.metres/500)*500)}
 if(mode===5)r.scroll={letters:makeScroll(t),next:0,count:0,restored:false,missed:[],wasDown:false}
}
export function ranking(r){
 const a=r.me
 let place=1
 for(let b of r.actors.slice(1)){
  if(b.out)continue
  if(b.done&&(!a.done||b.done<a.done)||!b.done&&b.s>a.s)place++
 }
 return place
}
export function knockOut(r){
 const k=r.knock,me=r.me
 let target=k.gates[k.round]
 if(!target)return
 const order=r.actors.filter(a=>!a.out).sort((a,b)=>{
  if(a.done&&b.done)return a.done-b.done
  return b.s-a.s
 })
 // A driver is safe as soon as they cross. Remove the last as soon as
 // everyone else has crossed, even when the last car stops on the road.
 if(order[order.length-2].s<target)return
 let lost=order.at(-1)
 lost.out=true
 k.round++;k.active--
 k.log.push({who:lost.id,t:r.t,round:k.round})
 if(lost===me){
  r.place=k.active+1;r.phase='finish';r.fail='out'
 }else if(k.active===1){
  r.place=1;r.phase='finish'
 }else{
  signal(r,'survive','第'+CN[k.round-1]+'关 · 晋级',k.active)
 }
}
export function collect(r,input,before){
 let a=r.me,k=r.scroll,c=k.letters[k.next]
 if(c&&c.s>=before&&a.s>=c.s){
  if(c.route===a.route&&Math.abs(a.x-c.x)<(c.route?3.165:3.085)){
   c.state=1;k.count++
   eventGain(r,'letter',c.word,15)
  }else{
   k.missed.push(c.i);c.state=-1
   signal(r,'miss','错过「'+c.word+'」')
  }
  k.next++
 }
 if(input.mend&&!k.wasDown&&k.missed.length&&!k.restored){
  if(a.nitro>=60){
   a.nitro-=60;k.restored=true;k.count++
   let q=k.letters[k.missed.shift()]
   q.state=2;signal(r,'mend',q.word)
  }else signal(r,'reserve','补笔需要 60% 氮气')
 }
 k.wasDown=!!input.mend
}
export function judge(r,before,dt){
 const a=r.me,k=r.brush,t=r.map
 k.remaining=Math.max(0,k.remaining-dt)
 k.streak=Math.max(0,k.streak-dt)
 if(!k.streak)k.combo=0
 let slide=Math.abs(a.slipAngle),inSlide=!!(a.driftTime>.095&&slide>.082&&a.v>=13&&!a.wall&&!a.air)
 let bend=t.sample(a.s,0,0,{},a.route).curve
 // 踩着刹车反打时，旧侧结束和新侧起漂之间仍算连续换向。
 const switching=a.freeDrive&&a.driftPhase==='Exit'&&a.counterExit
 if(a.wall||a.brake&&a.driftTime===0&&!switching){
  if(k.pending>41)signal(r,'spill','断笔')
  k.pending=0;k.apex=false;k.combo=0;k.streak=0;k.ink=0;k.angle=k.work=k.counter=0
 }else if(inSlide){
  let speed=clamp(a.v/66,.43,1.38)
  let factor=smooth(Math.abs(bend),.0011,.0087)
  let aligns=a.slideDir*bend>0
  // Score the arc the tyres actually draw. Tapping on a straight leaves a
  // mark but won't extend a chain or multiply several short releases.
  const depth=smooth(Math.abs(a.steer),.073,.43)
  const counter=a.counterTime>.048?1:0
  k.work+=dt*depth
  k.angle+=a.v*dt*Math.abs(bend)*(aligns?1:.2)
  k.counter+=counter*dt
  k.ink+=dt
  let inner=clamp(.5+a.x*Math.sign(bend)/9)
  let timing=smooth(k.ink,.097,.415)*(1-.89*smooth(k.ink,2.31,3.76))
  let path=.047+factor*(aligns?.84+.31*inner:.151)
  let flow=path*(.207+smooth(slide,.107,.602))*(.665+depth*.533+counter*.465)
  k.pending+=a.v*dt*flow*speed*13.42*timing
  if(k.angle>.128&&k.ink>.31)k.streak=2.25
 }
 for(let g of k.gates){
  if(before>g.s||a.s<g.s||g.hit||a.route!==g.route)continue
  if(inSlide&&a.slideDir*g.bend>0&&Math.abs(a.x-g.x)<(g.route?3.8:4.74)){
   k.hits++;g.hit=true;k.pending+=725;k.remaining+=2.5;k.apex=true
   signal(r,'apex','弯心 +2.5 秒',k.hits)
  }
 }
 const exiting=r.phase==='finish'
 if((!a.driftTime||exiting)&&k.ink>0){
  if(k.apex||k.ink>.309&&k.pending>=25){
   const drawn=k.angle>.145&&k.ink>.336&&(k.work>.07||k.apex)
   const fresh=a.s-k.last>136||k.sign!==Math.sign(a.slipAngle)||k.counter>.099
   if(drawn&&fresh){k.combo=Math.min(5,k.combo+1);k.sign=Math.sign(a.slipAngle);k.last=a.s}
   k.peak=Math.max(k.peak,k.combo)
   k.bank=Math.round(k.pending*(1+.25*Math.max(0,k.combo-1)));k.score+=k.bank
   if(drawn)k.streak=2.25
   signal(r,'bank','收笔 +'+k.bank,Math.max(1,k.combo))
  }
  k.pending=0;k.ink=0;k.work=k.angle=k.counter=0;k.apex=false
 }
 if(k.remaining<=0&&!exiting){r.fail='timeout';r.phase='finish'}
 if(exiting)k.stars=k.targets.filter(g=>g<=k.score).length
}
export function recordResult(r,store){
 const k=r.timeKey,old=store.best[k],time=r.me.done||r.t
 if(r.fail){r.isBest=false;return}
 let better,record={time,car:r.me.id}
 if(r.scroll){
  const c=r.scroll.count,native=c-Number(r.scroll.restored)
  Object.assign(record,{count:c,native})
  better=!old||c>old.count||c===old.count&&(native>old.native||native===old.native&&time<old.time)
 }else if(r.brush){
  Object.assign(record,{score:r.brush.score,stars:r.brush.stars})
  better=!old||record.score>old.score||record.score===old.score&&time<old.time
 }else better=!old||time<old.time
 r.bestBefore=old?.time;r.previous=old;r.isBest=better
 if(better){
  store.best[k]=record
  if(r.p.mode===1){
   if(r.trail.length<8000)store.ghost[k]={id:r.me.id,trail:r.trail,time}
   else delete store.ghost[k]
  }
 }
}
