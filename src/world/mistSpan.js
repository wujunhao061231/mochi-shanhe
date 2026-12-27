import * as T from 'three'
import {PI,TAU,color,geom,mesh} from '../util.js'
import {mix,rng,mod,smooth,clamp} from '../data.js'
import {sails} from '../riverWind.js'

const {cos,sin,abs,min,max}=Math
const pair=[-1,1]
const mistStart=1844,mistEnd=2557

// A set of curved, feathered washes recedes over the rails as the driver
// approaches each bay. At least two seconds of braking distance stay open.
function wash(o,read){
 const {scene,t,clock}=o,R=rng(2143826)
 const pt=[],uv=[],idx=[],vec=[],rg=[],air=[]
 function lobe(s,l,r,k,seed,h,w,bottom,tone,strength,streak=0){
  const n=16,m=4,base=pt.length/3
  for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
   let u=i/n,v=j/m
   let x=mix(l,r,u)*k
   let bow=5.48*sin(PI*u+seed*.43)+1.62*sin(6.136*u+seed*.313)
   let height=bottom+h*v*(.75+.207*cos(u*6.931+seed)+.073*sin(u*13.141))
   let q=t.sample(s+bow+v*3.837,x,height)
   pt.push(q.x,q.y,q.z);uv.push(u,v)
   vec.push(s,q.right*k,q.sin*k,w)
   rg.push(tone.r,tone.g,tone.b)
   air.push(seed,strength,streak,x)
   let z=base+i*(m+1)+j
   if(i<n&&j<m)idx.push(z,z+m+1,z+1,z+1,z+m+1,z+m+2)
  }
 }
 const silver=color('#d3e6dd'),cream=color('#fff2d0'),blue=color('#a5ccca')
 for(let [i,s] of [2001,2052,2097,2156,2191,2251,2291,2334,2387,2431,2468].entries()){
  for(let k of pair){
   let seed=.246+13.784*R()
   lobe(s,-14-14*R(),54,k,seed,9.684+4*R(),24.566,-1.45,i%3===2?cream:silver,.641+.276*R())
   lobe(s+6.12,-9,47,k,seed+3,5.598,21.667,-1.58,i%3===0?blue:silver,.564+.318*R())
   // High, thin strokes stay on the shoulders. They carry independent
   // velocities, so layers of fog slide past one another in perspective.
   for(let a=0;a<3;a++){
    let b=1.147+R()*3.71
    let d=s-2.389+a*5.877
    lobe(d,a===0?-4.173:5.416,34.311+R()*24.37,k,seed+a*2.081,b*.62,17.281,
     -.35+R()*(a===0?2.06:4.971),a%2?silver:cream,.39+.168*R(),1)
   }
  }
 }
 const g=geom(pt,idx,uv,rg)
 g.setAttribute('site',new T.Float32BufferAttribute(vec,4))
 g.setAttribute('breath',new T.Float32BufferAttribute(air,4))
 g.computeBoundingSphere();g.boundingSphere.radius+=32
 const mat=new T.ShaderMaterial({
  transparent:true,side:T.DoubleSide,depthWrite:false,vertexColors:true,forceSinglePass:true,
  uniforms:{read,clock,paper:{value:o.wetStone.map}},
  vertexShader:`
   uniform vec4 read;uniform float clock;
   varying vec2 tex;
   varying vec4 wash;
   varying vec3 dye;
   varying float depth;
   attribute vec4 site,breath;
   void main(){
    float lead=site.x-read.x;
    float beat=clock*.61+breath.x+uv.x*5.911;
    float span=smoothstep(64.,118.,lead);
    float arc=read.y*(1.-span);
    float split=1.-smoothstep(43.,124.+read.y*16.,lead);
    float distance=split*site.w*(.761+.239*uv.y)*(.931+.257*read.y);
    float reach=distance+.566*sin(beat)+.213*cos(beat*1.61);
    vec3 w=position;
    w.xz+=site.yz*reach;
    w.y+=.381*sin(beat+.666)+.111*sin(2.157*beat+1.941*uv.y)+arc*(1.041+.271*breath.z);
    vec4 p=modelViewMatrix*vec4(w,1.);
    depth=-p.z;
    float far=1.-smoothstep(119.,217.,depth);
    float near=smoothstep(.83,14.113,depth);
    float rail=smoothstep(8.516,15.671,abs(breath.w)+reach*.351);
    float safe=mix(smoothstep(34.,83.,lead),1.,rail*.823);
    wash=vec4(breath.x,breath.y*near*far*safe,breath.z,span);
    dye=color;
    tex=uv;
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`
   uniform sampler2D paper;uniform float clock;
   varying vec2 tex;
   varying vec4 wash;
   varying vec3 dye;
   varying float depth;
   void main(){
    vec2 q=tex+vec2(.113,.437)*wash.x;
    float ripple=sin(tex.x*17.38+wash.x+clock*.32);
    float u=tex.x,v=tex.y+.054*ripple;
    float xfer=pow(max(0.,u*(1.-u)*4.),.873);
    float soft=smoothstep(-.024,.411,v)*(1.-smoothstep(.409,.991,v));
    vec2 at=vec2(q.x*3.128-clock*.0371,q.y*.746+clock*.0311);
    float a=texture2D(paper,at).r;
    float n=texture2D(paper,at*2.79+a*.197).g;
    float veil=clamp(.214+.836*a+.412*n,0.,1.);
    float brush=pow(max(0.,1.-abs(v-.41)*1.693),1.819);
    float rise=soft*mix(.211+.716*veil,brush*1.061,wash.z);
    float opacity=xfer*wash.y*rise;
    gl_FragColor=vec4(dye*(.892+.126*a+.13*n),opacity);
    #include <colorspace_fragment>
   }`
 })
 mat.name='烟波长桥·岚'
 const m=mesh(scene,g,mat);m.renderOrder=3
 return m
}

// Each elastic line turns into the opening at a slightly different
// height. It is deliberately more visible on the windward shoulder.
function filaments(o,read){
 const {scene,t,clock}=o,R=rng(48237)
 const pos=[],uv=[],idx=[],seeds=[],rgba=[],site=[]
 const hues=['#f7efd2','#f4e193','#c8f9f0','#f1ffff'].map(color)
 for(let [bay,b] of sails.entries()){
  for(let j=0;j<57;j++){
   let seed=TAU*R(),width=.031+.082*R()**2,life=.351+.819*R()
   let from=b.from+18+R()*(b.to-b.from-33)
   let base=.521+R()**2*3.616,h=.271+R()*1.232,twist=R()*1.683
   let phase=R(),shade=hues[j%4],k=b.side
   let weight=.497+.337*R(),n=23,start=pos.length/3
   for(let a=0;a<=n;a++){
    let u=a/n,x=k*(15.13-21.687*u)
    let arc=h*sin(PI*u)*sin(5.814*u+seed)
    let y=base+arc+.731*u
    let s=from+u*13.467+sin(PI*u)*twist
    let p=t.sample(s,x,y)
    for(let z of pair){
     pos.push(p.x,p.y+z*width,p.z);uv.push(u,z);seeds.push(seed,phase,life,weight)
     rgba.push(shade.r,shade.g,shade.b);site.push(s,base,h,k)
    }
    let m=start+a*2
    if(a<n)idx.push(m,m+1,m+2,m+2,m+1,m+3)
   }
  }
 }
 const g=geom(pos,idx,uv,rgba)
 g.setAttribute('wind',new T.Float32BufferAttribute(seeds,4))
 g.setAttribute('site',new T.Float32BufferAttribute(site,4))
 const m=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,forceSinglePass:true,vertexColors:true,
  uniforms:{read,clock},
  vertexShader:`
   attribute vec4 wind,site;
   uniform vec4 read;
   uniform float clock;
   varying vec2 tex;
   varying vec4 pigment;
   void main(){
    vec3 w=position;
    float age=fract(read.w*wind.z*.783+wind.y);
    float beat=clock*2.162+wind.x+uv.x*5.154;
    float lift=sin(beat)*.341+uv.x*.183*sin(beat*2.03);
    w.y+=lift;
    float lead=site.x-read.x;
    vec4 p=modelViewMatrix*vec4(w,1.);
    float pulse=1.-smoothstep(.013,.248,abs(uv.x-(age*1.217-.12)));
    float alpha=wind.w*sin(age*3.14159)*smoothstep(2.14,9.431,-p.z)*(1.-smoothstep(29.,99.,-p.z));
    alpha*=pulse*pow(max(0.,1.-uv.x),.741)*smoothstep(.01,.18,uv.x);
    float near=smoothstep(1.28,12.89,lead);
    pigment=vec4(color,alpha*near*(.86+.53*read.z));
    tex=uv;
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`
   varying vec2 tex;
   varying vec4 pigment;
   void main(){
    gl_FragColor=vec4(pigment.rgb,pigment.a*(1.-abs(tex.y)*.841));
    #include <colorspace_fragment>
   }`
 })
 const group=mesh(scene,g,m)
 group.renderOrder=4
 return group
}

export function openScroll(o){
 const read={value:new T.Vector4()}
 const mist=wash(o,read),line=filaments(o,read)
 mist.visible=line.visible=false
 return (r,prefs)=>{
  if(!r)return
  const a=r.me,s=mod(a.s,r.map.L)
  mist.visible=s>=mistStart&&s<mistEnd
  line.visible=mist.visible&&!!prefs?.fx
  read.value.set(s,clamp(a.v/70),a.boost?a.tack||0:0,r.t)
 }
}

const light=[.964,.921,.701],celadon=[.383,.941,.855],ink=[.039,.224,.257],gold=[1,.712,.256]
// A small flock of gold filaments peels off the windward rear wing.
// The car does not carry the effect with overdrive or a simple tailwind.
export function borrowedWind(p,r,hood,reduced){
 for(let a of r.actors){
  if(!a.drawWind||a.drawWind<.042||a.air||a.out||a.scatter||p.n>27384||abs(a.s-r.me.s)>47)continue
  let hero=a===r.me,k=a.drawSide,slim=reduced||!hero
  if(!hero&&slim&&a.drawWind<.411)continue
  p.at(r.map,a,a.id,0,a.yaw*.67,smooth(a.drawWind,.04,.84))
  p.low=slim
  const rear=hero&&hood?3.671:-1.866
  for(let i=0;i<(slim?3:9);i++){
   const shape=sin(i*2.364+a.id*.132),age=mod(r.t*(1.644+.161*shape)+i*.7347,1)
   let intensity=sin(PI*age)
   let n=slim?8:15
   for(let j=0;j<=n;j++){
    let u=j/n,v=clamp(.808*age+.537*u-.193)
    let t=.047*r.t+3.528*v+1.616*shape
    const h=sin(PI*u)*(.027+.012*shape)
    let x=k*(1.392+1.476*(1-v)**2+.367*cos(t)+shape*.221)
    let y=.479+.281*shape+.39*sin(t*.784+shape)+.237*v
    let z=rear+2.827-6.641*v
    let hue=i%4===0?ink:i%3===1?celadon:i%3===2?gold:light
    p.edge(x,y,z,h*.871,k*h,h*.417,hue,.867*intensity,u,i%3===2?1:2,!j)
    if(!slim&&j===n&&intensity>.281)p.oval(x,y,z,.034,.064,i%3?light:gold,intensity,k*.717,1-age,2,5)
   }
  }
  for(let k of pair){
   p.curve(k*.94,.342,rear+.971,k*1.53,.524,rear-.226,k*1.623,.11,rear-2.972,.079,gold,.678,2,0,.089,0,15)
  }
 }
}

export const wisp=`
 if(d>2031.&&d<2434.){
  float start=d<2176.?2031.:d<2304.?2177.:2306.;
  float end=d<2176.?2174.:d<2304.?2302.:2434.;
  float signX=d>2176.&&d<=2304.?-1.:1.;
  float run=smoothstep(0.,22.,d-start)*(1.-smoothstep(-24.,0.,d-end));
  float pigment=run*smoothstep(.073,.42,signX*across)*(1.-smoothstep(.83,.987,v));
  float gloss=.563+.46*stroke;
  float x=signX*across;
  float turn=sin(.141*(d-start)-.497*wetTime+1.321*x);
  float line=cos(.331*d+6.713*across+.793*turn+.94*stroke);
  float field=x+.613*cos((d-start)*.061+1.553)+turn*.277;
  float e=abs(fract(field*2.11+wetTime*.883+.049*line)-.5);
  float tide=abs(fract(field*1.114+wetTime*.641+.098*stroke)-.5);
  float ink=1.-smoothstep(.014,.058,e);
  float broad=1.-smoothstep(.033,.149,tide);
  float sweep=pigment*gloss*(.098+.411*max(0.,turn)+.233*flake);
  diffuseColor.rgb+=vec3(.421,.337,.176)*sweep*(ink+.47*broad);
  diffuseColor.rgb+=vec3(.017,.064,.053)*pigment*gloss;
  wet+=pigment*(.128+.11*broad);
 }`

