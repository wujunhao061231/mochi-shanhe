import * as T from 'three'
import {washField} from './washField.js'

// 每笔只送入世界位置、半宽向量、纵向笔触、颜料和透明度。
// 干湿纹理以笔尖坐标采样，转弯时不断笔。所有笔划共用一次绘制。
export function brushStream(scene,capacity=672,order=8){
 const geo=new T.BufferGeometry(),view=(n,key)=>{
  const a=new T.BufferAttribute(new Float32Array(capacity*2*n),n).setUsage(T.DynamicDrawUsage)
  geo.setAttribute(key,a)
  return a
 }
 const xy=view(3,'position'),tone=view(4,'dye'),nib=view(3,'nib')
 const tri=new T.BufferAttribute(new Uint16Array(capacity*6),1).setUsage(T.DynamicDrawUsage)
 geo.setIndex(tri)
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  uniforms:{stone:{value:washField()}},
  vertexShader:`attribute vec4 dye;attribute vec3 nib;
   varying vec4 ink;varying vec3 fibre;
   void main(){
    vec4 eye=modelViewMatrix*vec4(position,1.);
    ink=vec4(dye.rgb,dye.a*smoothstep(.86,2.63,-eye.z));fibre=nib;
    gl_Position=projectionMatrix*eye;
   }`,
  fragmentShader:`uniform sampler2D stone;
   varying vec4 ink;varying vec3 fibre;
   void main(){
    vec2 p=fibre.xy;
    vec4 n=texture2D(stone,p*vec2(.63,.176)+fibre.z);
    vec4 cut=texture2D(stone,vec2(.77*p.x,.443*p.y+.06*n.r)+fibre.z*.811);
    float d=p.y+.194*(n.r-.5)+.12*(cut.g-.5);
    float edge=abs(d)+.392*(.46-n.b)-.181*(cut.a-.5);
    float body=1.-smoothstep(.47,1.04,edge);
    float line=1.-smoothstep(.033,.158,abs(d-.27));
    float gold=1.-smoothstep(.018,.082,abs(d+.643));
    float blank=smoothstep(.04,.43,n.b+.31*(.7-abs(d))+.15*cut.g);
    float a=max((.591+.536*cut.g)*body*blank,line*.887+gold*.746);
    if(a*ink.a<.011)discard;
    vec3 col=ink.rgb*(.46+n.r*.52+n.b*.319+line*.47);
    col=mix(col,vec3(1.,.989,.855),clamp(line*.676+gold*.749+.128*(cut.a-.34),0.,.891));
    gl_FragColor=vec4(col,min(1.,ink.w*a));
    #include <colorspace_fragment>
   }`
 })
 const mesh=new T.Mesh(geo,mat)
 mesh.name='飞白·墨锋';mesh.renderOrder=order;mesh.frustumCulled=mesh.visible=false
 scene.add(mesh)
 let n=0,m=0,join=false,salt=0
 function lift(seed=0){join=false;salt=seed}
 function tip(x,y,z,wx,wy,wz,u,c,a){
  if(n>=capacity*2)return
  const i=n
  xy.setXYZ(i,x-wx,y-wy,z-wz)
  xy.setXYZ(i+1,x+wx,y+wy,z+wz)
  tone.setXYZW(i,c.r,c.g,c.b,a)
  tone.setXYZW(i+1,c.r,c.g,c.b,a)
  nib.setXYZ(i,u,-1,salt)
  nib.setXYZ(i+1,u,1,salt)
  if(join){
   tri.array[m++]=i-2;tri.array[m++]=i-1;tri.array[m++]=i
   tri.array[m++]=i;tri.array[m++]=i-1;tri.array[m++]=i+1
  }
  n+=2;join=true
 }
 function finish(){
  mesh.visible=m>0
  if(m){
   for(const attr of [tri,xy,tone,nib]){
    attr.clearUpdateRanges()
    attr.addUpdateRange(0,attr===tri?m:attr.itemSize*n)
    attr.needsUpdate=true
   }
   geo.setDrawRange(0,m)
  }
  n=m=0;join=false
 }
 return {lift,tip,finish}
}
