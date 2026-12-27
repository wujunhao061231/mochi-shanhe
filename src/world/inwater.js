import * as T from 'three'
import {mesh,V,color,PI} from '../util.js'

// A shallow second eye below the lake projects the actual boats, bridges,
// trees and banks onto the water. Render a low-frequency pigment image,
// then sample at the current world point, even between refreshed frames.
// 倒影在距镜头 139 米处完全淡出。沿地形网格取这个球的水平截面，
// 边界多留一个网格对角线。附近只有旱地时不必再从地下反画一次整座村子。
export function reflectsRiver(terrain,p,sea=-2){
 if(!terrain)return true
 const {X,Z,w,h,step,ys}=terrain
 const y=p.y-sea
 const r=(Math.sqrt(Math.max(0,140*140-y*y))/step)+1.51
 const x=(p.x-X)/step,z=(p.z-Z)/step
 if(x<r||x>w-1-r||z<r||z>h-1-r)return true
 const end=Math.floor(z+r)
 for(let i=Math.ceil(z-r);i<=end;i++){
  const d=Math.sqrt(Math.max(0,r*r-(i-z)*(i-z)))
  const tail=i*w+Math.floor(x+d)
  for(let j=i*w+Math.ceil(x-d);j<=tail;j++)if(ys[j]<sea+.051)return true
 }
 return false
}

const waterLayer=7
export function reflection(scene,t,P,ground,clock,models,bodies,shimmer){
 if(![0,1,2,3,4,6,8,10,11].includes(t.id))return null
 const oasis=t.id===2
 const frozen=bodies&&!oasis
 let sea=oasis?-.968:-2
 const eye=new T.PerspectiveCamera(78,1.966,.12,214)
 const paper=new T.WebGLRenderTarget(4,4,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true,generateMipmaps:false})
 let time=-1e6,quality=-1
 const aim=V(),horizon=new T.Matrix4(),back=new T.Color()
 const [cx,cz]=[(t.bounds.x0+t.bounds.x1)*.5,(t.bounds.z0+t.bounds.z1)*.5]
 const mask=t.id===8?ground.material.alphaMap:null
 // Only structural meshes are reflected. This keeps the reflected paint
 // independent of fireflies, lens effects, lane cues and translucent sky.
 for(let [name,k] of Object.entries(models)){
  if(!k.obj||/^(apron|fan|kelp|nose|stake|pillar|marker|post|pearl|bitt|dafo|floret|twine|tree_|bud|pin)/.test(name))continue
  // 波纹只分辨出大结构。檐下茶盏、须叶和药草不需要第二次提交。
  if(t.id===11&&(/_sprigs$/.test(name)||/^mj_(field|tuft|ripple|ware|sunOil|merchant|dripper|grove)/.test(name)))continue
  k.obj.layers.enable(waterLayer)
 }
 scene.traverse(o=>{
  if(o.userData.noReflection||!o.isMesh||o.isInstancedMesh||!o.geometry?.attributes?.color||o.material?.transparent)return
  if(!o.material?.vertexColors||o.material?.isShaderMaterial)return
  o.layers.enable(waterLayer)
 })
 const ink=new T.ShaderMaterial({
  side:T.DoubleSide,vertexColors:true,uniforms:{level:{value:sea}},
  vertexShader:`
   varying vec3 pos,hue;
   void main(){
    vec4 p=vec4(position,1.);
    #ifdef USE_INSTANCING
     p=instanceMatrix*p;
    #endif
    p=modelMatrix*p;
    pos=p.xyz;
    hue=color;
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
  fragmentShader:`
   varying vec3 pos,hue;
   uniform float level;
   void main(){
    if(pos.y<level+.03)discard;
    float d=length(pos-cameraPosition);
    vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
    float f=.776+.195*dot(n,vec3(.56,.426,.336));
    gl_FragColor=vec4(hue*f,1.-smoothstep(122.,204.,d));
   }`
 })
 const film=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  uniforms:{reflected:{value:paper.texture},surfaceClock:clock,toWater:{value:horizon},colour:{value:color(oasis?'#317a70':P.water)},mouth:{value:mask}},
  vertexShader:`
   varying vec3 point;
   void main(){
    point=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   varying vec3 point;
   uniform sampler2D reflected,mouth;
   uniform mat4 toWater;
   uniform float surfaceClock;
   uniform vec3 colour;
   void main(){
    float t=surfaceClock;
    vec4 p=toWater*vec4(point,1.);
    if(p.w<.01)discard;
    ${mask?`if(texture2D(mouth,(point.xz-vec2(${cx.toFixed(2)},${cz.toFixed(2)}))/2520.+.5).a>.117)discard;`:''}
    vec2 uv=p.xy/p.w*.5+.5;
    float edge=max(abs(uv.x-.5),abs(uv.y-.5));
    if(edge>.5)discard;
    vec2 r=point.xz;
    vec3 d=point-cameraPosition;
    float dist=length(d);
    float a=sin(dot(r,vec2(1.144,3.731))+1.31*t);
    float b=cos(dot(r,vec2(-3.169,1.47))+1.31*a+1.83*t);
    float c=sin(dot(r,vec2(.479,.534))+.891*t+1.17*b);
    vec2 offset=vec2(.0037*b+.0031*c,.0032*a+.0039*b+.0031*c);
    float width=${frozen?'.231':'.79+1.063*min(1.,dist*.043)'};
    vec4 ink=texture2D(reflected,uv+offset*width);
    ink=.72*ink+.28*texture2D(reflected,uv+offset*.47);
    float grazing=1.-clamp(-d.y/dist,0.,1.);
    float q=(1.-smoothstep(.421,.498,edge))*(1.-smoothstep(${oasis?'82.,176.':'48.,139.'},dist));
    float alpha=ink.a*(.32+.35*grazing)*q${frozen?'*.677':''};
    vec3 col=mix(ink.rgb/max(.53,ink.a),colour,.177+.041*c);
    float glint=smoothstep(1.334,1.917,a+c)*smoothstep(.61,.99,b);
    col+=vec3(.141,.142,.096)*glint;
    gl_FragColor=vec4(col,clamp(alpha,.0,.624));
    #include <colorspace_fragment>
   }`
 })
 const planes=bodies?bodies.map(r=>mesh(scene,r.geo,film,0,.013,0)):[mesh(scene,new T.PlaneGeometry(4470,4470),film,0,sea+.008,0)]
 if(!bodies)planes[0].rotation.x=-PI*.5
 for(let plane of planes){plane.renderOrder=-3;plane.visible=false}
 if(shimmer){
  shimmer.pondMatrix.value=horizon
  shimmer.pondImage.value=paper.texture
 }
 const direction=V(),oldDir=V(),oldPos=V()
 function reflect(renderer,camera,now,hq,seat){
  let plane=planes[0]
  if(bodies){
   for(let p of planes)p.visible=false
   let {x,z}=camera.position
   // 相邻两条河在俯视下会落进同一片包围盒。相机只渲一张最近的倒影。
   let select=-1,best=Infinity
   const range=oasis?176:119
   for(let i=0;i<bodies.length;i++){
    const {box:[a,b,c,d],edge}=bodies[i]
    if(x<=a-range||x>=c+range||z<=b-range||z>=d+range)continue
    const k=edge(x,z)
    if(k<best){select=i;best=k}
   }
   if(select<0){if(shimmer)shimmer.pondVisible.value=0;return}
   plane=planes[select]
   sea=ink.uniforms.level.value=bodies[select].y
  }
  plane.visible=hq>0&&camera.position.y>sea+.09&&camera.position.y<(t.id===6?59:44)
  if(t.id===11&&plane.visible)plane.visible=reflectsRiver(t.terrain,camera.position,sea)
  if(shimmer)shimmer.pondVisible.value=plane.visible?1:0
  if(!plane.visible)return
  camera.getWorldDirection(direction)
  if(hq===quality&&now>=time&&now-time<(seat?.073:hq===1?.059:.034)&&oldDir.dot(direction)>.985&&oldPos.distanceToSquared(camera.position)<18)return
  if(hq!==quality){
   const w=hq===2?576:368
   paper.setSize(w,w>>1)
   quality=hq
  }
  time=now
  oldPos.copy(camera.position);oldDir.copy(direction)
  eye.position.copy(oldPos)
  eye.position.y=sea*2-oldPos.y
  eye.aspect=Math.max(1.513,camera.aspect*1.13)
  eye.fov=Math.min(110,Math.max(69,camera.fov*1.188))
  eye.updateProjectionMatrix()
  aim.copy(eye.position)
  aim.x+=direction.x;aim.z+=direction.z;aim.y+=.168-direction.y
  eye.lookAt(aim);eye.updateMatrixWorld(true);eye.layers.set(waterLayer)
  horizon.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse)
  const save=renderer.getRenderTarget(),old=scene.overrideMaterial,clear=renderer.getClearAlpha()
  renderer.getClearColor(back)
  scene.overrideMaterial=ink
  renderer.setClearColor(0,0)
  renderer.setRenderTarget(paper)
  renderer.render(scene,eye)
  renderer.setRenderTarget(save);renderer.setClearColor(back,clear)
  scene.overrideMaterial=old
 }
 return {reflect,dispose(){ink.dispose();paper.dispose()}}
}
