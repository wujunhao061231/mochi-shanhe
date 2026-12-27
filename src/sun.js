import {coloursOf} from './journeys/atlas.js'
import * as T from 'three'
import {V} from './util.js'

// The moving part of the landscape lives in a sun-aligned depth map.
// World coordinates are snapped to texels to keep thin balustrades steady.
const sunLayer=5
const spareDepth=new T.DepthTexture(1,1,T.UnsignedIntType)
spareDepth.compareFunction=T.LessEqualCompare;spareDepth.needsUpdate=true
export const lightField={
 shadeMap:{value:spareDepth}, shadeToUV:{value:new T.Matrix4()},
 shadeOn:{value:0}, shadeInk:{value:V()}, shadePx:{value:0}, daylight:{value:V()}
}
export const sunSample=`
uniform highp sampler2DShadow shadeMap;
uniform float shadeOn,shadePx;
uniform mat4 shadeToUV;
uniform vec3 shadeInk,daylight;
float visibility(vec3 pt,float bias){
 if(shadeOn<.1)return 1.;
 vec3 p=(shadeToUV*vec4(pt,1.)).xyz;
 float d=max(abs(p.x-.5),abs(p.y-.5));
 if(d>.498||p.z<0.||p.z>1.)return 1.;
 p.z-=bias*(.000215+shadePx*.36);
 vec2 u=vec2(.81,.38)*shadePx;
 vec2 v=vec2(-u.y,u.x);
 float l=texture(shadeMap,vec3(p.xy+u,p.z))
        +texture(shadeMap,vec3(p.xy-u,p.z))
        +texture(shadeMap,vec3(p.xy+v,p.z))
        +texture(shadeMap,vec3(p.xy-v,p.z));
 return mix(.25*l,1.,smoothstep(.375,.493,d));
}
`
function receiver(m,mode='structure'){
 const previous=m.onBeforeCompile,cache=m.customProgramCacheKey()
 m.onBeforeCompile=(shader,renderer)=>{
  previous.call(m,shader,renderer)
  Object.assign(shader.uniforms,lightField)
  shader.vertexShader='varying vec3 siteXYZ;\n'+shader.vertexShader.replace('#include <project_vertex>',`
  vec4 worldPt=vec4(transformed,1.);
  #ifdef USE_INSTANCING
   worldPt=instanceMatrix*worldPt;
  #endif
  siteXYZ=(modelMatrix*worldPt).xyz;
  #include <project_vertex>
  `)
  shader.fragmentShader='varying vec3 siteXYZ;\n'+sunSample+shader.fragmentShader.replace('#include <opaque_fragment>',`
  vec3 nn=normalize(cross(dFdx(siteXYZ),dFdy(siteXYZ)));
  float lam=dot(nn,daylight);
  float direct=visibility(siteXYZ,${mode==='street'?'0.24':'(1.24+1.64*(1.-abs(lam)))'});
  outgoingLight*=mix(shadeInk,vec3(1.),direct);
  ${mode==='structure'?`
    outgoingLight*=.805+.213*max(lam,0.)+.20*nn.y;
    outgoingLight+=vec3(.019,.024,.03)*max(.0,.35-.32*nn.y);
  `:''}
  #include <opaque_fragment>
  `)
 }
 m.customProgramCacheKey=()=>cache+'-shadow-'+mode
 return m
}
export function sunlight(id){
 const lamp=new T.OrthographicCamera(-70,70,70,-70,1,341)
 const depth=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false})
 const v=lightField
 v.daylight.value.set(...[[.447,.95,-.57],[-.77,.88,-.427],[.74,1.04,-.392],[.48,.84,-.84],[-.41,1.23,-.49],[-.722,.827,-.374],[-.61,.91,-.79],[.42,1.26,-.54],[-.6,.946,-.43],[.466,1.177,-.653],...coloursOf('day')][id]).normalize()
 v.shadeInk.value.set(...[[.506,.6,.713],[.498,.52,.663],[.58,.503,.553],[.598,.637,.728],[.684,.731,.761],[.57,.59,.652],[.59,.628,.583],[.686,.624,.72],[.423,.595,.685],[.615,.628,.527],...coloursOf('shade')][id])
 lamp.position.copy(v.daylight.value)
 lamp.lookAt(0,0,0);lamp.updateMatrixWorld()
 lamp.layers.set(sunLayer)
 const volume=new T.Frustum(),clip=new T.Matrix4()
 const u=V().setFromMatrixColumn(lamp.matrixWorld,0),w=V().setFromMatrixColumn(lamp.matrixWorld,1),ctr=V()
 let target=null,previous=-1
 function resize(q){
  previous=q
  target?.dispose();target=null;v.shadeMap.value=spareDepth
  if(q===0){v.shadeOn.value=0;return}
  const dim=q===2?2048:1344
  const tex=new T.DepthTexture(dim,dim,T.UnsignedIntType)
  tex.minFilter=tex.magFilter=T.LinearFilter
  tex.compareFunction=T.LessEqualCompare
  target=new T.WebGLRenderTarget(dim,dim,{depthTexture:tex,depthBuffer:true,magFilter:T.NearestFilter,minFilter:T.NearestFilter})
  v.shadeMap.value=tex;v.shadeOn.value=1;v.shadePx.value=1/dim
 }
 function before(p,quality,reverse){
  if(previous!==quality)resize(quality)
  if(!target)return null
  let stepSize=140/target.width,fwd=reverse?-29:34
  ctr.set(p.x+p.sin*fwd,p.y+2,p.z-p.right*fwd)
  const snap=t=>Math.round(t/stepSize)*stepSize-t
  ctr.addScaledVector(u,snap(ctr.dot(u))).addScaledVector(w,snap(ctr.dot(w)))
  lamp.position.copy(ctr).addScaledVector(v.daylight.value,170)
  lamp.updateMatrixWorld()
  v.shadeToUV.value.set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1).multiply(lamp.projectionMatrix).multiply(lamp.matrixWorldInverse)
  ctr.volume=volume.setFromProjectionMatrix(clip.multiplyMatrices(lamp.projectionMatrix,lamp.matrixWorldInverse))
  return ctr
 }
 function draw(renderer,scene){
  if(!target)return
  const old=renderer.getRenderTarget(),mat=scene.overrideMaterial
  scene.overrideMaterial=depth
  renderer.setRenderTarget(target)
  renderer.render(scene,lamp)
  scene.overrideMaterial=mat
  renderer.setRenderTarget(old)
 }
 return {before,draw,receive:receiver,cast(o){
  o.layers.enable(sunLayer)
  return o
 },dispose(){
  target?.dispose();v.shadeOn.value=0;v.shadeMap.value=spareDepth;depth.dispose()
 }}
}
