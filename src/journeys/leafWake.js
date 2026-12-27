// 落叶附着在实际路面上。按车队中每辆车的上一段行迹起叶，无需 CPU 为叶片逐粒更新。
// 避开车手正前方和高处，叶尖在地面掠过的方向取决于轮距、侧滑和相对速度。
import * as T from 'three'
import {mesh,color,TAU} from '../util.js'
import {rng,mod} from '../data.js'
import {passages} from './passage.js'
export function leafWake(o){
 const F=passages(o,8)
 const n=1473,R=rng(167411)
 const shape=new T.InstancedBufferGeometry()
 const dye=['#88792b','#805729','#ceb251','#bcc468','#4a6d36','#346336','#82a044'].map(color)
 const p=[],natural=[],root=[],tint=[]
 // 弯曲的三片共脊叶面，顶点共享中脉。
 shape.setAttribute('position',new T.Float32BufferAttribute([0,0,-1,-.174,.071,-.18,.16,.101,-.21,-.112,.163,.53,.113,.137,.546,.116,.257,1,.041,.232,0],3))
 shape.setIndex([0,1,6,0,6,2,1,3,6,2,6,4,3,4,6,3,5,4])
 for(let i=0;i<n;i++){
  let d=31+R()*(F.len-74),v=F.station(d)
  let x=(R()<.5?-1:1)*(v.width-.317)*R()**.51
  let a=F.station(d,x,.024+R()*.031)
  const c=dye[Math.floor(R()*dye.length)]
  p.push(a.x,a.y,a.z,a.heading)
  natural.push(d,x,R(),R()*TAU)
  root.push(a.bank,a.pitch,.08+.161*R()**1.76,R())
  tint.push(c.r,c.g,c.b)
 }
 for(let [name,data,w] of [['base',p,4],['petiole',natural,4],['tilt',root,4],['hue',tint,3]]){
  shape.setAttribute(name,new T.InstancedBufferAttribute(new Float32Array(data),w))
 }
 const runners=Array.from({length:6},()=>new T.Vector4(-88,0,0,0))
 shape.instanceCount=n
 const mat=new T.ShaderMaterial({
  side:T.DoubleSide,
  uniforms:{time:o.clock,cars:{value:runners}},
  vertexShader:`
   attribute vec4 base,petiole,tilt;
   attribute vec3 hue;
   varying vec3 ink;varying vec2 shape;
   uniform vec4 cars[6];
   uniform float time;
   void main(){
    float s=petiole.x,x=petiole.y,t=petiole.z,q=petiole.w;
    float y=0.,z=0.,dx=0.,flip=0.;
    for(int k=0;k<6;k++){
     float gap=cars[k].x-s;
     if(gap< -2.9||gap>41.3||cars[k].z<9.)continue;
     float speed=cars[k].z;
     float age=(gap+2.9)/(.619*speed+5.2);
     if(age>1.)continue;
     float dist=x-cars[k].y+cars[k].w*min(age,.16);
     float power=(1.-smoothstep(1.12,4.68,abs(dist)))*smoothstep(9.,48.,speed);
     float angle=sin(age*3.14159);
     float bias=sign(dist)*1.338+.067*cars[k].w;
     power*=angle*angle;
     if(power>flip){
      flip=power;
      y=power*(.147+.728*tilt.w);
      dx=bias*power*(.377+.761*t);
      z=power*(.837+1.611*t);
     }
    }
    float yaw=q+flip*(3.241+5.678*t);
    float pitch=flip*4.874;
    vec3 a=position*tilt.z;
    vec2 g=mat2(cos(pitch),-sin(pitch),sin(pitch),cos(pitch))*a.xy;
    vec2 v=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw))*vec2(g.x,a.z);
    vec2 b=v+vec2(dx,z);
    float sy=tilt.x*b.x+tilt.y*b.y+.017;
    float f=sin(base.w),r=cos(base.w);
    vec2 side=vec2(r,f)*b.x+vec2(f,-r)*b.y;
    vec3 world=base.xyz+vec3(side.x,sy+g.y+y,side.y);
    vec4 p=modelViewMatrix*vec4(world,1.);
    gl_Position=projectionMatrix*p;
    shape=position.xz;
    ink=hue*(.539+.267*t+1.471*position.y+.277*flip);
    ink=mix(ink,vec3(.596,.617,.498),smoothstep(25.,108.,-p.z));
   }`,
  fragmentShader:`
   varying vec3 ink;varying vec2 shape;
   void main(){
    float rib=1.-smoothstep(.004,.041,abs(shape.x-.052*(shape.y+.539)));
    float stripe=.5+.5*cos(29.716*shape.y-12.216*abs(shape.x));
    float pen=1.-smoothstep(.017,.12,fwidth(shape.x));
    gl_FragColor=vec4(ink*(.837+.174*shape.y+.218*rib*pen+.237*stripe*pen),1.);
    #include <colorspace_fragment>
   }`
 })
 const obj=mesh(o.scene,shape,mat)
 obj.frustumCulled=false;obj.visible=false
 return (r,eye,prefs)=>{
  const s=mod(r.me.s,r.map.L)
  obj.visible=s>F.f.s-151&&s<F.f.e+76&&(prefs?.fx??r.p.fx)
  if(!obj.visible)return
  shape.instanceCount=prefs?.quality===0?611:n
  for(let i=0;i<6;i++){
   const a=r.actors[i]
   if(!a||a.air||a.route!==8||a.done||a.scatter){runners[i].x=-88;continue}
   runners[i].set((mod(a.s,r.map.L)-F.f.s)*F.f.scale,a.x,a.v,a.vx)
  }
 }
}
