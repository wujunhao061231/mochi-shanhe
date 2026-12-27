import * as T from 'three'
import {texture,canvas,mesh,basic,geom,color} from '../util.js'
import {clamp,mix,smooth} from '../data.js'

// Project the real deck to the sea surface. The ramp is curved enough
// that a plane clipped by a box would cut off the outside lane.
export function harbourWater(ground,t,scene,P,clock){
 const texSize=1536,side=2520
 const midX=(t.bounds.x0+t.bounds.x1)*.5,midZ=(t.bounds.z0+t.bounds.z1)*.5
 const g=canvas(texSize),scale=texSize/side
 g.translate(texSize/2,texSize/2);g.scale(scale,scale);g.translate(-midX,-midZ)
 const mouths=[[3022,3498],[5442,5977]]
 for(let i=0;i<2;i++){
  const [a,b]=mouths[i]
  g.beginPath();g.lineJoin='round';g.lineCap='round'
  for(let s=a;s<=b;s+=2){
   let p=t.sample(s)
   g.lineTo(p.x,p.z)
  }
  g.strokeStyle='#ffffff'
  for(let j=0;j<3;j++){
   g.lineWidth=82-j*19
   g.globalAlpha=[.27,.62,1][j]
   g.stroke()
  }
 }
 const mask=texture(g.canvas,false,1)
 mask.flipY=false
 const depth=ground.material
 depth.side=T.DoubleSide;depth.fog=false;depth.alphaMap=mask
 depth.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 seaPoint;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n seaPoint=(modelMatrix*vec4(position,1.)).xyz;')
  sh.fragmentShader='varying vec3 seaPoint;\n'+sh.fragmentShader.replace('#include <alphamap_fragment>',`
    vec2 offset=(seaPoint.xz-vec2(${midX},${midZ}))/${side}.+.5;
    float mask=texture2D(alphaMap,offset).a;
    if(mask>.14)discard;
  `)
 }
 depth.customProgramCacheKey=()=>'sea-aperture'
 const film=new T.ShaderMaterial({
  transparent:true,side:T.DoubleSide,depthWrite:false,forceSinglePass:true,
  uniforms:{foam:{value:mask},time:clock,water:{value:color(P.water)},haze:{value:color(P.fog)}},
  vertexShader:`
   varying vec3 point;
   void main(){
    point=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
   }`,
  fragmentShader:`
   uniform float time;
   uniform sampler2D foam;
   uniform vec3 haze,water;
   varying vec3 point;
   void main(){
    vec2 uv=(point.xz-vec2(${midX},${midZ}))/${side}.+.5;
    float weight=texture2D(foam,uv).a;
    if(weight<.014)discard;
    vec3 eye=point-cameraPosition;
    float l=length(eye);
    float sub=smoothstep(-1.,1.,-2.-cameraPosition.y);
    vec2 p=point.xz;
    float glint=sin(1.432*p.x+.36*p.y+.97*time+1.49*sin(p.y*1.178+.47*time));
    float wave=sin(p.y*2.89+time*1.87+1.2*glint+.333*cos(p.x*6.471-time));
    vec3 c=mix(water,haze,.286+.099*glint+.083*wave);
    c+=vec3(.31,.398,.291)*smoothstep(1.328,1.98,wave+glint);
    c=mix(c,vec3(.132,.522,.533),sub*.757);
    float amount=(1.-.796*weight)*(1.-exp(-l*.068));
    amount+=weight*smoothstep(46.,128.,l)*.559;
    gl_FragColor=vec4(c,clamp(amount,0.,1.)*(1.-sub));
    #include <colorspace_fragment>
   }`
 })
 const o=mesh(scene,new T.PlaneGeometry(side,side),film,midX,-1.984,midZ)
 o.rotation.x=-Math.PI*.5;o.renderOrder=1
}
