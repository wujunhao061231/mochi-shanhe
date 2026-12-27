// 漂浮路基、护边、横索和金浪都从同一排实测横断面取得高度。
// 接触点由物理步连续求值。画面只按筏面原有的测绘桩更新，避免每轮给十几万顶点建对象。
import * as T from 'three'
import {surface,TAU,PI} from '../util.js'
import {mod,clamp,mix,smooth} from '../data.js'
import {knot as k,LOGS,heave} from './woodRaft.js'
const {abs,max,min,round,hypot,floor,sin,cos}=Math
function table(b,t){
 const f=b.f
 if(!b.rails){
  b.rails=Array.from({length:f.n+1},()=>({}))
 }
 if(t!==b.readAt){
  for(let j=0;j<=f.n;j++)heave(b,j*f.spacing,t,b.rails[j])
  b.readAt=t
 }
 return b.rails
}
// 除了来自道路顶点的弧长，也可以按筏身实物的三维位置测量。（只在构建时调用）
function section(f,x,z,last){
 let best=Infinity,nearest=0,off=0
 let a=last<0?0:max(0,last-13),b=last<0?f.n:min(f.n,last+13)
 for(let j=a;j<=b;j++){
  const p=f.rows[j],u=x-p.x,v=z-p.z,e=u*u+v*v
  if(e<best){
   best=e;nearest=j;off=u*cos(p.heading)+v*sin(p.heading)
  }
 }
 if((a>0&&nearest===a||b<f.n&&nearest===b)&&last>=0)return section(f,x,z,-1)
 return [nearest,off]
}
export function lashSurface(t){
 const f=t.forks[LOGS-1],parts=[],rows=[],offsets=[]
 function sew(mesh){
  const pos=mesh.geometry.getAttribute('position')
  const trace=rows.length!==0
  if(trace&&rows.length!==pos.count)throw Error('筏带桩号不符 '+pos.count+' '+rows.length)
  let y=new Float32Array(pos.count),x=new Float32Array(pos.count),j=new Uint16Array(pos.count),rim=new Float32Array(pos.count)
  let last=-1
  for(let i=0;i<pos.count;i++){
   y[i]=pos.getY(i)
   if(trace){
    j[i]=rows[i];x[i]=offsets[i]
   }else{
    const [index,off]=section(f,pos.getX(i),pos.getZ(i),last)
    last=j[i]=index;x[i]=off
   }
   rim[i]=smooth(abs(x[i]),.087,5.72)
  }
  parts.push({pos:pos.setUsage(T.DynamicDrawUsage),x,y,j,rim})
  offsets.length=rows.length=0
 }
 function tick(r){
  const b=r?.works.raft
  if(!b)return
  const s=mod(r.me.s,t.L)
  if(s<f.s-529||s>f.e+469)return
  let nodes=table(b,r.t)
  for(let g of parts){
   const {x,j,rim,y,pos}=g,v=pos.array
   for(let i=0;i<pos.count;i++){
    let p=nodes[j[i]]
    v[3*i+1]=y[i]+p.y+x[i]*p.bank+rim[i]*(x[i]>0?p.right:p.left)
   }
   pos.needsUpdate=true
  }
 }
 return {row(i,x){rows.push(i);offsets.push(x)},sew,tick}
}
import {texture} from '../util.js'
import {workshop} from '../world/stonecut.js'
// 笺纸上的浪头沿金绳转出去，大小三弯留透木纹。蓝墨写压舷处，金色仅在抬起后出现。
function wakeInk(){
 const z=workshop(11282,512,1024),{g,r,line,dot,path,strip}=z
 g.lineJoin=g.lineCap='round'
 strip(0,0,512,1024,[[0,'#02265500'],[.256,'#16458071'],[.579,'#0271b89e'],[.826,'#16458065'],[1,'#07235400']],true)
 let dark='#101e40',rim='#fffee6',light='#90ecff'
 g.save()
 for(let j=0;j<49;j++){
  const x=20+481*r(),a=160+809*r(),b=a-46-r()*463
  g.globalAlpha=.14+.456*r()
  line(x,a,x+3.67*(r()-.5),b,r()<.441?light:dark,1.04+r()**2*4)
 }
 g.globalAlpha=1
 for(let [x,y,k] of [[15,55,1.014],[50,351,.844],[96,601,.681]]){
  g.save();g.translate(x,y);g.scale(k,k)
  path('M32 296Q180 331 214 196Q241 99 350 119Q389 124 394 150Q374 118 316 141C372 139 409 186 382 225Q377 183 325 199Q351 191 360 221Q314 186 269 285Q168 441 32 296Z',dark+'d7')
  path('M85 299Q178 314 224 165C253 67 370 59 422 146Q391 103 291 151Q342 128 367 180Q326 154 293 181Q304 175 328 202Q313 200 262 258Q180 374 85 299Z','#3589ae')
  path('M19 178C197 252 168 44 304 45Q400 39 428 120C407 91 353 81 303 124Q358 92 401 148Q385 132 327 139Q373 137 368 179C356 155 314 163 295 184Q316 169 323 201Q308 186 269 231Q160 393 37 253Q194 356 235 165C191 258 83 248 19 178Z',rim)
  path('M202 131Q240 31 320 54Q272 53 235 124Q265 93 294 106Q237 124 226 159Q216 192 162 206Q211 165 219 143Z','#398bb9')
  path('M61 277C198 370 178 106 321 97Q222 115 204 215Q172 335 61 277M47 300Q158 386 249 249Q212 339 132 336Z',light)
  path('M44 234Q114 286 184 227Q147 274 94 263M48 327Q135 422 262 287Q205 384 115 363',rim,2.4)
  for(let i=0;i<157;i++){
   const t=r(),x=74+365*t,y=161-126*sin(t*PI)+79*r()**3-43*r()
   const h=.811+7.217*r()**3
   dot(x,y,h*.661,h*(.767+1.341*r()),i%4?rim:light,(.453-t)*1.344)
  }
  g.restore()
 }
 g.restore()
 const tex=texture(g.canvas,false,5)
 return tex
}
export function gild(o,booms){
 const {t,scene}=o,f=t.forks[LOGS-1]
 const mesh=lashSurface(t)
 mesh.sew({geometry:booms.geo})
 const paper=wakeInk()
 const fields=[],edge=new T.Vector4()
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  uniforms:{wave:{value:paper},timing:{value:edge},now:{value:0}},
  vertexShader:`
   varying vec3 stroke;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    stroke=vec3(uv,-p.z);
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`
   uniform vec4 timing;
   uniform sampler2D wave;
   uniform float now;
   varying vec3 stroke;
   void main(){
    float d=stroke.y,x=stroke.x;
    float h=abs(x);
    float side=x<0.?timing.x:timing.y;
    float lag=x<0.?timing.z:timing.w;
    float tied=1.-smoothstep(102.,114.,d);
    float y=mix((d-119.)/39.,(d-68.)/39.,tied);
    float t=clamp(y,0.,1.);
    float head=smoothstep(.0,.167,t)*(1.-smoothstep(.859,1.,t));
    float v=(h-1.117)/4.584;
    float fibril=sin(d*1.4+12.*v-1.512*now);
    float lift=smoothstep(.02,.341,lag)*(1.-smoothstep(1.849,2.59,lag));
    vec2 uv=vec2(v+.021*sin(d+4.6*now), t+.013*fibril);
    vec4 printInk=texture2D(wave,uv);
    vec3 light=vec3(.053,.453,.734),dark=vec3(.006,.06,.124),cream=vec3(.872,.96,1.);
    float streak=pow(.5+.5*cos(17.*v+4.73*cos(.513*d-3.7*now)),6.);
    float red=mix(.12+.874*side,.067,tied);
    float motion=1.-smoothstep(.006,.227,abs(fract(lag*.763)-t));
    float spine=pow(.5+.5*cos(231.*v+2.412*cos(d)),6.);
    float pennant=smoothstep(.047,.244,v)*(1.-smoothstep(.771,1.,v));
    light=mix(light,vec3(1.,.456,.058),red);
    dark=mix(dark,vec3(.44,.086,.008),red);
    cream=mix(cream,vec3(1.,.922,.511),red);
    vec3 base=mix(dark,light,clamp(printInk.g+streak*.14+spine*.173,.0,1.));
    base=mix(base,cream,smoothstep(.36,.946,printInk.r));
    base+=red*(motion*.396*lift+.233*streak+.263*spine)*light;
    float pulse=mix(.133+.812*lift,.829,tied);
    float fill=(.886*printInk.a+.21*spine+.119*streak)*pulse;
    float alpha=clamp(head*pennant*fill,0.,.96);
    if(alpha<.014)discard;
    gl_FragColor=vec4(base,alpha*(1.-smoothstep(81.,148.,stroke.z)));
    #include <colorspace_fragment>
   }`
 })
 mat.addEventListener('dispose',()=>paper.dispose())
 // 纹样和下层木排用同一行顶点。高变化处不会崩出两片悬空的贴花。
 const head=floor(65/f.spacing),tail=round(168/f.spacing)
 for(let k of [-1,1]){
  let counter=0
  const anchors=[]
  const obj=surface(scene,mat,17,tail-head,(u,v)=>{
   const j=round(head+(tail-head)*v)
   let d=j*f.spacing,x=k*(.612+u*4.991)
   let a=f.rows[j]
   const offset=(x+a.left)/(a.left+a.rightEdge)
   const log=(.5-.5*cos(TAU*offset*19))*.053-.038
   mesh.row(j,x)
   anchors.push([x,d])
   return [a.x+x*cos(a.heading),a.y+x*a.bank+log*(a.wash||0)+.073,a.z+x*sin(a.heading)]
  },false,()=>anchors[counter++])
  mesh.sew(obj);fields.push(obj)
  obj.renderOrder=.928
 }
 return (r,s)=>{
  const b=r.works.raft
  if(!b)return
  mesh.tick(r)
  const active=s>=8344&&s<9200
  for(let m of fields)m.visible=active
  if(!active)return
  mat.uniforms.now.value=r.t
  const left=b.wings[0],right=b.wings[2]
  edge.set(left.ready,right.ready,r.t-left.at,r.t-right.at)
 }
}
