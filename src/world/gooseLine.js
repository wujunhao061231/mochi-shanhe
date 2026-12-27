// 归雁比云阶的仙鹤短喙、宽身、短足。翅膀内侧的覆羽和外侧的长翎分别随肩腕摆动。
import * as T from 'three'
import {Quill} from '../atelier/quill.js'
import {PI,TAU} from '../util.js'
import {smooth,clamp,mod,mix,rng} from '../data.js'
const {min,max,abs,sin,cos,atan2,sqrt}=Math
export function goose(){
 const q=new Quill(875147,true)
 const ink='#19222a',clay='#653a2b',sepia='#523a30',neck='#372b29',red='#cb6c3e',ash='#977965',beige='#f3dab5',ivory='#fff2d4'
 q.oval([0,.032,.018],[.148,.142,.424],ash,{n:15,m:8,shade:sepia,grade:-1})
 q.oval([0,-.052,.116],[.129,.091,.317],beige,{n:11,m:6,shade:ash,grade:-1})
 q.line([[0,.032,-.229,.119],[0,.063,-.345,.106],[0,.099,-.489,.081],[0,.151,-.664,.062],[0,.184,-.757,.058]],neck,.066,{m:7,n:12,shade:ink})
 q.oval([0,.198,-.792],[.082,.084,.126],neck,{n:9,m:5,shade:ink,grade:-1})
 q.line([[0,.174,-.857,.051],[0,.166,-.979,.029],[0,.147,-1.028,.014]],red,.046,{n:6,m:6,shade:clay})
 q.oval([0,.145,-1.028],[.017,.012,.017],ink,{n:6,m:4})
 q.pair(()=>{
  q.oval([.073,.219,-.834],[.012,.013,.012],ink,{n:5,m:3})
  q.oval([.081,.22,-.836],[.004,.005,.005],beige,{n:4,m:3})
  q.ribbon([[.061,.188,-.917,.014],[.085,.164,-.796,.049],[.059,.172,-.723,.009]],beige,{axis:'y',m:3,n:5,shade:ash})
  q.line([[.054,-.108,.192,.021],[.059,-.094,.351,.016],[.064,-.074,.508,.016]],red,.016,{m:4,n:5,shade:clay})
  q.ribbon([[.049,-.069,.409,.023],[.063,-.101,.493,.035],[.071,-.071,.548,.026]],clay,{m:3,n:4})
  for(let k=0;k<4;k++)q.ribbon([[.024,.029,.26,.041],[.031*k,.058,.431,.054],[.048*k,.083,.562-.017*k,.013]],k===3?beige:ink,{m:2,n:4,shade:neck})
  q.add(11,5,(u,v)=>{
   let feather=sin(PI*u)**.725
   return [.066+u*1.035,.018+.068*feather+.083*sin(PI*v),-.184-.069*feather+.121*u**4+(.41+.152*feather-.212*u)*v]
  },sepia,{shade:ash})
  for(let k=0;k<14;k++){
   const v=k/13,x=.146+.887*v,z=-.096+.074*v**2,d=smooth(v,.462,.961)
   const w=.068+.026*d
   q.ribbon([[x,.092,z,w],[x+.086,.076,z+.149,.089],[x+.109+.341*d,.053,z+.341-.017*d,.071],[x+.17+.431*d,.027,z+.493-.182*d,.009]],v<.576?k%3?sepia:ash:ink,{n:6,m:2,axis:'x',shade:v<.576?neck:sepia})
   q.ribbon([[x,.109,z,w],[x+.074,.122,z+.131,.071],[x+.118+.167*d,.083,z+.22,.014]],ash,{n:4,m:2,axis:'x',shade:sepia})
   q.ribbon([[x,.126,z+.055,.008],[x+.061,.131,z+.129,.01],[x+.13+.154*d,.091,z+.233,.005]],beige,{n:4,m:1,axis:'x',shade:ash})
  }
 })
 const g=q.build(),rgb=g.attributes.color.array
 for(let i=0;i<rgb.length;i++)rgb[i]*=rgb[i]
 return g
}
// 从山壁前掠过栈顶。过门时首雁领起，后排错开一拍，再从内圈上空转向夕阳。
export function flightOfGeese(scene,t,material){
 const n=9,g=goose(),poses=new T.InstancedBufferAttribute(new Float32Array(n*3),3)
 g.setAttribute('beating',poses)
 const flock=new T.InstancedMesh(g,material,n)
 flock.instanceMatrix.setUsage(T.DynamicDrawUsage);flock.frustumCulled=false;scene.add(flock)
 const matrix=new T.Object3D(),R=rng(87446)
 const team=Array.from({length:n},(_,i)=>{
  const j=i+1>>1,k=i===0?0:i%2?1:-1
  return {l:j*k*7.653,lag:j*.199,delay:j*.098,beat:5.712+.737*R(),seed:TAU*R(),height:1.81*R()+j*.511,size:i===0?2.042:1.612+.322*R()}
 })
 const track=(v,l,bank)=>{
  const first=max(0,-v),deep=max(v-2.8,0)
  const x=-430+15.31*v+1.38*first*first+.427*deep*deep
  const z=-275-13.116*v+.94*v*v
  const dx=15.31-2.76*first+.854*deep,dz=-13.116+1.88*v
  let a=atan2(-dx,-dz)
  return [x+cos(a)*l,391.741+bank+1.42*cos(v*1.26)+max(0,v-2.62)*5.349+first*first*4.168,z-sin(a)*l,a]
 }
 let begin=null,lap=0
 function update(time,eye,r){
  flock.visible=false
  if(!r)return
  const s=mod(r.me.s,t.L),cycle=Math.floor(r.me.s/t.L)
  if(s<10801||s>11636||lap!==cycle||begin!=null&&time<begin-6){begin=null;lap=cycle}
  if(s<10801||s>11636)return
  if(begin==null&&s>=11068)begin=time-clamp((s-11068)/62,0,10)
  // 缓慢滑翔入画。在栈上停留不会令雁阵悬停，也不会反复生成。
  let age=begin==null?-3.578:(time-begin-1.323)
  if(age>13.36)return
  const b=r.me.roadArt?.bow
  let count=0
  for(let {l,lag,delay,beat,seed,height,size} of team){
   const d=age-lag,y=b&&b.kick>0?r.t-b.kick-delay:-90
   const lift=smooth(y,0,1.276)
   const [x,h,z,a]=track(d,l,height+lift*4.47)
   let m=sin(seed+d*beat)
   matrix.position.set(x,h+.186*m,z)
   const pitch=.048+.188*sin(y*1.79)*lift*(1-smooth(y,1.126,2.213))+.036*cos(d)
   matrix.rotation.set(pitch,a,-.16+.033*m+.129*lift,'YXZ')
   const fade=smooth(age,-3.558,-1.241)*(1-smooth(age,10,13.36))
   matrix.scale.setScalar(size*fade)
   poses.setXYZ(count,beat,seed,-sin(PI*smooth(y,0,2.576)))
   matrix.updateMatrix();flock.setMatrixAt(count++,matrix.matrix)
  }
  flock.count=count;flock.visible=age>-3.558
  flock.instanceMatrix.needsUpdate=poses.needsUpdate=true
 }
 update.dispose=()=>{flock.dispose();g.dispose()}
 return update
}
