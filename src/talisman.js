import * as T from 'three'
import {rng,mix} from './data.js'
import {PI,TAU,canvas,texture,basic,geom,color} from './util.js'
import {flyingCircle} from './inscriptions.js'

// Flattened ink beads, with a sloping tip. Mineral pigments bleed into
// the carbon ink in the core. A narrow line is reserved for unpainted silk.
export function jadeDrop(){
 const v=[],ix=[],uv=[],sides=18
 const profile=[[.001,-.477,0],[.142,-.441,.014],[.258,-.372,.013],[.341,-.269,.006],[.361,-.159,-.006],[.348,-.062,-.015],[.299,.022,-.013],[.223,.128,.019],[.153,.221,.076],[.103,.313,.122],[.056,.403,.142],[.024,.531,.118],[.001,.612,.067]]
 for(let j=0;j<profile.length;j++){
  const [r,y,x]=profile[j]
  for(let i=0;i<=sides;i++){
   let a=i/sides*TAU
   const X=x+r*Math.cos(a),Z=r*.568*Math.sin(a)
   let k=v.length/3
   v.push(X,y,Z)
   uv.push(X+.5,y+.5)
   if(j<profile.length-1&&i<sides)ix.push(k,k+sides+1,k+1,k+1,k+sides+1,k+sides+2)
  }
 }
 const body=geom(v,ix,uv)
 const material=new T.ShaderMaterial({
  uniforms:{cycle:{value:0}},side:T.DoubleSide,
  vertexShader:`
   uniform float cycle;
   varying vec3 N,P;
   void main(){
    P=position;
    float t=cycle*2.33+modelMatrix[3].z;
    P.x+=.079*sin(t-P.y*1.91)*smoothstep(.01,.61,P.y);
    P.y+=.052*sin(t-.214)*smoothstep(.06,.63,P.y);
    N=normalize(normalMatrix*normal);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
   }`,
  fragmentShader:`
   uniform float cycle;
   varying vec3 N,P;
   float grain(vec2 p){return fract(sin(dot(floor(p),vec2(41.623,77.327)))*4375.31);}
   void main(){
    vec2 q=P.xy+vec2(.013,.158);
    float r=length(q);
    float a=atan(q.y,q.x);
    float u=r+.043*sin(a*2.-cycle*.94)+.022*sin(3.87*a+r*25.);
    float spread=(.6*u+.051*sin(q.y*18.+cycle)+.029*sin(31.*q.x));
    float fibre=grain(q*vec2(181.,119.));
    vec3 c=mix(vec3(.004,.016,.023),vec3(.004,.127,.163),smoothstep(.011,.194,spread));
    c=mix(c,vec3(.047,.559,.423),smoothstep(.128,.239,spread));
    float line=smoothstep(.242,.351,u)*(.412+.439*abs(cos(a+1.1)));
    c=mix(c,vec3(.296,1.,.821),line);
    c+=vec3(.393,.558,.422)*(1.-smoothstep(.012,.028,abs(u-.246)))*smoothstep(.013,.32,q.x+.166);
    c+=vec3(.426,.873,.717)*pow(1.-abs(normalize(N).z),1.21);
    c+=vec3(1.,.781,.325)*(1.-smoothstep(.022,.048,length(q-vec2(-.123,.092))));
    c*=.886+.226*fibre;
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 })
 return {body,material}
}

export function jadeHoop(gold=false){
 const g=canvas(512)
 let tones=gold?['#671e13','#9f341b','#fca135','#fff5b1']:['#012129','#004857','#74dba8','#fff6ba']
 for(let [i,r,w,open,a] of [[0,172,.24,.263,.13],[1,162,.181,.389,2.913],[2,179,.208,.617,.25],[3,187,.063,.884,.691],[2,168,.096,.673,3.752]]){
  g.save()
  g.translate(256,256);g.rotate(a)
  flyingCircle(g,0,0,r,w,tones[i],49+Math.floor(142*a),open)
  g.restore()
 }
 let streak=(d,tone)=>{g.fillStyle=tones[tone];g.fill(new Path2D(d))}
 streak('M194 443 C91 450 43 401 13 350 Q114 458 244 412 Q288 395 332 335 Q305 408 194 443',0)
 streak('M194 428 C124 449 57 413 24 376 Q104 442 205 402 Q266 383 302 354 Q269 398 194 428',2)
 streak('M117 425 Q189 434 282 381 Q219 440 117 425',3)
 return {geometry:new T.PlaneGeometry(1.911,1.911),material:basic('#fff',{map:texture(g.canvas),side:T.DoubleSide,alphaTest:.226,alphaToCoverage:true})}
}
export function inkPuddle(gold){
 const g=canvas(320),R=rng(38277),col=gold?'#ebaa42':'#6cebc3'
 const gr=g.createRadialGradient(160,160,0,160,160,151)
 gr.addColorStop(0,gold?'#7e3108be':'#061f2acf');gr.addColorStop(.51,gold?'#b06c219a':'#004438b4');gr.addColorStop(1,'#07262300')
 g.fillStyle=gr;g.fillRect(0,0,320,320)
 flyingCircle(g,160,160,92,.216,col,891,.423)
 flyingCircle(g,160,160,114,.087,'#ffd98b',832,.549)
 return basic('#fff',{map:texture(g.canvas),transparent:true,opacity:.691,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-3})
}
