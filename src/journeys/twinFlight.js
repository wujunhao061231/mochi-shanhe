import * as T from 'three'
import {PI,TAU,basic} from '../util.js'
import {rng,smooth,mix,mod,clamp} from '../data.js'
import {pheasant} from './firebird.js'
const {sin,cos,hypot,pow,abs,max,min}=Math
// 每片飞羽的肘部折叠同相，翼梢慢半拍。尾羽沿羽管后传，羽眼跟着变形。
function plumage(o,j,choice){
 const m=basic('#fff',{vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.uniforms.slowWing=o.clock
  sh.uniforms.direction={value:j===0?-1:1}
  sh.uniforms.flame=choice
  sh.uniforms.fibre={value:o.paper}
  sh.vertexShader=`
   attribute vec3 soul;
   attribute vec3 mark;
   uniform float slowWing,direction;
   varying vec3 brush;
   varying vec2 pattern;
  `+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float T=slowWing*(3.816+direction*.311)+direction*1.262;
   pattern=uv;
   float charge=0.;
   if(soul.x==1.){
    float root=max(0.,abs(position.x)-.083);
    float joint=min(root,1.289);
    float tip=max(root-joint,0.);
    float lilt=.58+.42*sin(T*.368);
    float angle=.263+(.275+.495*lilt)*sin(T);
    float outer=-.087+(.438+.542*lilt)*sin(T-.724-.37*position.z);
    transformed.x=sign(position.x)*(.083+joint*cos(angle)+tip*cos(outer));
    transformed.y+=joint*sin(angle)+tip*sin(outer);
    transformed.z+=tip*.174*cos(T-1.424);
    charge=.13+.76*smoothstep(1.,3.6,root);
   }else if(soul.x==2.){
    float q=smoothstep(.55,4.92,position.z)*soul.z;
    float a=T*.672-1.259*position.z;
    float twist=.16*sin(T*.214+position.z*.724);
    transformed.y+=q*(.641*sin(a+soul.y*.49)+.294*cos(.635*a)+twist*position.x);
    transformed.x+=q*(.672*cos(a*.817)+.22*sin(soul.y+.413*T));
    transformed.z+=.327*q*sin(a*.913);
    charge=q;
   }
   brush=vec3(mark.y,charge,abs(uv.y-.5));
  `)
  sh.fragmentShader=`
   varying vec3 brush;
   varying vec2 pattern;
   uniform float flame,direction,slowWing;
   uniform sampler2D fibre;
  `+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float dye=texture2D(fibre,pattern*vec2(2.67,.5)+brush.xx*.184).r;
   float glint=pow(max(0.,.5+.5*sin(pattern.x*8.11-slowWing*6.161+brush.x*.134)),6.);
   float rachis=smoothstep(.339,.492,brush.z);
   float wet=clamp((dye-.481)*1.778,-.47,.368);
   vec3 pigment=mix(vec3(1.,.339,.057),vec3(.076,.778,.918),step(0.,direction));
   diffuseColor.rgb*=1.+wet+.217*glint-.24*rachis;
   diffuseColor.rgb+=pigment*(.151*brush.y*rachis+max(flame,0.)*(.139+.471*glint)*(.317+brush.y));
   diffuseColor.rgb*=1.+min(0.,flame)*.584;
  `)
 }
 m.customProgramCacheKey=()=>'shuangNiao'
 return m
}
// 长羽脱落的星点用局部坐标跟随，近处受深度遮挡，避免穿过云台或越过车顶。
function embers(o,j,flame){
 const n=189,p=new Float32Array(n*3),r=rng(j*541+218)
 for(let i=0;i<n;i++){
  p[i*3]=r();p[i*3+1]=r();p[i*3+2]=r()
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(p,3))
 const m=new T.ShaderMaterial({
  uniforms:{pulse:o.clock,hue:{value:j},flame},
  vertexShader:`
   uniform float pulse,flame,hue;
   varying float light,seed;
   void main(){
    float u=fract(pulse*(.553+.45*position.x)+position.z);
    float v=(position.y-.5)*2.;
    float f=position.x*6.28;
    vec3 p=vec3(v*(.941+u*3.748)+.71*sin(f+3.174*u),-.446+.367*cos(f)+u*(.363+sin(f+6.*u)*1.249),.997+u*7.642);
    p.y+=.435*sin(1.71*pulse-1.256*p.z+v);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    gl_PointSize=clamp((97.+position.x*216.)*(1.+max(flame,0.)*.582)/max(1.,-mv.z),1.,19.);
    seed=position.y;
    light=sin(3.14159*u)*max(0.,.451+.314*flame)*(.59+.38*sin(11.*u+f));
   }`,
  fragmentShader:`
   uniform float hue;
   varying float light,seed;
   void main(){
    vec2 p=gl_PointCoord-.5;
    float dotp=dot(p,p);
    float a=(1.-smoothstep(.0,.25,dotp))*(.453+.647*exp(-dotp*42.));
    vec3 pen=mix(vec3(1.,.327,.026),vec3(.149,1.,.868),hue);
    gl_FragColor=vec4(mix(pen,vec3(1.,.894,.533),seed*seed),light*a);
    #include <colorspace_fragment>
   }`,
  depthWrite:false,transparent:true,blending:T.AdditiveBlending
 })
 let w=new T.Points(g,m)
 w.renderOrder=2;w.frustumCulled=false
 return w
}
export function kilnBirds(o){
 const flock=[0,1].map(j=>{
  const f={value:0},model=new T.Mesh(pheasant(j),plumage(o,j,f))
  const sparks=embers(o,j,f)
  model.add(sparks)
  model.frustumCulled=false
  model.visible=false
  o.scene.add(model)
  return {model,sparks,f,j,foot:{}}
 })
 const sweep=(r,s,prefs)=>{
  let a=r.me,t=o.t
  const show=s>5960&&s<6310&&!a.route
  for(let {model,sparks,f,j,foot} of flock){
   model.visible=show
   if(!show)continue
   let dir=j?1:-1,k=a.enamel?.lap===Math.floor(a.s/t.L)?a.enamel:null
   let signed=k?.side||0,take=smooth(s,6072,6106),lift=smooth(s,5997,6095),leaving=smooth(s,6194,6308)
   let active=dir===signed?1:signed?-1:0
   f.value=active*take
   const edge=active<0?smooth(s,6088,6185):leaving
   const h=active>0?2.216:0
   let size=(2.018+.626*lift+h*.351*smooth(s,6118,6193)+.13*j)*smooth(s,5960,6002)*(1-smooth(s,6258,6310))
   let centre=6099+max(0,s-6042)*.924+4.87*j
   // 无论速度和帧率如何，离地位置与同行区间都锚定在坡口和对岸里程。
   const fwd=centre+smooth(s,6063,6167)*11.813
   let zv=(r.t*.728+2.17*j)
   const road=smooth(s,6082,6131),bend=smooth(s,6125,6194)*(1-smooth(s,6204,6250))
   const p=t.sample(fwd,0,0,foot)
   // 过窑笔时收进双翼，越过最高的飞檐再向弯外展开。让出上方路书及道路中心。
   const x=dir*(14.058+1.791*lift+6.443*road+2.117*sin(zv)*take+edge*48.64)+8.031*bend
   const y=61.118+22.203*smooth(s,5988,6055)+11.027*smooth(s,6050,6109)-16.071*smooth(s,6122,6224)
   model.position.set(p.x+p.right*x,y+1.486*sin(zv*1.473)+edge*43.353,p.z+p.sin*x)
   const yaw=-p.heading-dir*(.218+.341*cos(zv*.987)+edge*.719)
   model.rotation.set(.131+.149*sin(r.t*.914+j*4.63)+.346*edge,yaw,dir*(-.476+.256*sin(zv*1.543)+.714*edge),'YXZ')
   model.scale.setScalar(max(.002,size))
   sparks.visible=prefs?.fx!==false&&prefs?.quality!==0&&active>=0
  }
 }
 if(__DEV__)o.t.ceremony={flock,sweep}
 return sweep
}
