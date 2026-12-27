import * as T from 'three'
import {rng,smooth,mix,mod,clamp} from '../data.js'
import {PI,TAU,basic} from '../util.js'
import {Builder} from '../architecture.js'
import {buildPart} from './movingPart.js'
import {beam,jewel,carved} from './toolkit.js'
import {poolSpring as basin} from './shuStone.js'
const snow='#fff9e6',ivory='#efefdb',pale='#e6eadc',blue='#bdcdca',ochre='#da982b',ink='#1c3836'
const {sin,cos,abs,min,max}=Math
const sides=[-1,1]

// A pointed bill, folded neck and black trailing legs distinguish the
// birds from the paper gliders higher up the pass. The four parts share
// one draw call. Shoulder, wrist and outer primaries do not beat in phase.
function bird(P){
 const b=new Builder(P)
 jewel(b,0,.572,.006,.127,.129,.31,ivory,9,7)
 jewel(b,0,.597,.103,.128,.094,.287,pale,8,6)
 for(let k=-4;k<=4;k++){
  let x=k*.02,z=.431-.075*abs(k)*.25,h=.609+.006*sin(3*k)
  b.quad([x-.041,h,.183],[x+.037,h,.183],[x*1.172+.017,h-.033,z],[x*1.173-.019,h-.052,z],k%2?blue:ivory)
 }
 const leg=1,neck=2,wing=3
 for(let k of sides){
  let x=k*.051,ankle=[x,.224,.103]
  beam(b,[x,.522,.065],ankle,.0132,ink,.011,5,leg)
  beam(b,ankle,[x,.014,-.016],.0115,ink,.0081,5,leg)
  for(let j=-1;j<=1;j++)beam(b,[x,.014,-.016],[x+j*.039,.004,-.088],.0097,ochre,.004,4,leg)
 }
 carved(b,[[0,.547,-.168,.117],[0,.624,-.244,.068],[0,.708,-.287,.051],[0,.807,-.206,.037],[0,.913,-.176,.033],[0,.983,-.245,.043],[0,.997,-.308,.058]],snow,.048,7,4,neck)
 jewel(b,0,1.004,-.339,.065,.065,.088,snow,8,6,neck)
 beam(b,[0,1.001,-.382],[0,.973,-.651],.033,ochre,.0029,6,neck)
 for(let k of sides){
  jewel(b,k*.055,1.012,-.358,.012,.012,.012,ink,5,4,neck)
  beam(b,[0,1.03,-.283],[k*.02,.942,-.035],.017,ivory,.001,4,neck)
  // The wrist carries a fan of thin primary feathers. Overlap the
  // feather roots and split their tips, including the rear edge.
  const at=(u,v)=>{
   let y=.612+.091*sin(u*PI)-.051*u*u+.037*sin(v*PI)-.038*v
   let chord=.311+.114*sin(PI*u)-.144*u*u
   return [k*(.061+u*1.123),y,-.154+.081*cos(TAU*u)-.119*sin(PI*u)+.201*u*u+v*chord]
  }
  for(let j=0;j<15;j++){
   let a=j/15,z=(j+1)/15
   for(let i=0;i<3;i++){
    let f=i*.274,g=(i+1)*.274
    b.quad(at(a,f),at(z,f),at(z,g),at(a,g),i===2?ivory:snow,.967+.043*sin(.751*j)+.017*i,wing)
   }
   const prim=.219*smooth(z,.544,1)
   let end=(j%3===1?1.264:1.193)+.119*cos(.345*j)
   b.quad(at(a,.81),at(z,.81),at(z+prim,end-.036),at(a+.016+prim,end),j%2?ivory:pale,1,wing)
  }
 }
 return b.build()
}
function feather(){
 let m=basic('#fff',{side:T.DoubleSide,vertexColors:true})
 m.onBeforeCompile=sh=>{
  sh.vertexShader='attribute vec3 tileCode;attribute vec4 pads;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float phase=pads.x,open=pads.y,sweep=pads.z,leg=pads.w;
   if(tileCode.z>2.5){
    float k=sign(position.x);
    float r=abs(position.x)-.061;
    float outer=max(0.,r-.491);
    float a=phase-.263*r-.782*position.z;
    float flex=smoothstep(.25,1.2,r);
    float elbow=.236+sin(a)*(.372+.331*sweep)+.08*sweep;
    float wrist=.103+sin(a-.876)*(.54+.552*sweep);
    float width=min(.491,r)*cos(elbow)+outer*cos(wrist);
    float tip=min(.491,r)*sin(elbow)+outer*sin(wrist);
    float camber=(position.y-.612)*.71;
    vec3 stretched=vec3(k*(.061+width),.616+tip+camber,position.z+.097*flex*cos(a-.83));
    vec3 folded=vec3(k*(.124+camber*.611-.059*flex),.602+camber-.263*position.z,.378*r-.152+.194*position.z);
    transformed=mix(folded,stretched,open);
   }else if(tileCode.z>1.5){
    float tip=smoothstep(.613,.992,position.y);
    transformed.y-=tip*(.272*sweep-.021*cos(.182*phase)*(1.-open));
    transformed.z-=tip*(.193*sweep+.026*sin(.173*phase)*(1.-open));
   }else if(tileCode.z>.5){
    vec2 d=position.yz-vec2(.515,.062);
    float angle=-leg*1.412;
    transformed.yz=vec2(.515,.062)+mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*d;
   }
  `)
 }
 m.customProgramCacheKey=()=>'whiteWaterBird'
 return m
}

// Ease the acceleration and braking separately from the vertical arc.
// A short approach and a long flare keep the feet on the corresponding
// perch at both ends, regardless of how quickly a car goes by.
export function flight(u,offset){
 let run=clamp((u-.049)/.904)
 const smoothSpeed=v=>v<.133?v*v/.266:v>.867?1-.133-(1-v)*(1-v)/.266:v-.0665
 let d=smoothSpeed(run)/.867
 let rise=smooth(u,.058,.49)*(1-smooth(u,.595,.944))
 let open=smooth(u,0,.096)*(1-smooth(u,.933,1)),fly=smooth(u,.077,.25)*(1-smooth(u,.742,.937))
 let lift=max(0,sin(run*PI))
 let y=lift*(2.134+.417*sin(offset))+(3.276+.167*offset)*rise
 return {d,y,open,fly,leg:smooth(u,.111,.271)*(1-smooth(u,.716,.88))}
}
export function egretFlight(o){
 let {pack,t,at}=o,live=pack.asset(bird(o.P),feather())
 live.reach=193;live.contacts=true;live.animated=true
 if(__DEV__)live.tag='egrets'
 const flock=[]
 const R=rng(8795431)
 const perch=(s,x,h,scale)=>{
  let p=t.sample(s,x)
  p.y=basin.y+h
  at('jianCliff4',{...p,y:p.y-6.741},s*.916,scale,6.791,scale*.781)
  return p
 }
 const birds=[
  [8696,19.479,8751,18.178,1.431],[8702,25.445,8757,28.479,1.186],
  [8709,18.822,8764,18.783,1.318],[8712,31.225,8768,35.341,1.121],
  [8718,24.165,8774,28.187,1.241],[8725,18.384,8781,19.148,1.417]
 ]
 for(let [i,[s0,x0,s1,x1,size]] of birds.entries()){
  let a=perch(s0,x0,.301+.38*R(),1.143+.22*R())
  let z=perch(s1,x1,.272+.339*R(),1.076+.272*R())
  pack.at(live,a,-a.heading,size)
  let it=live.data.at(-1)
  it.pads=[0,0,0,0]
  let m=new T.Object3D()
  m.scale.setScalar(size)
  let offset=i*1.63
  flock.push({a,z,it,m,size,offset,start:i*.089,end:4.914+.161*R(),y0:s0,y1:s1,x0,x1,rate:2.721+R()*.527})
 }
 let begin=-1,prev=null,lastTime=-1
 return r=>{
  if(!r)return
  let s=mod(r.me.s,t.L)
  if(r!==prev||r.t<lastTime||s<8370||s>9164){
   begin=-1;prev=r
  }
  lastTime=r.t
  if(s<8370||s>9164)return
  let near=8703-clamp(1.438*r.me.v,41,116)
  if(begin<0&&s>near&&s<8826)begin=r.t
  for(let [i,{a,z,it,m,size,offset,start,end,y0,y1,x0,x1,rate}] of flock.entries()){
   let u=begin<0?0:clamp((r.t-begin-start)/end)
   let {d,y,open,fly,leg}=flight(u,offset)
   let x=mix(x0,x1,d)+2.066*sin(PI*d)*cos(offset+d*1.984)
   let p=t.sample(mix(y0,y1,d),x)
   let phase=TAU*(r.t*rate+.118*sin(5.69*r.t))+offset
   let bank=fly*cos(offset+PI*d)*.173
   m.position.set(p.x,mix(a.y,z.y,d)+y+.029*fly*cos(phase-.147),p.z)
   m.rotation.set(.117*sin(u*TAU)*open,-p.heading-Math.atan2(x1-x0,y1-y0)-bank*.487,bank,'YXZ')
   m.updateMatrix();it.mat.copy(m.matrix)
   it.b.center.copy(m.position);it.b.radius=size*2.148
   it.pads[0]=phase;it.pads[1]=open;it.pads[2]=fly;it.pads[3]=leg
  }
 }
}

// 富春的白鹭在外岸的系船桩上歇脚。先沿岸起飞，再向出弯方向爬升，
// 车手第一次看到它们时就能辨认折返内侧。翅膀、腕部和腿由上面同一套骨架驱动。
export function bankFlock(o,pin,wall){
 const {pack,t}=o,live=pack.asset(bird(o.P),feather())
 live.reach=217;live.contacts=true;live.animated=true
 if(__DEV__)live.tag='sandBankHerons'
 const group=[],v=new T.Object3D(),count=5
 const perch=buildPart(o,'willowCleave',b=>{
  b.pole(0,0,-13,14.83,.327,'#544236',.28,10)
  b.pole(0,0,1.633,.18,.308,'#b6905c',.322,10)
  b.pole(0,0,1.824,.042,.292,'#ac9061',.293,10)
  for(let i=0;i<3;i++)b.pole(0,0,1.241+i*.122,.099,.321,'#946843',.325,10)
 })
 const rise=(z,x,y)=>({x:wall.x+wall.right*x-wall.sin*z,y:wall.y+y,z:wall.z+wall.sin*x+wall.right*z})
 for(let i=0;i<count;i++){
  const z=1+(i+.424)*(pin.wall-3)/count,size=1.47+.21*sin(21.373*i)
  const bank=pin.axis+pin.half+9.7+i*.69,q=rise(z,bank,0)
  q.y=max(q.y,o.terrain.at(q.x,q.z)-.083);o.at(perch,q,-wall.heading)
  const y0=q.y-wall.y+1.866
  const p=rise(z,bank,y0)
  pack.at(live,p,-wall.heading,size)
  const it=live.data.at(-1)
  it.pads=[0,0,0,0]
  group.push({it,z,size,offset:i*2.117,bank,y0})
 }
 let start=-9,prev=-1
 return (time,eye)=>{
  const dx=eye.x-wall.x,dz=eye.z-wall.z
  const along=dz*wall.right-dx*wall.sin
  const across=dx*wall.right+dz*wall.sin
  const near=along> -49&&along<245&&Math.abs(across)<79
  if(time<prev-.001||!near)start=-9
  prev=time
  if(!near)return
  if(start<0&&along<155&&along>13&&across>-4)start=time
  for(let [i,{it,z,size,offset,bank,y0}] of group.entries()){
   let u=start<0?0:clamp((time-start-(count-1-i)*.087)/5.66)
   const lift=smooth(u,.01,.244),leg=smooth(u,.018,.207),spread=smooth(u,0,.092)
   const high=lift*(6.6+.24*i)+10.12*u+.617*lift*sin(offset+3.78*u)
   const y=high+y0,x=bank+pin.side*(57+3.14*i)*u*u+lift*.716*cos(offset+5.342*u)
   let p=rise(z-109*u+14.7*u*u,x,y)
   v.position.set(p.x,p.y,p.z)
   v.rotation.set(.243*sin(u*PI)*lift,-wall.heading-pin.side*.714*u,-pin.side*.091*lift,'YXZ')
   v.scale.setScalar(size);v.updateMatrix();it.mat.copy(v.matrix)
   it.b.center.copy(v.position);it.b.radius=size*2.25
   it.pads[0]=TAU*time*(2.21-.072*i)+offset
   it.pads[1]=spread;it.pads[2]=leg*(1-.88*smooth(u,.381,.679));it.pads[3]=leg
  }
 }
}
