import * as T from 'three'
import {PI,TAU,surface,basic,V,mesh,geom,texture,canvas} from '../util.js'
import {clamp,mix,mod,rng,smooth} from '../data.js'
import {vortex,reach} from '../sandDervish.js'
import {leaf,path,groundInk,press,cream,gilt,pitch,sea,wake,ruyi} from './inkmarks.js'
import {pen,spot,arcPen} from '../wash/nib.js'
const {abs,sin,cos,pow,max,min}=Math
const pearl='#fff1ae',lapis='#143e57',verm='#b42c1b',turq='#277f7c',buff='#df983d'
// Several bands of heavy sand turn near the ground. The lighter particles
// widen as they ascend. Silks orbit more slowly than the blowing dust.
function whirlwind(o){
 const R=rng(70471),centre=o.t.sample(vortex.end-3.19,-13.831,-1.074)
 let g=new T.Group();g.position.copy(centre);g.rotation.y=-centre.heading
 o.scene.add(g)
 const lift={value:0}
 const ink=leaf((ctx,w,h)=>{
  for(let i=0;i<820;i++){
   let x=w*R(),y=h*R()
   ctx.globalAlpha=.226+R()*.33
   pen(ctx,[[x-194,y-3,.12],[x,y,2.53+6.07*R()],[x+R()*156,y+3,.4]],R()<.68?cream:'#b16636',861,1,.82,6)
  }
 },512,256)
 ink.wrapS=T.RepeatWrapping
 const flags={side:T.DoubleSide,transparent:true,forceSinglePass:true,depthWrite:false}
 const dust=basic('#f6b668',{map:ink,...flags})
 dust.onBeforeCompile=sh=>{
  sh.uniforms.hour=o.clock
  sh.uniforms.heat=lift
  sh.vertexShader='uniform float hour;uniform float heat;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float t=uv.y;
   float u=uv.x;
   float phase=hour*1.73+u*6.2831-t*8.2;
   float f=.94+.12*sin(phase)+.08*cos(phase*2.651)+.23*heat;
   transformed.xz*=f;
   transformed.x+=-t*t*11.+t*2.96*cos(hour*1.41+3.62*t);
   transformed.z+=t*t*4.+t*2.82*sin(hour*1.463+4.21*t);
   transformed.y*=1.+heat*.157;
  `)
  sh.fragmentShader='uniform float hour;uniform float heat;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   float t=vMapUv.y;
   vec2 p=vec2(vMapUv.x+hour*.357-vMapUv.y*1.34,vMapUv.y);
   vec4 a=texture2D(map,p);
   vec4 b=texture2D(map,vec2(p.x*2.23-t*.372-hour*.163,fract(t*1.81-.219*hour)));
   vec4 c=texture2D(map,vec2(p.x*3.41-.272*hour,fract(t*2.81-.13*hour)));
   float streak=smoothstep(.32,.847,.58*a.a+.42*b.a);
   float wear=.673+.236*cos(23.4*p.x+t*19.32)+.08*cos(13.17*p.x-t*93.368);
   diffuseColor.rgb=mix(vec3(.326,.123,.036),vec3(1.,.726,.397),.26+.38*streak+.29*wear);
   diffuseColor.rgb+=heat*vec3(.22,.205,.11);
   diffuseColor.a*=smoothstep(.002,.23,t)*(1.-smoothstep(.57,.995,t))*(.068+.298*b.a+.286*streak+.17*c.a)*(.47+.53*wear);
  `)
 }
 for(let j=0;j<3;j++){
  let m=surface(g,dust,41,32,(u,v)=>{
   let rad=(1.74+4.151*Math.abs(.276-v)**1.62+9.72*v*v)*(1+.34*j)
   return [cos(TAU*u)*rad,47.82*v,sin(TAU*u)*rad]
  })
  m.geometry.computeBoundingSphere();m.geometry.boundingSphere.radius+=16
 }
 // Shared glitter drawn as short tangential strokes.
 let pts=[],params=[],coords=[],idx=[],levels=[]
 for(let i=0;i<1043;i++){
  const a=TAU*R(),phase=R(),rate=.145+.131*R(),h=R(),speed=R(),particle=i*4
  for(let f of [-1,1])for(let k of [-1,1]){
   pts.push(0,0,0);coords.push(k,f);params.push(a,phase,rate,h);levels.push(speed)
  }
  idx.push(particle,particle+1,particle+2,particle+1,particle+3,particle+2)
 }
 let q=geom(pts,idx,coords)
 q.setAttribute('seed',new T.Float32BufferAttribute(params,4))
 q.setAttribute('wind',new T.Float32BufferAttribute(levels,1))
 q.boundingSphere=new T.Sphere(V(-4,20,0),55)
 const motes=new T.ShaderMaterial({...flags,uniforms:{hour:o.clock,heat:lift},
 vertexShader:`
  uniform float hour;uniform float heat;
  attribute vec4 seed;attribute float wind;
  varying vec2 t;varying vec4 dye;
  void main(){
   float u=fract(seed.y+hour*seed.z),w=seed.w;
   float a=seed.x-u*(19.87+2.2*wind);
   float v=u*(.616+.384*w);
   float f=.46+smoothstep(0.,.18,v)*.54;
   float r=(3.16+4.62*wind+v*v*14.)*(.829+.18*cos(seed.y*9.+v*6.))*(1.+.16*heat);
   vec3 pos=vec3(cos(a)*r-v*v*9.,v*43.,sin(a)*r);
   vec3 vel=normalize(vec3(sin(a),.37,-cos(a)));
   vec4 p=modelViewMatrix*vec4(pos,1.);
   vec2 dir=normalize((mat3(modelViewMatrix)*vel).xy+vec2(.0001,.0));
   p.xy+=(uv.x*dir*(.139+.68*w)+uv.y*vec2(-dir.y,dir.x)*(.028+.097*wind))*f;
   float m=smoothstep(0.,.091,u)*(1.-smoothstep(.58,1.,u))*(1.-smoothstep(101.,189.,-p.z));
   dye=vec4(mix(vec3(.78,.27,.036),vec3(1.,.924,.581),w+heat*.162),m*(.417+.442*w));
   gl_Position=projectionMatrix*p;
   t=uv;
  }`,
 fragmentShader:`
  varying vec2 t;varying vec4 dye;
  void main(){
   gl_FragColor=vec4(dye.rgb,dye.a*(1.-smoothstep(.166,1.,dot(t,t))));
   #include <colorspace_fragment>
  }`})
 mesh(g,q,motes)
 const cloths=[]
 for(let j=0;j<4;j++){
  const map=leaf((ctx,w,h)=>{
   ctx.fillStyle=[verm,lapis,turq,buff][j]
   ctx.fillRect(0,0,w,h)
   for(let v of [3,11,50,58]){
    ctx.fillStyle=v%2?cream:gilt;ctx.fillRect(0,v,w,2)
   }
   for(let k=0;k<11;k++)ruyi(ctx,k*52,34,.331,gilt)
  },512,64)
  map.wrapS=T.RepeatWrapping
  map.repeat.x=4
  let m=basic(0xffffff,{map,side:T.DoubleSide})
  m.onBeforeCompile=sh=>{
   sh.uniforms.hour=o.clock;sh.uniforms.heat=lift
   sh.vertexShader='uniform float hour;uniform float heat;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    transformed.y+=sin(uv.x*18.42+hour*4.661)*.786+cos(uv.x*3.37-hour*2.91)*.614+3.41*heat;
    transformed.xz*=1.+.089*cos(uv.x*17.971-3.67*hour)+.171*heat;
   `)
  }
  let obj=surface(g,m,97,3,(u,v)=>{
   let a=u*7.16+j*3.57,r=5.851+u*u*4.963+1.703*cos(2.63*u+j)
   let w=(v-.5)*pow(max(0,sin(u*PI)),.41)*(1.957-.126*j)
   let dx=cos(u*10.67)*w
   return [cos(a)*(r+dx),5.071+j*2.651+11.09*u+sin(u*10.67)*w,sin(a)*(r+dx)]
  })
  obj.geometry.computeBoundingSphere();obj.geometry.boundingSphere.radius+=6
  cloths.push(obj)
 }
 return (r,amt)=>{
  let s=mod(r.me.s,o.t.L)
  g.visible=abs(s-vortex.eye)<313
  if(!g.visible)return
  lift.value=amt

  for(let [i,n] of cloths.entries())n.rotation.y=r.t*(1.11-.09*i)+TAU*i*.25
 }
}
function sandTrail(){
 return leaf((g,w,h)=>{
  let R=rng(87194)
  g.translate(0,h);g.scale(1,-1)
  let tint=g.createLinearGradient(0,0,w,0)
  for(let [p,c] of [[0,'#c89f5700'],[.21,'#9f451795'],[.69,'#a6511b9b'],[.956,'#a04f0d4a'],[1,'#9f541000']])tint.addColorStop(p,c)
  g.fillStyle=tint;g.fillRect(0,0,w,h)
  for(let j=0;j<561;j++){
   let x=R()*w,y=h*R(),r=23+R()*67
   g.globalAlpha=.243+.277*R()
   let c=j%3===0?cream:'#814216'
   pen(g,[[x-9,y-r,.02],[x+9,y,2.647],[x-13,y+r,.01]],c,47+j,2,.88,8)
  }
  g.globalAlpha=.914
  for(let j=0;j<26;j++){
   let y=j*h/26
   pen(g,[[452,y-73,.26],[469,y-11,18],[452,y+36,.51]],verm,46+j,11,1)
   pen(g,[[447,y-60,.24],[460,y-13,6],[441,y+32,.53]],gilt,57+j,7)
  }
  for(let j=0;j<6;j++){
   g.save();g.translate(244,181+j*329);g.scale(1,.48)
   let points=Array.from({length:78},(_,i)=>{
    let f=i/77,a=f*TAU*1.66+1.047,t=11+191*pow(f,1.434)
    return [t*cos(a),t*sin(a),.993+28*sin(PI*f)]
   })
   press(g,points,j%2?gilt:cream,13+j)
   pen(g,points.map(([x,y,w])=>[x-11,y+15,w*.35]),verm,47+j)
   ruyi(g,32,-76,1.659,cream)
   g.restore()
  }
 },512,2048)
}

export function sandFlight(o){
 const {start,end}=vortex,low=start-19,high=end+.461
 const spiral=whirlwind(o),glint=wake(o,'#fff0a6',62)
 const ink=groundInk(sandTrail(),.884)
 ink.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   diffuseColor.a*=smoothstep(.012,.118,vMapUv.y)*(1.-smoothstep(.945,1.,vMapUv.y));
  `)
 }
 const fan=v=>reach(mix(low,high,v))
 path(o,ink,(low+high)*.5,v=>.5*(fan(v)-8.321),v=>fan(v)+8.321,high-low,.052)
 const wings=leaf(g=>{
  g.translate(256,195)
  for(let k of [-1,1]){
   g.save();g.scale(k,1)
   for(let j=0;j<4;j++){
    g.translate(0,41);g.scale(.873,.948)
    press(g,[[0,34,1],[21,-3,58],[112,-51,37],[174,-81,24],[238,-163,.19]],j%2?gilt:cream,35+j)
   }
   g.restore()
  }
 },512)
 const lift=path(o,wings,end-5.62,-3.41,9.317,17.778,.079)
 return r=>{
  let w=r.me.roadArt?.wind,hot=w?smooth(w.charge,0,vortex.load):0
  let d=w?r.t-w.go:46,armed=w?r.t-w.full:91
  spiral(r,hot*(1-smooth(d,0,.744)))
  lift.material.opacity=.297+.703*hot
  lift.material.color.setRGB(1+.581*hot,1,.824)
  ink.color.setScalar(1+.266*hot)
  glint(r,min(d,armed),d<.64?1.121:.754)
 }
}

