import * as T from 'three'
import {rng,mix,clamp,mod,smooth} from '../data.js'
import {basic,PI,TAU} from '../util.js'
import {local} from '../portals.js'
import {skin} from '../craft.js'
import {beam,chain,carved,jewel,relief,ovalArc} from './toolkit.js'
import {piece} from './fabrication.js'
import {inscription} from './inscribed.js'
import {bolts} from './brocade.js'

const {sin,cos,min,max,abs}=Math
const tan='#b18857',flax='#dac689',rim='#c18746',rope='#775138',reed='#d09556'
const steel='#392720',wood='#6f3f21',fir='#864825',red='#9b2c1c',teal='#255751',blue='#325061'
const night='#303836',stone='#6c6753',ink='#2c2e29',lime='#d0bc91',sides=[-1,1]
// 梭机横跨来回两条车道，织房分别落在两边的山台上。
const A=-91.74,B=56.86,span=B-A
const xyz=p=>[p.x,p.y,p.z]
const rail=u=>[mix(A,B,u),22.114+2.196*u-43.762*u*(1-u),0]

// Both ends of the crossing bear the same head block, while the ledges
// supporting them are cut from opposite sides of the gorge.
function loomHouse(b){
 b.clad(skin.brick,0,-7.619,0,13.37,6.338,11.472,stone,.97,.845)
 b.clad(skin.wall,0,-1.43,0,13.01,1.084,11.821,'#97826c')
 b.clad(skin.wood,0,-.557,0,16.47,.687,14.991,wood)
 for(let i of [-1,0,1]){
  let z=i*5.936
  b.clad(skin.wood,0,-1.008,z,17.47,.531,.567,fir)
  for(let k of sides){
   let x=k*6.567,y=i===0?19.997:9.549
   b.pole(x,z,0,y,.371,red,.277,9,skin.wood)
   b.pole(x,z,-.068,.927,.621,stone,.561,8,skin.wall)
   for(let h of [.981,5.676,7.521])b.pole(x,z,h,.268,.391,rim,.392,9)
   if(!i)b.clad(skin.wood,x,18.783,0,.87,.727,3.368,steel)
   if(i){
    beam(b,[x,8.471,z],[x*.391,8.424,z],.262,wood,.267,5,skin.wood)
    beam(b,[x,2.264,z],[x,9.663,0],.244,fir,.248,6)
    beam(b,[x*.647,-3.417,z*.573],[x,-.614,z],.289,steel,.271)
    beam(b,[x,8.342,z],[x,18.565,-.03],.388,fir,.247,7,skin.wood)
   }
  }
 }
 for(let k of sides){
  b.clad(skin.wood,0,7.841,k*6.062,15.953,.76,.81,wood)
  b.clad(skin.lintel,0,8.492,k*6.108,17.212,.582,.893,teal)
  b.clad(skin.lattice,k*6.52,2.635,4.025,.27,4.611,3.43,wood)
  b.clad(skin.wood,k*6.513,8.03,0,.561,.788,15.823,steel)
  b.clad(skin.wood,k*4.092,.027,6.838,7.332,1.212,.262,red)
  b.clad(skin.rail,k*4.092,1.156,6.838,7.532,.742,.254,rim)
  b.prism(k*4.082,1.816,6.838,7.593,.203,.368,fir)
  for(let i of [-1,0,1])b.pole(4.076*k+i*3.416,6.838,-.057,2.367,.145,steel,.157,7)
 }
 b.roof(0,9.017,0,18.544,16.617,3.534,night,rope,true,.534)
 b.clad(skin.wood,0,18.368,0,15.429,.869,1.627,steel)
 b.clad(skin.lintel,0,19.207,0,16.193,.613,2.482,red)
 b.roof(0,19.823,0,18.616,5.819,1.847,night,rim,true,.721)
 for(let k of sides){
  for(let j=0;j<3;j++){
   beam(b,[k*6.7,15.22+j,0],[k*(4.451+j*.26),18.513,0],.216,wood)
  }
  b.pole(k*6.522,0,17.514,.483,.444,flax,.446,9)
  if(k>0)for(let z of [-1.843,1.843]){
   beam(b,[-7.716,16.048,z],[7.687,16.048,z],.18,rust)
  }
 }
 b.clad(skin.wood,0,13.554,0,13.531,.871,2.862,wood)
 for(let k of sides){
  beam(b,[0,15.884,k*2.524],[0,15.884,k*1.13],1.573,steel,1.576,17)
  beam(b,[0,15.884,k*2.518],[0,15.884,k*2.613],1.318,rim,.61,17)
  beam(b,[0,15.884,k*2.591],[0,15.884,k*2.797],.413,teal,.191,12)
 }
}
const rust='#925332'

// A long wooden shuttle, split down the middle around the bobbin. The
// cross section broadens at the cheeks and ends in a ferruled point.
function weavingBoat(b){
 const hull=(u,v,k)=>{
  let x=u*2-1,t=abs(x),s=(1-t**2.06)**.814
  const y=-3.418+.916*t**2.911
  return [5.796*x,y+(v-.5)*(1.067+.642*s),k*(.034+(.413+1.182*v)*s)]
 }
 for(let k of sides){
  for(let i=0;i<32;i++){
   let u=i/32,v=u+1/32
   for(let j=0;j<5;j++){
    let a=j/5,d=(j+1)/5
    let c=i<4||i>=28?rim:j===0?steel:j===4?red:j===3?tan:fir
    b.quad(hull(u,a,k),hull(v,a,k),hull(v,d,k),hull(u,d,k),c,.838+.264*j/5,skin.wood)
   }
   if(k>0)b.quad(hull(u,0,1),hull(v,0,1),hull(v,0,-1),hull(u,0,-1),wood)
   beam(b,hull(u,1,k),hull(v,1,k),.091,steel,.089,5)
  }
  beam(b,[-3.847,-2.192,0],[3.847,-2.192,0],.167,rim,.171,7)
  let x=k*2.436
  beam(b,[x,-2.204,0],[x+k*.311,-2.204,0],.94,teal,.913,12)
  beam(b,[x+k*.751,-2.178,0],[x+k*1.152,-2.179,0],.27,steel,.314,9)
  for(let d of sides){
   let p=hull(.5+k*.32,1,d)
   beam(b,p,[k*1.064,-.316,d*.451],.077,rope,.075,5)
   beam(b,[k*1.479,-.484,d*.418],[k*.711,-.426,d*.418],.141,steel,.128,6)
   jewel(b,...p,.18,.212,.164,tan,7,4)
   let xx=k*1.113
   beam(b,[xx,.251,d*.284],[xx,.251,d*.599],.334,steel,.357,10)
   beam(b,[xx,.251,d*.584],[xx,.251,d*.681],.213,rim,.217,9)
   beam(b,[xx,.29,d*.451],[xx,-.469,d*.432],.082,rim,.097)
  }
 }
 for(let j=-13;j<=13;j++){
  let x=j*.171,r=.936-.207*(x/2.3)**4
  beam(b,[x-.091,-2.193,0],[x+.091,-2.193,0],r,j%6===0?flax:j%7===1?rim:j%3===1?red:'#d15c32',r,11,skin.cloth)
 }
}
export function loomModels(make,id){
 if(id!==6)return
 make('loomHouse',loomHouse)
 make('brocadeShuttle',weavingBoat)
}

export function highLoom(o){
 const {t,pack,at,model}=o,centre=t.loomMid,p=t.sample(centre),R=rng(718486)
 // 梭架斜跨弯顶，内侧织房越过两条并行车道落到远岸。
 p.heading+=1.047;p.right=cos(p.heading);p.sin=sin(p.heading)
 const silk=bolts(o)
 for(let k of sides){
  let x=k<0?A:B,y=k<0?4.659:6.855
  let q=local(p,x,y,0)
  let rock=o.buttress(q,k<0?12.234:17.93,q.y-.782,k<0?1:2,-p.heading+.47,1)
  if(!rock)continue
  at('loomHouse',q,-p.heading)
  at('resident1',local(p,x+1.631,y+.15,5.751),-p.heading+.763)
  at('resident4',local(p,x-1.329,y+.15,5.316),-p.heading-.263)
  for(let m=0;m<3;m++){
   silk(k>0?m:2-m,local(p,x+(m-1)*4.136,y+8.033,6.567),-p.heading,1.334,1.121-m*.129)
  }
  for(let j of [-1,1]){
   let u=local(p,x+(k>0?4:-1),y-9.78,j*11.37)
   o.buttress(u,8.813,u.y,k>0?1:0,-p.heading+j*.791,1.084,1.319)
  }
 }
 for(let [x,y,z,w,i,d,f] of [
  [55,26,-18,18,1,1.326,1.586],[72,45,-31,23,0,1.34,2.069],[77,62,1,24,0,1.212,1.418],
  [55,7,29,16,3,1.261,1.519],[41,2,28,13,1,1.18,0],[31,-4,-15,9,3,.713,.817],
  [-46,31,-4,14,0,.914,1.776],[-57,49,-3,21,1,.821,1.273],[-41,24,17,13,2,.763,1.271]
 ]){
  let q=local(p,x,y,z)
  o.buttress(q,w,q.y,i,R()*2,d,f)
 }
 piece(o,'overheadLoom',b=>{
  for(let j=0;j<4;j++){
   let line=[]
   for(let i=0;i<=40;i++){
    let u=i/40,[x,y,z]=rail(u)
    if(j<2)z=j===0?.371:-.371
    else{
     y+=1.231+4*sin(u*PI);z=(j===2?1:-1)*2.891
    }
    line.push(xyz(local(p,x,y,z)))
   }
   chain(b,line,j<2?steel:rope,j<2?.128:.078,6)
  }
 })
 let stele=t.sample(7714,24.813,-.26)
 o.buttress(stele,2.97,stele.y-.614,3,-stele.heading,1)
 inscription(o,stele,'飞梭',1,4.287,7.04,'#f2d794','锦',.974,'#776651')
 at('brocadeShuttle',local(p,...rail(.089)),-p.heading)
 const wave=castSilk(o,p)
 const live=model.brocadeShuttle,boat=live.data.at(-1)
 live.animated=true;boat.b.radius+=span
 let unit=new T.Object3D(),prev=null,pick=-100,from=.907,lastTime=-1
 const duration=4.282
 t.skiff={pos:local(p,...rail(.093)),speed:0}
 return r=>{
  if(!r)return
  if(r!==prev||r.t<lastTime){
   prev=r;pick=-100;from=.907
  }
  lastTime=r.t
  const lap=Math.floor(r.me.s/t.L),s=mod(r.me.s,t.L)
  let mark=centre-53-clamp(r.me.v*2.314,58,209)
  if(s>=mark&&s<centre+32&&r.t>pick+19){
   pick=r.t-min(2.68,max(0,s-mark)/max(28,r.me.v));from=lap%2===1?.093:.907
  }
  let phase=clamp((r.t-pick)/duration)
  if(pick===-100)phase=0
  let u=from+(.5-from)*(1-cos(phase*PI)),[x,y,z]=rail(u)
  const a=Math.atan2(2.196+43.762*(2*u-1),span)
  const q=local(p,x,y,z)
  unit.position.copy(q);unit.rotation.set(.079*sin(4.517*r.t)*sin(phase*PI),-p.heading,a,'YXZ')
  unit.updateMatrix();boat.mat.copy(unit.matrix)
  Object.assign(t.skiff.pos,q)
  t.skiff.speed=sin(phase*PI)
  wave(u,from,.32+.68*t.skiff.speed)
 }
}

// A single length unfolds off the bobbin. Length is measured from the
// shuttle, so the motif travels with the fabric as the free end unfurls.
function castSilk(o,p){
 const control=new T.Vector4(.907,.907,0,0)
 const geo=new T.PlaneGeometry(1,1,98,12)
 geo.boundingSphere=new T.Sphere(new T.Vector3(7,14,0),44)
 const mat=basic('#fff',{side:T.DoubleSide,map:o.brocade})
 mat.customProgramCacheKey=()=>'flying_weft'
 mat.onBeforeCompile=sh=>{
  sh.uniforms.stroke={value:control}
  sh.uniforms.epoch=o.raceClock
  sh.vertexShader='uniform vec4 stroke; uniform float epoch; varying float shade;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float d=uv.x, v=uv.y-.5, u=mix(stroke.x,stroke.y,d);
   float fly=sin(3.14159*d),waft=min(1.,6.*d)*stroke.z;
   float phase=11.12*d+epoch*2.67;
   float roll=2.3*d-.217+waft*(.394*sin(phase)+.63*fly);
   float curl=2.471*v*min(1.,.286+5.3*d)*min(1.,.573+4.*(1.-d));
   float x=mix(-30.857,44.128,u);
   float y=22.114+2.196*u-43.762*u*(1.-u);
   float bias=sin(phase*.587+v*.317);
   transformed.x=x+stroke.w*min(3.4,abs(stroke.x-stroke.y)*22.)*pow(1.-d,5.);
   transformed.y=y-2.83-fly*(.372+waft*.718)+curl*cos(roll)+waft*(.421*sin(phase)+bias);
   transformed.z=1.+curl*sin(roll)+waft*(fly*4.837+.733*cos(phase));
   vMapUv=vec2(.335+.329*uv.y,abs(x-mix(-30.857,44.128,stroke.y))/8.26);
   shade=.97+.18*cos(roll*2.)-.247*waft*cos(phase)+.063*cos(uv.y*43.-d*4.345);
  `)
  sh.fragmentShader='varying float shade;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=shade;')
 }
 // Wrap the vertical coordinate per fragment to preserve the wide
 // swath of repeating medallions through the seam.
 o.brocade.wrapT=T.RepeatWrapping
 const bolt=new T.Mesh(geo,mat)
 bolt.position.copy(p);bolt.rotation.y=-p.heading
 bolt.visible=false
 o.scene.add(bolt)
 return (u,start,motion)=>{
  control.set(u,start,motion,Math.sign(start-u))
  bolt.visible=abs(u-start)>.041
 }
}
