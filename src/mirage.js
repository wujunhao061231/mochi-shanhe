import {clamp,mod,smooth} from './data.js'

// The convoy keeps sailing when the driver stops. It belongs to a view,
// never the driving surface; no vehicle can collide with a vision.
export const vessels=[
 {s:6379,size:1.167,h:14.611,yaw:1.24,rate:21.15,key:0},
 {s:6467,size:.918,h:12.17,yaw:.79,rate:18.42,key:1},
 {s:6559,size:1.091,h:15.779,yaw:.937,rate:24.77,key:2},
 {s:6644,size:.871,h:12.676,yaw:.758,rate:21.826,key:3}
]
export function appearance(ship,t0,time){
 const u=mod((time-t0)*ship.rate+167,334)-167
 const alpha=(1-smooth(Math.abs(u),61,99))
 return {run:u,alpha}
}

// Cues belong to this lap. Once an image is over the road, overtaking
// it, coasting to watch it, or turning round does not reset its clock.
export function sailingAt(r,ship){
 const s=mod(r.me.s,r.map.L),d=ship.s-s
 const epoch=r.fata||(r.fata=[])
 let k=ship.key
 if(d>353||d< -263){
  epoch[k]=undefined
  return null
 }
 let start=epoch[k]
 if(start==null){
  if(d>296)return null
  const pace=clamp(r.me.v,51.5,86)
  start=epoch[k]=r.t+(d-[-17,113,18,-5][k])/pace
 }
 let {alpha,run}=appearance(ship,start,r.t)
 alpha*=smooth(d,-263,-193)*(1-smooth(d,249,296))
 if(alpha<.001)return null
 const far=smooth(Math.abs(run),34,104)
 const swell=run<0?[47.7,25.4,41.6,24.7][k]:[33,22.5,18.3,16.1][k]
 const yaw=ship.yaw+.026*Math.sin(.515*r.t+k*1.86)
 const x=Math.cos(yaw),z=-Math.sin(yaw)
 return {run,alpha,yaw,x,z,h:ship.h+far*swell+1.23*Math.sin(.98*r.t+1.61*k),d}
}
