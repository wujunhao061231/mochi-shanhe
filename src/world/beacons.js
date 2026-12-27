import * as T from 'three'
import {TAU,V,geom} from '../util.js'
import {flares} from '../nightRelay.js'
import {rng,smooth,mod} from '../data.js'

// The flame is volumetric. Several tapering sections bow in the same wind,
// with a common travelling ignition front based on progress around the lap.
export function beacons(scene,t,fires,clock){
 if(!fires?.length)return
 const dune=t.id===2
 let cue={value:0}
 const signal={value:new T.Vector4()}
 let uniforms={clock,cue,signal,len:{value:t.L}}
 let R=rng(43282)
 let origin=`
 uniform float clock,cue,len;
 uniform vec4 signal;
 attribute float mile;
 varying float clarity;
 varying vec3 soot;
 float kindle(float d){
  ${dune?'':flares.map((s,i)=>'if(abs(d-'+s+'.)<.071)return signal['+i+'];').join('\n  ')}
  float gap=mod(d-cue+.5*len,len)-.5*len;
  return ${dune?'.462+.538*smoothstep(-211.,-134.,-gap)':'.217+.783*smoothstep(-162.,-102.,-gap)'};
 }
 vec3 stream(float y,float t,float phi){
  float f=y*.691-3.751*t+phi;
  return vec3(${dune?'.029':'.316'}*y+.608*sin(f)+.184*sin(1.817*f+.716),0.,-.107*y+.334*cos(f*.726));
 }
 `
 function add(vs,ix,detail,vert,frag,additive=false){
  const g=geom(vs,ix)
  g.setAttribute('plume',new T.Float32BufferAttribute(detail,4))
  g.setAttribute('mile',new T.InstancedBufferAttribute(new Float32Array(fires.map(v=>v.s)),1))
  const material=new T.ShaderMaterial({
   uniforms,side:T.DoubleSide,depthWrite:false,transparent:true,
   blending:additive?T.AdditiveBlending:T.NormalBlending,
   vertexShader:origin+`
    attribute vec4 plume;
    void main(){
     vec3 centre=instanceMatrix[3].xyz;
     float d=distance(centre,cameraPosition);
     clarity=1.-smoothstep(86.,293.,d);
     if(d>296.){gl_Position=vec4(0.,0.,3.,1.);return;}
     float amount=kindle(mile);
     float seed=dot(centre.xz,vec2(.283,.709));
     float sz=length(instanceMatrix[0].xyz);
     float f=clock*(1.66+.13*sin(seed))+seed;
     `+vert+`
    }
   `,
   fragmentShader:`
    varying float clarity;
    varying vec3 soot;
    void main(){
      `+frag+`
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
   `
  })
  material.forceSinglePass=true
  const set=new T.InstancedMesh(g,material,fires.length)
  set.frustumCulled=false
  fires.forEach((q,i)=>set.setMatrixAt(i,new T.Matrix4().makeScale(q.scale,q.scale,q.scale).setPosition(q.x,q.y,q.z)))
  set.renderOrder=additive?6:5;scene.add(set)
 }
 {
  let vertices=[],ix=[],detail=[]
  for(let i=0;i<9;i++){
   let a=TAU*i/9,rad=i===0?0:1.639*(.961+.153*R())
   let w=i===0?2.28:.783+.556*R(),h=i===0?8.211:3.935+R()*3.88
   let n=6,m=9,phi=TAU*R()
   for(let j=0;j<=m;j++){
    let t=j/m
    for(let k=0;k<=n;k++){
     let b=TAU*k/n
     let width=w*(1.09-.963*t**1.3)*(.878+.129*Math.sin(i+t*8+b*2))
     vertices.push(Math.cos(a)*rad+Math.cos(b)*width,t*h-.386,Math.sin(a)*rad+Math.sin(b)*width)
     detail.push(t,phi,i===0?.94:.294,k/n)
     if(k<n&&j<m){
      let s=vertices.length/3-1
      ix.push(s,s+1,s+n+1,s+1,s+n+1,s+n+2)
     }
    }
   }
  }
  add(vertices,ix,detail,`
    float h=plume.x,p=plume.y;
    float f2=sin(f*4.116+p-6.178*h)+.386*sin(f*6.237-h*7.93+p*2.18);
    vec3 pos=position;
    pos.y*=amount*(1.071+h*.211*f2);
    pos.xz*=1.14-.26*h+.129*sin(f*2.43+p-9.*h);
    pos+=stream(pos.y,f*.881,p*.471)*smoothstep(0.,.46,h);
    pos.xz+=vec2(.771*cos(f*1.32),.264*sin(f*1.87))*h*h;
    float hot=sin(6.283*plume.w+p-f-3.*h);
    soot=vec3(h+.056*f2+.098*hot-.113*plume.z,plume.z,amount);
    gl_Position=projectionMatrix*viewMatrix*vec4(centre+pos*sz,1.);
   `,`
    float h=clamp(soot.x,0.,1.);
    vec3 flame=mix(vec3(2.,.896,.152),vec3(1.194,.159,.009),smoothstep(.136,.751,h));
    flame=mix(flame,vec3(.55,.024,.001),smoothstep(.822,1.,h));
    float edge=(.992-.419*h)*(1.-smoothstep(.733,1.,h));
    gl_FragColor=vec4(flame,clarity*edge*(.706+.241*soot.y)*(.716+.284*soot.z));
   `)
 }
 for(let layer of [0,1]){
  let vertices=[],ix=[],detail=[]
  let count=layer?52:11
  for(let j=0;j<count;j++){
   let k=vertices.length/3,a=R()*TAU,r=R()*1.962,t=R(),s=R()
   for(let u of [-1,1])for(let v of [-1,1]){
    vertices.push(Math.cos(a)*r,Math.sin(a)*r,a)
    detail.push(u,v,t,s)
   }
   ix.push(k,k+1,k+2,k+2,k+1,k+3)
  }
  let input=`
    float w=plume.w,phi=position.z;
    float life=fract(plume.z+clock*(${dune&&!layer?'.118+.036*w':'.247+.182*w'})${layer?'*1.83':''}+.11*seed);
    float y=(${layer?'2.1':'4.839'}+life*(${layer?'14.2':dune?'45.567':'25.54'}+5.21*w))*(amount*.874+.126);
    vec3 pos=vec3(position.x,y,position.y)+stream(y,f*.256,phi*.672);
    pos.x+=life*(1.24*sin(5.2*life+phi)+1.34*w+life*${dune?'1.34':'6.4'});
    pos.z+=life*(1.627*cos(4.87*life+phi)+2.848*w);
    vec4 mv=viewMatrix*vec4(centre+sz*pos,1.);
    ${layer?`
      vec2 u=plume.xy*vec2(.047+.071*w,.136+.146*w)*(.543+amount*.457);
      mv.xy+=sz*vec2(u.x+.349*u.y,u.y);
      clarity*=smoothstep(.0,.067,life)*(1.-life)*amount;
    `:`
      mv.xy+=sz*plume.xy*(2.431+life*5.25)*(.867+w*.315);
      clarity*=smoothstep(.0,.187,life)*(1.-smoothstep(.42,1.,life))*.292*amount;
    `}
    soot=vec3(plume.xy,phi+life*2.617);
    gl_Position=projectionMatrix*mv;
  `
  let effect=layer?`
    gl_FragColor=vec4(1.962,.488,.066,clarity*(1.-smoothstep(.274,1.16,length(soot.xy))));
  `:`
    vec2 p=soot.xy;
    float m=soot.z;
    float w=sin(p.x*4.871+p.y*3.11+m)+.5*cos(11.45*p.y-4.191*p.x+m);
    float card=1.-smoothstep(.153,.924,length(p)+.126*w);
    gl_FragColor=vec4(vec3(${dune?'.164,.091,.052':'.063,.071,.108'})*(.93+.215*w),clarity*card);
  `
  add(vertices,ix,detail,input,effect,layer===1)
 }
 {
  const vs=[],ix=[],detail=[]
  for(let u of [-1,1])for(let v of [-1,1]){
   vs.push(0,0,0)
   detail.push(u,v,0,0)
  }
  add(vs,[0,1,2,2,1,3],detail,`
    vec4 mv=viewMatrix*vec4(centre+vec3(1.,sz*3.1*amount,0.),1.);
    mv.xy+=sz*plume.xy*13.1*sqrt(amount);
    mv.z+=sz*2.842;
    soot=vec3(plume.xy,amount);
    clarity*=amount*(.482+.121*sin(f*7.321)+.089*sin(f*5.127));
    gl_Position=projectionMatrix*mv;
   `,`
    float r=length(soot.xy);
    float fade=pow(1.-smoothstep(.053,1.,r),3.);
    gl_FragColor=vec4(1.,.223,.024,fade*clarity);
   `,true)
 }
 return (s,r)=>{
  cue.value=s
  if(!dune&&r){
   let here=mod(r.me.s,t.L),lap=Math.floor(r.me.s/t.L),marks=r.relay?.pulses[lap]
   signal.value.x=1+.264*Math.sin(4.39*r.t)*smooth(here,3130,3170)*(1-smooth(here,3220,3260))
   for(let i=1;i<=3;i++){
    let age=r.t-(marks?.[i]?.light??-100)
    signal.value.setComponent(i,age>=0&&age<5.37?.126+(1.258+.471*Math.exp(-age*5))*(1-smooth(age,2.7,5.37)):.142)
   }
  }
 }
}
