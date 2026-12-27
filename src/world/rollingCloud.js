import * as T from 'three'
import {PI,TAU,geom,mesh} from '../util.js'
import {mod,smooth,rng,clamp,mix} from '../data.js'
import {wheelAt} from '../wuSong.js'
const {sin,cos,min,max,abs,sqrt}=Math

// A bank has several broad swells, each with smaller lobes attached to
// the windward side. They occupy different depths below the road, so
// a driver looking back sees the same break propagating past the ring.
function undertow(o,wind){
 const {t}=o,R=rng(551909)
 const vs=[],uv=[],ix=[],puff=[],flow=[]
 function lobe(s,k,x,h,w,d,seed,edge){
  let p=t.sample(s,k*x,0)
  const l=vs.length/3
  p.y=t.sample(s).y+h
  for(let j=0;j<4;j++){
   vs.push(p.x,p.y,p.z)
   uv.push(j&1?1:-1,j>1?1:-1)
   puff.push(s,w,d,seed)
   flow.push(p.right*k,p.sin*k,edge,k)
  }
  ix.push(l,l+1,l+2,l+2,l+1,l+3)
 }
 for(let k of [-1,1]){
  for(let j=0;j<29;j++){
   let s=6719+8.849*j+R()*7
   let wave=.326+.77*R()
   let high=-8.681+5.914*sin(1.113*j)+1.438*R()
   let x=14.781+R()*15.846
   if(s>6808&&s<6854)x+=6.82
   let w=13.33+13.91*R()
   let seed=R()
   for(let i=0;i<5;i++){
    const z=R()-.52,y=(1-z*z)*w*.172
    lobe(s+6.071*(.5-R()),k,x+z*w*.71,high+y*i*.195,w*(.39+.68*R()),w*(.193+.264*R()),seed,.44)
   }
  }
  for(let j=0;j<36;j++){
   const s=6756+4.21*j+3.5*R()
   const u=smooth(s,6773,6812)*(1-smooth(s,6851,6889))
   let x=9.866+R()*4.771-u*3.486
   const w=3.934+5.671*R()
   const y=-4.5+3.491*R()+u*4.778
   lobe(s,k,x,y,w,w*(.416+.28*R()),R(),1)
  }
 }
 const g=geom(vs,ix,uv)
 g.setAttribute('cumulus',new T.Float32BufferAttribute(puff,4))
 g.setAttribute('flow',new T.Float32BufferAttribute(flow,4))
 g.computeBoundingSphere();g.boundingSphere.radius+=46
 const mat=new T.ShaderMaterial({
  side:T.DoubleSide,forceSinglePass:true,transparent:true,depthWrite:false,
  uniforms:{wind,tick:o.clock,pulp:{value:o.rock.map}},
  vertexShader:`
   attribute vec4 cumulus,flow;
   uniform vec4 wind;
   uniform float tick;
   varying vec4 dye;
   varying vec3 local;
   void main(){
    float d=wind.x-cumulus.x;
    float v=cumulus.w,e=flow.z;
    float roll=smoothstep(-65.+15.*v,-9.,d)*(1.-smoothstep(35.,127.,d))*wind.y;
    float ph=tick*(.447+.16*v)+18.411*v;
    float rising=sin(.83*ph+v)+.813*cos(1.636*ph);
    float push=roll*(5.639+7.443*v+4.13*wind.z)*e;
    float away=roll*flow.w*(1.317+6.221*v);
    float h=.843*rising+roll*e*(5.691+4.787*v+1.61*cos(ph)+3.18*wind.z);
    vec2 dx=flow.xy*(push+1.14*sin(ph));
    vec3 p=position+vec3(dx.x+away*flow.y,h,dx.y-away*flow.x);
    vec4 q=viewMatrix*vec4(p,1.);
    float tilt=(.053*sin(ph)+e*flow.w*(.132-.671*roll));
    float theta=tilt+sin(.344*ph)*.073;
    vec2 a=uv*cumulus.yz;
    q.xy+=mat2(cos(theta),-sin(theta),sin(theta),cos(theta))*a;
    float dist=length(p-cameraPosition);
    float fade=(1.-smoothstep(191.,314.,dist))*smoothstep(2.7,14.,dist);
    gl_Position=projectionMatrix*q;
    dye=vec4(fade*(.66+.33*e),v,.42*roll+wind.z*.384,flow.w);
    local=vec3(uv,tick*(.008+.019*e));
   }`,
  fragmentShader:`
   uniform sampler2D pulp;
   varying vec4 dye;
   varying vec3 local;
   void main(){
    vec2 p=local.xy;
    float r=dot(p,p);
    if(r>.999)discard;
    float m=local.z,v=dye.y;
    vec2 a=vec2(.247*p.x-.078*p.y,.37*p.y+.057*p.x);
    vec2 b=texture2D(pulp,a+vec2(v-m,v*4.+m)).rg;
    float wash=texture2D(pulp,a*2.77+vec2(3.*v-.57*m,v)+.224*b).r;
    float grain=texture2D(pulp,a*4.11+.133*b-vec2(m,v)).g;
    float smoke=.41*b.r+.31*wash+.179*grain+.101*b.g;
    float shape=r+.414*(smoke-.346);
    float rim=1.-smoothstep(.266,.926,shape);
    float dark=.182+.681*smoothstep(-.64,.69,p.y)+.189*smoke;
    vec3 cloud=mix(vec3(.267,.225,.386),vec3(.891,.732,.728),dark);
    cloud=mix(cloud,vec3(1.,.871,.661),.431*dye.z);
    cloud+=vec3(.217,.157,.094)*smoothstep(.227,.436,shape)*(1.-smoothstep(.442,.524,shape))*smoothstep(.112,.691,p.y);
    float alpha=rim*dye.x*(.194+.383*smoke+.089*dye.z);
    gl_FragColor=vec4(cloud,alpha);
    #include <colorspace_fragment>
   }`
 })
 const obj=mesh(o.scene,g,mat)
 obj.name='回岚';obj.renderOrder=0
 return obj
}

// Streamers are sampled on the launch curve, not fixed to the lens.
// Fine brush filaments use the same flow field as larger dry strokes.
// The two strands fall away towards the rail after the landing.
function trails(o,wind){
 const {t}=o,R=rng(69373)
 const vs=[],uv=[],paths=[],points=[],rgb=[],indices=[]
 const palette=['#ffe69a','#d3b272','#fdf0d2','#e09944','#fff3b9','#c15828','#f7df9d','#88ceca','#3fa39d'].map(c=>new T.Color(c))
 for(let k of [-1,1]){
  for(let j=0;j<242;j++){
   let nib=j<28,thread=j<7,N=nib?(thread?42:18):3
   let seed=R(),group=j%3,from=thread?6732+R()*27:6749+138*R()
   let length=thread?156+21*R():nib?34+R()*39:.471+R()*3.16
   let thickness=thread?.103+.176*R():nib?.028+.097*R():.028+.095*R()
   let idx=vs.length/3,shade=palette[j%9]
   for(let i=0;i<=N;i++){
    let u=i/N,s=from+u*length,p=t.sample(s)
    const flying=smooth(s,6770,6822)*(1-smooth(s,6850,6911))
    const x=k*(mix(p.width+.227,6.801,flying)+.417*group)
    const y=mix(.613,4.311,flying)
    for(let d of [-1,1]){
     vs.push(p.x+p.right*x,p.y+y,p.z+p.sin*x)
     uv.push(u,d)
     paths.push(p.right,p.sin,flying,thickness)
     points.push(s,k,seed,thread?0:nib?1:2)
     rgb.push(shade.r,shade.g,shade.b)
    }
    const l=idx+i*2
    if(i<N)indices.push(l,l+1,l+2,l+1,l+2,l+3)
   }
  }
 }
 const g=geom(vs,indices,uv,rgb)
 g.setAttribute('axis',new T.Float32BufferAttribute(paths,4))
 g.setAttribute('brush',new T.Float32BufferAttribute(points,4))
 g.computeBoundingSphere();g.boundingSphere.radius+=23
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,vertexColors:true,
  uniforms:{wind,tick:o.clock},
  vertexShader:`
   attribute vec4 axis,brush;
   uniform vec4 wind;
   uniform float tick;
   varying vec4 hue;
   varying vec3 hand;
   void main(){
    float s=brush.x,k=brush.y,v=brush.z,kind=brush.w;
    float wave=axis.z,u=uv.x,d=wind.x-s;
    float rise=smoothstep(-79.,-14.,d)*(1.-smoothstep(17.,88.,d))*wind.y;
    float theta=tick*1.63+.077*s+v*5.471;
    float swing=sin(theta+sin(1.566*theta)*.247);
    float bow=sin(3.14159*u);
    float h=pow(max(0.,bow),.47);
    float w=uv.y*h*axis.w;
    float delta=.063*(s-6782.);
    float angle=delta+k*3.1415*v+.417*cos(theta*1.174)+wind.w*wind.z*.853;
    float radius=(.537+v*1.875)*(1.+.441*wind.z);
    float dist=sin(angle)*radius;
    float x=k*(dist*(.367+.741*wave)+.819*rise+v*.567);
    float y=(.347*wave+.721*rise+wave*rise)*radius*cos(angle)+.413*swing;
    float z=0.;
    if(kind>1.5){
     x+=k*(1.231*v+wind.z*v*2.83);
     y+=wave*(4.42*sin(theta*2.)+.816*swing);
     z=10.*rise*v;
    }
    y+=cos(angle)*w;
    x+=sin(angle)*w;
    vec4 q=viewMatrix*vec4(position+vec3(axis.x*x+axis.y*z,y,axis.y*x-axis.x*z),1.);
    float fade=smoothstep(1.52,6.,-q.z)*(1.-smoothstep(109.,184.,-q.z));
    float opacity=kind<1.5?.31+.458*rise+.291*wind.z:.22+.815*rise+.612*wind.z;
    hue=vec4(color*(1.21+wind.z*.65+.282*cos(theta)),opacity*fade*(.537+.463*h));
    hand=vec3(uv,theta);
    gl_Position=projectionMatrix*q;
   }`,
  fragmentShader:`
   varying vec4 hue;
   varying vec3 hand;
   void main(){
    float fibre=.684+.249*sin(18.3*hand.y+hand.z*1.257)+.11*cos(74.83*hand.y+hand.x*4.1);
    gl_FragColor=vec4(hue.rgb*fibre,hue.a*(.831+.16*fibre));
    #include <colorspace_fragment>
   }`
 })
 let obj=mesh(o.scene,g,mat)
 obj.name='金线';obj.renderOrder=3
 return obj
}
export function rollingCloud(o){
 const wind={value:new T.Vector4(-99,0,0,0)}
 const clock={value:new T.Vector3()}
 const mist=undertow(o,wind),rays=trails(o,wind),glints=meteor(o,wind,clock)
 return r=>{
  if(!r?.me)return
  const a=r.me,s=mod(a.s,r.map.L),stamp=r.wheel,fx=r.p.fx!==false
  // The approach can also be seen from the switchback a level below.
  const inPass=s>=6240&&s<7310
  mist.visible=(s>=5280&&s<5834)||inPass
  rays.visible=inPass&&fx
  glints.visible=fx&&inPass&&s>6670&&s<7002
  if(!mist.visible)return
  let peak=stamp?.hit?1:0,age=stamp?r.t-stamp.t:4
  const roll=peak*smooth(age,0,.102)*(1-smooth(age,.374,1.183))
  clock.value.set(age,peak*(1-smooth(age,1.799,2.322)),0)
  wind.value.set(s,fx&&inPass?smooth(a.v,7,71):0,fx?roll:0,stamp?.dir||1)
 }
}

// Sparks are emitted by chasing the line of the Bi, rather than
// by drawing a flash over the screen. The leading wave overtakes
// the car and finishes with two showers on the landing shoulder.
function meteor(o,wind,clock){
 const {t}=o,R=rng(3061491)
 const vs=[],uv=[],ix=[],seed=[],rail=[],tint=[]
 const colours=['#ffe880','#fff9c2','#fbad37','#64fbfc','#ffd477','#fffdda'].map(x=>new T.Color(x))
 const add=(s,r,theta,m,life,col)=>{
  const p=t.sample(s),k=vs.length/3
  for(let j=0;j<4;j++){
   vs.push(p.x,p.y,p.z)
   uv.push(j%2?1:-1,j>1?1:-1)
   rail.push(p.right,p.sin,s-wheelAt,life)
   seed.push(theta,r,m.width,m.phase)
   tint.push(col.r,col.g,col.b)
  }
  ix.push(k,k+1,k+2,k+2,k+1,k+3)
 }
 for(let j=0;j<627;j++){
  let fromRim=j<219
  let x=fromRim?12.86+.86*R():4.31+R()*7
  let s=fromRim?wheelAt+1.47*R():wheelAt+R()**.81*93
  let angle=fromRim?TAU*R():(j%2?PI:0)+(.5-R())*1.621
  add(s,x,angle,{width:fromRim?.111+.283*R()**4:.126+.413*R()**3,phase:R()},fromRim?0:1,colours[Math.floor(R()*colours.length)])
 }
 const g=geom(vs,ix,uv,tint)
 g.setAttribute('stroke',new T.Float32BufferAttribute(seed,4))
 g.setAttribute('rail',new T.Float32BufferAttribute(rail,4))
 g.computeBoundingSphere();g.boundingSphere.radius+=35
 const mat=new T.ShaderMaterial({
  side:T.DoubleSide,forceSinglePass:true,transparent:true,vertexColors:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{wind,tick:o.clock,star:clock},
  vertexShader:`
   attribute vec4 stroke,rail;
   uniform vec4 wind;
   uniform float tick;
   uniform vec3 star;
   varying vec4 paint;
   varying vec2 cell;
   void main(){
    float d=rail.z,v=stroke.w;
    float time=star.x-.0072*d-.168*v;
    float enter=smoothstep(.0,.117,time);
    float open=enter*(1.-smoothstep(.301,.766,time))*star.y;
    float angle=stroke.x+.194*tick*(1.-rail.w)+.04*sin(10.*v+3.113*tick);
    float fade=1.-smoothstep(97.,147.,abs(wind.x-6843.19));
    float flare=.675+.325*sin(7.653*tick+35.*v);
    float amount=mix(fade*(.484+.931*flare),open*1.483,rail.w);
    angle+=wind.w*open*(.21+.613*v);
    float radius=stroke.y+enter*star.y*(.1+v*2.271);
    float along=star.y*clamp(time,0.,1.)*(12.+22.*v);
    float x=radius*cos(angle);
    float h=mix(4.381,4.421-2.819*smoothstep(0.,83.,d),rail.w)+radius*sin(angle)+open*rail.w*(2.321+v*2.17);
    float centre=1.-smoothstep(2.91,5.12,abs(x));
    if(rail.w>.5)h+=centre*(5.93+1.17*v);
    vec3 p=position+vec3(rail.x*x+rail.y*along,h,rail.y*x-rail.x*along);
    vec4 f=viewMatrix*vec4(p,1.);
    vec2 shape=uv*stroke.z*(1.03+.39*flare);
    float theta=angle+tick*4.31*v;
    float glint=1.+(1.213+1.721*v)*open;
    f.xy+=mat2(cos(theta),-sin(theta),sin(theta),cos(theta))*vec2(shape.x*glint,shape.y);
    paint=vec4(color*(1.15+.34*flare),amount*smoothstep(1.,6.,-f.z));
    gl_Position=projectionMatrix*f;
    cell=uv;
   }`,
  fragmentShader:`
   varying vec4 paint;
   varying vec2 cell;
   void main(){
    vec2 a=abs(cell);
    float v=dot(a,a);
    float glow=.173*exp(-3.663*v)+.957*exp(-18.*v)+.7*exp(-27.*min(a.x,a.y))*max(0.,1.-v);
    gl_FragColor=vec4(paint.rgb,min(1.,glow*paint.a));
    #include <colorspace_fragment>
   }`
 })
 const obj=mesh(o.scene,g,mat)
 obj.name='星雨';obj.renderOrder=4
 return obj
}
