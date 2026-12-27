import {copperStorm,recall} from './currentInk.js'
import {gardenInk,lotusLift,fanTurn} from './gardenInk.js'
import {eclipse,waterTail,chimeRing} from './dialInk.js'
import {castSpirits} from './paperSpirits.js'
import {paintRoads} from './paintedRoad.js'
import {releaseInk} from './launchInk.js'
import {mod,clamp,smooth} from '../data.js'
import {secondary} from './arts.js'
import {Pen,ivory,gold,honey,cinnabar,sides} from './paper.js'
import {gesture,tailGesture,poseInk,shed} from './gestures.js'
import {carried} from './coda.js'
import {spill,exchange} from './impacts.js'
import {lines,winding,swallow} from './lines.js'
import {arsenal,volley} from './jian.js'
import {speaker} from './theatre.js'
import {contactInk,reflected} from './contactInk.js'
import {reckon} from './reckoning.js'
import {flowing} from './ravel.js'
import {mending} from './mending.js'
import {streamers} from './streamers.js'
import {affix,partingDust} from './wardDust.js'
import {mistFans} from '../world/silverWave.js'
import {borrowedWind} from '../world/mistSpan.js'
import {cloudFins} from '../world/craneLift.js'
import {riverFoam,sprayInk} from '../world/silverWave.js'
import {wayfind} from './wayfind.js'
import {attack} from './shots.js'
const {abs,PI,sin}=Math
const fastInk=new Set(['sword','lance','bow','type','flock','leaf','dragon','spool','kick','ball','reply','bead','fan','silk','arc','slice'])
// Scatter follows the visible unbinding of the car. Recovery pulls
// the same strands inward, with a narrower, cooler stroke on a guard.
function accent(p,a,t,scale,kind,dir=0){
 const power=t<.5?smooth(t,0,.17):1-smooth(t,.52,1)
 const [dark,deep,mid,light,rim]=p.w
 const split=kind==='scatter',repel=kind==='guard',mend=kind==='reform'
 const count=p.low?6:split?24:repel?12:8
 const pose=kind==='echo'?gesture(a,a.focus):null
 const ph=pose?.grain||0
 for(let i=0;i<count;i++){
  const k=i%2?-1:1,v=(t*.88+i*.1711+ph)%1,f=mend?1-v:v
  const d=1.32+(i%7)*.148
  const x=k*(.539+f*d*(split?1.58:1.181))+dir*.381
  const y=.18+sin(f*2.861)*(.44+(i%5)*.278)*(split?1.31:1)
  const z=-(1.64+.631*sin(i*6.17)+f*1.139)
  const size=(i%5===1?.115:.041)*(1-f*.736)*scale
  p.oval(x,y,z,size,size*2.236,i%3===0?dark:i%3===1?rim:ivory,power*sin(f*PI),-k*(.16+.843*f),f,split?0:2,5)
 }
 if(split||mend){
  const end=mend?1-t:sin(PI*t)
  const n=p.low?7:split?21:12
  for(let i=0;i<n;i++){
   const s=i%2?1:-1,u=.142+.84*(i%5)/4
   const x=s*(.341+1.117*end*u+.96*sin(i*3.147+2.7)),y=.21+end*(.43+1.471*(i%7)/7),z=-1.97+.95*sin(i*1.179)
   const w=(mend?.083:.168)*(.179+u)*power
   p.curve(.226*s*x,.247,z,x*.637,y-.187,z-.64,(mend?1.41:2.18)*x,y+.361*end,z+.66,w,i%4?mend?mid:deep:gold,.836,mend?7:0,0,.18,.096,7)
  }
 }
 const u=mend?1-t:t,rz=2.42+.71*u
 if(split||mend||repel){
  p.ring(0,.098,0,(1.156+u*.886)*scale,rz,.13*power,split?dark:mid,.882,PI/2,0,u*5,5.676,0,32,true)
  p.ring(0,.31+u*.33,0,(1.234+u*.784)*scale,rz,.039*power,split?light:gold,.833,PI/2,.082,-u*5,5.748,2,27,true)
 }
}
// A successful cast pulls a pair of breakers down the flanks. Keep an
// empty channel between them, particularly at eye level in the cockpit.
function returningWave(p,m){
 const [dark,deep,mid,light,rim]=p.w,t=m.age/m.life
 const a=smooth(t,0,.147)*(1-smooth(t,.659,1))
 const sweep=1-(1-t)**2,hue=sin(t*PI)
 for(let k of sides){
  const x=k*(1.138+.566*(1-sweep)),y=.318+.319*hue,z=4.71-sweep*7.059
  const ox=k*(2.056+.732*hue),oy=.216+.449*hue+.171*k*m.side
  p.curve(ox,.032,z+2.896,ox,oy+1.151*hue,z+.153,x,y,z,.369*hue,deep,.845*a,14,0,.01,.123,12)
  p.curve(ox,.101,z+2.413,ox,oy+1.317*hue,z+.251,x,y+.077,z,.164,light,.97*a,14,0,.038,.33,10)
  p.ring(x,y,z,.257+.233*a,.34*hue,.062,mid,a,.37,.1,-k*t*8,5.34,2,13,true)
  if(p.low)continue
  p.ring(x,y,z,.239+.231*a,.276*hue,.017,honey,a,.32,.23,k*t*9,4.735,2,17,true)
  p.curve(ox,.17,z+2.11,ox,oy+1.532*hue,z+.361,x,y+.22,z,.034,ivory,.97*a,3)
  for(let j=0;j<13;j++){
   const f=(j*.417+t*1.22)%1,u=f*f,w=.021+.039*u
   p.oval(x+k*(1.22-.853*u+.494*sin(j))*(.519+hue),.09+sin(PI*f)*hue*(.67+.908*(j%7)/7),
    z+2.57-3.161*u,w,w*1.724,j%6===3?honey:j%3?rim:dark,a*sin(PI*f),k*(f*1.051-.129),f,13,5)
  }
 }
}
function companion(p,a,t){
 const [dark,deep,mid,light,rim]=p.w
 if(a.omen&&a.eta>.022&&a.guardBeat<=0){
  let d=-a.evasive,x=d*1.53,v=1-clamp(a.eta)
  p.curve(.69*d,.119,-2.349,x,.15,-2.716,x*1.395,.351,-1.739,.136*v,cinnabar,.969,1,1)
  p.curve(.73*d,.17,-2.399,x,.197,-2.764,x*1.421,.404,-1.79,.045*v,honey,.961,2,1)
 }
 if(a.scatter){
  accent(p,a,1-a.scatter/.516,1.67,'scatter')
 }else if(a.rebound>.55){
  accent(p,a,1-(a.rebound-.55)/.6,1.14,'reform')
 }else if(a.guardBeat>0||a.shielded>0||a.brace>0){
  const intercept=a.guardBeat>.71
  for(let k of sides){
   p.curve(k*.351,.52,-2.42,k*1.917,.271,-2.091,k*1.351,1.087,.821,.051,
    intercept?rim:gold,.62,2)
  }
 }
 if(a.veil>0&&!((a.id===39||a.id===60)&&a.skill>.165)||a.smokeTime>0){
  for(let k of sides)for(let i=0;i<4;i++){
   let f=(t*.516+.25*i)%1
   let x=k*(1+f)
   p.curve(x,.2+f,.937,x+.441*k,.61,-1.963,x+.799*k,.481+f*1.477,-3.814,.59,
    i%2?light:mid,.453*sin(PI*f),3,2,.17,.04,8)
  }
 }
 if(a.fray>.475&&!a.scatter){
  for(let i=0;i<6;i++){
   let f=(t*1.327+i*.1731)%1,k=i%2?-1:1
   let x=k*(.681+.198*i*f),y=.268+f*(.317+.193*(i%3))
   let q=.039*smooth(a.fray,.46,.91)*sin(f*PI)
   p.oval(x,y,-2-f*2.46,q,q*2.16,i%2?mid:dark,.841,-k*t*3.04,f,1,5)
  }
 }
}
export function paint(scene,r,p=new Pen(scene)){
 return {mesh:p.mesh,pen:p,draw(hood,rear,settings){
  p.start()
  p.mesh.material.uniforms.windscreen.value=hood?1:0
  const t=r.map,u=r.me,duel=r.duel
  if(duel?.ways?.length){
   paintRoads(p,r,hood,rear,settings,duel.ways.length>=3||duel.shots.length>=9)
   p.bedSize=p.used
  }
  if(t.id===0&&settings.fx){
   const low=settings.quality===0
   const d=mod(u.s,t.L)
   if(d>1970&&d<2550)borrowedWind(p,r,hood,low)
   if(d>3360&&d<3590)mistFans(p,r,hood,low)
   if(d>5100&&d<6000)cloudFins(p,r,hood,low)
   if(d>6371&&d<6982)sprayInk(p,r,hood,low)
   if(d>7416&&d<7999)riverFoam(p,r,hood,low)
  }
  if(!duel){if(settings.fx)releaseInk(p,r,hood,rear,settings.quality===0);p.finish();return}
  lines(p,r,rear)
  const sparse=!settings.fx||settings.quality===0
  wayfind(p,r,rear,hood,sparse)
  const L=t.L,dist=q=>mod(q.s-u.s+L/2,L)-L/2
  const visible=d=>d<147&&d>(rear?-97:-20)
  // Preserve close danger, replies, and the player's chosen design.
  // When the pack is casting, tuck the other costumes against their
  // chassis and let outgoing, receding strokes fall back into the fog.
  let casting=0
  for(let a of r.actors)if(a.skill&&!a.out&&!a.done&&abs(dist(a))<54)casting++
  const crowded=casting>=3||duel.shots.length>=9
  // Opponent painting is limited to the road neighbourhood. Draw dry
  // marks in the distance first so close sword edges stay distinct.
  p.tailRear=rear
  if(settings.fx)for(const end of duel.tails){
   const m=end.m,d=dist(m)
   if(!visible(d)||abs(d)>68)continue
   p.low=sparse||m.from!==u||crowded||p.n>6400
   p.at(t,m,m.id,0,0,1-smooth(end.age,.019,.321))
   p.crossing=m.from!==u&&fastInk.has(m.mode)
   p.inkTail=tailGesture(m)
   flowing(p,m,d,u,end.age)
  }
  for(let k=0;k<2;k++){
   for(let m of duel.shots){
    const d=dist(m)
    if(!visible(d)||+(d<15)!==k)continue
    const receding=m.from!==u&&((d>6&&m.v>=u.v+7&&m.mode!=='ring')||d<-6&&m.v<u.v-7&&m.mode!=='ball'&&m.mode!=='ring')
    const quiet=crowded&&receding&&u.threatSerial!==m.n
    p.low=sparse||abs(d)>(m.from===u&&!crowded?56:37)||p.n>29400||quiet
    p.at(t,m,m.id,0,0,smooth(m.life-m.age,0,.155)*(abs(d)>72?.71:.989)*(quiet?.636:1))
    // A piercing wave may continue to the next driver. Pull it out of
    // this driver's silhouette once the local contact is resolved.
    if((m.mask&1)&&m.mode!=='trail'&&m.mode!=='fall')p.al*=.117+.883*smooth(abs(d),1.461,6.742)
    p.crossing=m.from!==u&&fastInk.has(m.mode)
    p.quiet=quiet
    p.inkTail=tailGesture(m)
    if(settings.fx&&!m.wind&&m.age>.005)flowing(p,m,d,u)
    if(m.wind>0)winding(p,m)
    else if(m.mode==='reply')swallow(p,m)
    else if(m.mode==='sword')volley(p,m)
    else attack(p,m)
   }
  }
  gardenInk(p,r,hood,sparse,crowded)
  castSpirits(p,r,hood,sparse,crowded)
  if(settings.fx)for(let i=duel.drops.length-1;i>=0;i--){
   const q=duel.drops[i],d=dist(q)+q.speed*q.age/(1+q.age*1.77)/q.k
   if(!visible(d)||abs(d)>73)continue
   p.low=sparse||abs(d)>(q.source===0?58:18)||p.n>32200
   spill(p,t,q)
  }
  if(settings.fx)for(let i=r.actors.length-1;i>=0;i--){
   let a=r.actors[i],d=dist(a)
   if(a.done||a.out||!visible(d)||abs(d)>80)continue
   p.low=sparse||a.bot&&(abs(d)>13.4||crowded)||p.n>29900
   if(a.eclipse||a.timeWater>0){
    p.at(t,a,a.id,a.h,0,a.bot?.648:.98)
    if(a.eclipse)eclipse(p,a)
    else if(a.boost)waterTail(p,a,r.t)
   }
   if((a.omen||a.guardBeat||a.brace||a.scatter||a.rebound||a.veil||a.smokeTime||a.shielded||a.fray>.475)){
    p.at(t,a,a.id,a.h,.438*a.yaw,1)
    if(hood&&a===u)p.visor=1
    companion(p,a,r.t)
   }
   if(!a.skill||!a.focus||a.scatter)continue
   const b=a.focus,f=smooth(b.age,0,.189)*smooth(a.skill,0,.312)
   if(f<.01)continue
   const bloom=Math.max(1-smooth(b.age,.426,1.126),smooth(b.glow,0,.638))
   p.at(t,a,a.id,a.h,.518*a.yaw,f*(i?.738:.976)*(.671+.329*bloom))
   if(hood&&a===u)p.visor=1
   p.quiet=crowded&&a!==u
   if(p.quiet)p.al*=.601
   const ink=gesture(a,b)
   poseInk(p,ink,b.age)
   if(a.id===62)arsenal(p,a,b,b.age,bloom)
   else{
    const active=Math.max(bloom,smooth(b.charge||0,.746,.987)*.728,Math.min(1,a.drift*.61))
    p.fold=a.id===52?0:clamp((1-active)*.903+(p.quiet?.879:i?.212:0))
    p.al*=1-(i?.241:.098)*p.fold
    speaker(p,a,b,b.age,bloom)
    if(!p.quiet&&a.id<64)shed(p,a.id,b.age,ink,bloom)
   }
   p.pose=null
   if(a.id===28)fanTurn(p,a,b)
   if(a.id===85)copperStorm(p,r,a,b)
   if(!ink){const folded=p.fold;p.fold=0;affix(p,a,b,folded)}
   p.fold=0
   if(ink){streamers(p,a,b,ink);mending(p,a,b,ink)}
  }
  if(settings.fx)for(let hit of duel.marks){
   const a=hit.owner,d=dist(a)
   if(a.done||a.out||a.scatter||!visible(d)||abs(d)>(hit.source===0||hit.kind==='turned'?108:45))continue
   p.low=sparse||a.bot||p.n>35600
   if(p.n>42400&&a!==u&&hit.source!==0)continue
   p.at(t,a,hit.id,a.h,.367*a.yaw,1)
   if(hood&&a===u)p.visor=1
   if(hit.kind==='blot'){
    p.low=sparse||p.n>34600||a.bot&&hit.source!==0
    if(p.visor)p.visor=2
    if(a===u&&hit.id===56)p.al*=.771
    if(a===u&&hit.id===62)p.al*=.59
    carried(p,hit)
    contactInk(p,hit,d,a===u)
    if(hit.debit&&(hit.source===0||a===u))reckon(p,hit,r,hood)
    continue
   }
   if(hit.kind==='guard'&&hit.cause&&partingDust(p,hit))continue
   if(hit.kind==='thunder'||hit.kind==='herb'){recall(p,hit);continue}
   if(hit.kind==='petal'){lotusLift(p,hit);continue}
   if(hit.kind==='hour'||hit.kind==='sunrise'){chimeRing(p,hit);continue}
   if(hit.kind==='undertow'){returningWave(p,hit);continue}
   if(hit.kind==='turned'){reflected(p,hit,d);continue}
   if(hit.kind==='secondary'){secondary(p,a,hit);continue}
   if(hit.kind==='brace'||hit.kind==='catch'||hit.kind==='borrow'||hit.kind==='riposte'){
    if(hit.kind!=='brace'||a.parryArc)exchange(p,a,hit.age/hit.life,hit.kind,hit.side)
    continue
   }
   accent(p,a,hit.age/hit.life,.879,hit.kind,hit.side)
  }
  if(settings.fx)releaseInk(p,r,hood,rear,sparse)
  p.finish()
 }}
}


