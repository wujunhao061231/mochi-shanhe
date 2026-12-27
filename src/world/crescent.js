import * as T from 'three'
import {clamp,mod,mix,smooth} from '../data.js'
import {PI,TAU,basic} from '../util.js'
import {foil} from './goldFoil.js'

const {sin,cos,min,max,abs,sqrt}=Math,sea=-.968
// Cut wakes as open strokes, four tints across the rolled edge. The
// vertical crease and the reflected edge are still visible in profile.
function glazing(scene){
 const m=31,n=4,capacity=163
 const pos=new T.BufferAttribute(new Float32Array(capacity*(m+1)*n*3),3).setUsage(T.DynamicDrawUsage)
 const hue=new T.BufferAttribute(new Float32Array(capacity*(m+1)*n*4),4).setUsage(T.DynamicDrawUsage)
 let ix=[]
 for(let j=0;j<capacity;j++)for(let i=0;i<m;i++)for(let k=0;k<n-1;k++){
  const b=(j*(m+1)+i)*n+k
  ix.push(b,b+n,b+n+1,b,b+n+1,b+1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',pos);g.setAttribute('color',hue);g.setIndex(ix)
 const mat=basic('#fff',{vertexColors:true,transparent:true,side:T.DoubleSide,depthWrite:false,forceSinglePass:true})
 const batch=new T.Mesh(g,mat)
 batch.frustumCulled=false;batch.visible=false;batch.renderOrder=4
 batch.name='月牙泉·涟漪'
 scene.add(batch)
 const palette=[
  ['#0c7777','#66d7be','#fffde8','#e0f8e6'],
  ['#664437','#ebb559','#fffad3','#ffe28a'],
  ['#186068','#359d95','#a9fff0','#edf6d3'],
  ['#277b71','#87eacc','#ffffff','#c1f4ce']
 ].map(row=>row.map(c=>new T.Color(c)))
 let count=0
 const v=[.0,.463,.879,1.184],alpha=[.04,.78,1,.061]
 const seg={}
 function paint(q,path,col,depth,t,shine=1){
  if(count>=capacity||depth<.012)return
  const row=palette[col],k0=count++*(m+1)*n
  for(let i=0;i<=m;i++){
   let u=i/m
   path(u,seg)
   const a=sin(PI*u),r=1+.105*sin(u*47.32+3.14*t)+.063*sin(u*108.32-5.27*t)
   const base=i*n+k0,k=.933+.163*r+.143*sin(t*3.71+u*23.1)
   for(let h=0;h<n;h++){
    const s=v[h]*r
    let x=seg.x+s*seg.dx,y=seg.y+s*seg.dy,z=seg.z+s*seg.dz
    let c=row[h],opacity=alpha[h]*depth*min(1,a*6.17)*r
    const L=k*(h===2?shine:1)
    pos.setXYZ(base+h,q.x+x*q.right-z*q.sin,sea+y,q.z+x*q.sin+z*q.right)
    hue.setXYZW(base+h,c.r*L,c.g*L,c.b*L,opacity)
   }
  }
 }
 function end(){
  g.setDrawRange(0,count*m*(n-1)*6)
  batch.visible=pos.needsUpdate=hue.needsUpdate=count>0
  count=0
 }
 return {paint,end}
}
function lunarFace(t,s,paint,time,d,a,green,lift){
 let q=t.sample(s,-6.65+.31*sin(.062*s))
 let angle=time*1.51+.131*s
 for(let j=0;j<3;j++){
  const k=angle+1.6*j
  paint(q,(u,o)=>{
   const f=u*2-1,r=sin(PI*u),F=sin(PI*sqrt(u))
   o.x=(4.21-.361*j)*f+.174*sin(k)*r
   o.z=d*(1.6-3.35*f*f)+1.762*j+.141*sin(k+u*6.34)
   o.y=.067+.047*sin(6.4*u+k)+lift*r*(j===0?1:.366)
   o.dx=.16*f*r;o.dz=r*(j===0?1.784:.521)*(.67+.34*F)
   o.dy=r*(j===0?.779:.27)*(.961+.169*sin(5.27*u+k))
  },j===0?(green?2:1):j-1,a*(j===0?.916:.688),k,1.27)
 }
}

// The first three phases peel up a pair of fans from the contact
// patch. Their tips keep some of the car's momentum. The last impact
// sends an unbroken ring back across the water. No impact is scripted.
function foam(p,mark,time,view,final,paint,leaf,me,fx){
 const age=time-mark.t
 if(age<0||age>1.649)return
 const force=mark.n===4?final?1.273:.783:.812+.108*mark.n
 const n=me?4:2
 const little=me&&view>=2
 const v=mark.v,a=age,k=mark.s*.2181+time*.765
 for(let j=0;j<(me?6:3);j++){
  const fade=(1-smooth(a,.227,1.63))*(j<3?.814:.557)
  let w=1.31+(j<3?8.111:5.012)*a
  let angle=j*TAU/3+sin(k)*.175
  paint(p,(u,o)=>{
   let e=angle+u*2.47
   let w0=w+.877*u+.066*sin(e*14+k*.97)
   o.x=w0*sin(e)
   o.y=.056+.043*sin(11.1*u+k)
   o.z=w0*cos(e)*1.266-a*.116*v
   o.dx=.557*sin(e)*sin(PI*u)
   o.dy=.17*sin(PI*u)*(1-smooth(a,.146,.61))
   o.dz=.557*cos(e)*sin(PI*u)
  },j<3&&final?1:j<3?3:2,fade,k,1.45)
 }
 if(age>.879)return
 for(let side of [-1,1]){
  for(let j=0;j<n;j++){
   const eta=max(0,age-.013*j),f=eta*(1-.117*j)
   let fade=(1-smooth(f,.19,.666))*(j<2?.852:.674)
   paint(p,(u,o)=>{
    let front=1.06-.914*u,reach=.634+.494*front
    let arm=1.12+eta*(11+.47*j)*(.273+1.09*sin(u*PI*.69))
    let arc=sin((.12+.599*u)*PI)
    let drop=force*eta*(.48+.213*j)*8.82
    let y=max(.019,(drop*arc-eta*eta*8.47)*(.96+.126*sin(27*u+k+1.66*j)))
    let span=(little?.754:1)*force*sqrt(max(0,sin(PI*u)))*(.97+.21*sin(34*u+k+j))
    o.x=side*(arm+.36*j)
    o.z=-v*eta*front-.168*j-1.37+3.59*u
    o.y=.046+y*(j>1?.827:.314)
    o.dx=side*(.16+.49*span)*reach
    o.dy=(.56*span+y*.596)*(.72+.173*j)
    o.dz=.311*span
   },j===0?0:j===1?3:final?1:2,fade,k+j,1.593)
  }
  let steps=fx?(me?117:39):(me?17:7)
  for(let j=0;j<steps;j++){
   const h=(j*381.1723+mark.s*.157)%1,e=(j*.728343+.48*h)%1,b=(j*14.3717+.026*mark.s)%1
   const d=a-.13*b
   if(d<0)continue
   let scale=(little?.76:1)*force
   const x=1.31+(6.561+e*11.73)*d+e*.372
   const y=.17+(4+9.271*h)*scale*d-10.38*d*d
   if(y<0)continue
   const z=1.38-d*v*(1.147-.644*e)-1.9*b
   const base=.035+.051*b+.024*h,omega=1.63-.7*a+.38*e
   const hue=j%7===2?1:j%3===2?0:final&&j%5===1?3:2
   leaf(p,side*x,y,z,base,base*(1.162+e*2.994),omega*side-.336,b*TAU-5.73*a,hue,(1-smooth(d,.319,.796))*min(1,d*39))
  }
 }
}
export function crescent(o){
 if(o.t.id!==2)return
 const {t}=o,stroke=glazing(o.scene),mist=foil(o,1017,['#99eedc','#ffdc82','#fffffc','#f1bd54'])
 const q={}
 const marks=[2179,2203,2228]
 let shown=false
 return (r,prefs)=>{
  let s=mod(r.me.s,t.L),time=r.t
  if(s<1933||s>2681){
   if(shown){shown=false;stroke.end();mist.flush()}
   return
  }
  shown=true
  for(let b of r.actors){
   let skim=b.skims
   if(!skim)continue
   for(let z of skim.prints){
    if(time-z.t>1.65||Math.abs(z.s-r.me.s)>141)continue
    t.sample(z.s,z.x,0,q);q.y=sea+.054
    foam(q,z,time,r.p.camera,z.n===4&&skim.clear,stroke.paint,mist.leaf,b===r.me,prefs?.fx!==false)
   }
  }
  const a=r.me,lap=Math.floor(a.s/t.L),ran=a.skims?.lap===lap
  for(let j=0;j<marks.length;j++){
   let m=marks[j],d=m-s
   if(d< -22||d>176)continue
   const fade=smooth(d,-22,-2)*(1-smooth(d,115,176))
   const clear=ran?1-smooth(time-a.skims.prints[0].t,0,.373):1
   lunarFace(t,m,stroke.paint,time,1,fade*clear,j===2,.51+.188*sin(time*3.74+j*2.07))
   if(!ran&&d<89){
    let p=t.sample(m,-6.57);p.y=sea
    for(let i=0;i<28;i++){
     const f=i*.734217%1,u=(time*.761+.167*i)%1
     const x=(f*2-1),k=.047+.044*f
     const h=.618+sin(PI*f)*.631+2.46*u
     mist.leaf(p,3.86*x+.763*sin(5.27*u+i)*u,h,1.363-5.63*x*x+1.51*u,k,k*(1.72+.58*u),u*1.64+x*1.21,time*3.12+i,i%3,fade*sin(u*PI))
    }
   }
  }
  stroke.end();mist.flush()
 }
}
