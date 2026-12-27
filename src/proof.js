import * as T from 'three'
import {mesh,V} from './util.js'
import {washField} from './washField.js'

// The garage has time for a final impression on the paper. Query the
// silhouette in the live depth buffer, so lines turn with the actual body.
export function proof(renderer,ortho){
 const work=new T.Scene()
 const buffer=new T.WebGLRenderTarget(32,32,{samples:2,depthBuffer:true,
   depthTexture:new T.DepthTexture(32,32,T.UnsignedIntType)})
 buffer.depthTexture.minFilter=buffer.depthTexture.magFilter=T.NearestFilter
 const m=new T.ShaderMaterial({
  transparent:true,depthWrite:false,depthTest:false,
  uniforms:{paint:{value:buffer.texture},zMap:{value:buffer.depthTexture},grain:{value:washField()},px:{value:new T.Vector2(.001,.001)},dpi:{value:1}},
  vertexShader:`
   varying vec2 q;
   void main(){gl_Position=vec4(position.xy,0.,1.);q=uv;}`,
  fragmentShader:`
   varying vec2 q;
   uniform sampler2D paint;
   uniform sampler2D zMap;
   uniform sampler2D grain;
   uniform vec2 px;
   uniform float dpi;
   float z(vec2 uv){return texture2D(zMap,uv).r;}
   void main(){
    vec2 p=q/(px*572.*dpi);
    vec4 field=texture2D(grain,p);
    vec4 dry=texture2D(grain,p*vec2(1.2,2.1)+.41);
    vec2 d=px*dpi;
    vec2 drag=d*(field.aa-.5+dry.ba-.5+field.gg-.5)*vec2(.761,.294);
    vec2 uv=q+drag;
    vec4 a=texture2D(paint,uv);
    float D=z(uv);
    vec2 right=vec2(d.x*(.63+.89*field.g),0.);
    vec2 down=vec2(0.,d.y*(.86+field.a*.88));
    float nearZ=min(min(z(uv+right),z(uv-right)),min(z(uv+down),z(uv-down)));
    float pen=smoothstep(.00009,.00043,D-nearZ);
    vec2 wick=uv+drag*1.96+vec2(d.x*(dry.r-.5)*4.8,d.y*(field.g-.5)*6.);
    float edge=smoothstep(.00037,.004,D-z(wick));
    vec3 ink=vec3(.007,.009,.019);
    float line=pen*(.413+field.a*.423);
    float alpha=max(a.a,max(line,edge*field.r*.45));
    if(alpha<.005) discard;
    vec3 c=a.rgb/max(.041,a.a);
    c=mix(c,ink,max(line,edge*.46));
    c*=.923+dry.a*.141+(.5-field.a)*.156;
    c+=.013*(dry.a-.372);
    gl_FragColor=vec4(max(vec3(.001),c),alpha);
    #include <colorspace_fragment>
   }`
 })
 const plate=mesh(work,new T.PlaneGeometry(2,2),m)
 plate.frustumCulled=false
 return {
  resize(w,h){
   const k=Math.min(renderer.getPixelRatio(),2390/w,1594/h)
   const x=Math.round(w*k),y=Math.round(h*k)
   m.uniforms.px.value.set(1/x,1/y)
   m.uniforms.dpi.value=Math.min(x/1440,y/821)
   buffer.setSize(x,y)
  },
  show(scene,camera,model,ground){
   const target=renderer.getRenderTarget()
   model.visible=false;renderer.render(scene,camera)
   model.visible=true;ground.visible=false
   renderer.setRenderTarget(buffer);renderer.clear();renderer.render(scene,camera)
   renderer.setRenderTarget(target);renderer.render(work,ortho)
   ground.visible=true
  }
 }
}
