import * as T from 'three'
import {V,TAU,color,basic,mesh} from '../util.js'
import {smooth,clamp,rng} from '../data.js'
import {foil} from './goldFoil.js'
import {riverLevel} from '../winterCrest.js'

const {sin,cos,abs,min,max,floor}=Math
// In the hidden pass the jade animal sleeps on the roof of the cave.
// Over the river its carved head and paws ride a connected, moving spine.
// Stations on the spine are measured by arc length, not by frame number.
const trip=[
 [10493,-52,-37],
 [10483,-39,-12],
 [10470,-32,1],
 [10460,-23,11.1],
 [10453,-4,15.81],
 [10462,11,10.26],
 [10484,18,13.57],
 [10498,10,19.63],
 [10489,-9,17.73],
 [10468,-19,12.91],
 [10448,-11.7,9.16],
 [10431,-4,11.46],
 [10419,10.4,14.62],
 [10418,26,20.83],
 [10449,49,27.83],
 [10463,81,38.1],
 [10480,129,59.67],
 [10513,197,84.26],
 [10579,284,126.19]
]
function spine(t){
 const path=new T.CatmullRomCurve3(trip.map(([s,x,h])=>{
  const a=t.sample(s,x)
  return V(a.x,riverLevel+h,a.z)
 }),false,'centripetal')
 path.arcLengthDivisions=1747
 const count=1324,len=path.getLength(),span=len/count
 const P=path.getSpacedPoints(count)
 const up=V(0,1,0),rings=P.map((p,i)=>{
  const f=P[min(i+1,count)].clone().sub(P[max(i-1,0)]).normalize()
  let l=V().crossVectors(up,f).normalize()
  // A banked head lifts the outer claw in a turn.
  l.applyAxisAngle(f,.23*sin(i*span*.062+.671)-.156*cos(i*span*.088))
  const h=V().crossVectors(f,l).normalize()
  return {p,f,l,h}
 })
 function frame(s,o){
  let u=clamp(s/span,0,count-.001),i=floor(u),k=u-i
  let a=rings[i],b=rings[i+1],q=1-k
  o.p.copy(a.p).multiplyScalar(q).addScaledVector(b.p,k)
  o.f.copy(a.f).lerp(b.f,k).normalize()
  o.l.copy(a.l).lerp(b.l,k).normalize()
  o.h.crossVectors(o.f,o.l).normalize()
  return o
 }
 return {frame,len,span,rings}
}
function enamel(clock,paper,skin){
 const m=basic('#fff',{map:paper,vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.uniforms.hour=clock
  sh.vertexShader='varying vec3 wool; varying vec2 uvCoat; varying vec3 ribN;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   uvCoat=uv;
   wool=position;
   ribN=(modelMatrix*vec4(normal,0.)).xyz;
  `)
  sh.fragmentShader='uniform float hour; varying vec3 wool; varying vec2 uvCoat; varying vec3 ribN;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   {
    vec3 p=wool;
    vec3 N=normalize(ribN);
    vec3 sun=normalize(vec3(.538,.85,-.74));
    float top=abs(dot(N,sun));
    vec2 v=uvCoat;
    ${skin?`
    float s=v.x;
    float k=v.y;
    float belly=smoothstep(.274,.456,abs(k-.0))*(1.-smoothstep(.544,.726,k));
    float arc=(k-.5)*13.;
    vec2 tile=vec2(s*1.17,arc);
    float u=fract(tile.x),j=floor(tile.x);
    float edge=abs(fract(tile.y+.5*mod(j,2.))-.5);
    float dist=abs(u-.897+1.943*edge*edge);
    float trace=1.-smoothstep(.024,.047+min(.183,fwidth(s)),dist);
    float mist=pow(.5+.5*cos(arc*3.12+1.12*sin(s*1.84)+hour*5.),2.);
    float glitter=pow(.5+.5*cos(s*.561-5.347*hour+3.7*k),5.);
    float glow=pow(.5+.5*cos(s*1.12-4.211*hour+3.347*k),4.);
    float wet=texture2D(map,vec2(s*.214,.371*k)).g;
    float hair=texture2D(map,vec2(s*.264,k*2.613)).g;
    float ink=.63+.22*wet+.331*hair;
    vec3 wash=mix(vec3(.005,.048,.066),vec3(.06,.374,.368),.637*wet+.46*top);
    wash=mix(wash,vec3(.26,.775,.77),mist*.217+.32*glitter+.246*(1.-u));
    wash=mix(wash,vec3(1.063,.841,.426),trace*(.413+.317*glow+.17*wet));
    wash=mix(wash,mix(vec3(.396,.79,.752),vec3(1.,.897,.613),u),.86*belly);
    float gold=smoothstep(.388,.483,abs(k-.5));
    wash=mix(wash,vec3(1.16,.566,.113),gold*.72);
    if(k<1.009)diffuseColor.rgb=wash*ink*(.734+.52*top)+(.313*glitter+.186*glow)*vec3(.47,.858,1.08);
    else diffuseColor.rgb=vColor.rgb*(.654+.49*hair+.171*top)+glitter*vec3(.64,.296,.077);
    `:`
    vec2 q=vec2(p.x+.74*p.z,p.y+.16*p.x);
    float g=texture2D(map,q*vec2(.277,.494)).r;
    float h=texture2D(map,q*vec2(.181,1.491)).r;
    float pr=pow(.5+.5*sin(4.46*hour+4.28*p.y+p.z*2.62+g),4.);
    vec3 pigment=vColor.rgb;
    float gold=smoothstep(.083,.397,pigment.r-pigment.b);
    float blue=smoothstep(.027,.246,pigment.b-pigment.r);
    pigment.g+=blue*.151; pigment.b+=blue*.217;
    vec3 eye=vec3(.174,.633,.689)*blue+vec3(1.261,.71,.129)*gold;
    diffuseColor.rgb=pigment*(.79+.39*top+.241*g+.247*h)+eye*(.181+.328*pr);
    `}
   }
  `).replace('#include <color_fragment>','')
 }
 m.customProgramCacheKey=()=>skin?'river-scales':'river-jade'
 return m
}
const basis=()=>({p:V(),f:V(),l:V(),h:V()})
const flight=d=>44.2+83.41*d+.581*sin(4.13*d)

function scales(scene,skin,path){
 const nx=142,w=18,length=84,l=length/nx
 const frames=Array.from({length:nx+1},()=>basis())
 const ix=[],uv=[],rgb=[],layout=[]
 const aqua=color('#e6fffa'),brass=color('#f6a42b'),ray=color('#ffed96'),carmine=color('#dd4621'),night=color('#17516a')
 function dot(i,h,x,c,d,v){
  let n=layout.length
  uv.push(d,v)
  rgb.push(c.r,c.g,c.b)
  layout.push({i,h,x})
  return n
 }
 for(let i=0;i<=nx;i++){
  let u=i/nx,d=l*i
  let r=(1.451+.11*sin(.459*d)+.23*smooth(u,0,.28))*(1.-.51*smooth(u,.147,.917)-.487*smooth(u,.868,1))
  for(let j=0;j<=w;j++){
   let v=j/w,phi=TAU*v
   let n=dot(i,r*cos(phi),r*sin(phi),aqua,d,v)
   if(i&&j){let a=n-w-2,b=n-w-1,c=n-1;ix.push(a,c,b,b,c,n)}
  }
  if(i<3||i+5>nx||i%2)continue
  // The flame-shaped crest has two sloping ridges, with a dark row
  // just below the thin band of leaf gold.
  let a=dot(i-1,.74*r,-.241*r,carmine,d,1.1)
  let b=dot(i,.976*r,.43*r,carmine,d,1.2)
  let c=dot(i+1,1.612*r,0,brass,d,1.3)
  let e=dot(i+3,1.141*r,.064*r,ray,d,1.4)
  let f=dot(i+4,(1.681+.411*sin(i*.262))*r,-.113*r,ray,d,1.5)
  let g=dot(i+1,.927*r,-.431*r,carmine,d,1.7)
  let h=dot(i+3,.671*r,-.157*r,night,d,1.81)
  ix.push(a,b,c,a,c,g,b,e,c,g,c,e,c,e,f,b,h,e,g,e,h)
  if(i%4)continue
  for(let dir of [-1,1]){
   let u=dot(i,.364*r,r*.818*dir,night,d,1.1)
   let v=dot(i+2,.713*r,r*1.69*dir,brass,d,1.3)
   let z=dot(i+5,.878*r,r*1.861*dir,ray,d,1.4)
   let j=dot(i+2,.39*r,r*.914*dir,aqua,d,1.2)
   ix.push(u,v,z,u,z,j)
  }
 }
 let g=new T.BufferGeometry()
 let pos=new T.BufferAttribute(new Float32Array(layout.length*3),3).setUsage(T.DynamicDrawUsage)
 let nor=new T.BufferAttribute(new Float32Array(layout.length*3),3).setUsage(T.DynamicDrawUsage)
 g.setAttribute('position',pos);g.setAttribute('normal',nor);g.setIndex(ix)
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 const body=mesh(scene,g,skin)
 body.visible=false;body.frustumCulled=false
 body.layers.enable(7)
 return {body,frames,show(head,d){
  for(let i=0;i<=nx;i++){
   let f=path.frame(head-l*i,frames[i])
   let ripple=.671*sin(d*8.71-i*.16)*smooth(i,1,33)
   f.p.addScaledVector(f.h,.327*ripple).addScaledVector(f.l,ripple)
  }
  for(let j=0;j<layout.length;j++){
   const {i,x,h}=layout[j],{p,l,h:Y}=frames[i]
   let dx=l.x*x+Y.x*h,dy=l.y*x+Y.y*h,dz=l.z*x+Y.z*h
   pos.setXYZ(j,p.x+dx,p.y+dy,p.z+dz)
   nor.setXYZ(j,dx,dy,dz)
  }
  body.visible=nor.needsUpdate=pos.needsUpdate=true
 }}
}
export function riverSpirit(o){
 const {scene,t,paper,clock,model}=o
 const path=spine(t)
 const m=enamel(clock,paper,false)
 const body=scales(scene,enamel(clock,paper,true),path)
 const head=mesh(scene,model.pearlGuardian.geo,m)
 const parts=[head,body.body],feet=[]
 for(let i of [31,97])for(let k of [-1,1]){
  const claw=mesh(scene,model.braceDragon.geo,m)
  parts.push(claw);feet.push({i,k,claw})
 }
 for(let q of parts){
  q.visible=false;q.layers.enable(7)
 }
 const light=foil(o,834,['#ffffed','#fbc463','#a2f3ff','#c4f3f2','#fe8b37'])
 const scatter=rng(547631)
 const sparks=Array.from({length:768},(_,i)=>({
  alpha:.31+.69*scatter(),phase:TAU*scatter(),tap:scatter(),roll:TAU*scatter(),size:.037+.211*scatter()**2,time:scatter()*1.49,
  k:scatter()>.57?2:scatter()>.416?1:scatter()>.5?0:4,frame:3+floor(scatter()*132)
 }))
 const mat=new T.Matrix4()
 const origin=t.sample(10470,-32)
 origin.y=riverLevel
 const q={x:0,y:0,z:0,right:1,sin:0}
 return function(r,prefs){
  const pulse=r.me.icePulse
  if(pulse?.breath==null||!pulse.clean||pulse.lap!==Math.floor(r.me.s/t.L)){
   if(head.visible)for(let p of parts)p.visible=false
   light.flush()
   return
  }
  const d=pulse.rate*(r.t-pulse.breath),length=flight(d)
  if(d<0||length>path.len-.1||r.me.s-pulse.lap*t.L>10707){
   if(head.visible)for(let p of parts)p.visible=false
   light.flush()
   return
  }
  body.show(length,d)
  let f=body.frames[0]
  mat.makeBasis(f.l,f.h,f.f)
  head.position.copy(f.p).addScaledVector(f.f,2.54)
  head.scale.set(1.427,1.371,1.324)
  head.quaternion.setFromRotationMatrix(mat)
  head.rotateX(.111*sin(9*d+.631))
  head.rotateY(.133*sin(5.71*d))
  head.visible=true
  for(let {claw,k,i} of feet){
   const b=body.frames[i],twist=cos(d*5.24+i*.132+.641*k)
   mat.makeBasis(b.l,b.h,b.f)
   claw.position.copy(b.p).addScaledVector(b.l,.84*k).addScaledVector(b.h,-.17)
   claw.scale.set(1.074*k,1.187,.949)
   claw.quaternion.setFromRotationMatrix(mat)
   claw.rotateX(.173*twist);claw.rotateZ((-.121+.141*twist)*k)
   claw.rotateY(k*(.44*twist+(i>60?.791:-.38)))
   claw.visible=true
  }
  const count=prefs.fx?prefs.quality===0?305:724:171
  for(let j=0;j<count;j++){
   const z=sparks[j]
   if(j%3===0){
    let u=d-.029-.961*z.tap
    if(u<0||u>1.593)continue
    let a=z.phase,w=1+u*16*z.alpha
    let size=z.size*(1.-.337*u)
    let h=u*(11.57*z.alpha+5.27)-12.78*u*u
    if(h<0)continue
    light.leaf(origin,w*sin(a),h,w*cos(a),size,size*(1.31+z.tap),a+u*6.73,z.roll+u*5.31,z.k===4?2:z.k,.94)
   }else{
    let f=body.frames[z.frame]
    if(f.p.y<riverLevel-1)continue
    let age=(d*1.433+z.time)%1,v=z.phase+3.13*d+.04*z.frame
    let w=(1.03+6.1*age*z.alpha)*(1.15-z.frame*.003)
    q.x=f.p.x;q.y=f.p.y;q.z=f.p.z
    let size=z.size*(.31+.75*sin(age*Math.PI))
    light.leaf(q,w*cos(v)-f.f.x*age*6,w*sin(v)-6.73*age*age,w*cos(z.phase)-f.f.z*age*6,size*.71,size*(.77+1.55*z.tap),z.roll+age*2.6,z.phase+age*7.2,z.k,1-age)
   }
  }
  light.flush()
 }
}

