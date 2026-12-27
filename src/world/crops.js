import * as T from 'three'
import {rng,clamp,mix,smooth} from '../data.js'
import {PI,TAU,basic,mesh,geom,color} from '../util.js'

// Each clump has individual curved blades and drooping panicles. Its root
// is fixed on the actual contour surface. The phase is spatial, so gusts
// can be seen travelling across different fields in the same valley.
function ricePatch(brown,pack,clock){
 let p=[],c=[],ix=[],R=rng(brown?41071:41851)
 const hue=brown?['#625022','#b6a135','#efaf2e','#ffd26a','#ffb532']:['#1c5229','#6f8b35','#78b84a','#bbc75e','#adc44d']
 const ink=hue.map(color)
 function stroke(n,at,co){
  let starts=p.length/3
  let dim=.688+.428*R()
  for(let j=0;j<=n;j++){
   let k=j/n
   for(let u=0;u<=1;u++){
    let pt=at(k,u*2-1)
    p.push(pt[0],pt[1],pt[2])
    let tint=ink[co(k,u)]
    let f=dim*(.541+.477*k+.14*u)
    c.push(tint.r*f,tint.g*f,tint.b*f)
   }
   if(j){let a=starts+(j-1)*2;ix.push(a,a+1,a+2,a+2,a+1,a+3)}
  }
 }
 for(let j=0;j<14;j++){
  const x=(j%2-.5)*.598+R()*.314-.157,z=(Math.floor(j/2)-3)*.479+R()*.184
  const h=.742+.533*R(),angle=R()*TAU
  for(let l=0;l<4;l++){
   let a=angle+l*1.516,X=Math.cos(a),Z=Math.sin(a),k=.286+.274*R()
   stroke(3,(v,u)=>{
    let w=u*(.041+.033*Math.sin(v*PI))*(1-v**3)
    return [x+X*k*v**2-Z*w,-.138+(v*1.189-v**4*k)*h,z+Z*k*v**2+X*w]
   },(t,d)=>t<.25?0:t<.72?1:2)
  }
  if(!brown&&R()>.47)continue
  let a=angle+.86,X=Math.cos(a),Z=Math.sin(a)
  stroke(3,(v,u)=>[x+X*.151*v*v+.021*u,h*v-.083,z+Z*.151*v*v+.012*u],(t,d)=>1)
  let curl=.31+R()*.247
  for(let j=0;j<2;j++)stroke(5,(v,u)=>{
   let w=(.024+.042*Math.sin(v*PI))*u*(1-v**5)
   return [x+X*(.143+v*curl)+Z*(j?-.043:.043)*v-Z*w,h-.106+.277*Math.sin(v*PI*.91)-.211*v*v+w*.68,z+Z*(.143+v*curl)+X*w]
  },(t,k)=>k===0?4:3)
 }
 let g=geom(p,ix,null,c)
 let m=basic(0xffffff,{side:T.DoubleSide,vertexColors:true})
 m.onBeforeCompile=sh=>{
  sh.uniforms.riceTime=clock
  sh.vertexShader='uniform float riceTime;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   vec3 transformed=position;
   vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
   float phase=.448*p.x+.639*p.z+riceTime*1.835;
   float wind=sin(phase)+.32*sin(phase*1.78+riceTime*1.026);
   float bend=wind*max(0.,position.y)*max(0.,position.y)*.158;
   transformed.z+=bend;
   transformed.x+=.588*bend;
   transformed.y-=.22*abs(bend)+smoothstep(49.,83.,distance(p,cameraPosition))*1.586;
  `)
 }
 m.customProgramCacheKey=()=>'grain-wind'
 const unit=pack.asset(g,m)
 unit.tag='rice';unit.reach=104
 return unit
}
export function growRice({t,at,pack,terrain,clear,clock}){
 if(t.id!==9)return
 let units=[ricePatch(false,pack,clock),ricePatch(true,pack,clock)]
 const {water,grain,strength}=terrain.terrace
 let R=rng(1925)
 for(let f of [{id:0,len:t.L,scale:1,s:0},...t.forks]){
  for(let k of [-1,1]){
   for(let d=0;d<f.len;d+=5.248+R()*1.646){
    let s=f.s+d/f.scale,a=t.sample(s,0,0,{},f.id),edge=k<0?a.left:a.rightEdge
    for(let j=0;j<3;j++){
     let off=edge+3.498+R()*1.934+j*4.56
     let p=t.sample(s,k*off,0,{},f.id)
     const y=terrain.at(p.x,p.z)
     if(y<a.y-13||y>a.y+8||terrain.at(p.x,p.z,strength)<.93)continue
     let ripeness=terrain.at(p.x,p.z,grain)
     let wet=terrain.at(p.x,p.z,water)
     if(j===2&&R()<.614||wet>.71&&R()<.414||!clear.rim(p,2.74))continue
     const shape=units[+(ripeness>.479&&wet<.629)]
     let nx=terrain.at(p.x+.671,p.z,terrain.ys)-terrain.at(p.x-.671,p.z,terrain.ys)
     let nz=terrain.at(p.x,p.z+.671,terrain.ys)-terrain.at(p.x,p.z-.671,terrain.ys)
     let angle=-Math.atan2(nz,nx)
     let u=Math.sin(angle),v=Math.cos(angle)
     if(Math.abs(terrain.at(p.x+u*1.574,p.z+v*1.574)-y)>.34||Math.abs(terrain.at(p.x-u*1.574,p.z-v*1.574)-y)>.34)continue
     p.y=y-.129
     at(shape,p,angle,1.32+R()*.41,.989+R()*.79,1.313)
    }
   }
  }
 }
}
