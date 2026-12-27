// 江上围屏。八扇有共同的铰轴，扇框和绢本画在同一坐标系，展开时不拉伸画面。
import * as T from 'three'
import {PI,imgs,texture,basic,geom,mesh} from '../util.js'
import {clamp,smooth,mix} from '../data.js'
import {articulate,buildPart} from './movingPart.js'
import {skin} from '../craft.js'
import {beam,jewel,chain} from './toolkit.js'
const {sin,cos,abs,min,max}=Math
const count=8,span=8.91,half=span*.5,margin=.313,head=span*count/3+2.68,sole=2.68
const old='#613830',cedar='#823621',honey='#fcca76',dark='#153431',reed='#21645c',umber='#4a2c21',base='#687771'
const pair=[-1,1]
function panel(b){
 const s=half-.163
 b.clad(skin.wood,0,sole-.3,0,span-.25,head-sole+.51,.272,old)
 for(let k of pair){
  b.clad(skin.wood,k*s,-.06,0,.286,head+.73,.506,old)
  b.prism(k*(s-.132),sole-.147,.253,.074,head-sole+.309,.073,honey)
  b.prism(k*(s-.054),sole-.099,.26,.061,head-sole+.178,.063,reed)
  b.clad(skin.brick,k*(s-.49),-8,0,1.27,8.11,2.31,base)
  b.prism(k*(s-.555),-.01,0,1.17,.241,2.464,dark)
  b.clad(skin.wood,k*(s-.524),.193,0,1.087,.21,2.183,cedar)
  b.prism(k*(s-.51),.418,0,.816,.123,1.708,honey)
  for(let j=0;j<5;j++){
   let y=2.01+j*5.866
   if(k===1){
    b.pole(half,0,y,.765,.185,dark,.185,7)
    for(let h of [y,y+.604])b.pole(half,0,h,.171,.221,honey,.21,7)
   }
   b.prism(k*(half-.225),y+.211,.25,.394,.342,.072,cedar)
   jewel(b,k*(half-.254),y+.392,.293,.108,.113,.066,honey,5,3)
  }
 }
 b.clad(skin.screen,0,.636,0,span-.481,1.705,.29,dark)
 for(let j of [.535,2.166,head+.154]){
  b.clad(skin.wood,0,j,0,span-.274,.377,.488,cedar)
  b.prism(0,j+.101,.245,span-.35,.061,.053,honey)
 }
 for(let j of [sole-.109,head])b.prism(0,j,.239,span-.452,.112,.091,honey)
 for(let j=-2;j<=2;j++){
  const x=j*1.55
  for(let k of pair){
   beam(b,[x,1.015,.191],[x+k*.728,1.541,.196],.063,reed,.066,4)
   beam(b,[x+k*.728,1.541,.196],[x,2.069,.191],.065,reed,.066,4)
  }
  jewel(b,x,1.54,.205,.115,.21,.053,honey,6,3)
 }
 for(let k of pair)for(let d of pair){
  let y=d>0?sole:head,x=k*(half-.266)
  // 护角内的如意回纹，避开开合处的转轴。
  const q=(a,h)=>[x-k*a,y+d*h,.297]
  chain(b,[[.061,1.575],[.061,.341],[.383,.341],[.383,.703],[.24,.703],[.24,.195],[.821,.195],[.821,.506],[.671,.504],[.67,.05],[1.387,.05]].map(p=>q(...p)),honey,.04,4)
 }
}
function causeway(b){
 for(let k of pair)for(let i=-4;i<=4;i++){
  let x=i*8.331,z=k*4.741
  b.clad(skin.brick,x,-17,z,4.74,16.517,3.843,base,1,.754)
  b.clad(skin.brick,x,-1.451,z,5.62,.742,4.838,reed)
 }
 b.clad(skin.brick,0,-1.317,0,74.55,.976,12.91,base)
 b.clad(skin.lintel,0,-.652,0,75,.599,13.221,dark)
 b.prism(0,-.092,0,75.68,.109,13.682,'#dec592')
}
function silk(o){
 const cloth=texture(imgs.fenzhou,false,8)
 const m=basic('#ffffff',{map:cloth,side:T.DoubleSide})
 const wash=new T.Vector3(0,0,-1)
 m.onBeforeCompile=sh=>{
  sh.uniforms.gild={value:wash}
  sh.fragmentShader='uniform vec3 gild;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec2 uv=vMapUv;
   vec3 paint=texture2D(map,uv).rgb;
   float v=uv.x*8.;
   float shadow=.849+.145*sin(fract(v)*3.14159);
   shadow*=1.-.225*mod(floor(v),2.)*(1.-gild.x);
   float h=uv.x+.013*sin(uv.y*28.)+.059*uv.y;
   float glow=1.-smoothstep(.0,.126,abs(h-gild.z));
   float blue=.788+.26*gild.x;
   vec3 p=mix(vec3(dot(paint,vec3(.23,.679,.091)))*vec3(.713,.824,.737),paint,blue);
   p*=vec3(1.072,1.043,.967)*shadow;
   p+=vec3(.49,.329,.115)*glow*gild.y;
   diffuseColor=vec4(p,1.);
  `)
 }
 const uv=[],tri=[]
 for(let i=0;i<count;i++){
  const a=i*4
  tri.push(a,a+1,a+2,a+2,a+1,a+3)
  for(let k=0;k<4;k++)uv.push((i+k%2)/count,k>1?1:0)
 }
 const geometry=geom(new Float32Array(12*count),tri,uv)
 geometry.deleteAttribute('normal')
 const faces=mesh(o.scene,geometry,m)
 const attr=geometry.attributes.position.setUsage(T.DynamicDrawUsage)
 return {faces,wash,attr}
}
export function screen(o){
 const p=o.t.sample(8213,-30.925),yaw=PI*.5-p.heading-.339
 const C=cos(yaw),S=sin(yaw),height=6.834
 const pos=(u,z)=>({x:p.x+u*C+z*S,z:p.z-u*S+z*C,y:height})
 const layer=buildPart(o,'fenScreen',panel)
 const footing=buildPart(o,'fenRailing',causeway)
 o.at(footing,pos(0,-2.937),yaw)
 const turn=Array.from({length:count},()=>articulate(o,layer,pos(0,0)))
 const {faces,wash,attr}=silk(o)
 const g=faces.geometry
 g.boundingSphere=new T.Sphere(new T.Vector3(p.x,height+head*.5,p.z),43)
 let last=-1
 function set(open){
  if(last===open)return
  last=open
  const a=mix(.829,.091,open),step=span*cos(a),dip=span*sin(a)
  for(let j=0;j<count;j++){
   let w=j%2===0?1:-1
   let theta=yaw+w*a
   let q=pos((j+.5-count*.5)*step,-dip*.5)
   turn[j](q,theta)
   let s=sin(theta),c=cos(theta)
   for(let i=0;i<4;i++){
    const u=(i%2===0?-1:1)*(half-margin)
    attr.setXYZ(j*4+i,q.x+u*c+.212*s,q.y+(i>1?head:sole),q.z-u*s+.212*c)
   }
  }
  attr.needsUpdate=true
 }
 set(0)
 return r=>{
  const w=r.map.silkWave
  const age=w?r.t-(w.opened??w.t):10,lastWave=w?r.t-w.t:10
  const a=smooth(age,0,.689)*(1-smooth(lastWave,3.15,4.762))
  wash.set(a,1-smooth(lastWave,.989,2.143),-1.12+smooth(lastWave,-.218,1.216)*2.56)
  set(a)
 }
}
