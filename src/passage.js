import {smooth,mod,clamp} from './data.js'

// A single independent clock for the deck crew, the rig and the winch.
// Slow down on the bridge and the boat will finish its trip under you.
export const anchorage=1826.3
const call=1639
export function castOff(r){
 const lap=Math.floor(r.me.s/r.map.L),s=r.me.s-lap*r.map.L
 if(s<call||s>2231||r.furl?.lap===lap)return
 const rate=clamp(r.me.v,37,66)
 r.furl={lap,rate,start:r.t-(s-call)/rate}
}
export function sailing(r){
 let s=mod(r.me.s,r.map.L),p=r.furl
 // This branch is also used for the stills in the road book.
 let d=p?.lap===Math.floor(r.me.s/r.map.L)?(r.t-p.start)*p.rate:s-call
 let free=clamp(d,0,878)
 const x=37.6-free*.1144
 let roll=smooth(free,80,137)-smooth(free,795,877)
 let tilt=smooth(free,123,171)-smooth(free,692,783)
 return {x,roll,tilt,d}
}
export function reserved(p,center,rad){
 const dx=p.x-center.x,dz=p.z-center.z
 const x=dx*center.right+dz*center.sin,z=-dx*center.sin+dz*center.right
 return Math.abs(z)<9.36+rad&&x>-95-rad&&x<60+rad
}
