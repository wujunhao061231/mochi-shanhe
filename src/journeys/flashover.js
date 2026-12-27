import * as T from 'three'
import {PI,TAU,surface,geom} from '../util.js'
import {rng,mix,clamp,smooth} from '../data.js'
import {leaf} from '../world/inkmarks.js'
import {pen,arcPen,spot} from '../wash/nib.js'
import {carpet,floorInk} from './underglaze.js'
import {stoke} from './firing.js'

const {cos,sin,max,min,abs}=Math
const umber='#772518',vermilion='#dc4117',honey='#ffad31',ivory='#fff7ae'
function firePlume(g,x,y,s,angle){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(s,s)
 const X=[[0,77,1],[31,36,42],[22,4,64],[-46,-66,3]]
 pen(g,X,umber,38,18,.91)
 pen(g,[[6,77,.32],[36,34,46],[29,4,44],[-11,-48,18],[-25,-119,.21]],vermilion,76,19,.892)
 pen(g,[[4,76,3],[21,47,37],[12,7,31],[-41,-73,.2]],ivory,91,17)
 pen(g,[[3,76,4],[-21,43,48],[-25,19,48],[-53,-31,.31]],honey,74,15)
 pen(g,[[5,67,1],[-24,36,13],[-35,-2,.01]],ivory,104,11)
 pen(g,[[-51,-43,.61],[-17,-3,11],[6,27,1]],honey,68,9)
 pen(g,[[36,39,.7],[55,-8,22],[17,-41,1]],honey,75,13)
 pen(g,[[39,-82,.7],[53,-39,10],[26,-16,1]],ivory,24,7)
 g.restore()
}
// 松针、釉浪、火羽各占一版；随车手在上游保留下来的层数依次显色。
function pine(g,x,y,side,R){
 g.save();g.translate(x,y);g.scale(side,1);g.rotate(R()*.323-.15)
 const b=(x,y,size,n)=>{
  for(let j=0;j<n;j++){
   let a=2.716*j/n-1.113
      
   let z=size*(.491+.526*R()),u=cos(a)*z,v=sin(a)*z
   pen(g,[[x,y,5],[x+.41*u,y-.47*v-3,8*R()+2],[x+u,y-v,.1]],j%3?ivory:honey,819+j,4)
  }
  for(let j=0;j<3;j++)spot(g,x+R()*16,y+8*R(),3+R()*5,j===0?vermilion:honey,1,.67)
 }
 pen(g,[[-63,103,2],[-41,62,34],[-37,9,24],[8,-21,17],[96,-64,1]],umber,328,17,.936)
 pen(g,[[-63,98,2],[-41,61,13],[-38,9,11],[8,-26,6],[77,-61,1]],honey,308,11,.923)
 pen(g,[[-43,32,12],[-63,8,9],[-74,-29,4]],ivory,172,8)
 b(-66,-22,47,11);b(-36,13,65,13);b(11,-28,67,15)
 g.restore()
}
function froth(g,x,y,r,a){
 g.save();g.translate(x,y);g.rotate(a);g.scale(r,r)
 pen(g,[[-79,133,2],[-49,65,48],[-74,-2,71],[-12,-58,81],[34,-41,44],[18,-3,28],[6,-16,.3]],'#293d53',7317,17)
 pen(g,[[-77,114,2],[-63,53,33],[-76,-9,36],[-24,-63,34],[34,-54,41],[19,-14,27],[3,-21,1]],'#53a29e',751,14)
 pen(g,[[-48,142,1],[-36,79,21],[-53,3,18],[-17,-34,14],[0,-17,1]],ivory,621,9)
 arcPen(g,-1,-29,53,2.771,6.831,'#e5f7cb',17)
 arcPen(g,-1,-29,73,2.917,5.638,honey,5)
 pen(g,[[9,65,1],[20,41,23],[65,4,27],[45,-62,.3]],'#7ccecc',781,18,.934)
 pen(g,[[16,66,1],[43,38,7],[79,-3,11],[59,-74,.25]],ivory,678,11)
 for(let j=0;j<5;j++){
  let phi=4.544+.387*j
  spot(g,86*cos(phi),-22+86*sin(phi),3+2*cos(6.1*j),j%2?honey:ivory,phi,.518)
 }
 g.restore()
}
function feathers(){
 return leaf((g,w,h)=>{
  const R=rng(4221)
  for(let j=0;j<3;j++){
   g.save();g.translate(j*224,0)
   g.beginPath();g.rect(0,0,224,h);g.clip()
   for(let k=0;k<53;k++)spot(g,16+R()*188,R()*h,R()**2*6+1,k%3?ivory:honey,.831,.567)
   const n=[7,6,7][j]
   for(let i=0;i<n;i++){
    let y=h*(i+.58)/n,x=224*(.49+.094*sin(i*4.115))
    if(j===0)pine(g,x,y,i%2?-1:1,R)
    else if(j===1)froth(g,x,y,1,.244*sin(i*4.153))
    else firePlume(g,x,y,1.105+.154*sin(i*3.41),.66*cos(3.3*i))
    pen(g,[[27,y+64,.5],[71,y-10,5],[20,y-106,.43]],honey,1812+i,6)
    pen(g,[[187,y+91,.27],[144,y,13],[201,y-68,.12]],ivory,173+i,14)
   }
   g.restore()
  }
 },672,1408)
}
const vs=`
 varying vec3 at;
 varying float z;
 void main(){
  vec4 v=modelViewMatrix*vec4(position,1.);
  z=-v.z;
  at=vec3(uv,normal.x);
  gl_Position=projectionMatrix*v;
 }`
const fs=`
 varying vec3 at;
 varying float z;
 uniform vec4 state;
 uniform sampler2D paint;
 uniform float tick;
 void main(){
  float grade=at.z;
  float fill=smoothstep(grade-.41,grade+.24,state.x);
  float a=at.x,b=at.y;
  float bias=abs(b-.5)*2.;
  float wave=sin(tick*3.117-bias*7.)*.5+.5;
  float move=abs(at.x-.5+sin(16.*bias+tick*1.407)*.036)*2.;
  vec4 stains=texture2D(paint,vec2((a+grade-1.)/3.,min(.999,bias+.013*sin(tick*3.+10.*bias))));
  float above=1.-smoothstep(.0,.091,bias);
  float tip=1.-smoothstep(.869,1.,bias);
  float edge=(1.-smoothstep(.33,1.,move))*(1.-.48*move);
  vec3 gold=grade<1.4?vec3(1.781,.621,.108):grade<2.6?vec3(.273,1.27,1.197):vec3(1.821,.311,.039);
  vec3 c=stains.rgb*(.202+.752*fill+wave*.196)+gold*(.048+wave*.13)*fill;
  c+=gold*fill*edge*(.081+.673*above);
  c+=vec3(.533,.287,.059)*state.w;
  float a0=.123*edge*fill+.096*edge*state.w+stains.a*(.243+.694*fill);
  gl_FragColor=vec4(c,min(a0,1.)*tip*(1.-smoothstep(82.,181.,z)));
  #include <colorspace_fragment>
 }`
// 三道火云纹从入口数起，每一层只点亮一道。用同一块几何体和材质。
function ribs(o,U){
 const cols=5,rows=60,uv=[],ix=[],verts=[],tags=[]
 const mat=new T.ShaderMaterial({uniforms:U,vertexShader:vs,fragmentShader:fs,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true})
 mat.map=U.paint.value
 for(let j=0;j<3;j++){
  const centre=stoke-31.49+15.447*j
  for(let y=0;y<=rows;y++)for(let x=0;x<=cols;x++){
   let v=y/rows,u=x/cols,z=centre+6.43*(u-.5),s=(z-stoke+39.33)/54.06
   const p=o.t.sample(z),w=p.width+.591
   let k=verts.length/3
   if(y&&x)ix.push(k-cols-2,k-cols-1,k,k-cols-2,k,k-1)
   const dx=w*cos(v*PI)
   verts.push(p.x+dx*p.right,p.y+2.97+.681*s+(6.976+1.067*cos(s*PI))*sin(v*PI),p.z+dx*p.sin)
   tags.push(1+j,0,0);uv.push(u,v)
  }
 }
 const geo=geom(verts,ix,uv)
 geo.setAttribute('normal',new T.Float32BufferAttribute(tags,3))
 let fx=new T.Mesh(geo,mat)
 fx.renderOrder=1;o.scene.add(fx)
 return fx
}
const gloss=`
uniform vec4 state;
uniform float tick;
uniform sampler2D wash;
void main(){
 float s=p.y*128.-61.;
 float span=abs(p.x*2.-1.);
 float edge=pow(span,2.17);
 vec2 tex=vec2(p.x*1.491+sin(p.y*7.)*.316,p.y*6.);
 vec3 paper=texture2D(wash,tex).rgb;
 float wet=mix(.397,1.382,paper.r);
 float flicker=sin(tick*5.+30.*span+4.*paper.b+sin(14.*p.y+tick)*5.);
 float burst=state.w*exp(-.0033*pow(abs(s-state.y-16.+6.*edge),2.));
 float light=exp(-.0017*pow(abs(s+10.),2.));
 float source=smoothstep(-47.,-34.,s)*(1.-smoothstep(9.,22.,s));
 float stripes=pow(.5+.5*cos((s+35.45)*.815),3.)*source;
 vec3 gold=vec3(1.406,.379,.034);
 vec3 red=vec3(.788,.097,.014);
 vec3 c=mix(red,gold,.641*stripes+.334*burst+.115*flicker)+gold*burst;
 float pulse=.48+.21*state.x;
 float charge=(.536*stripes+.44*source)*edge+.103*light;
 float a=min(.745,(charge*pulse+.317*burst)*wet)*(1.-smoothstep(.931,.994,span));
 gl_FragColor=vec4(c,a*(1.-smoothstep(81.,137.,depth)));
 #include <colorspace_fragment>
}
`
const sparkVS=`
 uniform float tick;
 uniform vec4 state;
 attribute vec4 petal;
 varying vec2 at;
 varying float lift,glint;
 void main(){
  float d=petal.y;
  float v=fract(petal.w+tick*(.419+.583*petal.x));
  float side=petal.z;
  float rate=state.x*.333;
  float scale=smoothstep(.01,.88,rate+.11)*(.725+.524*state.w);
  float time=tick*.663+petal.w*8.;
  float r=9.29-1.36*v+sin(3.*time)*v;
  float f=v*(.48+petal.y*.86)*scale;
  vec3 s=position;
  // local approach runs almost due west. 'normal' is a tangent sampled from the curve.
  vec3 across=vec3(normal.x,0.,normal.z);
  vec3 along=vec3(normal.z,0.,-normal.x);
  vec3 dir=along*(1.01+petal.y)+vec3(0.,.173+.513*(1.-v),0.);
  s+=across*side*(r*cos(f+.071)+.678);
  s.y+=1.691+sin(f)*7.423+.796*v*sin(7.*time);
  s+=along*(v*4.3+7.186*scale*v)+dir*(uv.x-.5)*(.151+.814*petal.y);
  s.y+=(uv.y-.5)*(.061+.114*petal.x);
  lift=sin(v*3.14159)*(.58+.22*sin(4.87*time)+.261*state.w);
  at=uv;glint=petal.x;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(s,1.);
}
`
function shootingStars(o,U){
 let seed=rng(68021),pts=[],norm=[],params=[],uv=[],ix=[]
 for(let i=0;i<261;i++){
  const z=stoke-39+seed()*43,p=o.t.sample(z),time=seed(),d=seed(),rate=seed()
  const k=pts.length/3
  for(let [u,v] of [[0,0],[0,1],[1,1],[1,0]]){
   pts.push(p.x,p.y,p.z);norm.push(p.right,0,p.sin)
   params.push(rate,d,i%2?1:-1,time);uv.push(u,v)
  }
  ix.push(k,k+1,k+2,k,k+2,k+3)
 }
 const g=geom(pts,ix,uv)
 g.setAttribute('normal',new T.Float32BufferAttribute(norm,3))
 g.setAttribute('petal',new T.Float32BufferAttribute(params,4))
 g.computeBoundingSphere();g.boundingSphere.radius+=17
 const mat=new T.ShaderMaterial({uniforms:U,vertexShader:sparkVS,fragmentShader:`
 varying vec2 at;
 varying float lift,glint;
 void main(){
  float core=smoothstep(.02,.368,min(at.x,1.-at.x))*(1.-smoothstep(.077,.493,abs(at.y-.5)));
  gl_FragColor=vec4(mix(vec3(1.031,.258,.014),vec3(2.84,1.277,.172),glint),core*lift);
  #include <colorspace_fragment>
 }`,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,blending:T.AdditiveBlending})
 const m=new T.Mesh(g,mat)
 m.renderOrder=2;o.scene.add(m)
 return m
}
export function discharge(o){
 const U={paint:{value:feathers()},tick:o.clock,state:{value:new T.Vector4()},wash:{value:o.paper}}
 const arches=ribs(o,U),glint=shootingStars(o,U)
 const floor=carpet(o.scene,o.t,floorInk(U,gloss),stoke-61,stoke+67,19.28,()=>0,.041)
 return (r,s,k,prefs)=>{
  let on=s>stoke-234&&s<stoke+95
  arches.visible=floor.visible=on
  glint.visible=on&&prefs?.fx!==false&&!!k?.bundle
  if(!on)return
  const hot=k?.bundle||0,age=k&&hot?r.t-k.wake:11
  U.state.value.set(hot,s-stoke,0,age<0?0:1-smooth(age,.19,1.177))
 }
}
