// 水头三折。金纹真正翘起的一舷才有浪头，中央路面和出筏视线留空。
// 以实测弧长写三笔水纹，顶点在江面上卷起。粒子来自车轮离排的那一桩。
import * as T from 'three'
import {surface} from '../util.js'
import {rng,smooth} from '../data.js'
import {knot as K,LOGS} from './woodRaft.js'
const {exp}=Math
const curl=(d,q,w)=>exp(-((d-q)**2)/(w*w))
function plumes(o,k,u){
 const {t,scene}=o,f=t.forks[LOGS-1]
 const station=(d,x=0,h=0)=>t.sample(f.s+d/f.scale,x,h,{},LOGS)
 const mat=new T.ShaderMaterial({
  side:T.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true,
  uniforms:u,
  vertexShader:`
   uniform float open,crest,clock;
   attribute vec3 frame;
   varying vec3 wash;
   varying vec2 load;
   void main(){
    float a=uv.x;
    float v=uv.y;
    float billow=sin(v*1.07-5.47*clock)+.46*sin(3.74*v+2.89*clock);
    float ripple=sin(6.412*v+a*3.01-8.213*clock);
    float lip=frame.y*(.873+.247*crest);
    float h=(.93+.124*billow+.039*ripple)*open*lip;
    vec3 p=position;
    // 从外沿向车道卷，水头始终留在索外。
    float lateral=open*(2.16-2.58*a*a+.231*sin(a*8.))+billow*.078;
    p.xz+=frame.xz*lateral;
    p.y+=.103+open*(.115+.071*ripple)+h*(.813*sin(2.26*a)+.227*a);
    wash=vec3(a,v,length(p-cameraPosition));
    load=vec2(h,billow);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   uniform float open,crest,clock;
   varying vec3 wash;
   varying vec2 load;
   float ripple(float d){return cos(2.712*d-5.636*clock)+.427*cos(7.537*d+8.441*clock);}
   void main(){
    float a=wash.x,v=wash.y,b=load.y;
    float st=(a-.192*sin(v*.447-clock*1.556)-.041*b);
    float rib=cos(st*53.+2.5*sin(v*1.39+5.437*st-4.49*clock));
    float brush=.5+.5*sin(177.73*st+.857*ripple(v));
    float tops=.821+.083*b+.091*ripple(v-1.181)+.027*ripple(3.848*v);
    float glaze=1.-smoothstep(.016,.122,abs(tops-a)+.037*rib);
    float quill=1.-smoothstep(.006,.018,abs(tops-.131-a+.041*b));
    float edge=1.-smoothstep(.0,.148,abs(a-.965));
    float feather=pow(smoothstep(.0,.91,rib),2.)*(.26+.512*brush);
    vec3 blue=mix(vec3(.012,.094,.244),vec3(.067,.651,.701),a+.093*b);
    vec3 white=vec3(.893,.967,.948);
    vec3 gold=vec3(1.,.548,.125);
    vec3 ink=mix(blue,white,feather*.43+glaze*.62);
    ink=mix(ink,gold,.239*a+.19*glaze+quill*.391+edge*.118);
    ink+=white*(.442*glaze+.713*quill+.41*edge+.227*feather);
    ink+=gold*crest*.467*glaze;
    float alpha=(.113+.339*a+.342*feather+.43*glaze+quill*.65+edge*.28);
    alpha*=smoothstep(.013,.841,load.x)*smoothstep(.0,.12,a)*open;
    if(alpha<.02)discard;
    gl_FragColor=vec4(ink,min(.966,alpha)*(1.-smoothstep(82.,163.,wash.z)));
    #include <colorspace_fragment>
   }`
 })
 const frames=[]
 const obj=surface(scene,mat,11,191,(a,v)=>{
  const d=K.head+v*50.79-31.13
  const p=station(d),x=k*(p.width+2.386)
  const lip=1.54*curl(d,135.92,3.41)+1.961*curl(d,144.13,4.068)+3.961*curl(d,155.421,5.417)+.997*curl(d,163.21,4.017)
  frames.push(k*p.right,lip,k*p.sin)
  return [p.x+x*p.right,-2.132,p.z+x*p.sin]
 },false,(a,v)=>[a,K.head+v*50.79-31.13])
 obj.geometry.setAttribute('frame',new T.Float32BufferAttribute(frames,3))
 obj.frustumCulled=false;obj.renderOrder=1.804
 return obj
}
// 抛水有两股。外股在浪檐上一直破碎，内股从最后接地的车轮甩出，随后按重力落回排下。
function flyingDrops(o,dir,u){
 const {t,scene}=o,f=t.forks[LOGS-1]
 const p=t.sample(f.s+K.head/f.scale,0,0,{},LOGS)
 const n=472,v=new Float32Array(n*3),w=new Float32Array(n*2),z=rng(4327+dir)
 for(let i=0;i<n;i++){
  v[i*3]=z();v[i*3+1]=z();v[i*3+2]=z()
  w[i*2]=i<229?0:1;w[i*2+1]=z()
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(v,3))
 g.setAttribute('seed',new T.BufferAttribute(w,2))
 const m=new T.ShaderMaterial({
  uniforms:{...u,signX:{value:dir},bank:{value:p.bank},rim:{value:p.width}},
  transparent:true,depthWrite:false,
  vertexShader:`
   uniform float clock,signX,open,crest,rim,bank;
   uniform vec3 takeoff;
   attribute vec2 seed;
   varying vec3 light;
   void main(){
    float a=position.x,b=position.y,c=position.z,d=seed.y;
    vec3 p;float size;
    float glow;
    if(seed.x<.5){
     float progress=fract(c+clock*(.868+1.087*d));
     float t=progress*(.781+.624*d);
     float s=(a-.47)*13.91;
     p.x=signX*(rim+2.651+t*(2.731*b-3.26));
     p.z=-s-1.824*t;
     p.y=(1.162+2.542*exp(-s*s*.038))*(.483+.478*b)*open-.416;
     p.y+=t*(3.341+2.531*d)-6.137*t*t;
     size=(16.+83.*b*b)*(.647+.397*d);
     glow=open*(1.-smoothstep(.392,.991,progress));
    }else{
     float age=takeoff.x;
     float t=max(.0,age-.078*c);
     // 沿车轮的切线带出，离车即受空气阻力；后车看到的是原地的回溅。
     float forward=takeoff.z*(.52+.444*d)*t/(1.+1.84*t);
     p.x=takeoff.y+signX*(.213+.969*a+t*(1.996+5.217*d));
     p.y=bank*takeoff.y+.213+t*(.773+8.279*b*b)-8.796*t*t;
     p.z=.944+2.348*(c-.52)-forward;
     size=28.+134.*a*a*a;
     glow=smoothstep(.0,.08,age)*smoothstep(.0,.43,p.y+.37)*(1.-smoothstep(.376,.923,age));
    }
    vec4 eye=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*eye;
    gl_PointSize=clamp(size/max(1.,-eye.z),1.18,17.6);
    light=vec3(glow*(.712+.218*d)*(1.-smoothstep(61.,146.,-eye.z)),c+crest*.117,signX*(.271+1.041*b));
   }`,
  fragmentShader:`
   varying vec3 light;
   void main(){
    vec2 q=gl_PointCoord-.5;
    q.x=(q.x+.66*light.z*q.y)*1.53;
    float a=1.-smoothstep(.072,.18,dot(q,q));
    vec3 c=mix(vec3(.427,.903,1.),vec3(1.,.991,.881),smoothstep(.22,.51,light.y));
    c=mix(c,vec3(1.,.657,.199),smoothstep(.742,1.,light.y));
    gl_FragColor=vec4(c,a*light.x);
    #include <colorspace_fragment>
   }`
 })
 const points=new T.Points(g,m)
 points.position.set(p.x,p.y,p.z);points.rotation.y=-p.heading
 points.frustumCulled=false;points.renderOrder=2.417
 scene.add(points)
 return points
}
export function rollWaves(o){
 const pairs=[-1,1].map(dir=>{
  const u={open:{value:0},clock:{value:0},crest:{value:0},takeoff:{value:new T.Vector3(100,0,0)}}
  return {dir,u,ink:plumes(o,dir,u),spray:flyingDrops(o,dir,u)}
 })
 return (r,on,fx)=>{
  const b=r.works.raft
  for(let {dir,u,ink,spray} of pairs){
   ink.visible=spray.visible=false
   if(!on||!b)continue
   const l=b.wings[1+dir]
   let age=100,z=null
   for(let i=b.spindrift.length-1;i>=0;i--){
    const a=b.spindrift[i]
    if(r.t-a.t>1.193)break
    if(a.k===dir){age=r.t-a.t;z=a;break}
   }
   if(l.ready<.011&&age>.976)continue
   ink.visible=l.ready>.011
   spray.visible=!!fx
   u.open.value=l.ready*(fx?1:.837);u.clock.value=r.t
   u.crest.value=smooth(age,0,.082)*(1-smooth(age,.17,.63))
   u.takeoff.value.set(age,z?.x||0,z?.v||0)
  }
 }
}
