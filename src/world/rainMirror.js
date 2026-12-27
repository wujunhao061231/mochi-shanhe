import * as T from 'three'
import {V} from '../util.js'

// Reflect the near architecture in a wet tangent plane that follows the
// bank of the street. Reproject the last exposure between updates so the
// reflected windows stay on the stone while steering or pitching a jump.
export function rainMirror(scene,id){
 if(id!==4)return null
 const layer=8,eye=new T.PerspectiveCamera(68,2,.15,112)
 const sheet=new T.WebGLRenderTarget(4,4,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false})
 const normal=V(),source=V(),pole=V(),a=V(),facing=V(),last=V(),oldPos=V(),lastN=V(),ref=V()
 const project=new T.Matrix4(),back=new T.Color()
 let previous=-100,quality=-1
 const active={value:0},uniforms={rainSource:{value:source},rainEye:{value:project},rainWindow:{value:sheet.texture},rainVisible:active}
 eye.layers.set(layer)
 const ink=new T.ShaderMaterial({
  side:T.DoubleSide,vertexColors:true,uniforms:{axis:{value:normal},pole:{value:pole}},
  vertexShader:`
   varying vec3 face,point;
   void main(){
    vec4 p=vec4(position,1.);
    #ifdef USE_INSTANCING
     p=instanceMatrix*p;
    #endif
    p=modelMatrix*p;
    face=color;point=p.xyz;
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
  fragmentShader:`
   varying vec3 face,point;
   uniform vec3 axis,pole;
   void main(){
    float d=distance(point,cameraPosition);
    vec3 n=normalize(cross(dFdx(point),dFdy(point)));
    if(dot(point-pole,axis)<-.11)discard;
    vec3 pigment=face*(.89+.18*dot(n,vec3(.65,.46,-.55)));
    float fire=clamp((face.r-max(face.b,face.g))*.8,0.,.48);
    gl_FragColor=vec4(pigment*(1.+fire),1.-smoothstep(44.,104.,d));
   }`
 })
 function paint(models){
  for(const [name,k] of Object.entries(models)){
   if(k.obj&&/^(weir_|fuStudio_|baiwu|farWu|gardenWall|tree_|resident|umbrella|bridge|rain|bamboo|lantern|awning|porch|willow|tea|apron|paper|wisteria|hanging|cloister|fisher|gardenPrint|archway|moon|gallery|lotusWall|fence|inlet)/.test(name))k.obj.layers.enable(layer)
  }
 }
 function reflect(renderer,camera,now,hq,h,seat){
  source.copy(camera.position)
  active.value=hq===0?0:T.MathUtils.smoothstep(11.5-(source.y-h.y),0,6)
  if(!active.value)return
  camera.getWorldDirection(facing)
  let v=Math.tan(h.pitch)
  ref.set(-h.right*h.bank-h.sin*v,1,-h.sin*h.bank+h.right*v).normalize()
  if(hq===quality&&now>=previous&&now-previous<(seat?.076:hq===1?.066:.043)&&last.dot(facing)>.992&&oldPos.distanceToSquared(source)<24&&lastN.dot(ref)>.9991)return
  if(hq!==quality){
   let w=hq===2?512:352
   sheet.setSize(w,w>>1)
   quality=hq
  }
  previous=now
  oldPos.copy(source);last.copy(facing);normal.copy(ref);lastN.copy(normal)
  pole.copy(h)
  eye.position.copy(source).addScaledVector(normal,-2*a.subVectors(source,pole).dot(normal))
  eye.up.set(0,1,0).applyQuaternion(camera.quaternion).reflect(normal).negate()
  eye.aspect=Math.max(1.34,camera.aspect*1.17)
  eye.fov=Math.min(106,Math.max(63,camera.fov*1.23))
  eye.updateProjectionMatrix()
  eye.lookAt(a.copy(facing).reflect(normal).add(eye.position))
  eye.updateMatrixWorld(true)
  project.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse)
  let target=renderer.getRenderTarget(),old=scene.overrideMaterial,opacity=renderer.getClearAlpha()
  renderer.getClearColor(back)
  scene.overrideMaterial=ink
  renderer.setClearColor(0,0);renderer.setRenderTarget(sheet)
  renderer.render(scene,eye)
  renderer.setRenderTarget(target);renderer.setClearColor(back,opacity)
  scene.overrideMaterial=old
 }
 return {uniforms,reflect,paint,dispose(){ink.dispose();sheet.dispose()}}
}

// Two small displaced brush marks break up the edges of each reflection.
// The wave front of a drop changes colour and deflects the sample together.
export const rainFilm=`
 if(rainVisible>0.&&distance(cameraPosition,rainSource)<.04&&overhead>.001){
  vec4 xyw=rainEye*vec4(pRoad,1.);
  vec2 uv=xyw.xy/max(xyw.w,.001)*.5+.5;
  vec2 border=smoothstep(vec2(0.),vec2(.074),min(uv,1.-uv));
  vec2 cell=pRoad.xz*.882;
  vec3 seed=fract(floor(cell).xyx*vec3(.1031,.103,.0973));
  seed+=dot(seed,seed.yxz+33.33);
  vec3 seq=fract((seed.xxy+seed.yzz)*seed.zyx);
  vec2 edge=fract(cell)-.31-.38*seq.xy;
  float life=fract(seq.z+wetTime*(.84+.49*seq.y));
  float wave=clamp(1.-75.*abs(length(edge)-life*.281),0.,1.)*(1.-life)*smoothstep(.09,.19,life);
  vec2 stepUV=vec2(.0028*(dry-.52),.016*(dry-.469)+.008*(flake-.52))+.045*edge*wave;
  uv+=stepUV;
  vec2 blur=vec2(.0013,.0037+.006*flake);
  vec4 wetInk=.51*texture2D(rainWindow,uv)+.245*(texture2D(rainWindow,uv+blur)+texture2D(rainWindow,uv-blur));
  float depth=smoothstep(.389,.702,paper*.32+.21*flake+.11*v+.47*m);
  float reflectance=(.194+.283*depth+.204*w)*(.873+.126*polished);
  vec3 tone=wetInk.rgb*.886+.036*film;
  diffuseColor.rgb=mix(diffuseColor.rgb,tone,wetInk.a*rainVisible*overhead*border.x*border.y*reflectance);
  diffuseColor.rgb+=film*.144*wave*overhead*(.098+.82*depth)*(.135+1.47*m);
 }`

