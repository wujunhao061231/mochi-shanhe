import * as T from 'three'
import {PI,TAU,color,mesh,geom} from '../util.js'
import {smooth,clamp,mix,rng,mod} from '../data.js'

const {cos,sin,abs,max,min}=Math
const plum=['#ffdbc1','#ea594e','#feb6a9','#ffa89b','#d93326','#f27360','#ffecce']
const flax=['#f7db73','#daa031','#eebb47','#f7c65e','#e4c890','#bb6f24']
const lotus=['#fbaeb7','#ffd2c6','#ed7d89','#efb2c1','#fff5d9']
const pigments=[plum,flax,lotus]
const petalRim=[[-.851,-.439],[-.539,-.861],[.091,-.734],[.967,-.059],[.214,.484],[-.456,.679],[-.933,.363],[-.712,.046]]

// A petal is a folded cup, with a dip at the top and a sharp point at the
// base. A resting petal rotates in the slipstream of the nearest passing
// car. The same contact logic works in the mirror and for other drivers.
export function fallenBlossom(o,groups){
 const {scene,t,clock}=o
 const fleet=Array.from({length:6},()=>new T.Vector4(-1000,0,0,0))
 const material=new T.ShaderMaterial({
  vertexColors:true,side:T.DoubleSide,forceSinglePass:true,
  uniforms:{clock,drivers:{value:fleet},dapple:{value:1}},
  vertexShader:`
   uniform float clock,dapple;
   uniform vec4 drivers[6];
   attribute vec4 first,second,third;
   varying vec3 colour;
   void main(){
    float s=first.x, x=first.y, road=first.z, gain=first.w;
    float seed=second.z, roll=third.y, drift=third.z;
    float spin=seed*7.1+clock*roll;
    float a=fract(seed*.217+clock*(.079+.014*roll));
    float sway=sin(spin*.377+4.*a);
    float flight=smoothstep(.001,.05,a)*(1.-smoothstep(.829,.963,a));
    float loft=third.x;
    float kick=0., dir=0.;
    for(int i=0;i<6;i++){
     vec4 car=drivers[i];
     float lead=(car.x-s)*gain;
     float span=x-car.y;
     float trail=smoothstep(-1.19,5.8,lead)*(1.-smoothstep(7.,32.,lead));
     float strength=car.w*trail*(1.-smoothstep(.46,3.276,abs(span)));
     if(abs(car.z-road)<.5&&strength>kick){kick=strength;dir=span<0.?-1.:1.;}
    }
    kick*=1.-.81*min(1.,loft);
    float flutter=loft>.1?flight:1.;
    float radius=second.w*flutter;
    float wind=loft>.1?1.:min(1.,2.*kick);
    float crossWind=drift*(1.-a)*min(1.,loft);
    float distance=(.667*sway+.25*cos(spin*.723))*wind+kick*dir*1.6+crossWind;
    float angle=seed+wind*(spin+kick*2.731);
    float bow=.11+wind*(cos(spin)*1.417);
    float alpha=.03+wind*(sway*1.816+kick);
    vec2 plane=vec2(cos(angle),sin(angle)),up=vec2(-plane.y,plane.x);
    vec2 bend=vec2(second.x,second.y);
    float run=wind*(.28*cos(1.124*spin)+.821*min(1.,loft)*sway+kick*3.38);
    vec3 p=position;
    p.xz+=bend*distance+vec2(bend.y,-bend.x)*run;
    p.y+=.028+third.w*distance+loft*max(0.,1.-1.14*a)+wind*(.111+.081*cos(2.05*spin))+kick*(1.45+.746*sway);
    p.xz+=radius*(plane*uv.x*cos(bow)+up*uv.y*cos(alpha));
    p.y+=radius*(uv.x*sin(bow)+uv.y*sin(alpha)-.234*(1.-length(uv)));
    vec4 view=modelViewMatrix*vec4(p,1.);
    float horizon=1.-smoothstep(34.,91.,-view.z);
    float near=smoothstep(2.19,5.791,-view.z);
    if(horizon*near<.196||dapple<.5&&mod(seed,4.)>2.817)view.z=12.;
    colour=color*(.82+.196*cos(bow-.636)+uv.x*.16+uv.y*.14+wind*.11);
    gl_Position=projectionMatrix*view;
   }`,
  fragmentShader:`
   varying vec3 colour;
   void main(){
    gl_FragColor=vec4(colour,1.);
    #include <colorspace_fragment>
   }`
 })
 let bunches=[]
 for(let [start,end,lane,side,rate,windy=0,pigment=0] of groups){
  let R=rng(start*11158+lane),scale=lane?t.forks[lane-1].scale:1
  let count=Math.floor((end-start)*scale*rate)
  const path=[],uv=[],ix=[],cols=[],one=[],two=[],three=[]
  for(let i=0;i<count;i++){
   let s=mix(start,end,R())
   let p=t.sample(s,0,0,{},lane)
   let afloat=R()<windy
   let k=side||(R()<.71?1:-1)
   let w=k<0?p.left:p.rightEdge
   let x=k*(afloat?w*(1.674*R()-.689):(R()>.245?w*(.986-.611*R()**2):w*(1.96*R()-.972)))
   let q=t.sample(s,x,0,{},lane)
   let weight=smooth(Math.min(s-start,end-s),0,12)
   let sz=(.026+.064*R())*(afloat?1.517:1.09)*(.76+weight*.47)
   let h=afloat?4.176+R()*7.41:0,turn=R()*TAU*23.118,f=2.338+R()*4.118
   let c=pigments[pigment],ink=color(c[Math.floor(c.length*R())])
   let base=path.length/3
   const flit=afloat?k*(5.821+7.316*R()):0
   const add=(u,v,tone=1)=>{
    path.push(q.x,q.y+.005,q.z)
    cols.push(ink.r*tone,ink.g*tone,ink.b*tone)
    uv.push(u,v)
    one.push(s,x,lane,scale)
    two.push(p.right,p.sin,turn,sz)
    three.push(h,f,flit,p.bank)
   }
   add(.164,-.06,.754)
   for(let j=0;j<8;j++){
    add(...petalRim[j],.816+.361*R())
    ix.push(base,base+1+j,base+1+(j+1)%8)
   }
  }
  const g=geom(path,ix,uv,cols)
  g.setAttribute('first',new T.Float32BufferAttribute(one,4))
  g.setAttribute('second',new T.Float32BufferAttribute(two,4))
  g.setAttribute('third',new T.Float32BufferAttribute(three,4))
  g.computeBoundingSphere();g.boundingSphere.radius+=21
  const m=mesh(scene,g,material)
  m.visible=false
  bunches.push({start,end,m})
 }
 return (r,prefs)=>{
  if(!r)return
  const s=mod(r.me.s,t.L)
  let busy=false
  for(let group of bunches){
   group.m.visible=s>group.start-175&&s<group.end+92
   busy||=group.m.visible
  }
  if(!busy)return
  material.uniforms.dapple.value=prefs?.fx?1:0
  for(let i=0;i<6;i++){
   const q=r.actors[i]
   if(!q){fleet[i].w=0;continue}
   fleet[i].set(mod(q.s,t.L),q.x,q.route||0,q.air||q.scatter?0:clamp((q.v-9)/51))
  }
 }
}

