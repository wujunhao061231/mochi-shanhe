import * as T from 'three'
import {Quill,curve} from '../atelier/quill.js'
import {tones} from './studio.js'

const {sin,cos,max,min,abs,ceil,hypot}=Math
// 弧长从轮顶向两边量。画在纸上的线条卷到轮上，转动时笔触不会滑。
export const polar=(s,r)=>[r*sin(s/.535),r*cos(s/.535)]

// 一笔有提按、侧锋和纸面高差。弧长、厚度、落笔深度分开，细节用真实剪影。
export class Brush extends Quill{
 constructor(id){
  super(id)
  this.c=tones(id)
 }
 stroke(nodes,colour,z=0,mode=1,o={}){
  let path=curve(nodes),bend=o.arc?polar:null
  let n=o.n||max(5,ceil((nodes.length-1)*(mode===1?6.5:4.1)))
  let m=o.m||(mode===1?4:mode===2?2:1)
  const p=(u)=>{
   const [x,y,w,r=0]=path(min(1,max(u,0)))
   return [...(bend?bend(x,y):[x,y]),max(.00007,w),z+r]
  }
  let x,y,w,h,dx,dy
  const seed=this.r()*19
  this.add(n,m,(u,v,i,j)=>{
   if(!j){
    ;[x,y,w,h]=p(u)
    let a=p(u-.0005),b=p(u+.0005)
    const f=1/max(.000000001,hypot(b[0]-a[0],b[1]-a[1]))
    dx=(a[1]-b[1])*f;dy=(b[0]-a[0])*f
   }
   let k=2*v-1,bow=o.bow??(mode===1?.179:.045)
   let f=mode===1?.022*sin(113*u+seed+v*13)+.037*sin(u*28+4*v+seed):.012*sin(22*u+seed)
   const sw=w*k*(1+f)
   return [x+dx*sw,y+dy*sw,h+w*bow*(1-k*k),1-(mode===1?.074:.02)*abs(k)+.035*sin(13*u+seed)]
  },colour,{seed,mode,...o})
 }
 arc(nodes,c,z=0,mode=1,o={}){
  this.stroke(nodes,c,z,mode,{...o,arc:true})
 }
 fleck(x,y,w,h,c,z=.04,mode=3,angle=0){
  const a=sin(angle),b=cos(angle)
  this.add(w>.017?18:10,2,(u,v)=>{
   const t=6.283185*u,r=v*(.987+.013*sin(3*t))
   let X=w*r*cos(t),Y=h*r*sin(t)
   return [x+X*b-Y*a,y+X*a+Y*b,z+min(w,h)*.108*(1-v),1-.067*v+.041*sin(t)]
  },c,{mode})
 }
 spot(s,r,w,h,c,z,mode){
  this.fleck(...polar(s,r),w,h,c,z,mode,-s/.535)
 }
}

const vertexShader=`
attribute vec3 mark;
varying vec3 ink;
varying vec2 st,p,label;
void main(){
 st=uv; p=position.xy; ink=color; label=mark.xy;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
// 按住方向时，宣纸纹理随笔划走。金线只在加速或施放技能时透一点亮色。
const fragmentShader=`
varying vec3 ink;
varying vec2 st,p,label;
uniform sampler2D field;
uniform vec3 amb,glow;
uniform float clock,shade,lift;
void main(){
 float m=label.x, seed=label.y;
 vec4 paper=texture2D(field,p*1.52+vec2(.47,.218));
 vec4 fiber=texture2D(field,vec2(st.x*.96+seed,st.y*.214+seed*.61+.017*paper.g));
 float wet=paper.r*.54+fiber.r*.46;
 float dry=fiber.b*.78+fiber.g*.22;
 float edge=abs(st.y*2.-1.);
 vec3 c=ink;
 const vec3 rice=vec3(.989,.962,.899);
 if(m<2.5){
  float s=m<1.5?1.:.39;
  float fringe=edge+.195*s*(dry-.35)+s*.115*(paper.g-.45);
  if(fringe>1.044)discard;
  float white=smoothstep(.70,.874,dry+.094*edge+.083*(paper.a-.45));
  c*=.73+.413*wet+.13*smoothstep(.24,.535,wet);
  c=mix(c,rice,.16*wet+.39*white*s);
  c*=1.-.28*smoothstep(.786,.975,fringe)*s;
  c+=.104*(paper.a-.51)+.074*(fiber.a-.5);
 }else if(m<3.5){
  c*=.87+.252*wet;
 }else{
  c=mix(c,rice,clamp((wet-.166)*.55,0.,.32));
  float current=.64+.36*cos(p.x*11.-clock*3.8);
  c+=lift*current*mix(rice,glow,.26)*.299;
 }
 c*=mix(vec3(1.),amb,.38)*(1.-shade*.167);
 c=max(c,vec3(.017));
 gl_FragColor=vec4(c*c,1.);
 #include <colorspace_fragment>
}`
export function mounted(b,column,paint){
 // 轮缘留出转动包络。长叶、羽梢越靠近内圈，越沿弧展开。
 // 用连续的径向压缩保留提按，避免大转角时叶尖扫过指针和刻度。
 const p=b.vertex
 for(let i=0;i<p.length;i+=3){
  if(p[i+1]<.159)continue
  let r=Math.hypot(p[i],p[i+1])
  const floor=.479+.144*max(0,p[i+2])
  if(r<floor+.033){
   let scale=(floor+.033*Math.exp((r-floor)/.033-1))/r
   p[i]*=scale;p[i+1]*=scale
  }
 }
 const material=new T.ShaderMaterial({uniforms:paint.uniforms,side:T.DoubleSide,vertexColors:true,vertexShader,fragmentShader})
 const mesh=new T.Mesh(b.build(),material)
 column.add(mesh)
 return mesh
}
