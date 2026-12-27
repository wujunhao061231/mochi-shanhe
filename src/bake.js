import * as T from 'three'
import {V,texture,imgs} from './util.js'

export const studioEnv={value:null},baked={value:0},shadowAtlas={value:null},lightVec={value:[]},uvMatrix={value:[]}
const layers=16,grid=4
const directions=Array.from({length:layers},(_,i)=>{
 const y=.098+.87*(i+.5)/layers,h=Math.sqrt(1-y*y),a=i*2.3999632297
 return V(Math.cos(a)*h,y,Math.sin(a)*h)
})
directions[0]=V(-.52,.91,-.47).normalize()
for(let dir of directions){
 lightVec.value.push(dir)
 uvMatrix.value.push(new T.Matrix4())
}
export function studio(renderer){
 const size=448,D=grid*size
 const atlas=new T.WebGLRenderTarget(D,D,{depthTexture:new T.DepthTexture(D,D,T.UnsignedIntType),depthBuffer:true,magFilter:T.NearestFilter,minFilter:T.NearestFilter})
 atlas.scissorTest=true
 const camera=new T.OrthographicCamera(-3.035,3.035,3.035,-3.035,.1,13.1)
 const depth=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false})
 const center=V(0,.54,0)
 return (scene)=>{
   if(!studioEnv.value){
    studioEnv.value=texture(imgs.lake,false,1)
    studioEnv.value.userData.persist=true
    studioEnv.value.wrapS=T.MirroredRepeatWrapping
   }
   let target=renderer.getRenderTarget()
   let clear=renderer.autoClear
   renderer.autoClear=false
   let old=scene.overrideMaterial
   scene.overrideMaterial=depth
   for(let i=0;i<layers;i++){
    let x=i%grid,y=Math.floor(i/grid)
    camera.position.copy(directions[i]).multiplyScalar(6.6).add(center)
    camera.lookAt(center);camera.updateMatrixWorld()
    atlas.viewport.set(x*size,y*size,size,size)
    atlas.scissor.copy(atlas.viewport)
    renderer.setRenderTarget(atlas)
    renderer.clear(false,true,false)
    let remap=uvMatrix.value[i]
    remap.set(.125,0,0,x/grid+.125, 0,.125,0,y/grid+.125, 0,0,.5,.5, 0,0,0,1)
    remap.multiply(camera.projectionMatrix).multiply(camera.matrixWorldInverse)
    renderer.render(scene,camera)
   }
   scene.overrideMaterial=old
   renderer.setRenderTarget(target)
   renderer.autoClear=clear
   shadowAtlas.value=atlas.depthTexture
 }
}
export const studioFragment=`
uniform mat4 uvMatrix[16];
uniform vec3 lightVec[16];
uniform sampler2D shadowAtlas;
uniform float baked;
uniform sampler2D studioEnv;
float occlusion(vec3 pos,vec3 normal){
 if(baked<.5)return 1.;
 if(pos.y<0.){pos.y*=-1.;normal.y*=-1.;}
 float total=0.,hits=0.,key=0.;
 for(int i=0;i<16;i++){
  float f=max(0.,dot(normal,lightVec[i]));
  if(f>.02){
   vec3 uv=(uvMatrix[i]*vec4(pos+normal*.007,1.)).xyz;
   float farZ=uv.z-.00047;
   float a=texture2D(shadowAtlas,uv.xy).r;
   float block=smoothstep(.00015,.00093,farZ-a);
   if(i==0){
    float shade=0.;
    for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){
     vec2 xy=uv.xy+vec2(float(j),float(k))*.00068;
     shade+=step(texture2D(shadowAtlas,xy).r,farZ);
    }
    key=shade/9.*f;
   }
   total+=f;
   hits+=block*f;
  }
 }
 return clamp((1.-.815*hits/max(.45,total))*(1.-.24*key),.17,1.);
}
`
