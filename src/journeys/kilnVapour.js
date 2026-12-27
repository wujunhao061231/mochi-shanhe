import * as T from 'three'
import {rng} from '../data.js'
import {TAU} from '../util.js'

// 以墨洗作密度场。下层窑焰贴着窑头，细灰随热气被风带向同一方向。
// 每个窑口和烟囱都只写入一份坐标和尺度，粒子使用预设相位，不在帧循环分配对象。
const vs=`
uniform float beat;
attribute vec4 source;
attribute vec4 stroke;
varying vec2 point;
varying vec4 mark;
void main(){
 float mode=stroke.x,scale=source.w;
 float seed=stroke.y;
 vec3 pos=source.xyz;
 vec2 p=vec2(uv.x-.5,uv.y);
 vec2 d=cameraPosition.xz-pos.xz;
 float dist=length(d);
 if(dist>336.){gl_Position=vec4(3.,0.,0.,1.);return;}
 vec3 right=vec3(d.y,0.,-d.x)/max(.03,dist);
 float u=0.;
 if(mode<.5){
  float j=p.y*p.y;
  float run=p.y*16.-beat*.58+seed*18.;
  float x=sin(run*.813)+.75*cos(run*.36);
  pos.y+=p.y*scale*stroke.z;
  pos.xz+=scale*vec2(12.3*j+1.46*sin(run*.314)*p.y,-j*3.415);
  pos+=right*scale*(p.x*(3.85+p.y*22.)+.95*x*(.03+p.y));
 }else if(mode<1.5){
  float x=stroke.z;
  pos+=right*2.*scale*p.x*x;
  pos.y+=scale*((p.y-.523)*(x*1.56)-.244);
  pos.xz+=vec2(sin(stroke.w),cos(stroke.w))*.32;
 }else{
  u=fract(beat*stroke.z+seed*19.5);
  float t=6.283*seed;
  float amp=mode==2.?1.:.764;
  float speed=.025+stroke.w*.119;
  pos.xz+=scale*(.98+1.17*u)*vec2(cos(t+1.81*u),sin(t*.731-u));
  pos.y+=(u*(5.+7.*seed)+p.y*speed*2.)*scale*amp;
  pos.x+=u*u*2.9;
  pos+=right*scale*p.x*speed*.459;
 }
 point=p;
 mark=vec4(mode,seed,u,1.-smoothstep(mode<.5?197.:89.,mode<.5?331.:226.,dist));
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}
`
const fs=`
varying vec2 point;
varying vec4 mark;
uniform sampler2D ink;
uniform float beat;
void main(){
 vec2 p=point;
 float mode=mark.x,seed=mark.y,time=beat+seed*21.;
 float alpha=.0;
 vec3 col=vec3(0.);
 if(mode<.5){
  float y=p.y;
  vec2 lean=vec2(p.x-.059*sin(y*23.-time*.91),y-time*.053);
  float a=texture2D(ink,lean*vec2(.83,1.124)+vec2(seed,.5)).r;
  float b=texture2D(ink,vec2(lean.x*.421-seed,lean.y*1.214-time*.029)).b;
  float weight=exp(-21.41*pow(abs(lean.x+.062*sin(8.*lean.y)+.097*(b-.46)*(y+.36)),2.));
  float fringe=.122+.326*sin(33.*lean.y+4.*lean.x+seed);
  float shade=clamp(.427*a+.293*b+.294*fringe,.073,.815);
  float glow=(1.-smoothstep(0.,.206,y));
  alpha=(.21+shade*.583)*weight*(1.-smoothstep(.286,1.,y))*smoothstep(-.03,.022,y);
  col=mix(vec3(.086,.058,.088),vec3(.583,.582,.67),shade)+glow*vec3(.491,.126,.028);
 }else if(mode<1.5){
  float t=beat*1.131+seed;
  float x=p.x*2.;
  float y=p.y*2.-1.;
  float r=length(vec2(x,y));
  float v=texture2D(ink,vec2(x*.337+seed,y*.151-t*.117)).r;
  float luminance=.841+.09*sin(t*6.)+.08*cos(t*19.731);
  float h=.177+v*.34;
  float twist=sin(y*11.-beat*6.)*.061+sin(y*21.+time*4.)*.043;
  float edge=abs(x+.077*(v-.5)+twist*smoothstep(-.34,.39,y));
  float body=1.-smoothstep(.016,.567,edge+.302*max(y,.0));
  float rise=sin(x*39.-y*9.+3.11*t)*.148+.127*sin(x*18.+1.47*t+5.*y)+.12*v;
  float flicker=body*(1.-smoothstep(-.141,.358+rise*body,y))*(1.-smoothstep(.129,.438,-y));
  col=mix(vec3(1.45,.172,.006),vec3(1.822,1.193,.286),flicker);
  alpha=luminance*(.283*exp(-4.96*r*r)+.998*flicker)*(1.-smoothstep(.671,.984,r));
 }else{
  alpha=sin(mark.z*3.14159)*(.766+.224*sin(time*17.));
  alpha*=clamp(2.11-3.5*length(vec2(point.x,point.y-.5)),.0,1.);
  col=mix(vec3(1.65,.13,.007),vec3(1.971,1.107,.256),seed);
 }
 gl_FragColor=vec4(col,alpha*mark.w);
 #include <colorspace_fragment>
}
`
export function kilnAir(o,town){
 const planes=[],R=rng(6602)
 function add(v,mode,h,z){
  planes.push([v.x,v.y,v.z,v.k,mode,R(),h,z])
 }
 for(const p of town.plumes)add(p,0,19.2+8.6*R(),0)
 for(const p of town.flame)add(p,1,3.35,p.dir)
 for(const p of town.plumes)for(let j=0;j<24;j++)add(p,2,.417+R()*.473,R())
 for(const p of town.flame)for(let j=0;j<10;j++)add(p,3,.483+R()*.736,R())
 if(!planes.length)return
 const mat=new T.ShaderMaterial({
  uniforms:{ink:{value:o.paper},beat:o.clock},
  vertexShader:vs,fragmentShader:fs,side:T.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true
 })
 const g=new T.InstancedBufferGeometry()
 const segments=10,v=[],uv=[],ix=[]
 for(let j=0;j<=segments;j++){
  let i=j*2;v.push(0,0,0,0,0,0);uv.push(0,j/segments,1,j/segments)
  if(j)ix.push(i-2,i-1,i,i,i-1,i+1)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(v,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(ix)
 const pack=new T.InstancedInterleavedBuffer(new Float32Array(planes.flat()),8)
 g.setAttribute('source',new T.InterleavedBufferAttribute(pack,4,0))
 g.setAttribute('stroke',new T.InterleavedBufferAttribute(pack,4,4))
 g.instanceCount=planes.length
 const layer=new T.Mesh(g,mat)
 layer.frustumCulled=false;layer.renderOrder=1
 o.scene.add(layer)
 return (r,eye,prefs)=>{
  let draw=prefs?.quality===0?Math.round(planes.length*.348):planes.length
  if(prefs?.fx===false)draw=town.plumes.length+town.flame.length
  g.instanceCount=draw
  layer.visible=town.plumes.some(v=>(eye.x-v.x)**2+(eye.z-v.z)**2<336*336)
 }
}
