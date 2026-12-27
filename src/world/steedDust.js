// 飞金。纸鬃每一息吐出少量碎金，破纸时裂向外侧。六车共用一批双折纸片。
// 以赛时和马蹄位置为输入，暂停不抖，重来无残影，关特效仍保留拦截主体。
import * as T from 'three'
import {PI,TAU,blobTexture,basic,geom,mesh} from '../util.js'
import {mix,rng,clamp,smooth} from '../data.js'
import {pen} from '../wash/nib.js'
import {fair} from '../paths/horseShadow.js'
import {groundInk,leaf} from './inkmarks.js'
const {sin,cos,min,max,abs}=Math
const gilt='#ffe693',sun='#fffece'
function fibres(g){
 const R=rng(313717)
 for(let j=0;j<27;j++){
  let y=11+R()*91,r=2+8*R()
  let path=Array.from({length:8},(_,i)=>{
   let t=i/7
   return [514*t,y+6*sin(t*11+j),r*(i===7||!i?.08:.86+R()*.21)]
  })
  pen(g,path,j%5===0?'#c33212':j%2?gilt:sun,324+j,5,.761,3)
 }
}
function ribbons(o){
 const n=19,list=[],uv=[]
 const v=new T.BufferAttribute(new Float32Array(2*n*6),3).setUsage(T.DynamicDrawUsage)
 for(let j=0;j<2;j++)for(let i=0;i<n;i++){
  let k=(j*n+i)*2,t=i/(n-1)
  if(i)list.push(k,k-1,k-2,k+1,k-1,k)
  uv.push(t,0,t,1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',v);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(list)
 const m=groundInk(leaf(fibres,512,128))
 const z=mesh(o.scene,g,m)
 z.visible=false;z.frustumCulled=false;z.renderOrder=2
 const q={}
 return (h,fx,seat)=>{
  z.visible=!!(h&&fx)
  if(!z.visible)return
  m.opacity=(seat?.473:.749)*min(h.page,1)
  for(let j=0;j<2;j++)for(let i=0;i<n;i++){
   const u=i/(n-1),r=TAU*u*.996+j*2.043-6.27*h.age
   const d=sin(u*PI),len=h.page*(seat?4.39:6.716)*(j?1:.764)
   const s=h.s-h.page*(.586+j*.084)-u*len
   const x=h.x+h.side*(.391+.69*u+(.566*sin(r)+.385*j)*d)
   const y=h.page*(1.541-j*.489+.367*d*cos(r)-.492*u)
   for(let k of [-1,1]){
    let dr=k*(.023+.186*d)*h.page
    o.t.sample(s,x+dr*.712*cos(r),y+dr, q)
    v.setXYZ((j*n+i)*2+(k>0),q.x,q.y,q.z)
   }
  }
  v.needsUpdate=true
 }
}
export function fireDust(o){
 const count=462,R=rng(385619),q={},temp=new T.Object3D()
 const paper=geom([-.773,0,.017,-.132,.453,0,1,0,.013,-.16,-.49,0,.063,0,.259],
  [0,1,4,1,2,4,2,3,4,3,0,4],null,[.94,.791,.65,1,1,.83,.77,.64,.43,1,.819,.6,1.286,1.237,1.163])
 const flecks=new T.InstancedMesh(paper,basic('#fff',{vertexColors:true,side:T.DoubleSide}),count)
 flecks.instanceMatrix.setUsage(T.DynamicDrawUsage)
 const shade=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),basic('#ffffff',{map:blobTexture(),transparent:true,depthWrite:false,opacity:.31}),6)
 const light=new T.InstancedMesh(new T.PlaneGeometry(1,1),basic('#ffb43e',{map:blobTexture(false),blending:T.AdditiveBlending,opacity:.179,transparent:true,depthWrite:false,side:T.DoubleSide}),6)
 const foil=['#fbd15e','#fffbca','#ffc73a','#fffcf2','#fea421','#ec4316'].map(c=>new T.Color(c)),trail=ribbons(o)
 for(let i=0;i<count;i++)flecks.setColorAt(i,foil[i%6])
 for(let p of [flecks,shade,light]){p.frustumCulled=false;p.visible=false;o.scene.add(p)}
 const bits=Array.from({length:149},()=>[R(),R(),R(),R(),R(),R()])
 let f=0,n=0
 function piece(s,x,y,tilt,roll,w,h){
  if(f>=count||w<.004||h<.001)return
  o.t.sample(s,x,y,q)
  temp.position.copy(q);temp.rotation.set(tilt,-q.heading+roll*.419,roll,'YXZ')
  temp.scale.set(w,h,h);temp.updateMatrix()
  flecks.setMatrixAt(f++,temp.matrix)
 }
 return (r,actor,fx,seat)=>{
  f=n=0
  trail(actor[0],fx,seat)
  for(let [k,a] of r.actors.entries()){
   const h=actor[k],b=a.roadArt?.lamp
   if(!b)continue
   if(h){
    o.t.sample(h.s,h.x,.068,q)
    temp.position.copy(q)
    temp.rotation.set(q.pitch,-q.heading+h.side*.487,q.bank,'YXZ')
    temp.scale.set(2.019*h.page,1,4.474*h.page)
    temp.updateMatrix();shade.setMatrixAt(n,temp.matrix)
    temp.position.y=h.at.y+1.227*h.page
    temp.rotation.set(.0,-q.heading,.0,'YXZ')
    temp.scale.set(4.704*h.page,3.856*h.page,1)
    temp.updateMatrix();light.setMatrixAt(n++,temp.matrix)
    if(!fx)continue
    const amount=k?12:39
    for(let i=0;i<amount;i++){
     const [v,u,p,j,y,z]=bits[i]
     const age=(v+h.age*(2.146+j))%1
     const w=(.032+p*.084)*sin(PI*age)*h.page
     const hoof=i%3===0
     const height=(hoof?.089+age*(.271+.762*u):1.641-.644*age+(.318+z)*sin(PI*age)*cos(age*4+v*TAU))*h.page
     piece(h.s-age*(seat?3.44:5.6)-j*.873,h.x+h.side*(.06+age*1.328+y-.449),height,2.643*p+age,age*5.63+u*4,w*(hoof?.611:1.21),w*.651)
    }
   }
   if(!fx||abs(a.s-r.me.s)>87||a.route)continue
   const side=b.side||1
   const tear=b.caught?r.t-b.caught:12
   const leap=b.ride?r.t-b.ride:9
   const ash=tear<.694
   let v=ash?tear:leap
   if(v<0||v>.768)continue
   let num=k?24:ash?148:82
   for(let j=0;j<num;j++){
    const [phase,offset,m,p,height,delay]=bits[j]
    const u=(v-.145*delay)/.535
    if(u<=0||u>=1)continue
    const swell=1-(1-u)**3,theta=TAU*phase+u*1.028
    const w=(ash?.198:.111)*(.419+m)*sin(PI*u)
    const y=.417+(ash?1.237:.626)+sin(theta)*swell*(.562+p)+height*1.404*sin(u*PI)-u*u
    const dx=(ash?4.136:1.856)+swell*((ash?1.972:1.106)*cos(theta)+2.26*offset)
    piece(a.s+(ash?3.84:1.84)-u*(4.96+p*4),a.x+side*dx,max(.1,y),u*6.85+phase*7,theta+u*1.372,w*(ash?1.6:1.121),w*.914)
   }
  }
  for(let o of [flecks,light,shade]){
   o.count=o===flecks?f:n
   o.visible=o.count>0&&(o!==light||fx)
   if(o.visible)o.instanceMatrix.needsUpdate=true
  }
 }
}
