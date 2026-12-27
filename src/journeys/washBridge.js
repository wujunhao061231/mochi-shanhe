// 桥面上这张图直接采样物理场，不给玩家单独画“最优路线”。
// 六辆车共用一张净痕表。图里白的地方抓地更差，露出的木板阻力更小。
import * as T from 'three'
import {surface,TAU} from '../util.js'
import {rng} from '../data.js'
import {jar,film,slipField} from './tripWheel.js'
const {min,sin,cos,round}=Math
const {nx,nz,half}=jar
function coats(o,F,c){
 const pixels=new Uint8Array(nx*nz*4)
 const sheet=new T.DataTexture(pixels,nx,nz)
 sheet.magFilter=sheet.minFilter=T.LinearFilter
 sheet.generateMipmaps=false
 const mat=new T.ShaderMaterial({
  uniforms:{slip:{value:sheet},elapsed:{value:0},signX:{value:c.dir}},
  transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  vertexShader:`
   varying vec3 line;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*p;
    line=vec3(uv,-p.z);
   }`,
  fragmentShader:`
   uniform sampler2D slip;
   uniform float elapsed,signX;
   varying vec3 line;
   float grain(vec2 p){
    vec3 p3=fract(p.xyx*.1031);
    p3+=dot(p3,p3.yxz+33.33);
    return fract((p3.x+p3.y)*p3.z);
   }
   void main(){
    vec2 uv=line.xy;
    vec2 p=(uv-.5)*vec2(12.82,66.);
    float detail=1.-smoothstep(.022,.133,length(fwidth(p)));
    float drops=mix(.5,grain(floor(p*vec2(94.791,97.34))),detail);
    float grain1=sin(p.y*3.32+.59*sin(5.81*p.x)+.43*cos(p.y*17.62));
    float grain2=sin(p.x*9.27+2.04*cos(3.11*p.y+1.61*grain1));
    float stria=sin(31.23*p.x+4.233*grain1+1.34*grain2);
    vec2 cell=p*vec2(12.817,8.71)+vec2(.32*grain1,.57*stria);
    vec2 lo=floor(cell),fr=smoothstep(vec2(0.),vec2(1.),fract(cell));
    float x0=mix(grain(lo),grain(lo+vec2(1,0)),fr.x);
    float x1=mix(grain(lo+vec2(0,1)),grain(lo+vec2(1)),fr.x);
    float fleck=mix(x0,x1,fr.y)+drops*.423;
    vec2 wriggle=vec2(grain2+grain1+drops-.5,stria+grain1+.73*grain2);
    vec2 coord=(vec2(.5)+uv*vec2(48.,83.))/vec2(49.,84.);
    vec2 wash=texture2D(slip,coord+wriggle*vec2(.011,.008)).rg;
    float trace=max(0.,wash.g-wash.r);
    float feather=sin(p.x*1.37*signX+sin(1.49*p.y+grain1*.943)+.684*sin(2.841*p.x+3.574*grain1));
    float brush=sin(p.x*21.361*signX+12.319*sin(.789*p.x+1.234*p.y)+grain1*4.61+sin(p.x*70.73));
    float dust=wash.r*(.817+.186*grain1+.159*grain2+.124*stria+.403*(fleck-.67)+.294*feather+.104*brush);
    float front=sin(19.12*elapsed+2.077*p.x*signX-abs(p.y)*.69+grain1*.727);
    float broken=smoothstep(.08,.37,dust);
    float edge=1.-smoothstep(.64,.848,abs(uv.x*2.-1.)+.03*wriggle.x);
    float wake=smoothstep(.033,.164,trace)*(1.-smoothstep(.218,.337,trace))*.76;
    float body=clamp(.689*broken*(.363+.439*dust)+.614*wake,.0,.692);
    body*=edge*(1.-smoothstep(.89,.995,abs(uv.y*2.-1.)));
    vec3 chalk=mix(vec3(.131,.348,.572),vec3(.943,.975,.884),
      clamp(.173+.247*broken+.51*wake+.147*front+.244*fleck+.097*feather+.084*brush,0.,1.));
    float grainFade=1.-smoothstep(22.,58.,line.z);
    gl_FragColor=vec4(chalk,body*(.964+.228*grainFade*(drops-.5))*(1.-smoothstep(94.,173.,line.z)));
    #include <colorspace_fragment>
   }`
 })
 mat.addEventListener('dispose',()=>sheet.dispose())
 const form=v=>c.d+c.radius*(2*v-1)
 const side=(u,v)=>min(half,F.station(form(v)).width-.109)*(2*u-1)
 const plane=surface(o.scene,mat,12,92,(u,v)=>{
  const p=F.station(form(v),side(u,v),.024)
  return [p.x,p.y,p.z]
 },false,(u,v)=>[.5+.5*side(u,v)/half,v])
 plane.renderOrder=.922
 plane.visible=false
 const baseX=new Float64Array(nx),dist=new Float64Array(nz)
 for(let j=0;j<nz;j++)dist[j]=form(j/(nz-1))
 for(let i=0;i<nx;i++)baseX[i]=half*(2*i/(nx-1)-1)
 let last=-99,lastSheet
 return (r,s)=>{
  const z=r.mill?.[c.id],gap=(s-F.s(c.d))*F.f.scale
  plane.visible=!!z&&gap<51&&gap> -212
  if(!plane.visible)return
  const t=r.t
  mat.uniforms.elapsed.value=t
  if(lastSheet===z&&t-last<(gap< -82?.073:.029)&&t>=last&&z.fresh<=last)return
  // 行车时每帧重采车辙，其余时间远处只更新落粉的波头。
  last=t;lastSheet=z
  let k=0
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
   const d=dist[j],x=baseX[i],raw=slipField(c,d,x,t)
   const a=film(z,t,d,x,raw)
   pixels[k]=round(255*a)
   pixels[k+1]=round(255*raw)
   k+=4
  }
  sheet.needsUpdate=true
 }
}

// 釉粉从石臼边向近岸抛出。落点贴着桥面，过中线只留浅白波头，不把屏幕刷白。
function clouds(o,F,walls){
 const pos=[],path=[],motion=[],phase=[],uv=[],index=[],R=rng(197430)
 for(let w of walls){
  const {c,local}=w,k=c.dir
  for(let i=0;i<328;i++){
   const z=i<85,smoke=i>304
   const a=R()*TAU,shift=R()*1.008
   const p=local(-.141+.943*cos(a),.946+.477*R(),-6.747+.956*sin(a))
   const across=R()
   const end=z?local(cos(a)*3.111*shift,.3,-6.747+3.278*sin(a)):smoke?
    local(-1.986*R(),2.316+1.833*R(),-6.747+4.051*sin(a)):
    F.station(c.d+(R()-.5)*(5.21+9.31*shift),k*(4.771-across*6.031),.031)
   const t0=.207*R()+(smoke?0:.074*shift)
   const life=z?.39+.327*R():smoke?.676+.479*R():.326+.526*across+.174*shift
   const h=z?.766+2.99*R():smoke?.713+R():.365+1.334*shift
   const size=smoke?.956+1.711*R():.031+.153*R()**3
   const seed=R()
   const id=pos.length/3
   for(let x of [-1,1])for(let y of [-1,1]){
    pos.push(p.x,p.y,p.z)
    path.push(end.x-p.x,end.y-p.y,end.z-p.z,h)
    phase.push(c.offset-t0,c.period,life,size)
    motion.push(seed,smoke?1:0)
    uv.push(x,y)
   }
   index.push(id,id+1,id+2,id+2,id+1,id+3)
  }
 }
 const g=new T.BufferGeometry()
 for(let [key,v,n] of [['position',pos,3],['path',path,4],['phase',phase,4],['motion',motion,2],['uv',uv,2]])g.setAttribute(key,new T.Float32BufferAttribute(v,n))
 g.setIndex(index)
 g.computeBoundingSphere()
 g.boundingSphere.radius+=19
 const mat=new T.ShaderMaterial({uniforms:{now:{value:0}},side:T.DoubleSide,forceSinglePass:true,transparent:true,depthWrite:false,
 vertexShader:`
  uniform float now;
  attribute vec4 path,phase;
  attribute vec2 motion;
  varying vec2 ink;varying vec3 color;
  void main(){
   float t=mod(now+phase.x,phase.y)/phase.z;
   float m=motion.y;
   if(t>1.){gl_Position=vec4(2.,2.,2.,1.);return;}
   float a=4.*t*(1.-t);
   vec3 w=position+path.xyz*t;
   w.y+=path.w*a;
   vec4 p=modelViewMatrix*vec4(w,1.);
   float size=phase.w*mix(.427+.6*a,.471+.746*t,m);
   float fade=mix(.941,.163,m)*(1.-smoothstep(.581,1.,t))*smoothstep(1.9,9.4,-p.z);
   fade*=1.-smoothstep(58.,134.,-p.z);
   vec2 u=uv*vec2(.734,1.);
   p.xy+=size*(u+vec2((.5-t)*uv.y*(motion.x*3.-1.5),0.));
   gl_Position=projectionMatrix*p;
   ink=uv;color=vec3(fade,motion.x,m);
  }`,
 fragmentShader:`
  varying vec2 ink;varying vec3 color;
  void main(){
   float l=dot(ink,ink),f=1.-smoothstep(.06,1.,l);
   vec3 c=mix(vec3(.531,.74,.852),vec3(1.,.952,.826),color.y);
   gl_FragColor=vec4(c,color.x*mix(1.-smoothstep(.15,.94,l),f*f,color.z));
   #include <colorspace_fragment>
  }`
 })
 const obj=new T.Mesh(g,mat)
 obj.renderOrder=4;obj.visible=false
 o.scene.add(obj)
 return (r,s,prefs)=>{
  obj.visible=s>=7251&&s<=7903&&!!prefs.fx
  mat.uniforms.now.value=r.t
 }
}
export function washBridge(o,F,walls){
 const plates=walls.map(w=>coats(o,F,w.c))
 const puffs=clouds(o,F,walls)
 return (r,s,prefs)=>{
  for(let coat of plates)coat(r,s)
  puffs(r,s,prefs)
 }
}
