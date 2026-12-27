import * as T from 'three'
import {basic,PI,TAU} from '../util.js'
import {mod,clamp,smooth} from '../data.js'
import {filament} from './lanternStreet.js'
const {cos,sin,abs,min,max,sqrt,floor}=Math

// One stream of folded gold leaf, mineral flakes and coloured pieces of
// silk. They are double sided with a distinct rim and two faces, so that
// those seen against a pale sky retain colour as they turn.
export function foil(o,capacity=484,colors=['#ffe78a','#21c9c1','#ee5a23','#fff6cb','#b02d18']){
 const pos=new T.BufferAttribute(new Float32Array(capacity*6*3),3).setUsage(T.DynamicDrawUsage)
 const col=new T.BufferAttribute(new Float32Array(capacity*6*4),4).setUsage(T.DynamicDrawUsage)
 const ix=[]
 for(let i=0;i<capacity;i++){
  let a=i*6
  ix.push(a,a+1,a+4,a+4,a+1,a+3,a+1,a+2,a+3,a+2,a+5,a+3)
 }
 let g=new T.BufferGeometry()
 g.setAttribute('position',pos);g.setAttribute('color',col);g.setIndex(ix)
 let m=basic('#fff',{vertexColors:true,transparent:true,side:T.DoubleSide,depthWrite:false,forceSinglePass:true})
 // A loose leaf may end up between the eye and the windscreen as
 // a fast car overtakes it. Extinguish it before it reaches the lens.
 m.onBeforeCompile=sh=>{
  sh.vertexShader=sh.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   #ifdef USE_COLOR_ALPHA
    vColor.a*=smoothstep(1.82,6.117,-mvPosition.z);
   #endif
  `)
 }
 m.customProgramCacheKey=()=>'foldedLeafLens'
 let batch=new T.Mesh(g,m)
 batch.visible=false;batch.frustumCulled=false;batch.renderOrder=4
 o.scene.add(batch)
 const palette=colors.map(c=>new T.Color(c))
 let n=0
 function leaf(q,x,y,z,w,h,a,b,c,opacity=1){
  if(n>=capacity||w<=.0003||h<=.0005||opacity<.006)return
  const p=x*q.right-z*q.sin+q.x,s=x*q.sin+z*q.right+q.z,f=y+q.y
  const ca=cos(a),sa=sin(a),kb=cos(b),sb=sin(b)
  const u=w*ca*kb,v=-w*sa*kb,r=w*sb
  const k=sa*h,l=ca*h
  const fill=palette[c],low=.37+.411*abs(cos(a+b)),hi=1.37+.42*abs(sin(b))
  let j=n++*6
  function point(i,side,along,fold,tone){
   let rx=side*u+along*k,rz=side*r+fold
   pos.setXYZ(j+i,p+q.right*rx-q.sin*rz,f+side*v+along*l,s+q.sin*rx+q.right*rz)
   col.setXYZW(j+i,fill.r*tone,fill.g*tone,fill.b*tone,opacity)
  }
  point(0,-1,.12,0,low)
  point(1,0,.42,w*.35,hi)
  point(2,.779,.3,0,1.02)
  point(3,.131,-1.09,0,.65)
  point(4,-.112,.981,0,1.48)
  point(5,.84,-.396,0,low)
 }
 function flush(){
  g.setDrawRange(0,n*12)
  batch.visible=pos.needsUpdate=col.needsUpdate=n>0
  n=0
 }
 return {leaf,flush}
}

export function notesInAir(o){
 const dust=foil(o,685),spark=filament(o,112)
 const scratch=new T.Vector3(),tmp={}
 const pair=[-1,1]
 return r=>{
  for(let car of r.actors){
   let w=car.lyre
   if(!w||car.scatter||car.out)continue
   const stage=mod(car.s,o.t.L)
   if(stage<7745||stage>8021)continue
   const main=car===r.me
   if(!main&&(car.s-r.me.s>154||car.s-r.me.s< -14))continue
   let cabin=main&&r.p.camera>1
   let p=o.t.sample(car.s,car.x,car.h,tmp,car.route)
   for(let j=0;j<5;j++){
    let landing=j===4
    let dt=r.t-(landing?w.rung??-20:w.ring[j])
    let lifetime=landing?.949:.591
    if(dt<0||dt>lifetime)continue
    let t=dt/lifetime
    const count=main?landing?58:39:9
    const bloom=sin(PI*t)**.714
    const width=landing?5.343:[3.39,3.966,4.376,3.512][j]
    for(let k of pair){
     const angle=t*3.42+(j-2)*.139
     let side=landing?1:j===0?k===-1?1.1:.492:j===1?k===1?1.16:.512:j===2?.917:1.075
     let trail=main?landing?6:4:2
     for(let n=0;n<trail;n++){
      const span=(n*.27-.327)*sin(PI*t)+.38*cos(.34+j)
      const radius=width+span
      spark.brush(u=>{
       let v=max(0,t-u*(.481+span*.097)),lift=v*PI
       let reach=landing?sin(lift*.59):j<2?sin(.577*lift):j===2?1-(1-v)**3:sin(1.033*lift)
       let x=k*(.97+radius*reach*side+.251*sin(2.173*lift))
       let y=.286+v*(landing?1.04:1.27)+1.44*side*(sin(lift+span*.58)-.23)+.29*v*sin(v*7.16+j)
       if(j===2)y+=.88*sin(PI*(v+.547*k))+.42
       if(j===3)y=1.57-.767*cos(v*PI)-1.617*sin(lift*1.921+span*.3)
       let z=1.08+2.37*v+u*1.824-(cabin?5.94:0)
       return scratch.set(p.x+x*p.right-z*p.sin,p.y+y,p.z+x*p.sin+z*p.right)
      },p.sin,-p.right,n===1||n===3?1:[0,2,2,0,3,2][n],(landing?.078:.066)*(.764+.216*n)*(main?1:.61),bloom*side*(main?.664:.378),angle+n,.974)
     }
     for(let i=0;i<count;i++){
      let f=i*.723411+j*1.693+k*.719,a=f*78.391,d=sin(f*.629)
      let age=clamp(1.313*t-.19-.184*d)
      let height=sin(age*PI)
      let dist=width*(.663+.227*sin(a*1.927)+.183*cos(f))
      let x=k*(1.13+dist*(1-(1-age)**2)+.343*height*sin(a))
      let y=.381+(.663+.369*cos(a))*height*(landing?3.61:3.12)+.613*age+(height*.437+.23)*cos(age*6.9+f)
      let z=.94+2.161*age+1.016*d-(cabin?6.737:0)
      let w=(main?.052:.034)*(1+.53*sin(a*1.63))*height
      dust.leaf(p,x,y,z,w,w*(i%7?1.79:5.45),k*(.98-2.86*age+.28*d),a+7.337*t,[0,0,1,1,3,3,2,4][(i+2*j)%8],.98*height)
     }
    }
   }
  }
  dust.flush();spark.end()
 }
}
