import {SCRAPE as W} from './handling.js'
import {aboveFence,footprint} from './guardrail.js'
import {flightPath,ridgeLine} from './leaps.js'
import {runway} from './flightline.js'
import {clearJump} from './crossings.js'
import {mix,clamp,mod,smooth,CARS} from './data.js'
import {planView,joinRim,verticalShape,ribbonWidth,profiles} from './braids.js'
export const shortcutCurve=(base,s,e,k,ratio=.236)=>planView(base,s,e,k,ratio,0,{})
export const edge=(p,side)=>side<0?(p.left??p.width):(p.rightEdge??p.width)
export const routeAt=(map,s)=>map.zones[clamp(Math.floor(mod(s,map.L)/map.step),0,map.N-1)]
export function setupForks(t,specs,base){
 const {step,N,rows,L}=t
 const zones=Array(N),forks=[],changes=new Set()
 for(let row of rows){row.left=row.rightEdge=row.width}
 for(let [start,end,side,ratio,name,lift,w,kind] of specs){
  const ia=Math.round(start/step),ib=Math.round(end/step),n=ib-ia,s=ia*step,e=ib*step
  const shape=profiles[name]||{}
  let {P,Q,p,q,bez,inlet,outlet,left,right}=planView(base,s,e,side,ratio,w,shape)
  const span=clearJump(t.id,forks.length+1)
  if(span)bez=runway(bez,span[2],span[3],shape.runway)
  else if(kind==='sky')bez=flightPath(bez,name,shape.rolloff)
  let len=bez.getLength(),ds=(e-s),id=forks.length+1
  let lane=[],scale=len/ds,spacing=len/n
  const ridge=kind==='sky'||kind==='wood'
  let surface=['wood','pier','arch','dock','mill','ridgeway','covered','village'].includes(kind)?'timber':ridge?'high':'slate'
  if(shape.surface)surface=shape.surface
  // A fan-shaped entrance lets a driver commit mid-bend. It narrows back to
  // the footbridge width well before the drop. Its far end does not move.
  const flare=shape.flare||0
  const fork={id,s,e,side:left,exitSide:right,ia,ib,n,len,ds,scale,w:w+flare,kind,name,rows:lane,spacing,surface,shape,outW:w,
   gain:Math.round(ds-len),inset:inlet,outset:outlet,split:inlet-w-flare}
  const tanIn=clamp(p.pitch,-.114,.114)*len,tanOut=clamp(q.pitch,-.114,.114)*len
  const pointAt=u=>{
   let v=1-u
   let b=bez.getPointAt(u)
   let y=P.y+(Q.y-P.y)*u*u*(1+2*v)+u*v*(v*tanIn-u*tanOut)+verticalShape(u,lift,shape)
   return {x:b.x,z:b.z,y}
  }
  const arc=kind==='sky'&&!span?ridgeLine(name,len,pointAt):null
  for(let i=0;i<=n;i++){
   let u=i/n,a=pointAt(u),der=bez.getTangentAt(u)
   if(arc)a.y=arc(u,a.y)
   a.heading=Math.atan2(der.x,-der.z)
   if(!i)a.heading=p.heading
   if(i===n)a.heading=q.heading
   let narrow=kind==='wood'||kind==='tunnel'?1.236:kind==='cave'?.937:.78
   a.left=a.rightEdge=a.width=ribbonWidth(u,w,narrow,shape)+flare*(1-smooth(u*len,4,83))
   a.scale=scale;a.material=surface;a.roadID=id
   a.grip=t.course.grip*(surface==='timber'?.918:surface==='high'?.966:.985)
   lane.push(a)
  }
  for(let i=0;i<=n;i++){
   let a=lane[i],j=Math.max(0,i-3),k=Math.min(n,i+3),delta=(k-j)*spacing
   a.pitch=Math.atan2(lane[k].y-lane[j].y,delta)
   a.curve=Math.sin(lane[k].heading-lane[j].heading)/delta
   const d=Math.min(i,n-i)*spacing
   a.bank=mix(i<n*.5?p.bank:q.bank,-clamp(a.curve*6,-.074,.074),smooth(d,0,35))
  }
  joinRim(rows,N,step,changes,fork,ia,true,shape)
  joinRim(rows,N,step,changes,fork,ib,false,shape)
  const original=forks.find(a=>a.ia===ia)
  if(original){
   if(original.ib!==ib||original.side===fork.side||original.exitSide===fork.exitSide)
    throw Error('Invalid shared junction '+name)
   original.pair=fork
   fork.parent=original.id
  }else{
   for(let i=ia-Math.ceil(255/step);i<=ib+Math.ceil(103/step);i++){
    if(i>=0&&i<N)zones[i]=fork
   }
  }
  forks.push(fork)
 }
 Object.assign(t,{forks,zones,changes})
}
// Resolve the projected contact of the nose with the physical divider.
// Include the measured turn-in as the front axle takes load. This used
// to pick the side using only the current lateral speed, so a last
// steering input could be rejected while the car was still lining up.
function splitter(r,a,f,dist,rBefore,dt){
 const c=CARS[a.id],s=Math.sin(a.yaw)
 const span=footprint(a)+.031
 const x=a.x*f.side-f.split
 const travel=Math.max(.0001,a.s-rBefore)
 const time=Math.max(0,dist)/Math.max(1,travel/dt)
 if(time>.149||a.v<.21||(!a.bot&&!aboveFence(a)&&dist>Math.max(.83,c.length-.34))){a.splitRub=0;return}
 const projected=x+time*a.vx*f.side
 const turn=clamp(a.crossAcc||0,-51,51)*f.side*time*time*.43
 const target=projected+turn
 const steering=(a.steer||0)*f.side
 const heading=s*f.side*(c.length-.52)
 // If the overlap straddles the centre, use the bumper on the
 // steering side, and only when momentum supports that direction.
 const intent=heading*steering>0&&a.vx*f.side*steering>1.3?clamp(.81*heading,-.661,.661):0
 const along=Math.sign(target+intent||s*f.side*.13||x||-1)
 let push=along*Math.max(0,span-target*along)
 if(dist>0){
  if(a.freeDrive)return
  const settle=clamp(travel*1.48/(dist+travel))
  let shift=clamp(push*settle,-.173,.173)
  a.x+=shift*f.side
  // The early lateral correction prevents a one-frame jump at the
  // divider. Keep it separate from the driver's own lateral travel.
  // A forecast may change sign before the front reaches the gate.
  if(aboveFence(a))a.splitRub=0
  else{
   const gate=a.s+dist
   if(a.splitRub!==f.id||Math.abs(a.splitAt-gate)>.003||dist>a.splitLeft)a.splitGuide=0
   a.splitRub=f.id;a.splitAt=gate;a.splitLeft=dist
   a.splitGuide=(a.splitGuide||0)+shift
  }
 }else{
  const guide=a.splitRub===f.id&&Math.abs(a.splitAt-(a.s+dist))<.003?a.splitGuide||0:0
  const penetration=span-.031-Math.abs(x-guide)
  a.splitRub=a.splitGuide=0
  a.x+=push*f.side
  // Charge a real overlap at the seam. A near miss or a correction
  // while airborne must never trigger a delayed red flash.
  if(penetration>.428&&!aboveFence(a)&&!a.wall&&!a.shield&&a.v>4){
   let strength=clamp(.291+.35*Math.abs(s)+.253*penetration+.012*Math.abs(a.vx))
   a.v*=1-W.splitLoss*strength
   if(strength>.82){a.hit=Math.max(a.hit,.048);a.wall=.048}
   r.stats.hits++
   r.events.push({type:'hit',rail:true,text:'',val:-along*f.side,force:.10+.12*strength})
  }
  if(a.vx*along*f.side<0&&Math.abs(x)<span+.374){
   a.vx*=.12
   if(!a.freeDrive)a.velAngle=Math.asin(clamp(a.vx/Math.max(a.v,4),-.7,.7))
  }
 }

}
// The same aperture can be entered from the other end at low speed.
// Transform x back to the main lane before sampling the next road.
// No shortcut, split or collection reward is earned in reverse.
function withdraw(t,a,last){
 const local=mod(last,t.L)
 const next=local+a.s-last
 if(a.route){
  const f=t.forks[a.route-1]
  if(next<f.s){
   a.x+=f.side*f.inset
   a.route=0
   a.mergeTime=0
   a.railSide=0
   a.reverseEntry=0
  }
  return
 }
 // Advance signs for the next fork can overlap this outlet.
 // Resolve against the actual crossed seam, independent of sign zones.
 const road=t.forks.find(f=>local>=f.e&&next<f.e)
 if(!road)return
 let f=road.pair&&a.x*road.exitSide<0?road.pair:road
 const side=f.exitSide,sill=f.outset-f.outW,reach=footprint(a)
 if(a.x*side>=sill){
  a.route=f.id;a.x=clamp(a.x-side*f.outset,-f.outW+reach,f.outW-reach)
  a.reverseEntry=f.id
 }else if(a.x*side>sill-reach)a.x=side*(sill-reach)
 a.mergeTime=0;a.railSide=0
}
import {cutStep} from './journeys/feibai.js'
export function enterRoute(r,a,last,dt=1/120){
 if(r.map.short)return cutStep(r,a,last)
 if(a.s<last){withdraw(r.map,a,last);return}
 if(a.s===last)return
 let t=r.map,s=mod(a.s,t.L),f=a.route?t.forks[a.route-1]:routeAt(t,s)
 if(!f)return
 let delta=a.s-last
 if(!a.route&&s>f.s-17&&s-delta<f.s){
  if(f.pair&&a.x*f.side<0)f=f.pair
  if(Math.abs(a.x*f.side-f.split)<6.72)splitter(r,a,f,f.s-s,last,dt)
 }
 if(!a.route&&s>=f.s&&s-delta<f.s&&s<f.e){
  if(a.x*f.side>=f.split){
   a.reverseEntry=0;a.route=f.id;a.x-=f.side*f.inset
   a.x=clamp(a.x,-f.w+1.024,f.w-1.024)
   if(!a.freeDrive){a.vx*=.948;a.velAngle*=.948}
   if(!a.bot){
    r.stats.cuts++
    r.events.push({type:'route',text:f.name,val:f.side})
   }
  }else if(a.x*f.side>f.split-1.127){
   a.x=(f.split-1.127)*f.side;if(!a.freeDrive){a.vx*=-.21;a.velAngle*=-.21}
  }
 }else if(a.route&&s>=f.e){
  a.route=0;a.x+=f.exitSide*f.outset
  a.mergeSide=f.exitSide;a.mergeTime=.965
  if(!a.bot&&!a.reverseEntry)r.stats.saved+=Math.max(0,f.gain)
  a.reverseEntry=0
 }
}
