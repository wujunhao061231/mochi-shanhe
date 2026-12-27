import * as T from 'three'
import {PI,mesh,blobTexture,basic,disposeGroup,V} from './util.js'
import {clamp,mix,damp} from './data.js'
import {makeCar} from './car.js'
import {sceneLight} from './finish.js'
import {breathe} from './atelier/life.js'
import {proof} from './proof.js'
import {studio,baked} from './bake.js'

export function showroom(renderer){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(31,1,.1,100)
 const capture=studio(renderer)
 const rt=new T.WebGLRenderTarget(800,450,{depthBuffer:true,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
 const screen=new T.Scene(), ortho=new T.OrthographicCamera(-1,1,1,-1,0,3)
 const imprint=proof(renderer,ortho)
 let mirror=mesh(screen,new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:{uTex:{value:rt.texture},clock:{value:0},level:{value:.38},fade:{value:.4}},
  transparent:true,depthWrite:false,depthTest:false,
  vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`
   varying vec2 vUv;
   uniform sampler2D uTex;
   uniform float clock,level,fade;
   void main(){
    float y=vUv.y,x=vUv.x;
    float distance=clamp((level-y)/fade,0.,1.);
    float row=floor(y*850.);
    float noise=fract(sin(row*312.16)*7133.14);
    vec2 uv=vUv+vec2((.001+distance*.016)*(noise-.5+sin(270.*y+clock*1.7+cos(x*42.))*.51),(.0012+.004*distance)*(sin(540.*y+sin(x*52.)+clock)+noise*.68));
    vec4 c=texture2D(uTex,uv);
    float a=c.a*(.59-.15*noise)*(1.-smoothstep(.04,1.,distance));
    gl_FragColor=vec4(c.rgb*.87+vec3(.018,.024,.035),a);
    #include <colorspace_fragment>
   }`
 }))
 let ground=new T.Group(),blob=blobTexture()
 scene.add(ground)
 function shadow(x,z,w,d,opacity){
  let q=mesh(ground,new T.PlaneGeometry(w,d),basic(0xffffff,{transparent:true,opacity,map:blob,depthWrite:false}),x,.002,z)
  q.rotation.x=-PI/2;return q
 }
 shadow(0,0,4.15,6.70,.57)
 shadow(0,0,3.66,5.74,.74)
 shadow(0,0,2.54,5.56,.99)
 for(let s of [-1,1])for(let j of [-1,1]){
  shadow(s*.892,j*1.4,1.15,1.40,.78)
  shadow(s*.892,j*1.4,.862,.52,.89)
 }
 const initial=.93
 let summon=-7,model,index=-1,yaw=initial,target=initial,tilt=.216,dip=.216,dragging=false,dragTime=-9,spin=0,zoom=1,scale=1,amt=0,dest=0,inspect=false
 let study=false,focus=V(0,.541,0),pivot=focus.clone(),driven=0,velocity=0
 let w=window.innerWidth,h=window.innerHeight,last=0
 let width=0,height=0
 function change(id){
  if(index===id)return
  index=id
  if(model){scene.remove(model);disposeGroup(model)}
  let angle=target
  model=makeCar(id);scene.add(model);summon=last
  const {pen,tail}=model.userData
  if(pen.material!==tail)pen.visible=false
  ground.visible=false;capture(scene);ground.visible=pen.visible=true
  ground.scale.set(model.userData.sx,1,model.userData.sz)
  let water=model.userData.waterwheel
  ground.children.forEach((q,i)=>{
   q.material.opacity=[.57,.74,.99,.78,.89][i<3?i:3+(i-3)%2]*(water?(i<3?.63:.8):1)
   if(i<3)q.scale.x=water?.62:1
   else{
    q.position.x=Math.sign(q.position.x)*(water?water.halfWidth/model.userData.sx:.892)
    q.position.z=Math.sign(q.position.z)*(water?Math.abs(model.userData.wheels[0].position.z)/model.userData.sz:1.4)
    q.scale.x=water?.674:1
   }
  })
  yaw=angle-.29;dragTime=last-1
 }
 function resize(W,H){
  w=W;h=H;camera.aspect=w/h
  let r=Math.min(1.2,1400/w)
  imprint.resize(w,h);width=Math.floor(w*r);height=Math.floor(h*r);rt.setSize(width,height)
 }
 function render(now,dt,stamp=false){
  if(!model)return
  last=now
  const alive=clamp((now-summon)/1.717)
  breathe(model,now,dt,null,Math.sin(PI*alive)**2)
  if(study&&model.userData.waterwheel){
   // A slow current makes the gaps and the two unequal scrolls legible.
   velocity=damp(velocity,alive>.97?.239:1.764*Math.sin(PI*alive)**2,6.715,dt)
   driven+=dt*velocity
   model.userData.placeWheels({wheel:driven/.377,v:velocity})
  }
  pivot.lerp(focus,1-Math.exp(-12*dt))
  baked.value=1;sceneLight.value.set(1,1,1)
  let mobile=w/h<.942
  if(!dragging)target+=spin*dt
  spin=damp(spin,0,5.6,dt)
  if(!dragging&&!dest&&!inspect&&now-dragTime>3.6){
   target=damp(target,initial+Math.round((target-initial)/Math.PI/2)*Math.PI*2+.038*Math.sin(now*.38),1.85,dt)
   dip=damp(dip,.216,3,dt)
  }
  yaw=damp(yaw,target,12,dt)
  tilt=damp(tilt,dip,13,dt);amt=damp(amt,dest,7,dt);scale=damp(scale,zoom,10,dt)
  let normal=stamp?Math.min(w*.622/5.01,h*.219):Math.min(w*.594/5.01,h*.203),small=Math.min(w*.946/5.01,h*.18)
  let scalePx=mix(mobile?small:normal,Math.min(w*(mobile?.94:.58)/5.04,h*(mobile?.14:.193)),amt)*scale
  if(inspect)scalePx=Math.min(w*.828/5.13,h*.285,h*.692/(1.231+4.036*Math.sin(tilt)*Math.abs(Math.cos(yaw))))*scale
  let cx=inspect?.5:mix(stamp||mobile?.50:.623,mobile?.5:.645,amt),cy=inspect?.506:mix(mobile?.493:stamp?.509:.527,mobile?.342:.466,amt)
  let dst=9.15
  camera.position.set(-dst*Math.sin(yaw)*Math.cos(tilt),.541+dst*Math.sin(tilt),-dst*Math.cos(yaw)*Math.cos(tilt))
  camera.position.x+=pivot.x
  camera.position.y+=pivot.y-.541
  camera.position.z+=pivot.z
  camera.lookAt(pivot)
  camera.fov=2*Math.atan(h*.5/(scalePx*dst))*180/PI
  camera.updateProjectionMatrix()
  camera.projectionMatrix.elements[8]=1-cx*2
  camera.projectionMatrix.elements[9]=cy*2-1
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
  renderer.autoClear=false
  renderer.setClearColor(0x000000,0)
  model.scale.y=-1;ground.visible=false
  renderer.setRenderTarget(rt);renderer.clear();renderer.render(scene,camera)
  model.scale.y=1;ground.visible=!stamp
  let m=mirror.material.uniforms
  m.clock.value=now;m.level.value=1-cy-scalePx*.71/h;m.fade.value=scalePx*1.59/h
  renderer.setRenderTarget(null);renderer.clear();if(!stamp)renderer.render(screen,ortho)
  imprint.show(scene,camera,model,ground)
  ground.visible=true
  renderer.autoClear=true
 }
 return {change,resize,render,scene,camera,screen,rt,ground,mirror,
  summon(){summon=last},get view(){return model},
  get inspecting(){return inspect},
  reset(){target=initial;dip=.216;dragTime=-9;spin=0;zoom=1},
  move(x,y){
   // Rotate the visible surface with the pointer. The camera orbits in
   // the opposite direction. No easing backlog on a quick reversal.
   yaw=target=target-x*Math.PI*1.9/Math.min(w,h*1.5)
   tilt=dip=clamp(dip+y*1.7/h,.068,inspect?1.313:.73);spin=0;dragTime=last
  },
  zoom(z){zoom=clamp(zoom+z,.68,study?2.671:inspect?1.65:1.16)},
  setPage(page){
   dest=Number(page==='cars');inspect=page==='inspect'
   if(!inspect){
    if(study){focus.set(0,.541,0);pivot.copy(focus);scale=1;study=false}
    zoom=1
   }
  },
  drag(on){dragging=on;if(on){target=yaw;dip=tilt;spin=0}dragTime=last},
  study(t,p,z,x,y,r){
   target=t+2*PI*Math.round((yaw-t)/(2*PI));dip=p;zoom=z
   study=true;focus.set(x,y,r);dragTime=last;spin=0
  },
  snap(t,p=.218){target=yaw=t;dip=tilt=p;dragTime=last;spin=0},
  close(){if(model){scene.remove(model);disposeGroup(model);model=null;index=-1}}
 }
}
