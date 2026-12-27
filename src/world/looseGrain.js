// 用轮后到簸箕之间的风迹做引笔，再把飞白送到前面的弯心。
// 谷屑为双面立体小穗，左右两绺在路缘升起。车手视线中间只留近地扫过的薄光。
import * as T from 'three'
import {basic,geom,mesh,color,PI,TAU} from '../util.js'
import {mix,clamp,rng,smooth} from '../data.js'
import {leaf,groundInk} from './inkmarks.js'
import {pen} from '../wash/nib.js'
import {fan} from '../paths/riceFan.js'
const {abs,cos,sin,min,max,sqrt,floor}=Math
function kernel(){
 const v=[],i=[],c=[]
 const ink=['#aa4c13','#ffb025','#ffe17a','#fffecc','#ef961d','#ffd566'].map(color)
 for(let j=0;j<5;j++){
  let t=j/4,s=.175*sqrt(sin(PI*t))+.001
  for(let k=0;k<5;k++){
   let a=k*TAU/5,u=j*5+k,w=j*5+(k+1)%5
   v.push(t-.5,cos(a)*s-.199*t*t,sin(a)*s*.81)
   if(j)i.push(u,w,w-5,w-5,u-5,u)
   c.push(...ink[(j>3||j===0)?0:k+1].toArray())
  }
 }
 v.push(.912,-.45,0);i.push(15,16,25)
 c.push(1,.814,.357)
 return geom(v,i,null,c)
}
function threads(g){
 const R=rng(4191)
 for(let j=0;j<13;j++){
  const s=12+j*8.227,d=.11+9.58*R()**2
  let pts=[]
  for(let i=0;i<=9;i++){
   const q=i/9,a=.38+.61*sin(q*PI)
   pts.push([43+q*466+R()*17,s+R()*3+10*cos(q*PI*2+j*.188),i===0||i===9?.134:d*a])
  }
  pen(g,pts,j%5===0?'#bc5d18':j%2?'#ffe99c':'#fffadd',j*71+784,6,j%4?.86:.94,2.67)
 }
}
function plume(o){
 const count=8,n=31
 const v=new T.BufferAttribute(new Float32Array(count*n*6),3).setUsage(T.DynamicDrawUsage)
 const ix=[],uv=[]
 for(let j=0;j<count;j++)for(let i=0;i<n;i++){
  const k=(j*n+i)*2,u=i/(n-1)
  if(i)ix.push(k-2,k-1,k,k,k-1,k+1)
  uv.push(u,0,u,1)
 }
 const geo=new T.BufferGeometry()
 geo.setIndex(ix);geo.setAttribute('position',v);geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 const material=groundInk(leaf(threads,576,128)),obj=mesh(o.scene,geo,material)
 obj.visible=false;obj.frustumCulled=false;obj.renderOrder=1
 const p={},q={}
 return (w,d,s,fx,cabin,myX)=>{
  const alpha=w?smooth(d,0,.149)*(1-smooth(d,.88,1.393)):0
  obj.visible=!!(alpha&&s>w.s-161&&s<w.s+166)
  if(!obj.visible)return
  const head=w.s+min(fan.reach,d*fan.speed)
  material.opacity=alpha*(fx?.836:.434)
  for(let j=0;j<count;j++){
   let k=j&1?1:-1,a=floor(j*.5)
   const roll=d*2.55+.815*a
   for(let i=0;i<n;i++){
    const u=i/(n-1),t=sin(PI*u),reach=(1-u)*(a===0?26:23+12*a)
    const z=head-reach-4*a+11*t
    const f=smooth(z,w.s-4,w.s+16)
    const r=roll+u*(5.14+a*.532),wave=sin(r)
    o.t.sample(z,0,0,p)
    const brim=k*(k>0?p.rightEdge:p.left),outside=(a===1||a===2)
    const x=mix(w.x,brim*(outside?.874+.166*wave:.619+.273*wave)+k*1.13*t,f)
    const y=.137+f*(outside?(1.49+a*.772+wave*1.218+.872*cos(1.15*r))*t+.12:.073+t*(a===3?.818:.426))
    const ease=cabin?smooth(abs(z-s)+abs(x-myX)*.747,3.77,10.74):1
    const h=(.157+.145*a+.28*sin((u+.35)*PI)**2)*t*max(.03,f)*ease
    for(let sign of [-1,1]){
     const zz=sign*h
     o.t.sample(z,x+zz*cos(r),y+zz*.648*sin(r),q)
     v.setXYZ((j*n+i)*2+(sign>0),q.x,q.y,q.z)
    }
   }
  }
  v.needsUpdate=true
 }
}
export function gust(o){
 const count=386,R=rng(310601),atm=basic(0xffffff,{vertexColors:true,side:T.DoubleSide})
 const seeds=new T.InstancedMesh(kernel(),atm,count),at=new T.Object3D()
 const line=plume(o),p={},q={}
 o.scene.add(seeds);seeds.frustumCulled=false;seeds.visible=false
 seeds.instanceMatrix.setUsage(T.DynamicDrawUsage)
 const kernels=Array.from({length:count},(_,i)=>[i%2?1:-1,R(),R(),R(),R(),R(),R(),R()])
 let index=0,cabin=false,camX=0,camY=0,camZ=0
 function particle(z,x,y,dir,spin,w,l){
  if(l<.011||index>=count)return
  o.t.sample(z,x,y,q)
  // 镜头邻近的谷屑在进入挡风玻璃之前渐收，不允许贴屏变成大片色块。
  const d2=(camX-q.x)**2+(camY-q.y)**2+(camZ-q.z)**2
  l*=cabin?smooth(d2,9,90)*.728:smooth(d2,2.77,17)
  if(l<.013)return
  at.position.set(q.x,q.y,q.z)
  at.rotation.set(spin,-q.heading+dir,w,'YXZ')
  at.scale.set(l,l,l)
  at.updateMatrix()
  seeds.setMatrixAt(index++,at.matrix)
 }
 return (r,s,w,fx,hood,eye)=>{
  cabin=hood;camX=eye.x;camY=eye.y;camZ=eye.z
  const a=r.me,b=a.roadArt?.husk,d=w?r.t-w.t:99
  const now=r.t
  line(w,d,s,fx,cabin,a.x)
  seeds.visible=false
  if(s<6758||s>7267||!fx||a.route)return
  index=0
  if(w&&d>=0&&d<1.642){
   const head=w.s+min(fan.reach,d*fan.speed)
   const a1=smooth(d,0,.047)*(1-smooth(d,1.15,1.59))
   for(let i=0;i<245;i++){
    const [k,h,phi,breadth,rise,off,l,rot]=kernels[i]
    let e=d-h*.266
    if(e<=0)continue
    const z=head-h*36-off*14+5*cos(13*e+phi*4)
    const u=smooth(z,w.s-5,w.s+16)
    if(!u||z<s-17)continue
    o.t.sample(z,0,0,p)
    const fold=rot*5+11*d+h*1.58
    const x0=k*(k>0?p.rightEdge:p.left)
    const x=mix(w.x,x0*(.472+.542*breadth+.149*sin(fold)),u)
    const amp=smooth(abs(x)/abs(x0),.334,.873)
    let y=.11+u*(.47*rise+.389*(1+sin(fold))+amp*(.11+2.44*rise+1.23*(1+cos(fold))))
    const len=(.089+.533*l)*a1*u
    particle(z,x,y,PI*phi,fold+off*7,h+e*(9*l+3),len)
   }
   const trace=w.clean
   if(trace&&r.t-trace.t<.5){
    const age=(r.t-trace.t)*2
    for(let i=0;i<33;i++){
     const [k,z,x,y]=kernels[i]
     particle(trace.s+age*11*z,trace.x+age*4*k*x,.2+y*7*age*(1-age),PI*y,z*7,age*4,.394*(1-age))
    }
   }
  }
  if(b?.first&&s<7122&&now-(b.out||b.big||b.first)<1.131){
   let stop=a.wall||a.rubbing||a.air||a.scatter
   let drive=b.out?smooth(.58-(now-b.out),0,.43):b.active?1:0
   for(let j=0;!stop&&j<104&&drive>0;j++){
    const [k,x,t,height,len,h,vel,ang]=kernels[261+j]
    const u=(now*(.819+h*1.31)+x)%1
    let spread=smooth(b.best,3,10)
    let w=(.741+spread*.533)*sin(PI*u)
    const z=s+2.039+1.476*t-(3.34+4.5*vel)*u
    let sx=a.x+(k>0?1:-1)*(1.23+u*(1.22+4.307*len))-.19*a.vx*u
    let sy=.1+(.38+1.266*height)*w
    particle(z,sx,sy,k*(.577+t),TAU*h+10*ang*u,k*(3*vel+u*7),(.064+.363*ang)*w*drive)
   }
  }
  seeds.count=index;seeds.visible=index>0
  if(index)seeds.instanceMatrix.needsUpdate=true
 }
}
