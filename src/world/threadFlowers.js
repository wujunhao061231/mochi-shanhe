import * as T from 'three'
import {PI,TAU,basic} from '../util.js'
import {rng,mix,smooth,clamp,mod} from '../data.js'
import {post} from '../dragonRace.js'
const {sin,cos,max,min,exp,abs}=Math

// Three pairs of fire trees grow from the banks beyond the second drum.
// The filament and its breaking beads share the same ballistic curve.
// Keep the centre open even in a low cockpit, using world depth.
export function threadFlowers(o){
 const R=rng(68993),list=[],g=new T.BufferGeometry(),ix=[],col=[]
 const palette=['#ffdf83','#fff2be','#ffb546','#ff7024','#fcd06a','#cdfce4','#ed5521'].map(c=>new T.Color(c))
 const cloud=[
  [9710,12.81,5.61,-.07,11.72,1],[9741,-16.99,10.8,-.02,14.41,-1],
  [9792,18.1,18.381,.247,16.6,1],[9813,-24.651,18.8,.471,18.31,-1],
  [9836,17.381,25.731,.719,17.7,1],[9836,-27.32,24.142,.836,18.31,-1]
 ]
 let n=0
 for(let [s,x,h,delay,size,k] of cloud){
  const p=o.t.sample(s,x,h)
  for(let i=0;i<111;i++){
   let sprig=i<20,ray=i<55,drip=i>=55
   const petals=i%10
   let a=ray?TAU*(petals+.071+.027*R())/10+(.124*Math.floor(i/10)+.071)*k:TAU*R()
   let shell=sprig?1:ray?.64+(i%2)*.19:.51+.589*R()
   const dir=shell*size*(.81+.24*R()),side=cos(a)*dir
   const surge=sin(a)*dir+.177*size
   let r=R()-.5
   const j=ray?11:2
   let d=R(),life=.716+.652*R()
   let c=palette[sprig?(i%2?0:2):ray?(i%3?4:k<0?5:3):[0,1,3,1,1,4,6][i%7]]
   list.push({s,p,delay:delay+.049*d,dir,side,surge,depth:r*.78*size,life,j,a,k,drip,tint:R(),width:ray?.079+R()*.061:.068+R()*.092})
   for(let l=0;l<=j;l++){
    const f=l/j
    let val=drip?1.863:1.138-.46*f
    col.push(val*c.r,val*c.g,val*c.b)
    let z=drip?2.247:1.938
    col.push(z*c.r,z*c.g,z*c.b)
    if(l)ix.push(n-2,n-1,n,n,n-1,n+1)
    n+=2
   }
  }
 }
 const points=new T.BufferAttribute(new Float32Array(3*n),3).setUsage(T.DynamicDrawUsage)
 g.setAttribute('position',points)
 g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 g.setIndex(ix)
 const m=new T.Mesh(g,basic('#fff',{vertexColors:true,transparent:true,side:T.DoubleSide,opacity:.925,depthWrite:false}))
 m.visible=false;m.frustumCulled=false;m.userData.noReflection=true
 o.scene.add(m)
 return (r,eye,prefs)=>{
  const h=r?.me?.standard
  const done=h&&h.finish>=0,won=done&&r.actors[h.finish]===r.me
  let age=done?r.t-h.endTime:99
  m.visible=age>=0&&age<2.421&&prefs?.fx!==false&&mod(r.me.s,o.t.L)>post-252
  if(!m.visible)return
  m.material.opacity=won?.947:.625
  let index=0
  for(let {p,delay,side,surge,depth,life,j,k,drip,tint,a,width} of list){
   const now=age-delay
   let fade=(1-smooth(now/life,.51,1))*smooth(now,-.03,.081)
   if(!fade||!won&&delay>.54){
    points.array.fill(0,index*3,(index+2*j+2)*3)
    index+=2*j+2
    continue
   }
   for(let i=0;i<=j;i++){
    let u=i/j,t=max(0,now-u*(drip?.027:.352+.189*tint))
    let t2=t*t,d=1-exp(-3*t)
    let sway=.646*sin(a*7+k*3.48*t)*d
    let x=side*d+sway+2.091*t2,h=surge*d-8.737*t2
    let z=depth*d
    let w=width*fade*min(t*14,1)*(delay>.1?1.376:1)
    if(drip)w*=i===1?1.023:.067
    else w*=(1-smooth(u,.018,1))*(1-.491*sin(a*56+t*49))
    let cx=p.x+p.right*x-p.sin*z,cy=p.y+h,cz=p.z+p.sin*x+p.right*z
    let eyeDist=(cx-eye.x)**2+(cy-eye.y)**2+(cz-eye.z)**2
    w*=smooth(eyeDist,17,117)
    for(let l=-1;l<=1;l+=2){
     points.setXYZ(index++,cx+l*p.right*w*sin(a),cy-l*w*cos(a),cz+l*p.sin*w*sin(a))
    }
   }
  }
  points.needsUpdate=true
 }
}
