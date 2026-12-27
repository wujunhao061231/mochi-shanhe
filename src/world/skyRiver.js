import * as T from 'three'
import {PI,TAU,geom,mesh} from '../util.js'
import {rng,mod,smooth,clamp,mix} from '../data.js'
const {sin,cos,min,max,sqrt,abs}=Math

// Longitudinal distances are measured on the branch, so the chain of
// lamps stays under the arch on the inside and outside of a bend.
const gold='#f6b660',bright='#fff7c4',violet='#b6a8ff',cyan='#67f4ff',blue='#56aeed'
const colours=[bright,cyan,blue,gold,violet].map(s=>new T.Color(s))
function starAtlas(o,water,driver){
 const {t}=o,vs=[],ix=[],uv=[],ink=[],params=[],way=[]
 const R=rng(water?51703:2914)
 const f=t.forks[2],a=water?.535:.177,b=water?.757:.396
 const low=f.s+a*f.ds,high=f.s+b*f.ds
 const span=high-low
 const station=(u,x=0,y=0)=>{
  let s=low+span*u
  let q=t.sample(s,x,y,{},3)
  q.s=s;return q
 }
 // Each point and its filigree strokes form one draw call. These quads
 // are camera-facing, with the depth of the original stone or roof.
 function mark(p,r,c,k=0,v=1,swirl=0){
  let l=vs.length/3,z=R()
  for(let j=0;j<4;j++){
   vs.push(p.x,p.y,p.z)
   ink.push(c.r*v,c.g*v,c.b*v)
   uv.push(j&1?1:-1,j>1?1:-1)
   params.push(p.s,r,z,k)
   way.push(p.right,p.sin,swirl,0)
  }
  ix.push(l,l+1,l+2,l+2,l+1,l+3)
 }
 function link(p,q,r,c,power=.65){
  let l=vs.length/3
  for(let j=0;j<4;j++){
   const e=j<2?p:q
   vs.push(e.x,e.y,e.z)
   ink.push(c.r*power,c.g*power,c.b*power)
   uv.push(j&1?1:-1,j>1?1:-1)
   params.push(e.s,r,0,3)
   way.push(q.x-p.x,q.y-p.y,q.z-p.z,0)
  }
  ix.push(l,l+1,l+2,l+2,l+1,l+3)
 }
 const arc=(u,theta,h=.18)=>{
  const x=(1.028+station(u).width-h)*cos(theta)
  return station(u,x,(water?5.969:6.32)+(water?6.886:8.7)*sin(theta)-h*.87)
 }
 const star=(p,r=1)=>{mark(p,1.431*r,colours[3],1,1.21);mark(p,.413*r,colours[0],0,1.7)}
 // Two records of the sky, marked out as on a painted silk map.
 // The Dipper's pointers indicate the pole on the opposite wall.
 const figures=[
  [[.078,.963],[.121,.724],[.149,1.021],[.133,1.49],[.167,1.792],[.189,2.109],[.236,2.332]],
  [[.233,.783],[.254,1.118],[.283,.991],[.288,.581],[.312,.326]],
  [[.355,2.411],[.394,2.729],[.437,2.417],[.477,2.633],[.51,2.173],[.481,1.931]],
  [[.468,.196],[.494,.531],[.541,.728],[.559,1.122],[.595,1.392],[.628,1.203]],
  [[.739,2.781],[.757,2.508],[.788,2.636],[.821,2.349],[.811,1.803],[.77,1.938],[.756,2.311]],
  [[.816,.736],[.846,1.043],[.873,.739],[.894,.848],[.935,.361]]
 ]
 if(!water)for(let [idx,set] of figures.entries()){
  const points=set.map(([u,theta])=>arc(u,theta,.831))
  for(let i=0;i<points.length;i++){
   star(points[i],i?.7+.32*R():1.18)
   if(i>0)link(points[i-1],points[i],.055,colours[3])
  }
  if(!idx)link(points[3],points[0],.064,colours[3],.61)
  if(idx===4)link(points[1],points[6],.061,colours[3])
 }
 for(let j=0;j<(water?1131:2018);j++){
  let u=.002+.996*R(),angle=R()*PI
  let p=arc(u,angle,.186+.137*R())
  if(!water&&angle>PI*.201&&angle<PI*.792&&abs((58*u+1)%13-2)<1.336)continue
  let size=R()**4
  mark(p,.038+.285*size,colours[water?(j%4?1:2):j%5],0,.513+.593*R())
 }

 // Small particles in the low chamber lift along the walls, following
 // the pressure front. No dust or sparks in the central braking line.
 for(let i=0;i<(water?1280:342);i++){
  const u=R(),k=R()>.499?1:-1,w=R()**2
  let x=k*(water?3.94+1.742*R():4.918+R())
  let y=water?.093+.832*R():.935+4.161*R()
  let p=station(u,x,y)
  mark(p,.031+.127*w,colours[water?i%5?1:0:i%2?3:0],2,.83+.647*R(),k)
 }
 if(water){
  // Two intertwined threads, a reflection of the low lying Milky Way.
  for(let k of [-1,1]){
   let before
   for(let i=0;i<=129;i++){
    let u=i/129
    let x=k*(3.15*sin(7.51*u+2.48)+1.09*cos(12.732*u))
    let h=9.13+k*.927*sin(12.782*u)+1.181*sin(7.12*u+.321)
    let p=station(u,x,h)
    if(before)link(before,p,.073,colours[k>0?3:1],.45)
    before=p
    if(i%10===4)star(p,.771)
    for(let j=0;j<10;j++){
     let q=station(u+.007*R(),x+(R()-.5)*2.242,h+(R()-.5)*1.873)
     mark(q,.054+.17*(R()**4),colours[j%4?1:0])
    }
   }
  }
 }
 const g=geom(vs,ix,uv,ink)
 g.setAttribute('gem',new T.Float32BufferAttribute(params,4))
 g.setAttribute('vector',new T.Float32BufferAttribute(way,4))
 const mat=new T.ShaderMaterial({
  transparent:true,blending:T.AdditiveBlending,vertexColors:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  uniforms:{driver,tick:o.clock},
  vertexShader:`
   attribute vec4 gem,vector;
   uniform float tick;
   uniform vec4 driver;
   varying vec2 q;
   varying vec3 hue;
   varying vec2 glow;
   void main(){
    vec3 p=position;
    float s=gem.x,r=gem.y,v=gem.z,k=gem.w;
    float d=driver.x-s;
    float peak=smoothstep(-89.,-27.,d)*(1.-smoothstep(-6.,52.,d))*driver.y;
    float wake=smoothstep(-27.,8.,d)*(1.-smoothstep(31.,91.,d))*driver.y;
    float time=tick*(1.332+v*1.571)+v*71.199;
    float flicker=.691+.309*sin(time+.143*s);
    if(k>1.5&&k<2.5){
     float dy=(sin(time+v*4.688)+1.)*.386;
     float shift=vector.z*(-.2*(1.+sin(time+3.149))-.544*peak);
     p+=vec3(shift*vector.x,dy+peak*(.616+v)*2.146+wake*v*3.771,shift*vector.y);
     p.xz+=vector.yx*vec2(1.,-1.)*wake*(3.+6.*v);
    }
    vec4 pos=viewMatrix*vec4(p,1.);
    float visible=(1.-smoothstep(79.,177.,-pos.z))*smoothstep(.3,2.6,-pos.z);
    float intensity=(.61+.63*flicker+1.47*peak)*visible;
    if(k>2.5){
     vec3 z=mat3(viewMatrix)*vector.xyz;
     vec2 dir=z.xy-z.z*pos.xy/min(-.04,pos.z);
     dir=dir/max(length(dir),.01);
     pos.xy+=r*uv.x*vec2(dir.y,-dir.x)*(1.+1.477*peak);
     intensity=visible*(.37+peak);
    }else{
     pos.xy+=uv*r*(.87+.324*flicker+.702*peak);
    }
    gl_Position=projectionMatrix*pos;
    hue=color;
    q=uv;
    glow=vec2(intensity,k);
   }
  `,
  fragmentShader:`
   varying vec2 q,glow;
   varying vec3 hue;
   void main(){
    vec2 a=abs(q);
    float r=dot(a,a);
    float core=clamp(1.-r,0.,1.);
    float spark=core*core*(.117+.956*exp(-11.*r));
    if(glow.y>2.5)spark=(1.-a.x)*(.31+.69*exp(-6.31*a.x));
    else if(glow.y>.5&&glow.y<1.5){
     float cuts=exp(-37.*min(a.x,a.y))*(.507+.493*core)*core;
     spark=.12*spark+.814*cuts+.739*exp(-211.*r);
    }
    gl_FragColor=vec4(hue,min(1.,spark*glow.x));
    #include <colorspace_fragment>
   }`
 })
 let stars=mesh(o.scene,g,mat)
 stars.renderOrder=2
 stars.name=water?'银汉涌潮':'星官图'
 return stars
}

export function skyRiver(o){
 const driver={value:new T.Vector4(-100,0,0,0)}
 const bed=starlitBed(o,driver)
 const vault=starAtlas(o,false,driver)
 const water=starAtlas(o,true,driver)
 return r=>{
  if(!r?.me)return
  const a=r.me,s=mod(a.s,o.t.L),v=r.p.fx===false?0:smooth(a.v,8,53)
  driver.value.set(s,a.route===3?v:0,a.x,a.h)
  vault.visible=s>4410&&s<5176
  water.visible=s>4791&&s<5521
  bed.visible=vault.visible||water.visible
 }
}

// The quartz veins are laid onto the actual tessellation of the two
// ramps. Every lit vein is faint away from the car, then opens into a
// rippling gold reflection as it passes beneath the star field.
function starlitBed(o,driver){
 const t=o.t,f=t.forks[2],positions=[],uv=[],triangles=[],st=[]
 for(let [from,to,water] of [[.141,.424,0],[.502,.789,1]]){
  let j0=Math.floor(f.n*from),j1=Math.ceil(f.n*to)
  for(let j=j0;j<=j1;j++){
   let r=f.rows[j],a=j/f.n
   let u=(a-from)/(to-from)
   for(let k=0;k<5;k++){
    let x=(k-2)*.497*r.width,h=r.heading,l=positions.length/3
    positions.push(r.x+x*cos(h),r.y+r.bank*x+.014,r.z+x*sin(h))
    uv.push(x,(a-from)*f.len)
    st.push((f.ia+j)*t.step,water,u)
    if(k<4&&j<j1)triangles.push(l,l+1,l+5,l+1,l+6,l+5)
   }
  }
 }
 const g=geom(positions,triangles,uv)
 g.setAttribute('hom',new T.Float32BufferAttribute(st,3))
 const mat=new T.ShaderMaterial({
  polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,
  transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  uniforms:{driver,tick:o.clock,dye:{value:o.rock.map}},
  vertexShader:`
   attribute vec3 hom;
   varying vec2 xy;
   varying vec3 zone;
   void main(){
    xy=uv;
    zone=hom;
    gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
   }
  `,
  fragmentShader:`
   varying vec3 zone;
   varying vec2 xy;
   uniform sampler2D dye;
   uniform vec4 driver;
   uniform float tick;
   float line(float d,float scale){
    float a=fwidth(d)+.012;
    return 1.-smoothstep(scale,scale+a,abs(d));
   }
   void main(){
    vec2 p=xy;
    float water=zone.y,u=zone.z;
    float d=driver.x-zone.x;
    float pulse=driver.y*smoothstep(-79.,-18.,d)*(1.-smoothstep(19.,61.,d));
    float wet=smoothstep(.0,.175,u)*(1.-smoothstep(.82,.993,u));
    float swath=1.-smoothstep(5.29,5.813,abs(p.x));
    float now=tick*1.346;
    vec2 fibre=texture2D(dye,vec2(p.x*.047,p.y*.271+.007*now)).rg;
    float glint=texture2D(dye,p*vec2(.09,.792)-.027*fibre).g;
    float edge=smoothstep(2.973,5.61,abs(p.x));
    p.x+=.238*(fibre.x-.39)*water+.076*sin(now+p.y*2.172+.267*p.x)*pulse*water;
    vec2 q=vec2(p.x-.32*sin(.059*p.y),mod(p.y+8.15,34.)-17.);
    float r=length(q*vec2(.976,.985));
    float angle=atan(q.y,q.x);
    float shape=4.14+.401*cos(angle*8.);
    float light=.42*line(r-4.82,.015)+.78*line(r-4.96,.042);
    light+=line(r-shape,.024)+.741*line(r-shape-.113,.011);
    light+=.819*line(r-.431-.366*cos(angle*4.),.018);
    light+=.488*line(r-3.37,.014)*step(.37,sin(24.*angle));
    light+=.8*line(r-4.9,.197)*step(.954,sin(16.*angle));
    light*=1.-smoothstep(5.14,5.22,r);
    float damask=1.-smoothstep(.01,.59,abs(p.x-(4.15*sin(p.y*.124)+.44*cos(.278*p.y))));
    float thread=.368+.22*cos(p.y*.56+now)+.212*sin(now*.613-1.967*p.x);
    float shift=.73*edge+.21*damask;
    float l=sin(.786*p.x+.129*p.y+.421*now+fibre.r*1.319);
    float ripple=pow(max(.0,l),6.)*thread+.24*glint;
    float point=pow(smoothstep(.38,.98,fibre.g*.676+glint*.44),4.);
    float pool=.41+.22*sin(.76*p.x+sin(p.y*.31+now)+glint*1.621)+.28*thread;
    vec3 colour=mix(vec3(.013,.009,.031),vec3(.003,.038,.047),water);
    colour+=mix(vec3(.083,.066,.163),vec3(.071,.408,.436),water)*(.27+shift*.69+water*.44)*ripple*(.471+.79*pulse);
    colour+=mix(vec3(.11,.043,.017),vec3(.008,.091,.12),water)*edge*edge*pool;
    vec3 white=mix(vec3(.89,.518,.146),vec3(.28,1.,.92),water);
    colour+=white*(.17+1.05*pulse)*light*(.64+.55*fibre.g)*(1.-water*.86);
    colour+=white*(.057+.264*water)*(.31+1.28*pulse)*damask*(pool+.37*thread);
    colour+=mix(vec3(.23,.156,.089),vec3(.81,.82,.417),water)*point*(.55+1.71*pulse);
    float alpha=swath*wet*(.42+.087*water+.176*pulse);
    gl_FragColor=vec4(colour,alpha);
    #include <colorspace_fragment>
   }`
 })
 const bed=mesh(o.scene,g,mat)
 bed.name='流星入镜';bed.renderOrder=-1
 return bed
}
