import {TAU,PI} from '../../util.js'
import {Quill,curve} from '../quill.js'
import {mix,clamp} from '../../data.js'
const {sin,cos,abs,pow,max,min,round,hypot}=Math

// Coordinates in a circular brush are angle, radius (1 is the road),
// and distance out from the centre plane in metres. The two hands have
// opposite outward normals. The wheel has no nave, axle or tyre.
function fan(id,p,lod,side,R,front){
 const b=new Quill(id,lod),less=lod
 const depth=front?.927:1
 const xyz=(a,r,h=0)=>[side*h*depth,R*r*cos(a),R*r*sin(a)]
 const steps=(length,n=0)=>n||max(less?5:11,Math.ceil(abs(length)*(less?6.11:16.97)))
 function thread(path,colour,o={}){
  const pen=curve(path)
  let n=o.n||max(steps(path.at(-1)[0]-path[0][0]),(path.length-1)*(less?2:5))
  b.add(n,o.m||(less?3:5),(u,v)=>{
   let [a,r,y,w=.007]=pen(u)
   const t=TAU*v
   return xyz(a,r+cos(t)*w,y+sin(t)*w*R)
  },colour,{mode:5,...o})
 }
 function droplet(a,r,h,x,c,z=x*.921,w=x*.74,mode=6){
  b.oval(xyz(a,r,h),[w,x,z],c,{n:less?6:11,m:less?3:6,mode})
 }
 function vane(start,path,c,to,o={}){
  let f=curve(path)
  let n=o.n||max(steps(path.at(-1)[0]-path[0][0]),(path.length-1)*(less?2:5))
  let {depth=.041,twist=.009}=o
  const at=(u,v)=>{
   let [a,r,h=.04,w=.08,bend=0]=f(u)
   let t=2*v-1,d=t*t
   return xyz(start+a+bend*t,r+t*w,h+(1-d)*depth+t*twist)
  }
  b.add(n,less?3:7,at,c,{mode:16,shade:to,grade:-1,...o})
  if(!less&&o.edge)for(let v of o.lock||[0,1]){
   b.add(n,4,(u,t)=>{
    let q=at(u,v),h=TAU*t,z=.0043*(.128+.872*sin(PI*u))
    let a=start+f(u)[0]
    return [q[0]+z*sin(h),q[1]+z*cos(h)*cos(a),q[2]+z*cos(h)*sin(a)]
   },o.edge,{mode:5})
  }
 }
 function scroll(start,n,points,c,o={}){
  const q=curve(points)
  const flat=u=>q(u)
  const steps=less?max(6,round(n*.457)):n
  b.add(steps,o.m||(less?3:6),(u,v)=>{
   let [a,r,h=.061,w=.043]=flat(u)
   return xyz(start+a,r+cos(v*TAU)*w,h+sin(v*TAU)*R*w*(o.round??.917))
  },c,{mode:5,...o})
 }
 function lace(a,r0,r1,h,c,width=.011,rotation=0){
  scroll(a,less?11:17,[[0,r0,h,width*.34],[rotation*.61,mix(r0,r1,.471),h,width],[rotation,r1,h,width*.38]],c)
 }
 function bead(z,r,h,w,c,mode=6){
  thread([[z,r,h,w],[z+TAU,r,h,w]],c,{mode,n:less?40:96})
 }
 // Hairline contact path. Only this part has the unfiltered road speed.
 bead(.016,.9903,.001,.0097,p.contact||p.dark,1)
 const staticEnd=b.vertex.length
 // A single drawing can have an upright scale and an independently
 // moving shadow within its rotating outer ring.
 const frames=[]
 const meridian=(mode=2)=>frames.push([b.vertex.length,mode])
 const setup={meridian,b,front,R,lod,side,xyz,thread,droplet,scroll,bead,vane,lace,less}
 p.circle(setup,p)
 // Rim art is laid into the circle last. Clamp the eccentricities of a
 // raised hairline or a carved bead at both the tread and the inner eye.
 let frame=0,rotation=1
 for(let i=0;i<b.soul.length;i+=3){
  while(frame<frames.length&&i>=frames[frame][0])rotation=frames[frame++][1]
  b.soul[i]=7;b.soul[i+1]=front?1:0;b.soul[i+2]=i<staticEnd?0:rotation
  const x=b.vertex[i],y=b.vertex[i+1],z=b.vertex[i+2]
  let rad=hypot(y,z),span=rad<.000001?1:clamp(rad,.129*R,R)/rad
  b.vertex[i]=clamp(x,-.129,.129)
  b.vertex[i+1]=y*span;b.vertex[i+2]=z*span
 }
 return b.build()
}
export function axle(id,p,car){
 let front=.377,rear=.377
 let halfWidth=car.width
 return {front,rear,halfWidth,build:(L,k,r,F)=>fan(id,p,L,k,r,F)}
}

