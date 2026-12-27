import * as T from 'three'
import {sails} from '../riverWind.js'
import {PI,TAU} from '../util.js'
import {clamp,mix,mod,rng,smooth} from '../data.js'
const {cos,sin,abs,max,min}=Math

// Three flock shapes: an open wedge at the first boat, a rising fan in
// the middle arch, and a low staggered file above the final reach.
export function riverFlocks(scene,t,material,g){
 const R=rng(372663)
 const birds=[]
 for(let [j,w] of sails.entries()){
  const n=[5,8,6][j]
  for(let i=0;i<n;i++){
   const line=i/(n-1),f=line-.5,crest=(1-abs(f)*1.681)
   const s=w.from+7.614+i*2.228+R()*1.625
   const k=w.side
   const a=R()*TAU,lead=119+8.4*crest+R()*16
   let x=k*(15.943+2.157*R()+(j===0?8*abs(f):i%2?2.18:0))
   let p=t.sample(s,x)
   birds.push({s,x,k,p,i,f,j,crest,a,step:7.18+.542*R(),size:1.137+R()*.447,
     speed:14.867+3.977*R()+crest*2.016,delay:i*.073+R()*.151,lead,start:null})
  }
 }
 const beats=new T.InstancedBufferAttribute(new Float32Array(birds.length*3),3)
 g.setAttribute('beating',beats)
 const group=new T.InstancedMesh(g,material,birds.length),m=new T.Object3D()
 scene.add(group)
 group.instanceMatrix.setUsage(T.DynamicDrawUsage);group.frustumCulled=false;group.count=0
 group.visible=false
 let prevRace=null,last=0
 function fly(r){
  if(!r)return
  const a=r.me,time=r.t,d=mod(a.s,t.L)
  if(prevRace!==r||time<last-.002||d<1624||d>2744){
   if(group.visible||prevRace!==r||time<last-.002)for(let b of birds)b.start=null
   prevRace=r;last=time;group.visible=false
   if(d<1624||d>2744)return
  }
  last=time
  let index=0
  for(let b of birds){
   const {s,x,k,p,i,f,j,crest,a:phase,step,size,lead}=b
   const dist=s-d
   if(dist>205||dist< -148){b.start=null;continue}
   if(b.start==null&&dist<=lead){
    // Initial camera placement in photo mode may be halfway over the
    // span. Advance the flock to the appropriate point on the ascent.
    b.start=time-max(0,(lead-dist-1.3)/max(42,a.v))+b.delay
   }
   const age=b.start!=null?time-b.start:-1
   if(age>5.618)continue
   const u=max(0,age),height=smooth(u,0,1.101+.037*j)
   const reach=smooth(u,.409,2.037+.091*j)
   const crestLine=j===0?abs(f)*17.46:j===1?f*8.71:i*1.74
   const across=j===0?28.316:j===1?25.426:22.739
   const lane=x-k*reach*(across+f*(j===2?6.113:13.472))+k*.51*sin(phase+u*2.61)
   const travel=b.speed*u+reach*(j===0?6-crestLine:crestLine)
   const stream=t.sample(s+travel,lane)
   const bay=stream.y+3.08+abs(crestLine)*.161+sin(.991*u+phase)*.341
   const cruise=height*(.387+crest*(j===1?1.616:.374)+.414*cos(phase+u*1.796))
   let y=mix(-1.431+.296*sin(phase+time*1.321),bay,height)+cruise
   const pull=1-smooth(abs(lane),11.962,16.126)
   if(pull>0)y=max(y,stream.y+2.941*pull+.562)
   y+=max(0,u-2.036)*(j===2?2.357:4.961)
   const yaw=k*(.192+sin(PI*reach)*.641+.067*f+.079*sin(phase+u*.654))
   const tilt=.588*sin(PI*height)+.314*height*(1-reach)+.116*reach
   let axis=k*.311*sin(2.391*reach+phase*.382)
   m.position.set(stream.x,y,stream.z)
   m.rotation.set(tilt,-stream.heading+yaw,axis,'YXZ')
   m.scale.setScalar(size*(1-smooth(u,4.261,5.617))*smooth(dist,-148,-117))
   m.updateMatrix()
   const high=smooth(u,.01,.076)*(1-smooth(u,1.741,2.713))
   beats.setXYZ(index,step,phase,-high)
   group.setMatrixAt(index++,m.matrix)
  }
  group.count=index;group.visible=!!index
  if(index)group.instanceMatrix.needsUpdate=beats.needsUpdate=true
 }
 fly.dispose=()=>group.dispose()
 return fly
}
