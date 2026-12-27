import {release,scatter,chrysalis,gustFront,bamboo} from './strike.js'
import {Pen,ivory,honey,gold,cinnabar,sides} from '../contest/paper.js'
import {WIND,CLOUD,BELL,DRAGON,GROVE,FAN} from './catalog.js'
import {mod,smooth,clamp} from '../data.js'
import {PI,TAU} from '../util.js'
import {cloudChariot,swallows,bell,arrival} from './flow.js'

export function paintItems(scene,r){
 const p=new Pen(scene),t=r.map,f=r.runes,me=r.me
 p.mesh.name='法器行墨';p.mesh.renderOrder=15
 const distance=q=>mod(q.s-me.s+t.L/2,t.L)-t.L/2
 return (now,hood,rear,fx)=>{
  p.start()
  const near=(a,cap=98)=>{
   const z=distance(a)
   p.low=!fx||r.p.quality===0||Math.abs(z)>24||p.n>25912
   return z<(rear?86:cap)&&z>(rear?-106:-21)
  }
  const begin=(a,alpha=1)=>{
   p.at(t,a,a.id??0,a.h||0,.573*(a.yaw||0),alpha)
   if(hood&&a===me)p.visor=1
  }
  // The owner's silhouette gets the highest detail budget.
  for(const a of r.actors){
   if(a.done||a.out||a.scatter||!near(a,71))continue
   const alpha=a===me?(hood?.761:1):.784
   if(a.ward>0){
    const time=4-a.ward
    begin(a,alpha*smooth(a.ward,0,.331))
    bell(p,time)
   }
   if(!fx)continue
   if(a.sail>0){
    let time=2.303-a.sail
    begin(a,alpha*smooth(a.sail,0,.503)*smooth(time,-.029,.158))
    swallows(p,time)
   }
   if(a.air&&a.jump===7){
    begin(a,alpha*smooth(a.air,0,.152))
    cloudChariot(p,a.air,smooth(-a.vy,1.49,9))
   }
  }
  // The leading shape is part of the driving information, so it also
  // remains in reduced effects mode. Reduce the fine leaf count there.
  for(const m of f.things){
   if(!near(m,146))continue
   const type=m.type,at=Math.abs(distance(m)),start=smooth(m.age,0,type===GROVE?.18:.062)
   let intensity=smooth(m.until-m.age,0,type===GROVE?.32:.09)
   if(hood&&me.route===m.route&&Math.abs(me.x-m.x)<m.radius+1.21)intensity*=smooth(at,.984,3.937)
   if(intensity<.004)continue
   p.at(t,m,m.from.id,0,0,intensity*start)
   if(type===DRAGON)chrysalis(p,m,now)
   if(type===FAN)gustFront(p,m,now)
   if(type===GROVE)bamboo(p,m,now)
  }
  for(let q of f.fx){
   const a=q.owner||q
   if(!fx||!near(a,62))continue
   const u=q.age/q.life
   if(q.style==='hop'||q.style==='return'){
    if(q.style==='hop'&&hood&&q.caster===me)continue
    p.at(t,a,q.caster?.id||a.id||0,0,0,1-smooth(u,.27,.984))
    if(hood&&a===me)p.visor=1
    arrival(p,u,q.style==='return')
   }else if(q.style==='swipe'){
    begin(a,a===me?.978:.894)
    release(p,q.type,u,q)
   }else if(q.style==='break'||q.style==='ring'||q.style==='take'){
    begin(a)
    scatter(p,q)
   }
  }
  p.finish()
 }
}
