import * as T from 'three'
import {skin} from '../craft.js'
import {beam,chain,ovalArc,carved,relief,jewel} from '../world/toolkit.js'
import {PI,TAU} from '../util.js'
import {mix,mod,smooth,clamp} from '../data.js'
import {lampion,body,pattern,warm,throwPot,blue,ink,ebony,lacquer,gold,ash,bowl,vase} from './ceramic.js'
import {beside} from './yards.js'

const {sin,cos,abs,hypot,max,min,pow}=Math
const mist='#c8dfdd',milk='#fcfbe2',stone='#637085',lead='#192640',cobalt='#20437b',white='#e3f5ed',delft='#3d84ab',amber='#f4c37a',wood='#7b4f42'
const pt=(phi,r,y,w=0)=>[r*sin(phi)+w*cos(phi),y,r*cos(phi)-w*sin(phi)]
const fore=23
function fluted(b,r,h,y,n,halfWidth,shade,slot){
 for(let i=0;i<n;i++){
  let a=TAU*i/n
  let edge=(u,v,d=0)=>{
   let ridge=1-abs(v*2-1),w=sin(PI*u)**.671
   return pt(a,r*(.58+.453*u)+d+.532*ridge*w,y+h*u,halfWidth*w*(v*2-1))
  }
  relief(b,edge,5,4,shade,slot,(u,v)=>.683+(.5-.5*cos(TAU*v))*.574+.051*sin(a))
  for(let k of [0,1])chain(b,[0,.218,.4,.58,.801,1].map(v=>edge(v,k,.074)),milk,.139,4)
  chain(b,[.12,.31,.57,.8,.93].map(u=>edge(u,.5,.11)),amber,.098,4)
 }
}
function vessel(b){
 // The profile swells above its waist, as on a plum vase. The lower
 // petals, shoulder band and neck receive the three strokes in turn.
 const c=blue
 throwPot(b,0,0,0,21.8,61.74,[
  [0,0,lead],[.504,0,lead],[.517,.018,mist],[.527,.042,c],[.52,.048,body],
  [.49,.063,body,pattern],[.53,.124,mist],[.56,.18,mist],[.625,.263,mist],
  [.721,.349,c],[.734,.357,white,fore+1,.01],[.854,.47,white,fore+1,.319,.319],
  [.942,.582,white,fore+1,.599,.599],[.99,.66,white,fore+1,.768,.768],[1,.706,white,fore+1,.87,.87],
  [.998,.774,c,0,0,.995],[.993,.789,body],[.968,.822,white,pattern,.06],[.873,.862,white,pattern,.536,.536],
  [.762,.889,white,0,0,.991],[.625,.906,c],[.467,.92,mist],[.33,.929,body,fore+2],
  [.308,.959,c],[.337,.97,mist],[.387,.982,white,pattern],[.393,1,mist],
  [.327,1,c],[.278,.943,lead],[.349,.887,ink],[0,.521]
 ],88,2)
 fluted(b,15.71,14.1,7.362,22,1.926,mist,fore)
 for(let i=0;i<18;i++){
  const a=i/18*TAU
  const leaf=[[20.481,51.12,.03],[20.39,51.79,.32],[17.481,54.089,.55],[13.47,55.939,.37],[9.138,56.779,.06]]
  const sweep=(offset,hue,width)=>{
   let pts=leaf.map(([r,y,k])=>[...pt(a,r+.28,y+.183,offset?.613*offset*sin((r-8.7)*.27):0),k*width])
   carved(b,pts,hue,.341,6,3)
  }
  sweep(0,blue,1);sweep(-1,gold,.427);sweep(1,gold,.427)
 }
 for(let y of [2.825,47.971,48.361,59.79]){
  let r=y<5?11.436:y>52?7.381:21.839
  chain(b,Array.from({length:69},(_,j)=>pt(j*TAU/68,r,y)),gold,.187,5)
 }
}
function table(b){
 throwPot(b,0,0,0,44,1,[
  [.612,-22.33,lead],[.683,-7.3,stone],[.777,-6.4,cobalt],[.782,-5.83,body,pattern],[.802,-2.173,lead],
  [.831,-1.532,wood],[.831,-.663,ink],[1,-.281,ebony],[1,.124,amber],[.958,.461,lead],[.763,.481,body,pattern],[.684,.714,lead],[0,.739]
 ],96,12)
 for(let i=0;i<32;i++){
  let a=i*TAU/32
  beam(b,pt(a,25.34,.398),pt(a,43.72,.263),.21,wood,.298,6)
  let [x,y,z]=pt(a,35.51,.248)
  b.pole(x,z,y,.89,.36,gold,.28,7)
  if(i%2===0)lampion(b,x,2.392,z,2.623)
 }
}
function drumBase(b){
 throwPot(b,0,0,0,1,1,[[.644,-1.12,lead],[.47,-.131,slate],[.488,-.113,lead],[.68,-.1,cobalt],[.706,-.076,white,pattern],[.759,-.047,lead],[.68,-.042,blue],[.671,-.024,body],[.728,-.021,cobalt],[.693,-.012,lead],[.613,0,stone],[0,0]],24,2)
}
const slate='#4c5b74'
function stem(b){
 // A single cut-out lotus on a long reed. Its cup flares up under the
 // light, and both the folded clay and the core turn warm when fired.
 let R=2.483,H=3.317
 b.pole(0,0,-.113,4.51,.349,lead,.21,10,skin.wood)
 for(let j of [.19,.712,3.747])b.pole(0,0,j,.237,.471,amber,.461,10)
 throwPot(b,0,.3,0,1.288,1.931,[[.427,0,blue],[.621,.349,body,pattern],[.483,.637,cobalt],[.237,.868,body],[.367,1,lead],[.213,1]],12)
 jewel(b,0,5.108,0,.821,1.237,.831,amber,12,7,warm)
 for(let i=0;i<7;i++){
  let a=TAU*i/7
  const leaf=(u,v)=>pt(a,R*(.071+.782*u+.201*(1-sin(v*PI))*sin(PI*u)),4.062+H*pow(u,1.584),.811*(v*2-1)*sin(PI*u)**.712)
  relief(b,leaf,5,4,mist,fore+2,(u,v)=>.584+.491*sin(PI*v)+.221*u)
  for(let k of [0,1])chain(b,[0,.25,.61,.857,1].map(u=>leaf(u,k)),blue,.047,4)
  chain(b,[0,.25,.61,.857,1].map(u=>leaf(u,.5)),gold,.052,4)
 }
}
export function turnModels(make){
 make('ci_amphora',vessel)
 make('ci_kickWheel',table)
 make('ci_castStem',drumBase)
 make('ci_bud',stem)
}

import {paintedRings} from './ceramic.js'
export function throwingWheel(o){
 const {t,pos,at,model,R,clear,depth}=o
 const p={x:650,y:37.18,z:-261}
 reservoir(o,p)
 at('ci_castStem',p,0,44,28,44)
 at('ci_kickWheel',p)
 const neck={...p,y:p.y+.736}
 at('ci_amphora',neck)
 const wheel=model.ci_kickWheel,vessel=model.ci_amphora
 wheel.animated=vessel.animated=true
 const rings=paintedRings(o.clock).value
 const flex=(e,loc,a)=>{
  let m=e.data[0].mat
  m.makeRotationY(a);m.setPosition(loc.x,loc.y,loc.z)
 }
 for(let [s,off,k] of [[2170,10.484,.93],[2222,5.771,1.132],[2273,9.127,1.591],[2347,8.958,1.21],[2398,5.941,.979],[2450,6.284,1.256],[2512,14.388,1.712],[2554,9.896,.978],[2617,12.39,1.471],[2663,6.369,1.312],[2704,8.873,1.021],[2754,12.324,1.661],[2811,7.644,1.171],[2867,10.461,1.029],[2931,8.572,.944]]){
  let p=pos(s,1,off),q=R()*PI,k2=k*(1+R()*.247),f=depth(p)
  if(!clear.rim(p,2.912*k))continue
  p.y-=1.136*k
  at('ci_castStem',p,q,3.625*k,p.y-f+2.61,3.625*k)
  at('ci_bud',p,q,k,k2,k)
  o.lightAt(p,q,0,5.167*k2,0)
 }
 return r=>{
  const a=r.me,s=mod(a.s,t.L)
  if(s<1587||s>3612)return
  const k=a.clay?.lap===Math.floor(a.s/t.L)?a.clay:null
  flex(wheel,p,-.251*r.t);flex(vessel,neck,-.251*r.t)
  for(let i=0;i<3;i++){
   const complete=k&&(k.done & 1<<i)
   rings[i]=complete?(k.note===i?smooth(r.t-k.last,.022,.474):1):(k?clamp(k.fill[i]*.0064,0,.634):0)
  }
  rings[3]=k?.count===3?smooth(r.t-k.last,0,.387)*(1-smooth(r.t-k.last,1.831,3.631)):0
 }
}
import {surface} from '../util.js'
import {piece} from '../world/fabrication.js'
import {design as glaze} from './ceramic.js'
function reservoir(o,p){
 const {R}=o
 const water=p.y-3.67
 // The pond shares a single camera and clock with the revolving piece.
 // Reflect the foot and the belly analytically, without a second scene pass.
 const glazeFilm=new T.ShaderMaterial({
  uniforms:{clock:o.clock,colour:paintedRings(o.clock),tile:{value:glaze()},centre:{value:new T.Vector3(p.x,water,p.z)}},
  vertexShader:`
  varying vec3 face;
  void main(){
   face=position;
   gl_Position=projectionMatrix*viewMatrix*vec4(face,1.);
  }`,
  fragmentShader:`
  varying vec3 face;
  uniform float clock;
  uniform vec4 colour;
  uniform vec3 centre;
  uniform sampler2D tile;
  void main(){
   vec3 ray=normalize(face-cameraPosition);
   vec3 q=face-centre;
   float r=length(q.xz);
   float phi=atan(q.x,q.z);
   float d=distance(face,cameraPosition);
   vec2 eddy=vec2(sin(.449*face.x+.283*face.z+2.117*clock),cos(.53*face.z-1.74*clock));
   float t=cos(2.371*r-.446*clock+.531*eddy.y);
   float crest=cos(.437*face.x+.924*face.z+1.31*clock+sin(.69*face.x+.57*clock));
   float luster=sin(2.311*face.z+.632*face.x-1.334*clock+.548*eddy.x+1.36*t);
   float f=clamp(1.+ray.y,0.,1.);
   vec3 c=mix(vec3(.016,.054,.101),vec3(.311,.439,.602),pow(f,2.83));
   c*=.814+.114*t+.077*luster+.103*crest;
   vec3 dir=normalize(vec3(ray.x+.014*eddy.x,-ray.y+.015*t,ray.z+.039*luster));
   float a=dot(q.xz,dir.xz);
   float b=dot(q.xz,q.xz)-351.;
   float delta=a*a-dot(dir.xz,dir.xz)*b;
   if(a<0.&&delta>0.){
    float along=(-a-sqrt(delta))/max(.007,dot(dir.xz,dir.xz));
    vec3 spot=q+dir*along;
    float h=spot.y;
    float angle=atan(spot.x,spot.z)*.3183099+.0799*clock;
    vec3 paint=texture2D(tile,vec2(angle,h*.0296)).rgb;
    vec3 porcelain=mix(vec3(.679,.78,.814),paint,.43+.41*colour.y);
    c=mix(c,porcelain,.273*smoothstep(2.,22.,h)*(1.-smoothstep(47.,64.,h)));
   }
   float lamp=pow(max(0.,cos(16.*phi+clock*4.016+.168*luster)),10.);
   c+=vec3(.387,.096,.008)*lamp*exp(-.048*abs(r-46.))*(.63+.37*eddy.x);
   c+=vec3(.213,.41,.638)*smoothstep(1.87,2.782,crest+t+luster)*.694;
   c=mix(c,vec3(.333,.462,.591),1.-exp(-.000021*d*d));
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`
 })
 const rim=88.71
 const point=(a,r,h=0)=>[p.x+r*sin(a),water+h,p.z+r*cos(a)]
 surface(o.scene,glazeFilm,128,1,(u,v)=>point(u*TAU,21+v*(rim-20)),true)
 piece(o,'ci_basin',b=>{
  // Low fired-tile curb beyond the water. A band continues under the
  // boards, so there is no visible join to a terrain triangle.
  for(let i=0;i<144;i++){
   let a=TAU*i/144,c=TAU*(i+1)/144
   let quad=(r,rr,h,k,col,slot=0)=>b.quad(point(a,r,h),point(c,r,h),point(c,rr,k),point(a,rr,k),col,1,slot)
   quad(rim-1,rim-1,-4.03,1.32,slate,skin.wall)
   quad(rim-1,rim-1,.413,1.222,white,pattern)
   quad(rim-1,rim+1.238,1.32,1.32,mist,skin.wall)
   quad(rim+1.238,rim+1.238,1.32,-19.37,stone,skin.brick)
   if(i%3===0){
    let [x,y,z]=point(a,rim,1.32)
    b.pole(x,z,y,1.126,.404,lead,.283,7)
    lampion(b,x,y+1.491,z,1.362)
   }
  }
 },o.model.ci_amphora.mat)
 for(let n=0;n<29;n++){
  let a=n*TAU/29,d=49+R()*24
  let [x,y,z]=point(a,d)
  for(let j=0;j<7;j++){
   const size=1.237+R()*1.433
   const pos={x:x+R()*12-6,y:y+.054,z:z+R()*12-6}
   o.at('pond_pad',pos,R()*TAU,size)
  }
  o.at(n%3?'pond_bloom':'pond_bud',{x,y,z},R()*TAU,1.718+.974*R())
 }
}
