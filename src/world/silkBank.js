// 青绿手卷按横坡贴合弯心，金线标出可行驶的边缘。回锋沿真实里程向前晕染。
// 为远景、相机回放和载入后的首帧保留无状态的底色。
import {island} from './scrollPines.js'
import {screen} from './scrollFrame.js'
import * as T from 'three'
import {surface,texture,imgs,basic,color,PI,TAU} from '../util.js'
import {shore,reel} from '../paths/silkLine.js'
import {mix,mod,clamp,smooth,rng} from '../data.js'
import {buildPart,articulate} from './movingPart.js'
import {relief,jewel,chain,beam,carved} from './toolkit.js'
import {skin} from '../craft.js'
const {min,max,abs,sin,cos,atan2,sqrt}=Math
const align=(u,v)=>reel.s+(reel.e-reel.s)*v
const ink='#1e4137',lead='#337672',gold='#e2b25f',wood='#59332c',vermilion='#ba5838'
function brocade(o){
 const {scene,t,light}=o
 const cloth=texture(imgs.fenzhou,false,8)
 const m=basic('#ffffff',{map:cloth,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,transparent:true,depthWrite:false})
 const wave=new T.Vector4(-20,0,0,-1),hand=new T.Vector4(0,0,-1,0)
 m.onBeforeCompile=sh=>{
  sh.uniforms.silkWave={value:wave};sh.uniforms.wheelInk={value:hand}
  sh.fragmentShader='uniform vec4 silkWave,wheelInk;\n'+sh.fragmentShader.replace('#include <map_fragment>',silkArt)
 }
 const canvas=surface(scene,m,11,350,(u,v)=>{
  const s=align(u,v),q=t.sample(s),x=mix(shore(s),q.rightEdge-.434,u)
  const p=t.sample(s,x,.043)
  return [p.x,p.y,p.z]
 })
 canvas.renderOrder=-16
 const f=s=>(s-reel.s)/(reel.e-reel.s)
 return r=>{
  const a=r.me,w=r.map.silkWave,b=a.roadArt?.reel,s=mod(a.s,t.L)
  const v=f(s),age=w?r.t-w.t:9,k=max(0,age)*.25
  wave.set(w?f(w.forward??w.seed):0,k,1-smooth(age,2.11,3.42),mod(r.t,60))
  hand.set(v,smooth(s,7995,8043)*(1-smooth(s,8271,8329)),b?clamp(b.angle/reel.angle):0,b?1-smooth(r.t-b.touch,.021,.42):0)
 }
}
// 两股织边、一层细金粉和掠过的浪脊。折射仅影响绢地，不移动可驾驶边缘。
const silkArt=`
 vec2 p=vMapUv;
 float u=p.x, v=p.y;
 float s=8007.+286.*v;
 float f=abs(2.*u-1.);
 float age=silkWave.w;
 float grain=sin(81.*u+281.*v)+.4*sin(351.*u-382.*v);
 float edge=min(u,1.-u);
 float form=smoothstep(.0,.119,v)*(1.-smoothstep(.825,1.,v));
 float swash=sin(33.*u+54.*v)+.47*sin(83.*u+327.*v)+.229*sin(219.*u-108.*v);
 float loop=.021*swash+.004*grain;
 float rim=.484*pow(1.-form,1.64);
 float alpha=smoothstep(-.002,.027,edge-rim+loop*(1.-form))*smoothstep(.0,.058,v)*(1.-smoothstep(.937,1.,v));
 float run=silkWave.x+silkWave.y*1.86+.069*(u-.3)+.038*sin(4.1*u+9.*v)+.006*swash;
 float soaked=silkWave.z*(1.-smoothstep(run-.01,run+.028,v));
 float goldFall=silkWave.z*(1.-smoothstep(.0,.037,abs(v-run+.007*grain)));
 float nearInk=wheelInk.y*wheelInk.w*(1.-smoothstep(-.04,.318,v-wheelInk.x-.043))*smoothstep(-.11,-.048,v-wheelInk.x);
 float life=max(soaked,nearInk*(.32+wheelInk.z*.68));
 float flow=sin(36.*v-3.1*age+6.52*u)*cos(225.*v+3.*u);
 float bore=1.-smoothstep(.0,.174,abs(u-.396));
 vec2 uv=vec2(abs(mod(5.62*v+.19,2.)-1.),clamp(u+.013*flow*bore*(.24+life),.021,.997));
 vec3 tint=texture2D(map,uv).rgb;
 float ink=dot(tint,vec3(.25,.636,.114));
 vec3 bare=(.193+.735*ink)*vec3(.957,.85,.668);
 vec3 pigment=mix(tint,vec3(ink)*vec3(.881,.934,.796),.299);
 vec3 wash=mix(bare,pigment,.58+.42*life);
 wash*=vec3(.774,.891,.973)+life*vec3(.052,.297,.33);
 float crease=sin(117.*v+u*4.671+grain*.082);
 wash*=.921+.028*grain+.048*crease;
 wash+=bore*life*.068*vec3(.32,.99,.876)*flow;
 // 裱绫的经纬、棕色缂线和一宽一窄的金丝。
 vec3 fillet=vec3(.032,.151,.133);
 float curl=abs(sin(93.*u+sin(119.*v)*2.)+cos(437.*v+sin(67.*u)));
 fillet+=vec3(.177,.136,.049)*smoothstep(1.52,1.917,curl);
 float trim=1.-smoothstep(.067,.071,edge);
 wash=mix(wash,fillet,trim);
 float hair=1.-smoothstep(.004,.009,abs(edge-.055));
 hair=max(hair,1.-smoothstep(.008,.014,abs(edge-.015)));
 vec3 golden=vec3(.887,.548,.155);
 float stray=abs(u-.428-.293*sin(11.23*v-2.1*age+.132*swash));
 wash=mix(wash,golden*(.931+.185*flow),hair);
 wash+=life*vec3(.744,.806,.41)*(1.-smoothstep(.0,.014,stray));
 wash+=life*golden*(hair*.85+(.56+.42*grain)*bore*.298);
 wash+=goldFall*vec3(1.47,1.196,.557)*(.876+.466*flow);
 diffuseColor=vec4(max(vec3(.002),wash),alpha*.974);
`
export function scrollShore(o){
 island(o)
 const cloth=brocade(o),fans=screen(o)
 return r=>{cloth(r);fans(r)}
}
