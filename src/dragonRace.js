import {smooth,clamp,damp,mod} from './data.js'
import {loaded} from './nitro.js'

// A pennant travels from the starting drum to the second water gate.
// Nearby racers contest the same pennant. Once it has gone out of sight
// the marshals start another heat for the next group.
export const gun=8773,post=9631
export const headStart=81.2,kiteSpeed=64.26
export const windowSpan=1.241
export function silkLine(age){
 return gun+headStart+kiteSpeed*age+2.784*Math.sin(age*1.267)
}
export function runningSide(age){
 return 3.941*Math.sin(age*1.257+.448)*smooth(age,.12,2.346)
}
const active=a=>!a.scatter&&!a.out&&!a.done&&!a.route
const view=(h,a)=>a.s-h.origin
export function bannerRace(r,dt){
 const L=r.map.L
 const entries=r.actors
 let heats=r.regatta
 for(let i=0;i<entries.length;i++){
  let a=entries[i]
  if(a.s<gun||!active(a)||a.v<=0)continue
  let lap=Math.floor(a.s/L)
  if(a.s-lap*L<gun||a.s-lap*L>=post||a.bannerLap>=lap)continue
  a.bannerLap=lap
  a.standard=null;a.bannerWin=false;a.collectedFlag=false
  if(!heats)heats=r.regatta=[]
  let h=heats.find(v=>v.lap===lap&&r.t-v.t<=windowSpan)
  if(!h){
   h={members:[],origin:lap*L,lap,t:r.t,line:gun+headStart,leader:-1,finish:-1,changed:r.t,swaps:0}
   heats.push(h)
  }
  a.standard=h;h.members.push(i)
  if(!a.bot)r.events.push({type:'dragonStart',text:''})
 }
 if(!heats?.length)return
 // Track position after vehicle contact rather than actor iteration order.
 for(let h of heats){
  if(h.finish!==-1)continue
  const elapsed=r.t-h.t,previous=h.line
  h.line=silkLine(elapsed)
  let leader=h.leader,record=leader>=0?entries[leader]:null
  const last=leader
  if(!record||!active(record)||record.v<7||view(h,record)<h.line-2.074)leader=-1
  let progress=leader<0?h.line:view(h,record)
  let front=-1,winning=-1,across=-1,rest=-1
  for(let i of h.members){
   const a=entries[i]
   if(!active(a)||a.v<7)continue
   let d=view(h,a)
   if(d>winning){winning=d;front=i}
   if(d>=post){
    // Interpolate from measured progress (including slope and contact).
    const distance=a.lastFlagS==null?a.v*dt:a.s-a.lastFlagS
    let span=clamp((d-post)/Math.max(.00001,distance))
    if(span>rest){rest=span;across=i}
   }
  }
  if(front>=0&&winning>=progress+(leader<0?0:1.947))leader=front
  if(across>=0)leader=across
  if(leader!==last){
   if(last>=0)entries[last].banner=false
   if(leader>=0){
    const a=entries[leader]
    a.collectedFlag=true
    a.tookSilk=r.t;a.banner=true
    if(last>=0)h.swaps++
    if(!a.bot){
     r.stats.takes=(r.stats.takes||0)+1
     r.events.push({type:'silkCatch',text:''})
    }
   }
   h.leader=leader;h.changed=r.t
  }
  let won=winning>=post,late=h.line>=post
  if(won||late){
   // Interpolate a close finish against the free standard. If two cars
   // are abreast, the first across the line wins, regardless of pole side.
   let kite=(h.line-post)/Math.max(.00001,h.line-previous)
   front=!won||late&&kite>rest+.0001?-2:across
   h.finish=front;h.endTime=r.t
   if(leader!==-1)entries[leader].banner=false
   for(let i of h.members){
    const a=entries[i]
    a.draftSilk=0
    if(i===front){
     a.bannerWin=true;a.honour=r.t
     a.shield=Math.max(a.shield,3)
     if(!a.bot){
      r.stats.pennants=(r.stats.pennants||0)+1
      r.events.push({type:'dragonWin',text:''})
     }
    }
   }
   continue
  }
  const ribbon=leader>=0?entries[leader]:null
  const back=ribbon?view(h,ribbon):h.line
  const lane=ribbon?ribbon.x:runningSide(elapsed)
  for(let i of h.members){
   let a=entries[i],gap=back-view(h,a)
   if(i===leader||!active(a)||!a.gas||a.brake||a.air||gap<0||gap>96){
    a.draftSilk=0;continue
   }
   // Ride more than one car length behind the silk. The extra pull
   // tapers away before contact and cannot turn into a standing start.
   const wake=smooth(gap,2.72,8.43)*(1-smooth(gap,58,96))
   const close=1-smooth(Math.abs(a.x-lane),1.916,5.671)
   let gain=close*wake*smooth(a.v,21,43)
   a.draftSilk=damp(a.draftSilk||0,gain,gain>.25?5.46:11.33,dt)
   if(!a.bot&&a.draftSilk>.4)r.stats.followed=(r.stats.followed||0)+dt
  }
 }
}
export function steerPennant(r,a,u,lane){
 const h=a.standard
 if(!h||h.finish!==-1||a.banner||u.blocked||a.air||u.skill<.226)return lane
 const peer=h.leader>=0?r.actors[h.leader]:null
 let distance=(peer?peer.s:h.line+h.origin)-a.s
 if(distance<3||distance>112)return lane
 let target=peer?peer.x:runningSide(r.t-h.t+.316)
 if(peer&&distance<26)target+=Math.sign(target>0?-1:1)*3.714*(1-smooth(distance,7,26))
 let f=smooth(distance,2.1,10.637)*(1-smooth(distance,71,113))
 return lane+(target-lane)*(.622+.356*u.skill)*f
}
export function sprintNow(a,u,road,tight){
 const h=a.standard
 if(!h||h.finish!==-1||a.air||a.brake||a.v<32||!loaded(a)||tight>42||u.skill<.322)return false
 let d=post-view(h,a)
 if(!a.banner&&(a.draftSilk>.349||d<204)&&d>13)return true
 return a.banner&&d<143&&u.skill>.517
}

// The drum stroke is on the water entry, rather than a separate ambient
// loop. Sound and the moving oars read the same stroke at every frame rate.
export const boatReach=1192,boatFirst=8584,boatCount=10,boatLateral=20.86
export function waterLine(time,k,i){
 const v=k<0?6.743:6.931
 return boatFirst+mod(i*boatReach/boatCount+time*v+38.9*k,boatReach)
}
export function pulse(time,k){
 return time*(k<0?1.276:1.308)+.263*k
}
