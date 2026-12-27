// 千里江山的长卷。青绿沿纤维渗开。白鹭各有起飞的时间与翼速。
import * as T from 'three'
import {unfurl,signOff,hues,inkX,inkWidth} from '../drawRiver.js'
import {clamp,mix,mod,rng,smooth} from '../data.js'
import {surface,basic,PI,TAU} from '../util.js'
import {spot,pen,arcPen} from '../wash/nib.js'
import {skin} from '../craft.js'
import {buildPart,articulate} from './movingPart.js'
import {beam,relief,carved,jewel,chain} from './toolkit.js'
import {leaf,path,groundInk,gilt,cream,pitch,sea,wake,ruyi} from './inkmarks.js'
import {crane,featherInk} from './migration.js'
import {cliffs} from './greenBook.js'
const {abs,min,max,cos,sin,sign,pow}=Math
const oak='#754031',bronze='#bd8544',jasper='#155854',celadon='#72ae91',red='#bd4a29',blue='#195769'
function wash(){
 return leaf((g,w,h)=>{
  const R=rng(4721),r=()=>R()*2-1
  const tint=g.createLinearGradient(0,0,w,0)
  for(let [p,c] of [[0,'#06393800'],[.173,'#14495cae'],[.41,'#119380c3'],[.553,'#4caa8991'],[.778,'#169780cd'],[1,'#19677300']])tint.addColorStop(p,c)
  g.fillStyle=tint;g.fillRect(0,0,w,h)
  for(let i=0;i<173;i++){
   let x=22+R()*(w-44),b=h*R(),d=36+206*R()
   g.globalAlpha=.107+R()*.478
   pen(g,[[x,b-d,.05],[x+7*r(),b-11,5.1*R()],[x+7*r(),b+d,.08]],i%3===0?cream:i%3===1?sea:jasper,73+i,2,.81,7)
  }
  for(let k of [-1,1]){
   g.save();g.translate(w*.5,0);g.scale(k,1)
   g.globalAlpha=.878
   for(let i=0;i<=7;i++){
    let y=h*i/7
    pen(g,[[139,y-88,.15],[138,y,11],[143,y+124,.06]],gilt,87)
    pen(g,[[144,y-74,0],[149,y,5],[156,y+104,0]],cream,99,6)
    for(let j=0;j<8;j++)spot(g,162+23*r(),y+36*r(),1.8+2.8*R(),i%2?cream:sea,1.49,.616)
   }
   g.restore()
  }
  for(let i=0;i<8;i++){
   let x=w*.5+r()*75,y=61+132*i
   g.globalAlpha=.83
   pen(g,[[x-21,y+51,.43],[x-6,y-12,8],[x+8,y+6,10],[x+21,y-2,.16]],cream,61+i)
  }
 },384,1024)
}
function knob(b){
 b.pole(0,0,-7.8,8.664,.719,'#55483b',.557,9,skin.wood)
 b.pole(0,0,.392,.697,.782,jasper,.634,10,skin.wood)
 b.pole(0,0,.836,9.499,.266,oak,.258,12,skin.wood)
 for(let y of [1.107,1.392,1.813,8.711,9.32,10.084])b.pole(0,0,y,.148,.338,bronze,.354,10)
 b.pole(0,0,2.057,6.427,.46,jasper,.449,12,skin.wood)
 for(let y of [2.114,8.027,8.472])b.pole(0,0,y,.114,.503,gilt,.518,12)
 jewel(b,0,10.691,0,.414,.538,.412,celadon,10,6)
 b.pole(0,0,11.061,.231,.187,bronze,.069,9)
 for(let k of [-1,1]){
  b.clad(skin.lintel,0,1.64,k*.714,1.436,.289,.372,red)
  beam(b,[0,1.713,k*.921],[0,.664,k*.317],.103,oak,.157,6)
  carved(b,[[0,9.128,0],[0,9.644,k*.491],[0,9.983,k*.921],[0,9.912,k*1.287],[0,9.673,k*1.146],[0,9.703,k*1.046]],bronze,.094,5,3)
  b.pole(0,k*1.158,9.061,.646,.037,red)
  jewel(b,0,9.127,1.158*k,.157,.133,.144,gilt,7,4)
  b.pole(0,k*1.158,8.179,.861,.103,red,.064,6)
 }
}
function shelves(o){
 const cap=buildPart(o,'riverScrollRod',knob),t=o.t
 const painting=cliffs(),boards=[]
 // Three windows in one panorama. The dyed area always expands left-to-right
 // for a spectator looking from the road. The panels curve with the stone wall.
 for(let [i,s] of [2778,2962,3023].entries()){
  let ink={value:0},clock=o.clock
  const m=basic(0xffffff,{map:painting,side:T.DoubleSide})
  m.onBeforeCompile=sh=>{
   sh.uniforms.saturation=ink;sh.uniforms.rollTime=clock
   sh.fragmentShader='uniform float saturation;uniform float rollTime;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
    vec2 p=vMapUv;
    #include <map_fragment>
    float ochre=dot(diffuseColor.rgb,vec3(.319,.576,.105));
    float fibre=.052*sin(57.*p.y+3.*sin(35.*p.x))+.018*sin(198.*p.x-59.*p.y)+.021*cos(p.y*76.);
    float brush=1.-smoothstep(-.05,.047,p.x+fibre-saturation);
    vec3 paper=vec3(1.,.819,.561);
    vec3 line=mix(vec3(.127,.184,.144),paper,smoothstep(-.64,.54,ochre));
    vec3 jade=diffuseColor.rgb*vec3(.943,1.083,1.026);
    float light=1.-smoothstep(.016,.084,abs(p.x+fibre-saturation));
    diffuseColor.rgb=mix(line,jade,brush)+light*vec3(.214,.136,.043);
    diffuseColor.rgb*=.972+.042*sin(12.*p.x+rollTime*1.942);
   `)
  }
  const spot=(u,v)=>{
   let p=t.sample(s+31.68*(.5-u),19.85-.644*sin(u*TAU),2.091+6.398*v-.627*sin(PI*u))
   return [p.x,p.y,p.z]
  }
  surface(o.scene,m,28,6,spot,false,(u,v)=>[(.286*i+.365*u),v])
  for(let d of [-1,1]){
   let q=t.sample(s+d*15.84,19.85)
   o.at(cap,q,-q.heading)
  }
  boards.push(ink)
 }
 return u=>{
  for(let j=0;j<boards.length;j++)boards[j].value=-.139+1.279*u
 }
}

function along(t,p){
 const s=mix(unfurl-9,signOff+8,p)
 return [inkX(s),inkWidth(s),s]
}
function birds(o){
 const m=featherInk(o.clock),g=crane(false,true),obj=new T.Object3D()
 const count=12,beating=new T.InstancedBufferAttribute(new Float32Array(3*count),3)
 g.setAttribute('beating',beating)
 const group=new T.InstancedMesh(g,m,count)
 group.frustumCulled=false;group.count=0;group.visible=false
 group.instanceMatrix.setUsage(T.DynamicDrawUsage)
 o.scene.add(group)
 const R=rng(645),flock=Array.from({length:count},(_,i)=>[i<2?0:i<6?1:2,9+R()*3.472,R()*TAU,1.16+.641*R(),18*R(),R()])
 const p={}
 return (scroll,time)=>{
  let n=0
  if(scroll)for(let i=0;i<count;i++){
   let [z,bpm,phi,sz,offset,r]=flock[i]
   const v=scroll.strokes[z]
   if(!v)break
   const age=time-v.t-(i-[0,2,6][z])*.103
   if(age<0||age>4.6)continue
   let k=(i+z)%2?1:-1,b=smooth(age,.09,2.46),scale=sz*smooth(age,.021,.432)*(1-smooth(age,3.4,4.6))
   let x=k*(6.446+4.77*r+.63*sin(age*1.783+phi)-b*(22+27*r))
   let y=2.31+min(17,6.7*age)+5.26*r+.572*sin(phi+age*1.427)+b*age*(3.117+r*2.12)
   o.t.sample(v.s+38+offset+age*(22+6.38*r),x,y,p)
   if(!n)group.visible=true
   obj.position.set(p.x,p.y,p.z)
   obj.rotation.set(.143+.15*(1-b),-p.heading+k*(.453+.527*b),k*(.235-.36*b),'YXZ')
   obj.scale.setScalar(scale);obj.updateMatrix();group.setMatrixAt(n,obj.matrix)
   beating.setXYZ(n++,bpm,phi,-.887*(1-smooth(age,.42,1.826)))
  }
  group.count=n;group.visible=n>0
  if(n){group.instanceMatrix.needsUpdate=true;beating.needsUpdate=true}
 }
}
export function riverMaster(o){
 const strokes=shelves(o),fly=birds(o)
 const grain=wash(),mat=groundInk(grain,.916)
 grain.wrapT=T.RepeatWrapping
 grain.repeat.y=9
 mat.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    diffuseColor.a*=smoothstep(.02,.34,vMapUv.y)*(1.-smoothstep(8.78,8.98,vMapUv.y));
  `)
 }
 const begin=unfurl-9,end=signOff+8
 path(o,mat,(begin+end)/2,v=>along(o.t,v)[0],v=>2.571*along(o.t,v)[1],end-begin,.062)
 const scatter=wake(o,'#ffe59c',67)
 return r=>{
  const a=r.me,u=a.roadArt?.scroll
  let s=0
  if(u){
   s=clamp(u.metres/hues[2])
   mat.color.setScalar(1+.584*(1-smooth(r.t-u.wet,.016,.194)))
  }else mat.color.setScalar(1)
  strokes(s);fly(u,r.t)
  scatter(r,u?r.t-u.last:44,.878)
 }
}
