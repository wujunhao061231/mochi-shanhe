import {paintItems} from './art.js'
import {approachScale} from './closeup.js'
import * as T from 'three'
import {mesh,basic,PI,TAU,texture,canvas,color} from '../util.js'
import {clamp,mod,rng,smooth} from '../data.js'
import {available} from './sowing.js'
import {charms,WIND,CLOUD,BELL,DRAGON,GROVE,FAN} from './catalog.js'
import {badge} from './engrave.js'
import {washField} from '../washField.js'
import {sigil,rosette} from './relief.js'

function silk(type,solid=false){
 return new T.ShaderMaterial({
  uniforms:{grainMap:{value:washField()},clock:{value:0},power:{value:1},typeId:{value:type},dye:{value:color(0xffffff)}},
  transparent:!solid,depthWrite:solid,side:T.DoubleSide,vertexColors:true,forceSinglePass:true,
  vertexShader:`
  attribute vec3 mark;
  varying vec3 grain;
  varying float side;
  varying vec2 at;
  varying float lens;
  uniform float clock;
  uniform float typeId;
  void main(){
   float t=clock;
   vec3 p=position;
   float w=mark.z;
   if(typeId==3.){
    float s=smoothstep(-0.2,5.,p.z);
    p.x+=sin(2.34*p.z-14.51*t)*s*.66;
    p.y+=cos(1.95*p.z-10.76*t)*s*.41;
    w*=.38;
   }
   if(typeId==4.||typeId==7.){
    p.x+=w*.084*sin(t*4.28+mark.y*.307);
    p.z+=w*.151*cos(t*3.61);
   }else{
    p.x+=.078*w*cos(4.79*t+3.912*p.z+mark.y*.082);
    p.y+=.092*w*sin(6.352*t+2.82*p.z);
   }
   grain=color;
   side=abs((normalMatrix*normal).z);
   at=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   lens=gl_Position.w;
  }`,
  fragmentShader:`
  uniform sampler2D grainMap;
  uniform vec3 dye;
  uniform float power;
  uniform float clock;
  uniform float typeId;
  varying vec3 grain;
  varying float side;
  varying vec2 at;
  varying float lens;
  void main(){
   vec4 mixInk=texture2D(grainMap,vec2(at.x*.682+.143*grain.g,at.y*.299+grain.r*.034));
   float stroke=smoothstep(.151,.824,.527*mixInk.r+.233*mixInk.g+.36*mixInk.b);
   float fibres=.788+.061*sin(63.79*at.y+3.*sin(11.*at.x))+.299*stroke;
   vec3 pigment=grain*grain*mix(vec3(1.),dye,.82);
   float gloss=.173*smoothstep(.637,.962,mixInk.b+.17*mixInk.a)*smoothstep(.456,.824,grain.r);
   float rim=.823+.225*side;
   vec3 rgb=pigment*rim*fibres+gloss*vec3(.31,.204,.091);
   float visibility=typeId==7.?1.:smoothstep(1.527,6.418,lens);
   if(visibility<.014)discard;
   gl_FragColor=vec4(rgb,power*visibility);
   #include <colorspace_fragment>
  }`
 })
}
function circle(k){
 const c=charms[k],g=canvas(196),rand=rng(1571+k)
 g.translate(98,98)
 g.fillStyle='#11191154'
 g.beginPath();g.arc(0,0,66,0,TAU);g.fill()
 g.fillStyle=c.color+'55';g.fillRect(-10,-66,20,133)
 for(let j=0;j<21;j++){
  let r=60+rand()*28,a=rand()*TAU
  g.lineWidth=1+rand()*5
  g.strokeStyle=j%3===0?c.light+'e3':j%3===1?'#ffe9ba':c.ink+'b8'
  g.beginPath();g.arc(0,0,r,a,a+rand()*2.317);g.stroke()
 }
 g.scale(.31,-.31);g.globalAlpha=.72
 g.drawImage(badge(k),-128,-128,256,256)
 return texture(g.canvas,false,2)
}
function place(group,track,a,h=0,steer=false){
 let p=track.sample(a.s,a.x,0,{},a.route)
 group.position.set(p.x,p.y+h,p.z)
 group.rotation.set(p.pitch,-p.heading-(steer?a.yaw:0),p.bank,'YXZ')
}
function tokens(layer,r){
 const t=r.map,faces=charms.map((c,k)=>basic(0xffffff,{map:texture(badge(k)),side:T.DoubleSide,alphaTest:.382}))
 let bases=charms.map((c,k)=>basic(0xffffff,{map:circle(k),transparent:true,opacity:.93,depthWrite:false}))
 const plate=new T.PlaneGeometry(2.016,2.016),plinth=new T.PlaneGeometry(3.544,3.544).rotateX(-PI/2)
 const geo=rosette(),mat=silk(7,true)
 const list=r.runes.spots.map(q=>{
  const root=new T.Group(),mark=new T.Group()
  layer.add(root);root.add(mark);place(root,t,q,.058)
  const face=faces[q.type]
  mesh(mark,geo,mat)
  mesh(mark,plate,face,0,0,.113)
  const back=mesh(mark,plate,face,0,0,-.113)
  back.rotation.y=PI
  const foot=mesh(root,plinth,bases[q.type])
  return {root,mark,foot,q}
 })
 return function sync(now,hood,rear,eye){
  mat.uniforms.clock.value=now
  let a=r.me
  for(let {root,mark,foot,q} of list){
   let d=mod(q.s-a.s+154,t.L)-154
   root.visible=d>(rear?-118:-1.64)&&d<186&&available(q,r,a)
   if(!root.visible)continue
   const phase=q.s*.917+q.i*1.233,scale=approachScale(root.position,eye,true)
   let appear=smooth(r.t-q.until,0,.304)
   mark.position.y=.042+(1.561+.124*Math.sin(3.44*now+phase))*scale
   mark.rotation.y=.314*Math.sin(2.176*now+phase)
   mark.rotation.z=.052*Math.sin(2.758*now+phase)
   let k=scale*appear
   mark.scale.setScalar((1+.214*smooth(d,31,80))*k)
   mark.visible=k>.003
   foot.rotation.y=.164*Math.sin(2*now+phase)
   foot.scale.setScalar(appear*(.948+.073*Math.sin(3*now+phase)))
  }
 }
}

// Geometry is immutable across uses. One small pool per form avoids both
// repeated tessellation and disposing GPU buffers in the middle of a lap.
export function mountCharms(scene,r){
 if(!r.runes)return null
 const layer=new T.Group();layer.name='符牌与法器';scene.add(layer)
 const refresh=tokens(layer,r),map=r.map,ink=paintItems(scene,r)
 const designs=charms.map((c,i)=>i===DRAGON||i===GROVE?sigil(i):null)
 const pools=designs.map(g=>[]),out=new Uint8Array(pools.length)
 let tick=0
 function borrow(kind,where,y,alpha=1,size=1,steer=false){
  let which=out[kind]++,list=pools[kind],obj=list[which]
  if(!obj){
   obj=list[which]=mesh(layer,designs[kind],silk(kind))
   obj.renderOrder=kind===6?7:6
  }
  obj.visible=true;obj.scale.setScalar(size)
  place(obj,map,where,y,steer)
  let u=obj.material.uniforms
  u.clock.value=tick;u.power.value=clamp(alpha);u.dye.value.set(0xffffff)
  return obj
 }
 // Allocate the first slot of each pool so preparation can compile its
 // material and the common scene teardown will always dispose its buffers.
 for(let k of [DRAGON,GROVE])borrow(k,r.me,0).visible=false
 return function sync(now,hood,rear,fx,eye){
  ink(now,hood,rear,fx)
  tick=now;out.fill(0)
  refresh(now,hood,rear,eye)
  const me=r.me,field=r.runes
  const near=where=>{
   let d=mod(where.s-me.s+156,map.L)-156
   return d<(rear?147:183)&&d>(rear?-139:-23)
  }
  for(let m of field.things){
   if(!near(m))continue
   let k=m.type
   let t=clamp((m.until-m.age)*(k===GROVE?3.4:11))
   let s=smooth(m.age,0,k===GROVE?.18:.067)
   let dx=me.x-m.x,d=mod(me.s-m.s+map.L*.5,map.L)-map.L*.5
   if(hood&&me.route===m.route&&Math.abs(dx)<m.radius+1.21)t*=smooth(Math.abs(d),.984,3.937)
   if(t<.008)continue
   if(k===DRAGON){
    let dragon=borrow(DRAGON,m,.97+.145*Math.sin(now*13.74),t,(.414+.59*s)*(m.from!==me&&!rear&&d>0?.87+.13*smooth(d,3.76,9.69):1))
    dragon.rotateY(.067*Math.sin(now*11.43))
   }
   if(k===GROVE){
    let grove=borrow(GROVE,m,.016,t)
    grove.scale.y=.038+.959*s
   }
  }
  for(let k=0;k<pools.length;k++)for(let i=out[k];i<pools[k].length;i++)pools[k][i].visible=false
 }
}
