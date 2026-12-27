import * as T from 'three'
import {PI,TAU,geom,basic,surface} from '../util.js'
import {rng,mod,clamp,smooth,mix} from '../data.js'
import {reefStart,reefEnd,travelTime,markS,podX,lead} from '../seaPursuit.js'
import {groundInk,path,leaf,gilt,cream,pitch,ruyi,wake} from './inkmarks.js'
import {leviathan} from './blueKun.js'
import {shellPost,pearlFloor} from './pearlBed.js'
import {buildPart} from './movingPart.js'
import {pen,spot,arcPen} from '../wash/nib.js'
const {min,max,abs,sin,cos,pow}=Math
// 水迹沿弯道投到石板上。前端随鲲游走，整个网格和纹理常驻，逐帧仅更新位置和水势。
function streamers(o){
 const map=leaf((g,w,h)=>{
  let R=rng(3928)
  for(let i=0;i<214;i++){
   let x=R()*w*.87+.07*w,y=R()*h
   g.globalAlpha=.18+.517*R()
   pen(g,[[x,y+186*R(),.446],[x+23*cos(y*.02),y,15*R()],[x,y-216*R(),.01]],i%2?'#76f7fb':'#cafff4',4+i,3,.774,9)
  }
  g.globalAlpha=.877
  for(let k of [-1,1]){
   g.save();g.translate(w/2,0);g.scale(k,1)
   for(let j=0;j<4;j++){
    let y=(j+.56)*h*.25
    ruyi(g,107,y,.933,cream,-.951)
    pen(g,[[30,y-96,.8],[113,y-49,12],[134,y+93,2]],'#eeffff',55+j,6)
    pen(g,[[144,y-73,0],[158,y+3,12],[137,y+64,.517]],'#679aff',621+j,4,.65)
   }
   g.restore()
  }
 },384,968)
 let start=reefStart-12,end=reefEnd+37
 const clock={value:0},position={value:0},pulse={value:0},amount={value:0}
 let tiles=[]
 for(let i=0;i<5;i++){
  let m=groundInk(map),length=(end-start)/5
  let p=path(o,m,start+(i+.5)*length,v=>podX(start+(i+v)*length),8.222,length,.048)
  m.forceSinglePass=true
  m.onBeforeCompile=gl=>{
   gl.uniforms.son=position;gl.uniforms.season=clock;gl.uniforms.tile={value:i}
   gl.uniforms.wet=pulse;gl.uniforms.strength=amount
   gl.fragmentShader='uniform float son;uniform float season;uniform float tile;uniform float wet;uniform float strength;\n'+gl.fragmentShader.replace('#include <map_fragment>',`
    float s=(vMapUv.y+tile)*112.4+3900.;
    float gap=son-s;
    if(gap<0.||gap>93.) discard;
    float fade=smoothstep(0.,13.,gap)*(1.-smoothstep(49.,92.,gap))*smoothstep(3900.,3918.,s);
    float line=abs(vMapUv.x-.5)*2.;
    float width=1.-smoothstep(.46,.91,line);
    vec2 coord=vec2(vMapUv.x,fract(s/36.23-season*.707));
    vec4 water=texture2D(map,coord);
    float w=sin(.794*s-season*13.17+vMapUv.x*3.69);
    vec3 col=mix(vec3(.012,.274,.498),water.rgb,.72*water.a);
    col+=wet*vec3(.274,.428,.31)*(.73+.26*w);
    float coverage=width*(.332+.413*water.a);
    float froth=1.-smoothstep(.0,.066,abs(line-.612+.032*w));
    col+=froth*vec3(.24,.59,.56);
    diffuseColor*=vec4(col,fade*strength*min(1.,coverage+.79*froth));
   `)
  }
  tiles.push(p)
 }
 return (r,p,active,wave)=>{
  for(let j=0;j<5;j++){
   let x=start+(j+1)*(end-start)/5
   tiles[j].visible=p>x-116&&p<x+111&&active>.002
  }
  clock.value=r.t;position.value=p;amount.value=active;pulse.value=wave
 }
}
function foam(o){
 let R=rng(67822)
 const N=204,obj=new T.Object3D()
 let g=leaf((g,w,h)=>{
  spot(g,64,64,53,'#94fffb25',0,1)
  arcPen(g,64,64,53,.14,TAU+.14,'#93fff6',6)
  arcPen(g,64,64,42,-3.06,-1.17,'#ffffff',18)
  arcPen(g,64,64,44,.12,2.37,'#50e0ff',10)
  spot(g,48,48,13,'#ffffff')
 },128)
 const glass=groundInk(g)
 glass.forceSinglePass=true
 let bubbles=new T.InstancedMesh(new T.PlaneGeometry(1,1),glass,N)
 o.scene.add(bubbles)
 bubbles.frustumCulled=false
 let data=Array.from({length:N},(_,i)=>[R(),i%2?1:-1,R(),R(),R(),R()])
 let p={}
 return (r,s,age,active)=>{
  bubbles.visible=active>.017
  if(!bubbles.visible)return
  let n=0,me=mod(r.me.s,r.map.L)
  let orient=-o.t.sample(me).heading
  for(let [d,k,h,rise,swirl,span] of data){
   let v=mod((.531+.353*h)*age+d,1)
   let q=s-7.976-83*v,u=(1.831+3.67*swirl)*v+rise*TAU
   if(q<reefStart-1||q<me-11)continue
   let y=(1-smooth(v,.0,.247))*(9.117+1.63*sin(4.721*r.t-3.26+v*6.83))+.164
   let x=podX(q)+k*(2.353+(3.714*span+.67)*(1-smooth(v,.05,.29)))+.683*cos(u)
   y+=.716*(1+sin(u+v*5))+.572*rise
   if(q-me<16&&abs(x-r.me.x)<1.697&&y>.716)continue
   let sz=(.074+.34*swirl**3)*active*(.39+.81*sin(PI*v))*smooth(v,0,.071)
   o.t.sample(q,x,y,p)
   obj.position.copy(p);obj.scale.set(sz,sz,1)
   obj.rotation.set(0,orient,.6*cos(v*2.79+d*7.36),'YXZ')
   obj.updateMatrix();bubbles.setMatrixAt(n++,obj.matrix)
  }
  bubbles.count=n;bubbles.instanceMatrix.needsUpdate=true
 }
}
export function whaleRace(o){
 let {fish,flash}=leviathan(o)
 let post=buildPart(o,'seaShell',shellPost)
 const floor=leaf(pearlFloor,768,384)
 for(let s of [reefStart,reefEnd]){
  let w=o.t.sample(s).width
  for(let k of [-1,1]){
   let p=o.t.sample(s,k*(w+2.374),0)
   o.at(post,p,-p.heading-k*.172,1)
  }
  path(o,floor,s,0,2*w-1,19.24,.045)
 }
 let stream=streamers(o),spray=foam(o)
 let silver=wake(o,'#d4fffb',79),gold=wake(o,'#ffd794',58)
 let q={}
 return r=>{
  let a=r.me,s=mod(a.s,r.map.L),h=a.roadArt?.ray
  let age=h?r.t-h.launch:(s-reefStart)/69.4
  let p=markS(age)
  let after=max(0,age-travelTime)
  let near=!(a.route||s<reefStart-136||s>reefEnd+99||age>travelTime+1.87||p-s>164||p-s< -73)
  let entry=smooth(age,-1.48,.631),dive=smooth(after,0,1.55)
  let glow=h?.over?1-smooth(r.t-h.pass,0,1):0
  let on=near?smooth(age,-.28,.376)*(1-dive)*(1-smooth(s-p,0,27)):0
  fish.visible=near
  if(near){
   let x=podX(p)+.548*sin(age*2.323)-24.9*(1-entry)-28.881*dive
   let height=9.861+.382*cos(age*3.19)-.317*dive+.412*glow+2.743*(1-smooth(p-s,7,38))
   o.t.sample(p,x,height,q)
   fish.position.copy(q)
   let turn=.074*sin(age*1.875)-1.143*(1-entry)+1.44*dive-.396*sin((p-3989)*PI/186.73)
   fish.rotation.set(q.pitch+.041*sin(age*3.19+.87)-.15*dive,-q.heading+turn,.159*sin(age*2.31)+.29*(1-entry)+dive*.571,'YXZ')
   flash.value=glow
  }
  stream(r,p,on,h?.draft||0)
  spray(r,p,age,on)
  let signal=a.roadArt?.signal,d=signal?.key==='ray'?r.t-signal.t:11
  silver(r,signal?.stage==='call'?11:d,signal?.stage==='wake'?.638:.911)
  gold(r,signal?.stage==='overtake'?d:11,1)
 }
}
