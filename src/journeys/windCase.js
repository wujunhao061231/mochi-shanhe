// 坡两侧两架釉扇。扇骨、上下支座、穿轴和绸叶均在三维空间；受风以后共轴加快再缓下。
import * as T from 'three'
import {skin} from '../craft.js'
import {PI,TAU,geom} from '../util.js'
import {mix,smooth,mod,rng} from '../data.js'
import {beam,jewel,chain,ovalArc} from '../world/toolkit.js'
import {gold,pattern,heating,blue,lampion} from './ceramic.js'
import {roof} from './firedBrick.js'
import {bellows} from './firing.js'
import {beside} from './yards.js'
const {sin,cos,pow,abs}=Math
const plank='#8b4e36',copper='#cc8551',lacquer='#922e21',shell='#fff4c7',jade='#295b5e',night='#382937',end='#462c2d',warm='#f0b965'
const hub=5.773
function scaffold(b){
 b.clad(skin.brick,0,-.537,0,10.26,1.387,5.869,'#604944',.96,.914)
 b.clad(skin.rock,0,.849,0,9.864,.226,5.657,'#614b49')
 b.clad(skin.wood,0,1.077,-.7,9.421,.648,2.487,plank)
 for(let k of [-1,1]){
  b.pole(k*4.103,-.69,1.18,9.423,.251,lacquer,.211,9,skin.wood)
  b.pole(k*4.103,-.69,1.084,.916,.434,night,.376,8,skin.rock)
  for(let y of [1.947,2.159,8.73,10.073])b.pole(k*4.103,-.69,y,.093,.295,warm,.284,9)
  beam(b,[k*4.11,8.443,-.707],[k*5.084,10.286,-.71],.233,end,.146,6,skin.wood)
  beam(b,[k*2.105,1.784,-.781],[0,hub,-.771],.242,plank,.199,6,skin.wood)
  beam(b,[k*3.744,1.86,-1.189],[0,hub,-1.191],.211,end,.147,6,skin.wood)
  beam(b,[k*3.703,9.876,-1.798],[0,hub,-1.791],.179,night,.164,6,skin.wood)
  lampion(b,k*4.992,9.394,1.256,1.612)
  for(let i=0;i<4;i++)b.clad(skin.wood,k*4.11,9.651+i*.193,-.714,1.11+i*.311,.207,.866+.411*i,i%2?plank:night)
 }
 b.clad(skin.wood,0,5.399,-.81,8.59,.741,.71,end)
 b.clad(skin.wood,0,9.912,-.641,10.38,.39,2.079,lacquer)
 b.clad(pattern,0,9.921,.41,9.4,.336,.076,shell)
 b.clad(skin.wood,0,10.287,-.55,11.243,.331,2.872,night)
 roof(b,0,10.584,-.578,12.96,5.301,1.341,.526)
 beam(b,[0,hub,-2.313],[0,hub,1.673],.376,night,.271,12,skin.wood)
}
function sails(b){
 const count=9
 for(let j=0;j<count;j++){
  const t=TAU*j/count
  function q(r,a,z=0){return [cos(t+a)*r,sin(t+a)*r,z]}
  const edge=(u,v)=>q(.551+u*3.409,-.106+u*.249+v*(.252+.251*u),.119*sin(PI*u)+.368*v-.126)
  for(let i=0;i<5;i++){
   const u=i/5,v=u+.2
   for(let m=0;m<3;m++){
    const a=m/3,l=(m+1)/3
    b.quad(edge(u,a),edge(v,a),edge(v,l),edge(u,l),i===4?jade:m===2?'#b3ddd1':shell,.856+.146*cos(m*1.663),i===2?pattern:skin.sail,[u,a,v,a,v,l,u,l])
   }
   for(let s of [0,1])beam(b,edge(u,s),edge(v,s),s?.039:.074,s?warm:night,s?.038:.061,5)
   let c=q(4.12,u*TAU/count,.112),d=q(4.12,v*TAU/count,.112)
   beam(b,c,d,.072,copper,.074,5)
  }
  for(let u of [.17,.414,.723,.972]){
   let r=u>.9?.054:.032
   beam(b,edge(u,0),edge(u,.5),r,plank,r,4)
   beam(b,edge(u,.5),edge(u,1),r,plank,r,4)
  }
  beam(b,[0,0,-.18],edge(.526,0),.168,lacquer,.071,7)
  jewel(b,...q(.861,0,.233),.099,.091,.089,gold,7,3)
 }
 for(let [z,r,d,c] of [[0,1.127,.103,night],[.116,.996,.178,copper],[.307,.843,.216,jade],[.526,.571,.037,night],[.577,.563,.136,gold]]){
  beam(b,[0,0,z],[0,0,z+d],r,c,r*.974,20)
 }
 jewel(b,0,0,.741,.349,.349,.261,'#dfdfba',11,6,heating)
}
export function windModels(make){
 make('ci_windStand',scaffold);make('ci_fins',sails)
}
function flow(o,where,slot,k){
 // 曲线沿风口下落，越接近路面越薄。叶片落点与用于判定的扇面重合。
 const a=new T.Vector3(where.x,where.y,where.z)
 const path=(s,x,h)=>{const p=o.t.sample(s,x,h);return new T.Vector3(p.x,p.y,p.z)}
 const q=slot.x
 const fan=new T.CubicBezierCurve3(a,path(slot.s-2,q+k*8,6.225),path(slot.s-3.1,q+k*2.271,.447),path(slot.s-1.16,q,.143))
 let verts=[],uv=[],ix=[]
 for(let i=0;i<5;i++){
  for(let j=0;j<=38;j++){
   const f=j/38,loc=fan.getPoint(f),l=verts.length/3
   let m=fan.getTangent(f).cross(new T.Vector3(0,0,1)).normalize()
   let w=.261+.223*cos(i*1.344)
   let side=(i-2)*.56*(1.-f)+.71*sin(i*2.+2*PI*f)*sin(f*PI)
   for(let d of [0,1]){
    let e=loc.clone().addScaledVector(m,side+(d-.5)*w)
    verts.push(e.x,e.y,e.z+(2-i)*.227*sin(f*PI))
    uv.push(f,i+d*.932)
   }
   if(j)ix.push(l-2,l,l-1,l-1,l,l+1)
  }
 }
 const mat=new T.ShaderMaterial({uniforms:{tick:o.clock,hit:{value:0}},vertexShader:`
 varying vec2 xy;
 uniform float tick;
 void main(){
  vec3 p=position;
  p.y+=.093*sin(uv.x*13.1-3.42*tick+uv.y*2.)*sin(3.14159*uv.x);
  xy=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,fragmentShader:`
 varying vec2 xy;
 uniform float tick,hit;
 void main(){
  float x=xy.x,seed=floor(xy.y);
  float pulse=fract(x*1.354-(tick+seed)*(.427+.072*seed));
  float a=pow(max(.0,sin(3.141593*pulse)),4.)*sin(x*3.141593);
  float w=.177+.286*a;
  a*=1.-smoothstep(.037,w,abs(fract(xy.y)-.466));
  gl_FragColor=vec4(mix(vec3(.526,1.34,1.248),vec3(1.918,.693,.156),hit),(.871+.129*hit)*a);
  #include <colorspace_fragment>
 }`,transparent:true,side:T.DoubleSide,forceSinglePass:true,depthWrite:false})
 let mesh=new T.Mesh(geom(verts,ix,uv),mat)
 mesh.renderOrder=2;o.scene.add(mesh)
 return (view,lift)=>{mesh.visible=view;mat.uniforms.hit.value=lift}
}
export function hillFans(o){
 const {model,at}=o
 const sets=bellows.map((slot,i)=>{
  const k=Math.sign(slot.x),scale=i?1.149:1.027
  const p=o.pos(slot.s+5.75,k,7.746*scale,-.141),yaw=p.theta+k*.761
  o.pad(p,yaw,10.553*scale,6.271*scale,'ci_wall',.317)
  o.free(p,7.57*scale,true)
  at('ci_windStand',p,yaw,scale)
  for(let d of [-1,1])o.lightAt(p,yaw,d*4.992*scale,9.394*scale,1.256*scale)
  const pivot=beside(p,yaw,0,hub*scale,.453*scale)
  at('ci_fins',pivot,yaw,scale)
  const jet=flow(o,beside(p,yaw,0,hub*scale,1.78*scale),slot,k)
  const set=model.ci_fins
  set.animated=true
  const e=set.data[set.data.length-1],m=e.mat.clone(),rot=new T.Matrix4()
  return (r,s,clay,prefs)=>{
   const near=Math.abs(s-slot.s)<127
   const dt=clay?.roll===i+1?r.t-clay.lit:7
   const kick=near&&dt<2?smooth(dt,.01,1.58):0
   const angle=k*(r.t*(i?1.483:1.217)+kick*TAU*3/9)
   e.mat.copy(m).multiply(rot.makeRotationZ(angle))
   jet(near&&prefs?.fx!==false,smooth(127-Math.abs(s-slot.s),0,33)*(1-smooth(dt,0,.739)))
  }
 })
 return (r,s,k,prefs)=>{for(const update of sets)update(r,s,k,prefs)}
}
