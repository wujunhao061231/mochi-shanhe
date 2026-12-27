import {TAU} from '../util.js'
import {JADE,WASH,TRACE} from './quill.js'

// Revolve a closed profile in the orthonormal frame (a, b, a × b).
// Used for drilled jade, fitted brass rims and turned lacquer beads.
export function turn(b,o,a,d,profile,c,opts={}){
 let z=[a[1]*d[2]-a[2]*d[1],a[2]*d[0]-a[0]*d[2],a[0]*d[1]-a[1]*d[0]]
 const {begin=0,end=TAU,n=b.lod?12:24}=opts
 b.add(n,profile.length-1,(u,v,i,k)=>{
  let t=begin+u*(end-begin),[r,h,tint=1]=profile[k],x=r*Math.cos(t),y=r*Math.sin(t)
  return [
   o[0]+a[0]*x+d[0]*y+z[0]*h,
   o[1]+a[1]*x+d[1]*y+z[1]*h,
   o[2]+a[2]*x+d[2]*y+z[2]*h,tint]
 },c,{mode:WASH,...opts})
}
export function jadeCounter(b,mid,c,shade,gilt,options){
 // The rod follows (0,1,-.387). Give it 5 mm of free radial play.
 let f=1/Math.hypot(1,.387)
 let profile=[[.019,-.03,.7],[.041,-.03,.74],[.071,-.01],[.076,0,1.11],
  [.071,.01],[.041,.03],[.019,.03,.82],[.019,-.03,.7]]
 let d=[0,-.387*f,-f],a=[1,0,0]
 turn(b,mid,a,d,profile,c,{...options,n:b.lod?7:13,shade,mode:JADE})
 if(!b.lod)turn(b,mid,a,d,[[.0756,-.003],[.077,.0],[.0756,.003]],gilt,{...options,n:13,mode:TRACE})
}
