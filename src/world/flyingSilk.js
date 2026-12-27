import * as T from 'three'
import {skin} from '../craft.js'
import {PI,TAU,basic,geom} from '../util.js'
import {clamp,smooth,mod,rng} from '../data.js'
import {beam,carved,jewel,chain,ovalArc} from './toolkit.js'
import {light,brass,jade,teal,oak,verm,slate,windBell} from './starGate.js'

const cedar='#63392b',lacquer='#993a2a',wax='#ca9b65',burnt='#382a29'
const {sin,cos,min,max,abs}=Math
export function silkFrames(make,id){
 if(id!==7)return
 make('longBow',b=>{
  b.clad(skin.wood,-.173,-1.427,0,5.926,1.267,4.317,cedar)
  b.clad(skin.lintel,-.125,-.381,0,6.316,.431,4.579,jade)
  for(let k of [-1,1]){
   let z=1.121*k
   beam(b,[-4.663,-4.859,z],[1.979,-.932,z],.361,cedar,.494,6,skin.wood)
   b.pole(.344,z,-.216,12.675,.332,cedar,.194,8,skin.wood)
   beam(b,[-1.143,.082,z],[.296,4.233,z],.211,lacquer,.188,6)
   beam(b,[1.721,.09,z],[.46,6.928,z],.212,cedar,.189,6)
   for(let y of [.628,3.446,4.297,6.88,9.58,11.912])
    b.pole(.339,z,y,.186,y<7?.392:.32,y===4.297||y===9.58?jade:brass)
   for(let i=0;i<3;i++)b.clad(skin.wood,.353,8.81+i*.539,z,1.727+i*1.266,.574,.938,i===1?lacquer:cedar)
   for(let d of [-1,1]){
    let p=d*2.107+.353
    carved(b,[[p,9.893,z],[p+.139*d,10.411,z],[p+.511*d,10.628,z],[p+.911*d,10.374,z]],brass,.116,6,2)
   }
   b.clad(skin.lintel,.312,10.336,z,5.817,.267,1.024,teal)
  }
  for(let h of [2.41,7.13,9.615,12.236])b.clad(skin.wood,.34,h,0,.777,.452,3.142,cedar)
  // Roller and axle run across the upper end of the cloth.
  for(let d of [-1,1]){
   let z=d*1.679
   beam(b,[-2.692,10.954,z],[2.721,10.954,z],.176,wax,.176,8)
   for(let k of both){
    b.prism(k*2.143,10.369,d*1.388,.191,.831,1.013,cedar)
    jewel(b,k*2.641,10.948,z,.263,.284,.284,brass,7,4)
   }
   windBell(b,-1.908,8.379,d*1.471,1.71)
  }
  b.pole(.312,0,12.621,.922,.128,brass,.08)
  jewel(b,.314,13.414,0,.348,.449,.349,light,8,5)
 })
}
const both=[-1,1]
// Each bolt is pinned to a roller. A pulse propagates from the pin towards
// the free edge. Lift before moving inboard, so a car always fits underneath.
// Coordinates are stored in the basis of the *curved* road at each row.
function strip(o,list,mat,style){
 const vertices=[],uv=[],faces=[],thread=[],basis=[]
 const {t}=o,N=44,M=10
 for(let [s0,d,length,h,pattern] of list){
  if(style!==pattern)continue
  let base=vertices.length/3
  for(let i=0;i<=N;i++){
   const u=i/N,s=s0+1.679+length*u
   const p=t.sample(s,0),w=p.width+3.196
   const q=t.sample(s,d*w)
   for(let j=0;j<=M;j++){
    let v=j/M,k=base+i*(M+1)+j
    vertices.push(q.x,p.y+h,q.z)
    uv.push(v,u*(length/7.45)+.146)
    thread.push(s0,u,(v-.5)*3.756,d)
    basis.push(p.right,p.sin,cos(s0*.17)*2.1,h)
    if(i<N&&j<M)faces.push(k,k+1,k+M+1,k+M+1,k+1,k+M+2)
   }
  }
 }
 const geo=geom(vertices,faces,uv)
 geo.setAttribute('thread',new T.Float32BufferAttribute(thread,4))
 geo.setAttribute('basis',new T.Float32BufferAttribute(basis,4))
 geo.computeBoundingSphere();geo.boundingSphere.radius+=29
 const e=o.pack.asset(geo,mat)
 e.reach=257
 if(__DEV__)e.tag='flyingBrocade'+style
 o.at(e,{x:0,y:0,z:0})
}
export function dressStream(o){
 const docs=[
  [4167,-1,38,10.513,1],[4186,1,34,11.561,0],
  [4225,-1,43,12.227,0],[4226,1,39,10.719,2],
  [4274,-1,37,11.123,2],[4276,1,38,12.716,0],
  [4325,-1,41,10.327,0],[4322,1,38,11.61,1],
  [4376,1,37,10.403,0]
 ]
 for(let [s,k,l,h] of docs){
  let p=o.t.sample(s,k*(o.t.sample(s).width+3.196))
  p.y=o.t.sample(s+1.679).y
  o.at('longBow',p,-p.heading+(k<0?PI:0),1,h/10.954,1)
 }
 const driver={value:new T.Vector4(-100,0,0,0)}
 const threads=warpThreads(o,docs,driver)
 for(let [i,map] of o.bolts.entries()){
  const paper=basic('#fff',{side:T.DoubleSide,map})
  paper.onBeforeCompile=g=>{
   g.uniforms.silkTime=o.clock;g.uniforms.breeze=driver
   g.vertexShader='attribute vec4 thread,basis; uniform float silkTime; uniform vec4 breeze; varying vec2 woven;\n'+g.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float s=thread.x,u=thread.y,v=thread.z*(1.+.216*thread.y),k=thread.w;
    float d=breeze.x-s-u*18.;
    float knot=sin(u*1.571);
    float pulse=smoothstep(-97.,-23.,d)*(1.-smoothstep(12.,82.,d))*breeze.y;
    float phase=silkTime*2.813-u*10.117+basis.z+k*1.172;
    float lift=smoothstep(.035,.57,pulse)*knot;
    float flap=sin(phase+.624*sin(phase*1.164));
    float twist=knot*(1.287-.59*pulse+.66*flap+1.308*pulse*sin(u*6.91+phase*.337));
    float side=k*(knot*(.41+flap*1.03)-smoothstep(.33,1.,pulse)*(12.673+1.243*k*breeze.z+1.75*sin(phase*.709))*knot);
    side+=cos(twist)*v;
    float fold=knot*(.093*sin(6.721*v+phase)+.17*sin(2.938*v-.669*phase));
    float y=knot*(-4.764+1.36*flap+1.19*cos(.372*phase-u*3.54))+fold+sin(twist)*v;
    y+=lift*(7.51+.981*cos(u*8.15-k*1.33)+.734*breeze.w);
    y=max(y,9.662-basis.w-7.84*smoothstep(-2.684,-1.138,k*side));
    float drift=lift*(1.64*sin(phase*.741)+1.03*k)+knot*.47*flap;
    transformed+=vec3(side*basis.x+drift*basis.y,y,side*basis.y-drift*basis.x);
    woven=vec2(.92+.176*flap+.147*cos(phase+v*6.721)+.236*lift,.55*lift*pow(max(0.,sin(phase*.88+v*1.761)),6.));
   `)
   g.fragmentShader='varying vec2 woven;\n'+g.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=pow(max(diffuseColor.rgb,vec3(.00001)),vec3(1.16))*woven.x; diffuseColor.rgb+=vec3(.234,.087,.018)*woven.y;')
  }
  paper.customProgramCacheKey=()=>'raisingBrocade'
  strip(o,docs,o.light.receive(paper),i)
 }
 return r=>{
  if(!r?.me)return
  const a=r.me,s=mod(a.s,r.map.L)
  threads.visible=r.p.fx!==false&&s>3980&&s<4491&&a.v>8
  driver.value.set(s,r.p.fx===false?0:smooth(a.v,7,57),clamp(a.x*.13,-1,1),clamp(a.h*.31))
 }
}

// Drawn threads fly away from the heavy brocade as the wake hits. The
// camera is free to pass under and beside them. All strands remain attached
// to the place they were cast from, including in the rear-view mirror.
function warpThreads(o,docs,driver){
 const {t,clock}=o,R=rng(422524)
 const vs=[],uv=[],ix=[],seed=[],frame=[],rgb=[]
 const colours=['#fff1b7','#ffc45d','#ffe69d','#fb8c37','#e4412e','#b4211e','#ffefc2','#9aefe6'].map(v=>new T.Color(v))
 for(let [s,k,l,h,kind] of docs){
  for(let n=0;n<34;n++){
   const long=n<7
   const w=long?.06+.17*R():.06+.189*R()
   let count=long?18:3
   let from=s+2.77+R()*l*.813,len=long?14+15*R():.217+2.63*R(),f=R(),c=colours[(n+(kind===1?2:0))%8]
   for(let i=0;i<=count;i++){
    let u=i/count,a=t.sample(from+u*len)
    let pos=t.sample(from+u*len,k*(a.width+2.06))
    const index=vs.length/3
    for(let j of [-1,1]){
     vs.push(pos.x,a.y,pos.z)
     uv.push(u,j)
     seed.push(from,k,f,w)
     frame.push(a.right,a.sin,long?1:0,l)
     rgb.push(c.r,c.g,c.b)
    }
    if(i<count)ix.push(index,index+1,index+2,index+1,index+3,index+2)
   }
  }
 }
 const geo=geom(vs,ix,uv,rgb)
 geo.setAttribute('yarn',new T.Float32BufferAttribute(seed,4))
 geo.setAttribute('path',new T.Float32BufferAttribute(frame,4))
 geo.computeBoundingSphere();geo.boundingSphere.radius+=25
 const mat=new T.ShaderMaterial({transparent:true,vertexColors:true,side:T.DoubleSide,depthWrite:false,forceSinglePass:true,
  uniforms:{epoch:clock,car:driver},
  vertexShader:`
   uniform vec4 car;
   uniform float epoch;
   attribute vec4 yarn,path;
   varying vec4 paint;
   void main(){
    float rise=car.x-yarn.x+96.-16.*yarn.z;
    float drive=smoothstep(0.,64.,rise)*(1.-smoothstep(80.,141.,rise))*car.y;
    float v=yarn.z;
    float n=rise*.0089+v*.51;
    float u=uv.x;
    float phase=epoch*3.214-u*3.5+v*6.283;
    float bow=sin(v*4.147+u*3.217+n*4.146);
    float curve=sin(3.1415926*u);
    float narrow=pow(max(curve,0.),.62);
    float thick=uv.y*narrow*yarn.w;
    float drift=drive*(1.-path.z)*(n*18.+.341*bow);
    float y=4.73+5.37*v+(4.73+1.481*car.w)*drive+3.11*bow+.924*cos(1.53*phase);
    y+=thick*cos(phase);
    float x=yarn.y*drive*(-11.37+4.27*cos(phase*.613)+3.67*bow+3.618*(.5-v));
    x+=thick*sin(phase);
    float side=12.+x*yarn.y;
    y=max(y,9.574-5.34*smoothstep(7.79,10.747,abs(side)));
    vec3 p=position+vec3(path.x*x+path.y*drift,y,path.y*x-path.x*drift);
    vec4 q=viewMatrix*vec4(p,1.);
    float fade=1.-smoothstep(78.,138.,-q.z);
    paint=vec4(color*(1.19+.377*sin(phase)),(.476+.521*curve)*drive*fade);
    gl_Position=projectionMatrix*q;
   }
  `,
  fragmentShader:`
   varying vec4 paint;
   void main(){
    gl_FragColor=paint;
    #include <colorspace_fragment>
   }
  `})
 const obj=new T.Mesh(geo,mat)
 o.scene.add(obj);obj.visible=false;obj.renderOrder=4;obj.name='flying yarn'
 return obj
}
