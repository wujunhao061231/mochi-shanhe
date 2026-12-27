import * as T from 'three'
import {smooth} from '../data.js'
import {TAU} from '../util.js'

const {cos,sin,sqrt,max}=Math
// Weirs share one stream bed. Each curtain has a local length coordinate,
// a time of flight, a surface normal for the lip and a valve number.
// Positions are world space so that intersecting basins can hide the tail.
export function fallingGlass(o){
 const vertices=[],bands=[],stroke=[],cols=[],index=[]
 function panel(key,mode,width,flight,map,n,m,seed=0){
  const base=vertices.length/3
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   let u=i/n,v=j/m
   let [pt,dx,dz,amp=1]=map(u,v)
   vertices.push(pt.x,pt.y,pt.z)
   bands.push(mode,key,flight,width)
   stroke.push(u,v,dx,dz)
   cols.push(seed,amp)
   if(i&&j){
    let a=base+j*(n+1)+i
    index.push(a,a-1,a-n-1,a-1,a-n-2,a-n-1)
   }
  }
 }
 function basin(key,pt,r,fall,phase,stream=1){
  const n=Math.ceil(7.356*r),flight=sqrt(fall/4.904)
  function at(a,y,h){
   return [{x:pt.x+h*cos(a),z:pt.z+h*sin(a),y:pt.y+y},cos(a),sin(a),stream]
  }
  // The resting water fills the bowl right up to the coping.
  panel(key,1,r*TAU,0,(u,v)=>at(u*TAU,.017-.036*v**3,max(.001,v*(r+.03))),n,4,phase)
  panel(key,0,r*TAU,flight,(u,v)=>{
   let lip=(.73+.231*sin(u*TAU*7+phase)+.09*sin(u*TAU*19-phase))
   let lean=r+v*flight*lip*stream
   return at(TAU*u,-fall*v*v,lean+.017)
  },n,6,phase)
  const reach=flight*.724*stream
  panel(key,2,r*TAU,flight,(u,v)=>at(u*TAU,-fall+.05+.089*(1-v),r+.37*reach+v*(1.321*reach+1.081)),n,3,phase)
 }
 function jet(key,p,stride,dir,spread,height,width,length,n=9){
  const flight=sqrt(height/4.904)
  panel(key,3,width,flight,(u,v)=>{
   let x=length*v+spread*(.17+v)*sin(21.428*u),z=(u-.5)*width*(1+.817*v)
   return [{x:p.x+stride*x+dir*z,y:p.y-height*v*v,z:p.z+stride*z-dir*x},stride,-dir,1]
  },n,12,p.x*.043)
 }
 const mark={value:new T.Vector3(0,0,0)},pairs={value:new T.Vector3(0,0,0)},clock={value:0}
 let cloth
 function build(){
  const g=new T.BufferGeometry()
  g.setIndex(index)
  for(let [k,a,n] of [['position',vertices,3],['bands',bands,4],['stroke',stroke,4],['tone',cols,2]]){
   g.setAttribute(k,new T.Float32BufferAttribute(a,n))
  }
  const m=new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true})
  m.onBeforeCompile=sh=>{
   Object.assign(sh.uniforms,{gateLift:mark,confluence:pairs,damTime:clock})
   let head='uniform vec3 gateLift,confluence;uniform float damTime;varying vec4 bank,len;varying vec2 rough;\n'
   sh.vertexShader=head+'attribute vec4 bands,stroke;attribute vec2 tone;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    bank=bands;len=stroke;rough=tone;
    float t=damTime;
    int n=int(.5+bands.y);
    float u=stroke.x,v=stroke.y;
    float amp=gateLift[n];
    float l=u*bands.w,swirl=sin(5.3*l-3.23*t+tone.x)*.38+sin(8.17*l+1.26*t)*.23+sin(l*1.02-1.885*t);
    if(bands.x<.5||bands.x>2.5){
     float swell=amp*1.3+.074*swirl+.024*sin(t*6.73+51.4*v);
     float plume=(bands.x>2.5?.26:.88)*tone.y;
     transformed.xz+=stroke.zw*swell*v*bands.z*plume;
    }else if(bands.x>1.5){
     transformed.xz+=stroke.zw*amp*(.387+.518*v);
     transformed.y+=.071*swirl*(1.-v);
    }else{
     transformed.y+=.018*swirl*v*(1.-v);
    }`)
   sh.fragmentShader=head+sh.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float u=len.x,v=len.y;
    float t=damTime;
    float x=u*bank.w;
    float seed=rough.x;
    float lift=gateLift[int(.5+bank.y)];
    float gold=confluence[int(.5+bank.y)];
    vec3 gushing=vec3(.79,.917,.895);
    vec3 metal=mix(vec3(.417,.883,.79),vec3(.987,.709,.293),gold);
    float sec=v*bank.z;
    float force=sin(2.148*x+.13*t+seed+1.327*sin(x-.681*t))+.277*sin(5.52*x+.49*t+seed)+.173*sin(8.16*x+1.94*t);
    float fibre=sin(26.14*x+.31*force+.74*sin(13.45*x-3.16*t+2.84*v));
    float chip=sin(57.619*x+fibre)*sin(86.87*v-14.03*t+1.84*x);
    float fade=1.-smoothstep(.063,.419,fwidth(x));
    float caustic=(.56*fibre+.48*chip)*fade;
    float scale=.43+.119*force+.061*caustic;
    float sparkle=sin(7.16*x+13.*v+1.14*fibre-2.498*t);
    if(bank.x<.5||bank.x>2.5){
     float fall=sin((sec-t)*21.722+3.87*force+.872*caustic);
     float flow=sin((sec-t)*8.167-5.71*x)+.884*fall;
     float rim=.71*(1.-smoothstep(.03,.23,v))+.74*smoothstep(.853,1.,v);
     float wet=.617+.184*force+.127*flow+.297*caustic;
     vec3 bed=vec3(.105,.347,.313);
     vec3 col=mix(bed,gushing,clamp(.20+.59*wet+.118*flow+.427*rim,0.,1.));
     col+=.119*max(0.,fibre)*fade+.136*max(0.,flow)*wet;
     float veil=.79+.202*lift-.271*v;
     if(bank.x>2.5)veil*=1.-smoothstep(.214,.543,abs(u-.5));
     diffuseColor=vec4(mix(col,metal,.33*lift)+.119*lift,veil*clamp(wet+rim+.194*lift,.171,1.));
    }else if(bank.x>1.5){
     float rag=sin(12.731*x+v*2.41-1.93*t)+.83*chip;
     float turbulence=.727+.274*caustic+.474*force+.117*rag+.117*sparkle;
     float wet=1.-smoothstep(.061,.86,v+.19*turbulence-.17*lift);
     diffuseColor=vec4(mix(gushing,metal,.46*lift)*(.97+.19*rag),wet*clamp(.742*turbulence+.473,.0,1.));
    }else{
     float edge=1.-smoothstep(.007,.117,abs(1.-v+.024*force));
     float ring=sin(49.*v+.42*force-2.69*t+seed);
     vec3 col=mix(vec3(.061,.241,.228),vec3(.17,.499,.428),scale+.1*ring)+.046*sparkle;
     diffuseColor=vec4(mix(col,gushing,edge*.613)+metal*lift*(.262+.134*ring),.843);
    }`)
  }
  cloth=new T.Mesh(g,m)
  cloth.renderOrder=2
  o.scene.add(cloth)
 }
 function update(r,on){
  cloth.visible=on
  if(!on)return
  clock.value=r.t
  for(let z of r.weirs||[]){
   let t=r.t-z.up
   let power=smooth(t,0,.359)*(1-smooth(t,.519,2.493))
   mark.value.setComponent(z.i,power)
   pairs.value.setComponent(z.i,1.-smooth(r.t-z.twin,.539,1.87))
  }
 }
 return {jet,basin,build,update}
}
