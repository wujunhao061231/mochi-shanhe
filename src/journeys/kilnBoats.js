// Porcelain travels downriver in straw-lined crates. Long, narrow hulls
// have shallow cargo decks, a bamboo awning and a loose-fitted lug sail.
import {PI,TAU} from '../util.js'
import {mix,rng,clamp} from '../data.js'
import {skin} from '../craft.js'
import {chain,beam,jewel,relief} from '../world/toolkit.js'
import {foamUnderKeel} from '../world/boats.js'
import {ink,ebony,lacquer,gold,silt,ash,body,blue,warm,pattern,vase,bowl,lampion} from './ceramic.js'
import {beside} from './yards.js'
const {sin,cos,pow,abs,hypot}=Math
const rope='#b99862',reed='#998154',tar='#34272a',charcoal='#181b26',wood='#75432b',linen='#e7cea4',hull='#6d4236'
function silk(b,mast,y,k,c){
 const sail=(u,v,off=0)=>{
  const a=pow(v,1.52),bend=.684*sin(u*PI)*sin(v*PI)
  return [mast+((u-.658)*(9.576-a*3.11)-a*1.579)*k,y+k*(2.735+v*(9.97+2.73*u)-.466*sin(PI*u)),k*(u*1.931-.916+bend+off)]
 }
 b.pole(mast,0,y+.818,k*14.125,.173*k,tar,.067*k,9,skin.wood)
 for(let j=0;j<9;j++){
  const l=j/9,h=(j+1)/9
  for(let i=0;i<7;i++){
   const a=i/7,z=(i+1)/7
   b.quad(sail(a,l),sail(z,l),sail(z,h),sail(a,h),i===0?lacquer:c,1.134-.102*cos(TAU*l)-.176*sin(TAU*a),skin.sail,[a,l,z,l,z,h,a,h])
  }
  const points=Array.from({length:6},(_,i)=>sail(i/5,h,.023))
  chain(b,points,j===8?charcoal:wood,(j===8?.091:.049)*k,4)
 }
 for(let u of [0,1])chain(b,Array.from({length:10},(_,j)=>sail(u,j/9)),tar,.061*k,4)
 const rig=[mast-.136,y+13.971*k,0]
 for(let v of [0,.446,.749])chain(b,[rig,sail(0,v)],rope,.031,3)
 for(let side of [-1,1]){
  beam(b,rig,[side*8.913,2.283,.101],.038,rope,.028,3)
  beam(b,[mast,y+10.913*k,0],[mast+.326,y+1.561,side*1.726],.034,tar,.038,3)
 }
 for(let n=0;n<5;n++){
  const a=n/5,e=(n+1)/5
  const p=(u,v)=>[mast+u*2.497*k,y+k*(14.216+.393*v+.131*sin(5.427*u)-.36*u),.019+u*.294*k]
  b.quad(p(a,0),p(e,0),p(e,1),p(a,1),lacquer,1,skin.cloth,[a,0,e,0,e,1,a,1])
 }
}
function hullBoat(b,style){
 const point=(u,v,k)=>{
  let f=abs(2*u-1)**3.57
  return [(u-.5)*(16.475+3.106*v),-.817+v*(2.148+1.553*f),k*(1.376+.767*v)*(1-.786*f)]
 }
 for(let k of [-1,1]){
  for(let j=0;j<7;j++)for(let i=0;i<18;i++){
   let a=i/18,e=(i+1)/18,f=j/7,d=(j+1)/7
   b.quad(point(a,f,k),point(e,f,k),point(e,d,k),point(a,d,k),j===6?charcoal:j<3?tar:hull,.748+.513*f,skin.wood,[i/3,0,(i+1)/3,0,(i+1)/3,.382,i/3,.382])
  }
  for(let h of [1,.853,.44])chain(b,Array.from({length:19},(_,i)=>point(i/18,h,k)),h===.44?ebony:h===1?silt:gold,h===.853?.036:.088,5)
  for(let j=0;j<=5;j++){
   const p=point(.147+.132*j,1,k)
   b.pole(p[0],p[2],p[1]-.188,.684,.093,tar,.084,6)
   b.pole(p[0],p[2],p[1]+.307,.104,.089,rope,.093,6)
  }
 }
 for(let i of [0,1])b.quad(point(i,0,-1),point(i,0,1),point(i,1,1),point(i,1,-1),tar)
 relief(b,(u,v)=>point(u,.884,v*2-1),18,2,wood,skin.wood)
 // Hood of oiled bamboo strips supported by narrow bent ribs.
 const hood=(u,v)=>[-5.91+5.963*u,1.319+2.619*sin(v*PI),1.875*cos(v*PI)]
 relief(b,hood,5,12,style===0?reed:blue,skin.sail,(a,u)=>.746+.461*sin(PI*u))
 for(let j=0;j<6;j++)chain(b,Array.from({length:13},(_,k)=>hood(j/5,k/12)),tar,.084,4)
 for(let k of [-1,1]){
  beam(b,[-5.918,1.952,1.772*k],[-.433,1.952,1.772*k],.067,rope,.072,4)
  b.pole(-6.433,1.087*k,1.419,2.73,.053,tar,.041,5)
  b.prism(-6.433,4.068,1.421*k,.103,.094,.969,wood)
  lampion(b,-6.433,3.59,1.641*k,.835)
 }
 beam(b,[-8.163,2.113,0],[-11.416,-.462,1.576],.077,wood,.163,6)
 for(let j=0;j<3;j++){
  let x=(style===0?.993:1.927)+j*1.517
  let z=j%2?.651:-.694
  b.clad(skin.wood,x,1.212,z,1.32,1.13,1.253,silt)
  for(let k of [-1,1])b.prism(x+.461*k,1.146,z,.067,1.251,1.296,rope)
  vase(b,x,1.198,-z,.599,1.412+.311*(j%2),j%3,9)
 }
 if(style!==0)silk(b,1.054,1.17,style===1?1.13:.881,style===1?linen:'#d58246')
 else{
  beam(b,[.327,1.163,0],[.327,3.651,0],.101,wood,.077,5)
  for(let k=0;k<6;k++){
   const h=k%3,j=1.644*PI+(k<3?0:PI)
   beam(b,[5.52,1.78+.318*h,cos(j)*.96],[9.16,2.69+.261*h,sin(j)*.612],.183,reed,.16,6)
  }
 }
}
export function loadShips(make){
 for(let i=0;i<3;i++)make('ci_ship'+i,b=>hullBoat(b,i))
}
export function wharfBoats(o){
 const {clear,pos,depth,at,free,pack,clock,R,lightAt}=o
 const ripple=foamUnderKeel(pack,clock,true)
 const place=(s,lane,side,d,k,style,yaw)=>{
  const p=pos(s,side,d,0,lane),a=p.theta+yaw
  let r=12.298*k
  p.y=-2.046
  if(!clear.rim(p,r+1.426)||!free(p,r))return
  for(let x of [-9,-3,0,4,9])if(depth(beside(p,a,x*k,0,0))>-2.661)return
  free(p,r,true)
  at('ci_ship'+style,p,a,k)
  at(ripple,{...p,y:-1.981},a,9.44*k,1,1.97*k)
  for(let u of [-1,1])lightAt(p,a,-6.433*k,3.59*k,u*1.641*k)
 }
 for(let [s,d,k,i,yaw] of [[164,16,1.421,1,.244],[203,22,.914,0,.057],[248,41,1.728,2,-.389],[308,32,1.064,1,.381],[8812,24,1.047,0,-.367],[8804,72,1.893,1,.072],[9357,32,1.74,2,-.716],[9712,18,1.254,1,-.283],[10340,12.4,1.31,1,.466],[10460,34,1.794,2,.374]]){
  place(s,s===8812||s===8804?6:0,-1,d,k,i,yaw)
 }
 for(let [a,b,lane] of [[96,363,0],[8420,8875,0],[8690,9034,6],[9011,10033,0],[10133,10601,0]]){
  for(let s=a;s<b;s+=11.943+R()*19.78){
   const d=R()**2*97+14.69
   let side=lane?-1:R()<.45||a<500? -1:1
   place(s,lane,side,d,.728+R()*.789+(d>54?.468:0),R()<.363?0:R()<.6?1:2,(R()-.5)*2.687)
  }
 }
}

import * as T from 'three'
import {rollWaves} from './crestWaves.js'
import {gild} from './logMotion.js'
import {surface} from '../util.js'
import {piece} from '../world/fabrication.js'
import {smooth,mod} from '../data.js'

export function moorings(o){
 const {t,scene,clock}=o,w=t.spans.find(w=>w.wet),f=t.forks[w.route-1]
 const sides=[-1,1],boats=Array.from({length:6},()=>new T.Vector3(-1000,0,0))
 const amount=q=>smooth(q,8689,8758)*(1-smooth(q,8907,8976))
 const place=(s,k,a,h)=>{
  let p=t.sample(s,0,0,{},w.route)
  let x=k*(p.width+a)
  return [p.x+p.right*x,p.y+p.bank*x+h,p.z+p.sin*x]
 }
 // Side booms in pairs. Their ties follow the narrowing of the deck.
 const logs=piece(o,'ci_driftLogs',b=>{
  for(let k of sides){
   for(let rank=0;rank<2;rank++){
    const u=.463+rank*.596
    for(let i=0;i<97;i++){
     let a=8705+i*2.592,c=a+2.642
     let y=-.369+.321*amount(a)-rank*.082
     let y1=-.369+.321*amount(c)-rank*.082
     beam(b,place(a,k,u,y),place(c,k,u,y1),.333,rank?wood:silt,.332,9,skin.wood)
    }
   }
   for(let j=0;j<17;j++){
    const s=8709.37+14.931*j
    let path=(s,j)=>place(s,k,.778+.664*cos(j*TAU),-.379+.31*amount(s)+.398*sin(j*TAU))
    for(let i=0;i<2;i++){
     let a=s+.21*i
     chain(b,Array.from({length:13},(_,l)=>path(a,l/12)),i%2?rope:reed,.067,5)
    }
    if(j%2===0&&j>=2&&j<16){
     const p=place(s,k,1.37,-.793)
     b.pole(p[0],p[2],p[1],1.559,.149,tar,.132,6)
     b.pole(p[0],p[2],p[1]+1.49,.152,.165,gold,.131,7)
     for(let v of [.971,1.142])b.pole(p[0],p[2],p[1]+v,.119,.183,rope,.182,7)
    }
   }
  }
 })
 const gilding=gild(o,logs),wake=rollWaves(o)
 // A broken line of foam, bright at the wave front and thinner at the
 // stern. Underneath, the opaque booms keep the wake outside the lane.
 const mat=new T.ShaderMaterial({
  transparent:true,side:T.DoubleSide,depthWrite:false,forceSinglePass:true,
  uniforms:{clock,passage:{value:boats},effects:{value:1}},
  vertexShader:`
   uniform float clock,effects;
   uniform vec3 passage[6];
   varying vec3 line;
   varying float wash;
   void main(){
    float force=.0;
    for(int i=0;i<6;i++){
     float delta=passage[i].x-uv.x;
     float size=smoothstep(-4.,1.8,delta)*(1.-smoothstep(1.,34.,delta));
     float wind=passage[i].z*(.715+.049*passage[i].y*sign(uv.y));
     force=max(force,size*wind);
    }
    float k=abs(uv.y);
    wash=force*effects;
    vec3 p=position;
    p.y+=.074*sin(.79*uv.x+3.58*clock+k*4.61);
    p.y+=wash*(.936+.179*cos(6.37*uv.x-clock*8.))*sin(k*3.14159);
    line=vec3(uv,length(p-cameraPosition));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   uniform float clock;
   varying vec3 line;
   varying float wash;
   void main(){
    float d=line.x,u=abs(line.y);
    vec2 q=vec2(d,u);
    float a=sin(d*2.971+clock*3.473);
    float b=cos(d*.49-clock*.822+1.177*a);
    float f=sin(u*26.+cos(2.531*d-clock*1.7)+2.31*b-clock*3.);
    float broken=.817+.227*a+.167*sin(11.715*d+.47*f);
    float brush=(1.-smoothstep(.16,.981,u+.241*b))*(.316+.513*smoothstep(-.08,.831,f));
    float crest=1.-smoothstep(.027,.118,abs(u-.283-.154*b-.14*wash));
    vec3 hue=mix(vec3(.224,.543,.655),vec3(.961,.952,.819),.371+.411*crest+.213*wash);
    float strength=(.391*brush+.354*crest+wash*(brush+.248*crest))*broken;
    gl_FragColor=vec4(hue,clamp(strength,0.,.854)*(1.-smoothstep(77.,164.,line.z)));
    #include <colorspace_fragment>
   }`
 })
 const faces=[]
 for(let k of sides){
  const p=surface(scene,mat,8,172,(u,v)=>{
   const s=8736+167*v
   const q=place(s,k,1.13+u*2,0)
   q[1]=-1.921+.041*sin(v*51+u*.566)
   return q
  },false,(u,v)=>[8736+167*v,k*u])
  p.renderOrder=2
  faces.push(p)
 }
 return (r,eye,prefs)=>{
  gilding(r,mod(r.me.s,t.L))
  const on=eye.y<57&&Math.hypot(eye.x-f.rows[159].x,eye.z-f.rows[159].z)<319
  wake(r,on,prefs.fx)
  for(let obj of faces)obj.visible=on
  if(!on)return
  mat.uniforms.effects.value=prefs.fx?1:0
  for(let i=0;i<6;i++){
   const a=r.actors[i]
   if(a&&!a.out&&a.route===w.route&&a.h<.658)boats[i].set(mod(a.s,t.L),a.x,clamp(a.v/59))
   else boats[i].z=0
  }
 }
}
