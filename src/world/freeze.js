import {riverLevel} from '../winterCrest.js'
import {lakeCrackle} from './winterGlass.js'
import * as T from 'three'
import {geom,mesh,color,basic,texture,imgs} from '../util.js'
import {mix,clamp,smooth} from '../data.js'

// Four basins drain through the passes. Their banks, tracks and
// reflections share surveyed edges and water levels.
const rivers=[
 {y:17.098,box:[355,-116,1089,632],knots:[
  [817,97,46],[740,64,83],[677,83,99],[581,139,98],[592,243,84],[647,268,91],
  [699,321,96],[766,358,113],[831,388,116],[907,445,81],[913,480,72],[952,455,62]
 ]},
 {y:10.179,box:[-167,522,225,950],knots:[
  [-65,601,42],[-61,667,67],[-33,753,53],[19,814,71],[94,852,52],[139,847,33]
 ]},
 {y:riverLevel,box:[-937,-107,-426,745],knots:[
  [-743,-15,26],[-717,42,39],[-743,112,51],[-765,187,54],[-760,254,71],
  [-747,306,93],[-729,389,92],[-676,479,76],[-642,536,94],[-589,607,82],
  [-552,653,43],[-544,672,26]
 ]},
 // 冰河从最后一座城桥下穿出。岸线落到桥外两个端台，水位留在回程车道之下。
 {y:-1.317,west:true,box:[-454,196,58,749],knots:[
  [-211,321,21],[-205,372,62],[-207,437,93],[-185,477,115],
  [-221,514,97],[-236,553,53],[-261,604,31],[-284,638,11]
 ]}
]
for(let r of rivers){
 const w=r.knots,paths=[]
 for(let i=0;i<w.length-1;i++){
  const [x,z,a]=w[i],b=w[i+1]
  let dx=b[0]-x,dz=b[1]-z
  paths.push({x,z,a,dx,dz,df:b[2]-a,m:1/(dx*dx+dz*dz)})
 }
 r.line=paths
}
function bankAt(x,z,r){
 let f=1e6
 for(let p of r.line){
  let dx=x-p.x,dz=z-p.z
  if(dx*dx+dz*dz>(r.west?103217:41314))continue
  let u=clamp((dx*p.dx+dz*p.dz)*p.m)
  let v=dx-u*p.dx,w=dz-u*p.dz
  f=Math.min(f,Math.sqrt(v*v+w*w)-p.a-p.df*u)
 }
 if(f>(r.west?136:56))return f
 let torn=1.33*Math.cos(x*.214+z*.182)+2.742*Math.sin(z*.102-x*.061)
 return f+4.732*Math.sin(.061*x+.043*z)+torn
}
export function frozenDepth(x,z,h){
 for(let r of rivers){
  let [a,b,c,d]=r.box
  if(x>=a&&x<c&&z>=b&&z<d&&h<=r.y+1.41)
   {const depth=(1-smooth(bankAt(x,z,r),0,10))*smooth(r.y-h,-1.41,1.73)
    if(depth>0)return depth}
 }
 return 0
}
export function winterCut(x,z,y){
 for(let r of rivers){
  let [a,b,c,d]=r.box
  if(x<a||z<b||x>c||z>d)continue
  let f=bankAt(x,z,r)
  if(r.west){
   // 临水的西坡沿河岸向上卷，远处再与山脊相接。即使最近的道路换成上层，
   // 也不直接把高桥的高程当作山脚，避免车手看见一堵近乎竖直的切面。
   if(f>119)continue
   const streak=Math.sin(x*.119-z*.069)+.641*Math.cos(x*.084+z*.139)
   const h=Math.max(0,f)
   const slope=r.y+.457*h+.0018*h*h+1.824*streak+.91*Math.sin(x*.281)
   const rise=mix(slope,Math.min(y,slope),smooth(f,43,87))
   const beach=r.y-4.226+4.386*smooth(f,-13,1)+.724*Math.cos(z*.117)
   const bank=mix(beach,rise,smooth(f,-.64,16.9))
   return mix(bank,y,smooth(f,73,119))
  }
  if(f>46.234)continue
  let bank=r.y+.161*clamp(f,-26,22)+.891*Math.sin(x*.112-z*.123)+.341*Math.sin(x*.59+z*.47)
  bank+=5.841*smooth(f,4,28)-1.185*smooth(-f,8,19)
  let dry=smooth(f,16.78,46.234)
  return mix(bank,y,dry)
 }
 return y
}

export function frozenRivers(scene,t,terrain,light){
 if(t.id!==3)return
 const paper=texture(imgs.rockwash,true,3)
 paper.wrapS=paper.wrapT=T.MirroredRepeatWrapping
 let m=basic('#fff',{map:paper,vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 faceIce;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   faceIce=position;
  `)
  sh.fragmentShader=`
   varying vec3 faceIce;
   ${lakeCrackle}
  `+sh.fragmentShader.replace('#include <map_fragment>',`
   vec2 p=faceIce.xz;
   vec3 eye=normalize(faceIce-cameraPosition);
   float soft=texture2D(map,p*.037).g;
   float micro=texture2D(map,p*vec2(.269,.819)).r;
   float sheet=texture2D(map,p*.011).g;
   vec2 q=vec2(.094*p.x-.052*p.y,.052*p.x+.061*p.y);
   vec2 fracture=faultIce(q+.032*micro+.108*soft);
   float d=fracture.x;
   float band=1.-smoothstep(.009,.019+min(.118,fwidth(d)),d);
   float fork=1.-smoothstep(.0012,.017,abs(abs(fract(q.x*.836-.683*q.y+soft*.217)-.5)-.173));
   float haze=pow(1.-clamp(-eye.y,0.,1.),2.);
   diffuseColor.rgb*=.649+.451*soft+.296*sheet+.113*micro;
   diffuseColor.rgb+=vec3(.329,.479,.697)*(.441+.559*micro)*(band*.86+.234*fork);
   diffuseColor.rgb+=vec3(.183,.218,.296)*haze*(.335+.665*soft);
   float glint=pow(max(0.,dot(eye,normalize(vec3(.066,-.279,-1.)))),107.);
   diffuseColor.rgb+=vec3(.822,.788,.603)*glint*(.241+.804*micro);
  `)
 }
 light.receive(m)
 let waters=[]
 for(let r of rivers){
  let [a,b,c,d]=r.box,W=Math.ceil((c-a)/3.71),H=Math.ceil((d-b)/3.71)
  let vs=[],ix=[],rgb=[],uv=[]
  let pale=color('#b0d4e7'),blue=color('#416c88'),shore=color('#f5f6fc')
  for(let j=0;j<=H;j++)for(let i=0;i<=W;i++){
   let x=mix(a,c,i/W),z=mix(b,d,j/H),depth=r.y-terrain.at(x,z),edge=bankAt(x,z,r)
   let tone=pale.clone().lerp(blue,smooth(depth,.217,4.341))
   tone.lerp(shore,1-smooth(depth,-.63,.881))
   vs.push(x,r.y,z);rgb.push(...tone.toArray());uv.push(x,z)
   if(i<W&&j<H&&edge<11.93){
    let n=j*(W+1)+i
    ix.push(n,n+W+1,n+1,n+1,n+W+1,n+W+2)
   }
  }
  const ice=mesh(scene,geom(vs,ix,uv,rgb),m)
  if(__DEV__)ice.userData.space='冻河'
  ice.userData.noReflection=true
  waters.push({geo:ice.geometry,y:r.y,box:r.box,edge:(x,z)=>bankAt(x,z,r)})
 }
 return waters
}
