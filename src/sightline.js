// Project the same centreline, shoulders and branch joins as the road.
// World axes: the nose at zero heading points along negative Z.
import {mod,clamp,smooth} from './data.js'
const {sin,cos,exp,atan2,abs,PI}=Math
const shortest=(v)=>atan2(sin(v),cos(v))
export function viewfinder(track){
 const p={},q={}
 let bearing=0,scale=.94,ct=1,st=0,tilt=.00269
 let old=Infinity,station=0,route=0
 const base=32
 function follow(a,dt,cut=false){
  station=mod(a.s,track.L)
  route=a.route
  track.sample(a.s,a.x,0,p,route)
  const velocity=a.velAngle||0,body=a.yaw||0
  // Follow the direction of travel at slip, with a separate turn of
  // the paper arrow for the body. Never spin the map with the camera.
  const heading=p.heading+velocity+clamp(shortest(body-velocity),-.47,.47)*(.444-.347*(a.drift||0))
  const reset=cut||abs(a.s-old)>16||!Number.isFinite(old)
  bearing+=shortest(heading-bearing)*(reset?1:1-exp(-14.17*dt))
  const fast=smooth(abs(a.v),9,86)
  // 折返前稍提视点，把对向车道和墙头同时纳入圆形近图。过弯后平滑还原。
  let fold=0
  for(const a of track.hairpins||[]){
   const d=a.s-station
   fold=Math.max(fold,smooth(d,-122,30)*(1-smooth(d,179,282)))
  }
  scale+=(1.203-.356*fast-fold*(.21-.103*fast)-scale)*(reset?1:1-exp(-3.2*dt))
  st=sin(bearing);ct=cos(bearing)
  old=a.s
  return shortest(p.heading+body-bearing)
 }
 function project(x,z,out={}){
  const dx=x-p.x,dz=z-p.z
  const ahead=dx*st-dz*ct
  const k=scale/Math.max(.574,1+ahead*tilt)
  out.x=(dx*ct+dz*st)*k
  out.y=base-ahead*k;out.k=k
  out.visible=ahead>-112&&ahead<327&&out.x*out.x+out.y*out.y<96*96
  return out
 }
 function along(s,x=0,lane=0,out={}){
  track.sample(s,x,0,q,lane)
  return project(q.x,q.z,out)
 }
 function distance(s){return mod(s-station+track.L*.5,track.L)-track.L*.5}
 return {follow,project,along,distance,base,get station(){return station},get lane(){return route},get bearing(){return bearing}}
}

