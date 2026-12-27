import * as T from 'three'
import {PI,TAU,surface,basic} from '../util.js'
import {clamp,mix,rng,mod,smooth} from '../data.js'
import {rope,pine,apex,link,hang,station,sway,netX,railX,run,room} from '../mapleLift.js'
import {leafShadow} from './redMaple.js'
import {ridgeRope,basketLamp} from './pineTrestle.js'
import {buildPart,articulate} from './movingPart.js'
import {groundInk,path,wake} from './inkmarks.js'
const {abs,min,max,sin,cos,pow}=Math
function projected(o){
 let atlas=leafShadow()
 const offset={value:0},flash={value:-50},pulse={value:0},lamps=new Float32Array(6)
 const axes=Array.from({length:6},(_,j)=>
  path(o,groundInk(atlas),pine+(j+.5)*link,u=>railX(pine+(j+u)*link),8.641,link,.048))
 for(let [j,z] of axes.entries()){
  let m=z.material
  m.forceSinglePass=true
  m.onBeforeCompile=gl=>{
   gl.uniforms.offset=offset;gl.uniforms.flash=flash;gl.uniforms.pulse=pulse
   gl.uniforms.sway={value:lamps}
   gl.uniforms.base={value:j*link}
   gl.fragmentShader='uniform float offset;uniform float base;uniform float flash;uniform float pulse;uniform float sway[6];\n'+gl.fragmentShader.replace('#include <map_fragment>',`
    float p=vMapUv.y*108.+base;
    float z=p-offset;
    float n=floor(z/108.+.5);
    float t=z-n*108.;
    int j=int(mod(n,6.));
    if(abs(t)>14.)discard;
    vec2 coord=vec2(vMapUv.x-sway[j],t/28.+.5);
    vec4 col=texture2D(map,coord);
    float f=smoothstep(0.,9.,p)*(1.-smoothstep(639.,648.,p));
    float light=smoothstep(-2.,2.,t)*.076;
    float a=pulse*(1.-smoothstep(7.,38.,abs(p-flash)));
    col.rgb+=col.a*(vec3(1.,.39,.052)*(light+a*.88));
    col.a*=f;
    diffuseColor*=col;
   `)
  }
 }
 return (r,near,s)=>{
  let t=r.t,h=r.me.roadArt?.high
  for(let [i,v] of axes.entries())v.visible=near&&abs(pine+(i+.5)*link-s)<274
  if(!near)return
  for(let i=0;i<6;i++)lamps[i]=3.53*sin(sway(station(i,t),t))/8.641
  offset.value=mod(rope(t),apex-pine)
  flash.value=h?station(h.flash,t)-pine:-95
  pulse.value=h?1-smooth(t-h.t,0,.782):0
 }
}
// 由空中索灯垂落的金线贴在光斑两侧。中间空出视线。
function falling(o){
 let n=6*38
 let m=basic(0xffffff,{side:T.DoubleSide}),geo=new T.OctahedronGeometry(1)
 let leaves=new T.InstancedMesh(geo,m,n)
 let R=rng(6674),obj=new T.Object3D(),h=new T.Color()
 let set=Array.from({length:38},(_,j)=>[j%2?1:-1,R(),R(),R(),R(),R()])
 leaves.frustumCulled=false;o.scene.add(leaves)
 let p={}
 return (r,near,s)=>{
  leaves.visible=near
  if(!near)return
  let count=0
  for(let i=0;i<6;i++){
   let t=r.t,l=station(i,t),z=mod(l-pine,apex-pine)
   if(l<s-23||l>s+164)continue
   let light=smooth(z,0,11)*(1-smooth(z,apex-pine-11,apex-pine))
   for(let [k,phase,speed,b,u,d] of set){
    let q=mod((.381+.392*speed)*t+phase,1),w=4.636*q+speed*34.4+t*.374
    let x=netX(l,t)+k*(.449+q*(1.272+b*1.232)+.395*cos(w))
    let size=(.064+d*.116)*sin(PI*q)**.55*light
    if(abs(l-s)<20&&abs(x-r.me.x)<1.22)size*=.24
    o.t.sample(l-3.55*q*d+q*cos(w),x,(hang(l)-4.67)*(1-q**1.533)+.261,p)
    obj.position.copy(p)
    obj.rotation.set(w*.416,-p.heading+u*TAU,k*.443*cos(w),'YXZ')
    obj.scale.set(size*.589,size*(1.116+u*1.106),size*.276)
    obj.updateMatrix();leaves.setMatrixAt(count,obj.matrix)
    h.set(u<.31?'#ef5524':u<.74?'#ffc74e':'#fff2a6')
    leaves.setColorAt(count++,h)
   }
  }
  leaves.count=count;leaves.instanceMatrix.needsUpdate=true
  if(leaves.instanceColor)leaves.instanceColor.needsUpdate=true
 }
}
export function autumnSky(o){
 ridgeRope(o)
 let bulb=buildPart(o,'autumnLamp',basketLamp)
 let lamps=Array.from({length:6},(_,i)=>{
  const anchor=o.t.sample(pine+i*link,0,12)
  return articulate(o,bulb,anchor,-anchor.heading)
 })
 const marks=projected(o),bits=falling(o)
 const red=wake(o,'#f47932',86),sun=wake(o,'#ffd877',59)
 const p={}
 return r=>{
  let s=mod(r.me.s,o.t.L),near=s>pine-385&&s<apex+224
  bits(r,near,s)
  marks(r,near,s)
  for(let i=0;i<6;i++){
   let d=station(i,r.t),z=mod(d-pine,apex-pine),u=smooth(z,0,11)*(1-smooth(z,apex-pine-11,apex-pine))
   o.t.sample(d,railX(d),hang(d),p)
   lamps[i](p,-p.heading,max(.016,u),sway(d,r.t),.017+.025*cos(r.t*1.91+i))
  }
  let signal=r.me.roadArt?.signal,d=signal?.key==='maple'?r.t-signal.t:17
  red(r,d,.68)
  sun(r,d,signal?.stage>=3?1.2:.64)
 }
}
