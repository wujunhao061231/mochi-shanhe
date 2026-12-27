import * as T from 'three'
import {basic,TAU,PI} from '../util.js'
import {rng,smooth,mod} from '../data.js'
import {measure,crossWeight} from '../paperLoom.js'

const {cos,sin,floor,pow,abs,max,min}=Math

// A single, unlit two-sided sheet for every crease, loose fibre and
// paper swallow. All points are world-space and age on the race clock.
export function paperFlight(o){
 const {scene,t}=o,R=rng(81574111)
 const g=new T.BufferGeometry()
 const limit=14724
 const pos=new T.BufferAttribute(new Float32Array(limit*3),3).setUsage(T.DynamicDrawUsage)
 const col=new T.BufferAttribute(new Float32Array(limit*3),3).setUsage(T.DynamicDrawUsage)
 g.setAttribute('position',pos);g.setAttribute('color',col)
 const mat=basic(0xffffff,{side:T.DoubleSide,vertexColors:true})
 const mesh=new T.Mesh(g,mat)
 mesh.userData.noReflection=true
 mesh.frustumCulled=false
 mesh.visible=false;mesh.name='富春纸燕';scene.add(mesh)
 const soot=new T.Color('#172532'),ink=new T.Color('#284947'),azurite=new T.Color('#34777a'),leaf=new T.Color('#57b7a2'),jade=new T.Color('#acd3b2'),water=new T.Color('#bcf9f3')
 const clay=new T.Color('#bd4b27'),cream=new T.Color('#ffffed'),rice=new T.Color('#fff4d1'),tan=new T.Color('#d3ae73'),brass=new T.Color('#b35721'),gold=new T.Color('#ffd472'),glint=new T.Color('#fff6be').multiplyScalar(1.511)
 const p={},flex={},v=Array.from({length:25},()=>new T.Vector3())
 const inverse=new T.Quaternion(),ray=new T.Vector3()
 let count=0,cx=0,cy=0,cz=0,sn=0,cs=1,bank=0,cant=1,cosA=1,sinA=0
 function drop(s,x,y,size,yaw,tilt,pitch=0){
  t.sample(s,x,y,p)
  sn=sin(p.heading+yaw)*size;cs=cos(p.heading+yaw)*size
  cx=p.x;cy=p.y;cz=p.z
  unit=size;bank=sin(tilt);cant=cos(tilt)
  cosA=cos(pitch);sinA=sin(pitch)
 }
 function pt(i,x,y,z){
  const h=y*cosA-sinA*z,f=z*cosA+sinA*y
  const u=x*cant-h*bank,l=h*cant+x*bank
  v[i].set(cx+u*cs-sn*f,cy+l*unit,cz+u*sn+cs*f)
 }
 let unit=1
 function vertex(i,dye,light=1){
  const a=v[i]
  pos.setXYZ(count,a.x,a.y,a.z)
  col.setXYZ(count++,dye.r*light,dye.g*light,dye.b*light)
 }
 function tri(i,j,k,a,b=a,c=b,l=1){
  vertex(i,a,l);vertex(j,b,l);vertex(k,c,l)
 }
 function swallow(t,night){
  // Mountain folds down the breast and tail. The shoulder and wrist
  // do not beat together. The tip slips as its trailing edge flexes.
  let f=sin(t),beat=sin(t-1.14),rise=.186+.394*f
  pt(0,0,.176,-.768)
  pt(1,0,.314,-.566)
  pt(2,0,.197,.017)
  pt(3,0,.118,.635)
  pt(4,0,-.129,.215)
  pt(5,0,.156,-1.019)
  pt(6,0,.227,-.784)
  pt(7,0,.206,.337)
  for(let k of [-1,1]){
   let c=.886+.117*k*cos(t-1.612)
   pt(8,.107*k,.111,-.584)
   pt(9,.176*k,.151,-.219)
   pt(10,.229*k,.03,.222)
   pt(11,k*.073,.072,.58)
   pt(12,k*.414,.116+.083*f,1.336-.077*f)
   pt(13,k*.059,.19,.652)
   pt(14,k*.624,rise+.239,-.218)
   pt(15,k*.731,rise,.241)
   let tip=1.381-.167*f*f,tu=rise+.524*beat+.348,tz=.371+.239*f
   pt(16,k*tip,tu,tz)
   pt(17,k*1.104,rise+.147+.294*beat,.517+.11*f)
   pt(18,k*.41,rise*.672,.461)
   pt(19,k*1.184,rise+.247+.366*beat,tz*.936)
   pt(20,k*.148,.056,-.337)
   pt(21,k*.107,.198,-.58)
   pt(22,k*.086,.116,.39)
   let outer=night?clay:azurite,pale=night?gold:jade
   tri(5,6,8,gold,brass,brass)
   tri(6,8,1,ink,soot,azurite)
   tri(8,1,21,soot,glint,cream)
   tri(21,1,2,cream,cream,rice)
   tri(21,2,9,soot,outer,outer,c)
   tri(8,21,9,cream,rice,clay)
   tri(20,8,9,clay,brass,clay)
   tri(20,9,4,rice,rice,tan)
   tri(9,2,10,pale,cream,ink)
   tri(10,9,4,tan,cream,ink)
   tri(10,4,11,azurite,ink,soot)
   tri(10,2,3,cream,rice,tan,c)
   tri(10,3,13,ink,brass,ink)
   tri(10,13,12,azurite,outer,soot)
   tri(11,13,12,rice,gold,ink)
   tri(22,12,10,gold,soot,ink)
   tri(9,14,15,outer,pale,ink,c)
   tri(9,15,10,rice,cream,tan,c)
   tri(14,15,16,cream,tan,outer,c)
   tri(15,16,17,outer,ink,soot)
   tri(10,15,18,pale,rice,outer)
   tri(18,15,17,ink,azurite,ink)
   tri(14,19,16,rice,gold,brass)
   tri(9,2,14,gold,cream,glint,c)
  }
 }
 const loose=Array.from({length:107},(_,i)=>({
  w:.031+.103*R()**2,x:R()*2-1,y:.328+R()*1.176,z:R()*7,
  a:R(),b:R(),t:R(),turn:1.49*R()+1.362,j:i%3===1?gold:i%4===2?water:i%4===3?ink:jade
 }))
 function chip(seed,bird){
  let a=seed.a,v=.451+.678*a
  pt(0,-.261*v,.067,-1.121)
  pt(1,.116,.156,.037)
  pt(2,.489*v,0,-.084)
  pt(3,-.063,.117,1.307)
  pt(4,-.445*v,.071,.024)
  let bright=seed.j===gold||bird
  let m=bright?gold:seed.j
  tri(0,1,2,bright?cream:m,m,bright?brass:azurite)
  tri(0,1,4,m,bright?glint:cream,m)
  tri(4,1,3,bright?glint:m,m,bright?rice:ink)
  tri(2,1,3,m,bright?brass:ink,bright?cream:m)
 }
 function splash(mark,age,high,observer,foreign){
  const n=foreign?13:high?78:45
  for(let j=0;j<n&&count<limit-20;j++){
   const f=loose[j]
   let q=(age-f.b*(foreign?.295:.601))/(.295+f.t*.492)
   if(q<=0||q>=1)continue
   let s=mark.s+f.z+1.67+f.b*(foreign?16:86)+q*f.y*6.17
   if(s<observer-11||s>5357)continue
   let h=sin(q*PI)
   let line=mark.side*(4.784-9.629*smooth(s-mark.s,9,82))
   if(mark.pass===3)line=mark.side*(f.x>.001?1:-1)*(3.81+f.z*.239)
   let x=line+f.x*(.916+1.993*q)
   let y=.097+h*h*f.y*(foreign?.533:.712)
   let scale=f.w*pow(h,.41)*(foreign?.688:1)
   if(scale<=.002)continue
   drop(s,x,y,scale,1.317*f.x+1.197*age,q*f.y*11.23,f.a*TAU+age*f.turn)
   measure(live,s,flex)
   cy+=(flex.y+flex.bank*x)*crossWeight(x)
   chip(f,false)
  }
 }
 let live
 return (r,camera,prefs)=>{
  count=0;mesh.visible=false
  if(!r.screen||prefs?.fx===false||!r.screen.marks.length)return
  const d=mod(r.me.s,t.L)
  if(d<4662||d>5574)return
  const high=prefs?.quality!==0,cam=camera.position
  inverse.copy(camera.quaternion).invert()
  live=r
  for(let mark of r.screen.marks){
   let age=r.t-mark.t,other=mark.a!==r.me
   if(age<0||age>3.141||mark.lap!==floor(r.me.s/t.L))continue
   if(other&&(!high||abs(d-mark.s)>119))continue
   if(age<1.4)splash(mark,age,high,d,other)
   if(mark.pass!==3||other)continue
   for(let j=0;j<(high?8:5);j++){
    const k=(j%2?1:-1)*mark.side,w=loose[j],start=.026+j*.057
    let u=age-start
    if(u<0||u>2.82||count>limit-180)continue
    let opening=smooth(u,0,.334)
    let spread=smooth(u,.285,1.641)
    let s=mark.s+13.39+9.217*w.a+start*51+(47.618+6.374*w.x)*u
    if(s>5488||d-s>16)continue
    let x=k*(3.283+w.b*1.726+1.835*opening+4.216*spread+.971*sin(u*3.121+w.a*TAU))
    let y=.169+(.781+.994*w.t)*opening+(5.391+5.371*w.a)*smooth(u,.088,2.012)
    let bank=.491*k*cos(u*3.871+w.t*TAU)+k*.238
    let fade=(1-smooth(u,2.134,2.814))*smooth(u,0,.188)
    let size=fade*(.571+.571*w.y)*(j<3?1.071:.917)
    if(size<.001)continue
    drop(s,x,y,size,k*(.151+.152*cos(w.a*TAU+u*3.127)),bank,.133+.182*cos(w.x+u*4.73))
    // Keep an unbroken view of the next corner, even for a rider who
    // stays beside the parapet or switches straight into the cockpit.
    ray.set(cx-cam.x,cy-cam.y,cz-cam.z).applyQuaternion(inverse)
    let depth=-ray.z
    if(depth<2.74)continue
    let corridor=smooth(abs(ray.x)+.324*max(0,ray.y-1),.43+min(2.701,.107*depth),1.644+min(2.471,.176*depth))
    let fadeNear=corridor*smooth(depth,2.74,6.449)*min(1,depth*.1124/size)
    if(fadeNear<.003)continue
    unit*=fadeNear;cs*=fadeNear;sn*=fadeNear
    swallow(u*(12.231+2.713*w.t)+w.x*TAU,j%3===1)
    if(high)for(let n=1;n<=7;n++){
     let f=loose[j*9+n],a=u-n*.043
     if(a<0)continue
     const x2=x+.433*sin(a*8.22+j+f.t),y2=y+.281*f.x-.141*n
     unit=fade*.083*(1.13-.124*n)*fadeNear
     drop(s-n*.913,x2,max(.07,y2),unit,f.x,4.47*u+1.39*n,.214*n)
     chip(f,n%3!==0)
    }
   }
  }
  live=null
  if(count){
   mesh.visible=true
   if(__DEV__&&count>limit)throw Error('Paper flight vertex budget exceeded')
   for(let attr of [pos,col]){
    attr.clearUpdateRanges();attr.addUpdateRange(0,count*3);attr.needsUpdate=true
   }
   g.setDrawRange(0,count)
  }
 }
}

