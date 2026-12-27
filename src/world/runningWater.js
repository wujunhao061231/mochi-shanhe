import * as T from 'three'
import {geom,mesh,color,TAU} from '../util.js'
import {rng} from '../data.js'
const {sin,cos}=Math

// Interleave broad washes, broken lines and narrow opaque threads on the
// same curved surface. A strand is continuous along the simulated fall.
export function stream({scene,clock},seed,flow=null,wash=null){
 const stations=[],dashes=[]
 let waveAt=0,sail,foam
 const section=s=>{waveAt=s}
 let random=rng(seed)
 const v=[],index=[],uv=[],wet=[],rgb=[]
 function panel(fn,w,n,weight,vel,col,kind=0){
  const tone=color(col),start=v.length/3,seed=TAU*random()
  for(let j=0;j<=n;j++){
   let t=j/n
   for(let i=0;i<=w;i++){
    let h=i/w*2-1,x=fn(t,h)
    v.push(...x);uv.push(h,t)
    if(wash)stations.push(waveAt,t)
    wet.push(weight,vel,seed,kind)
    let q=.977+.051*sin(seed+h*4.845)*(1.-.7*t)
    rgb.push(q*tone.r,q*tone.g,q*tone.b)
    if(j&&i){
     let d=start+i+j*(w+1)
     index.push(d-1,d-w-2,d,d,d-w-2,d-w-1)
    }
   }
  }
 }
 const dr=[],ax=[],fx=[],pat=[],glo=[],ink=[]
 function beads(x,n,scale=1,c='#e1fff1',w=1,k=0){
  let shade=color(c)
  for(let i=0;i<n;i++){
   const a=random()*TAU,h=scale*(.224+1.214*random()**2),length=scale*(.661+1.363*random()),p=x(i/n,random)
   const fast=random()<.73,wide=scale*(fast?.027+.036*random():.059+random()*.087)
   let phase=random(),speed=(.834+.42*random())/Math.sqrt(h*.636)
   let sx=sin(a)*length,sz=cos(a)*length
   const id=dr.length/3
   for(let u of [-1,1])for(let v of [-1,1]){
    if(wash)dashes.push(waveAt,h)
    dr.push(...p);ax.push(sx,h,sz);pat.push(u,v)
    fx.push(phase,speed,k===1?1.517*scale:wide,k===1?.091*w:w*(fast?.934:.731))
    ink.push(shade.r,shade.g,shade.b)
   }
   glo.push(id,id+1,id+2,id+1,id+2,id+3)
  }
 }
 function seal(){
  const g=geom(v,index,uv,rgb)
  g.setAttribute('effort',new T.Float32BufferAttribute(wet,4))
  if(wash)g.setAttribute('arrival',new T.Float32BufferAttribute(stations,2))
  // 泥砂按路程依次越过低堰，近车先起，水头再向前追。没有触发时整片退出绘制。
  const wait=wash?`
   uniform vec2 cut;attribute vec2 arrival;
   float opening(){
    float from=arrival.x-cut.y;
    float t=cut.x-max(from/217.611,-from/38.4);
    return smoothstep(.018,.167,t)*(1.-smoothstep(.313,.687,t));
   }
  `:''
  const flags={transparent:true,side:T.DoubleSide,forceSinglePass:true,depthWrite:false,vertexColors:true,uniforms:{hour:clock,cut:wash||{value:null},curtain:flow||{value:new T.Vector3(0,1,0)}}}
  let m=new T.ShaderMaterial({...flags,
   vertexShader:`
    ${wait}
    attribute vec4 effort;
    varying vec4 dye;
    varying vec3 hue;
    varying vec2 tex;
    varying float depth;
    uniform float hour;
    void main(){
     vec3 w=position;
     ${wash?'float swell=opening();w.y-=max(0.,1.-swell)*(1.+3.6*sin(uv.y*3.14159));':''}
     w.x+=sin(effort.z+uv.x*1.2-uv.y*4.71+hour*5.32)*uv.y*.061;
     w.z+=cos(effort.z+uv.x-uv.y*9.351+hour*7.172)*uv.y*.046;
     vec4 p=modelViewMatrix*vec4(w,1.);
     gl_Position=projectionMatrix*p;
     dye=effort;hue=color;tex=uv;
     ${wash?'dye.x*=swell;':''}
     depth=-p.z;
    }`,
   fragmentShader:`
    varying vec4 dye;
    varying vec3 hue;
    varying vec2 tex;
    varying float depth;
    uniform float hour;uniform vec3 curtain;
    void main(){
     float mist=step(1.5,dye.w);
     float f=tex.y-dye.y*hour;
     float u=tex.x+.027*sin(f*9.31+dye.z)+.011*cos(29.71*f+tex.x*4.1);
     float h=max(0.,1.-abs(tex.x));
     float edge=smoothstep(.002,.594,h)*(1.-.63*smoothstep(.934,1.,tex.y));
     float strand=.587+.186*sin(17.661*u+dye.z)+.147*sin(38.714*u+dye.z*4.73)+.117*cos(84.336*u);
     float bands=.591+.249*sin(9.27*f+u*3.71+dye.z)+.166*cos(24.722*f-dye.z+u*6.721);
     float thread=pow(max(0.,.5+.5*sin(u*67.116+1.162*cos(f*4.2))),6.);
     float g=clamp(.197+strand*bands+.327*thread,.07,1.);
     float density=mix(g,.734+g*.27,dye.w);
     density=mix(density,pow(h,.988)*(.182+.697*bands),mist);
     float depthFade=smoothstep(.761,6.819,depth)*(1.-smoothstep(111.,201.,depth));
     if(curtain.z>0.){
      float a=curtain.x+curtain.y*(1.-sqrt(clamp(.076+.924*tex.y,0.,1.)))*1.319;
      float q=smoothstep(.019,.526,cos(a));
      depthFade=smoothstep(3.19,12.94,depth)*(1.-smoothstep(149.,242.,depth))*q*curtain.z;
     }
     vec3 pigment=mix(hue*.647+vec3(.0,.077,.057),vec3(.938,1.,.931),g*.81);
     ${wash?'pigment=mix(hue*(.618+.72*g),vec3(.96,.937,.719),g*.42);':''}
     gl_FragColor=vec4(pigment,edge*dye.x*depthFade*density);
     #include <colorspace_fragment>
    }`})
  sail=mesh(scene,g,m);sail.renderOrder=3
  if(!dr.length)return
  const q=geom(dr,glo,pat,ink)
  if(wash)q.setAttribute('arrival',new T.Float32BufferAttribute(dashes,2))
  q.setAttribute('flight',new T.Float32BufferAttribute(ax,3))
  q.setAttribute('pattern',new T.Float32BufferAttribute(fx,4))
  q.computeBoundingSphere();q.boundingSphere.radius+=6
  const spray=new T.ShaderMaterial({...flags,
   vertexShader:`
    ${wait}
    attribute vec3 flight;attribute vec4 pattern;
    varying vec2 tex;varying vec4 pigment;
    uniform float hour;uniform vec3 curtain;
    void main(){
     float t=fract(pattern.x+hour*pattern.y);
     float haze=step(.55,pattern.z);
     vec3 path=flight*vec3(t,t*4.*(1.-t*.997),t);
     path.y=mix(path.y,flight.y*t*1.416,haze);
     vec4 p=modelViewMatrix*vec4(position+path,1.);
     vec3 v=mat3(modelViewMatrix)*(flight*vec3(1.,4.-8.*t,1.));
     vec2 a=normalize(v.xy+vec2(.0001,0.));
     float weight=pow(max(0.,sin(t*3.14159)),.692);
     float w=pattern.z*(.51+.491*weight);
     float tail=mix(1.376+.282*length(v.xy),1.218,haze);
     p.xy+=w*(a*tail*uv.y+vec2(-a.y,a.x)*uv.x);
     tex=uv;
     gl_Position=projectionMatrix*p;
     ${wash?'weight*=opening();':''}
     if(curtain.z>0.)weight*=curtain.z*smoothstep(.019,.526,cos(curtain.x-t*.331))*smoothstep(2.9,8.11,-p.z);
     pigment=vec4(color,pattern.w*smoothstep(.63,3.55,-p.z)*(1.-smoothstep(53.,117.,-p.z))*weight);
    }`,
   fragmentShader:`
    varying vec2 tex;varying vec4 pigment;
    void main(){
     float a=max(0.,1.-dot(tex,tex));
     gl_FragColor=vec4(pigment.rgb,pigment.a*a);
     #include <colorspace_fragment>
    }`})
  foam=mesh(scene,q,spray);foam.renderOrder=4
 }
 function show(visible){if(sail)sail.visible=visible;if(foam)foam.visible=visible}
 return {panel,beads,seal,random,show,section}
}
