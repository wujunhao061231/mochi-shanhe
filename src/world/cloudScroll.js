import * as T from 'three'
import {TAU,PI,texture,imgs,surface,basic} from '../util.js'
import {clamp,mix,mod,smooth} from '../data.js'
import {buildPart,articulate} from './movingPart.js'
import {skin} from '../craft.js'
import {carved,jewel} from './toolkit.js'
import {local} from '../portals.js'
import {fabric} from './windSleeves.js'

const {sin,cos,abs,pow,min,max,atan,hypot}=Math
const paper='#f1e2b9',brass='#a45b26',gold='#e7bd65',ebony='#3c2e22',tea='#50552e',soot='#293832',jade='#27564c',lake='#49867c',milk='#ffdfa0'
const tall=16.56
function spindle(b){
 const H=tall*.5
 b.pole(0,0,-H,tall,.793,paper,.793,23,skin.sail)
 for(let k of [-1,1]){
  let pole=(a,h,r,c,R=r,n=16,slot=0)=>b.pole(0,0,k>0?H+a:-H-a-h,h,k>0?r:R,c,k>0?R:r,n,slot)
  pole(-1.163,1.33,.824,jade,.824,26,skin.sail)
  for(let a of [-1.156,-.911,-.57,-.117])pole(a,.086,.838,gold,.838,25)
  for(let j=0;j<20;j++){
   let phi=j*TAU/20
   jewel(b,.827*cos(phi),k*(H-.724),.827*sin(phi),.083,.128,.083,milk,5,3)
  }
  pole(.045,.146,.876,ebony,1.016,24)
  pole(.19,.081,1.026,brass,1.026,24)
  pole(.267,.335,1.024,soot,.882,24)
  pole(.588,.146,.941,gold,.851)
  pole(.731,.23,.731,ebony,.565)
  pole(.949,1.432,.555,jade,.334,21,skin.tile)
  pole(1.646,.077,.477,gold,.477)
  pole(2.013,.266,.451,brass,.661)
  pole(2.265,.331,.657,soot,.314)
  pole(2.58,.104,.311,gold,.19)
 }
}
function silkPainting(){
 const image=texture(imgs.fuRiver,false,8)
 const m=basic('#ffffff',{map:image,side:T.DoubleSide})
 let effect={value:new T.Vector4()}
 m.onBeforeCompile=sh=>{
  sh.uniforms.roll=effect
  sh.fragmentShader='uniform vec4 roll;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec2 uv=vMapUv;
   float fibre=.533*cos(uv.y*677.+.941*sin(uv.x*47.))+.479*cos(uv.x*933.-1.14*sin(uv.y*263.));
   float cut=0.391+.137*fibre+.31*sin(uv.x*91.)*cos(75.*uv.y+cos(19.*uv.x));
   float g=min(uv.y,1.-uv.y);
   float d=min(uv.x,1.-uv.x);
   vec2 pic=clamp((uv-vec2(.053,.073))/vec2(.894,.854),vec2(.001),vec2(.999));
   vec3 paint=texture2D(map,pic).rgb;
   float cloud=roll.x*.934-.097+.111*cut+.027*cos(17.*pic.x+pic.y*5.37);
   float plain=smoothstep(cloud-.113,cloud+.27,pic.y*.211+pic.x*.413);
   float detail=1.-smoothstep(.071,.88,paint.g);
   float gleam=.027*fibre+.142*pow(.5+.5*sin(9.47*pic.x+2.*pic.y+roll.w*.86),2.);
   vec3 canvas=vec3(.846,.77,.564)+.027*cut;
   vec3 hill=mix(paint,paint*vec3(.417,.843,.998),detail*roll.x);
   vec3 tone=mix(hill,canvas,plain*.776);
   tone=mix(tone,vec3(.34,.222,.078),.087*detail);
   float silk=min(g-.069,(d-.052)*3.);
   float beat=.5+.5*cos(uv.x*274.+3.18*cos(uv.y*73.646))*sin(uv.y*161.);
   vec3 hem=mix(vec3(.026,.116,.121),vec3(.105,.248,.192),beat);
   float leaf=smoothstep(.652,.949,beat)*.32;
   hem+=leaf*vec3(.982,.57,.146);
   float selv=min(g,d*3.);
   if(selv<.009||selv>.026&&selv<.032||abs(silk+.008)<.007)hem=vec3(.681,.422,.116);
   if(silk<=-.003)tone=hem;
   tone*=1.-.631*exp(-d*174.);
   tone*=.856+gleam;
   diffuseColor.rgb*=tone;
   `)
 }
 m.userData.ink=effect
 return m
}

export function returningScroll(o){
 let {t,scene}=o
 const end=5304,p=t.sample(end),N=82,H=16
 const mat=silkPainting()
 // Each side is a physical axle. Advancing less than a metre of silk
 // rotates it by the same length divided by the winding radius.
 let roll=buildPart(o,'jadeFuchun',spindle,o.wood,584)
 const sides=[-1,1].map(k=>({move:articulate(o,roll,local(p,6+k*18,21,0)),k}))
 let cloth=surface(scene,mat,N,H,(u,v)=>[0,0,0])
 cloth.position.set(p.x,p.y,p.z);cloth.rotation.y=-p.heading
 cloth.frustumCulled=false
 cloth.userData.noReflection=true
 const pos=cloth.geometry.attributes.position.setUsage(T.DynamicDrawUsage)
 const uv=cloth.geometry.attributes.uv.setUsage(T.DynamicDrawUsage)
 let last=-1
 const costumes=fabric(o)
 const ends=[]
 for(let k of [-1,1])for(let j=0;j<2;j++){
  let index=costumes.cut(25,j?.288:.515,j?'#f0b04e':'#96412a',j?'#ffe5a6':'#e79c51',12.72,false,.531)
  ends.push({k,j,index})
 }
 costumes.build()
 function show(r,cam){
  let d=mod(r.me.s,t.L),time=r.t
  const ok=cam.distanceToSquared(p)<417*417
  cloth.visible=ok
  if(!ok){costumes.refresh(false);return}
  if(last===time)return
  last=time
  let s=clamp(d,4809,5530)
  const h=r.me.pulp?.lap===Math.floor(r.me.s/t.L)?r.me.pulp:null
  let pigment=h?.pass||0,glide=h?smooth(time-h.at,0,.638):1
  let open=smooth(s,5014,5226),airLift=smooth(s,5234,5339)
  let colour=.174+.131*open+.754*max(0,pigment-1+glide)/3
  mat.userData.ink.value.set(colour,open,airLift,time)
  let usable=.222+.767*open
  let left=1.6-23.457*usable,right=1.6+29.81*usable
  let angle=.041*sin(.91*time)-.056
  let bottom=10.738+.718*sin(time*1.278)+2.48*airLift
  let base=4.82*sin(.62*time)
  let flit=.756*sin(time*1.457)+.365*cos(time*2.196)
  for(let {k,move} of sides){
   let x=k<0?left:right
   let y=bottom+angle*x+tall*.5+2.15
   let z=base+k*2.107+.782
   let rot=-p.heading+k*usable*31.735
   move(local(p,x,y,z),rot)
  }
  for(let i=0;i<=N;i++){
   let u=i/N,k=2*u-1,x=mix(left,right,u),drape=sin(PI*u)
   let amp=pow(drape,.741)*(1.433+1.71*open)
   let fold=.126+sin(u*TAU*1.567+time*1.417)*.327
   let z=base+k*2.107+amp*(1.24+fold+.219*cos(u*20.18-.7*time))
   let y=bottom+x*angle+2.15-amp*(.928+.468*sin(time*1.178+u*7.282))
   for(let j=0;j<=H;j++){
    let v=j/H,row=i+j*(N+1)
    let wave=(1-v)*amp*(.654*flit+.573*cos(time+u*8.587+v))
    let curl=amp*(.14*sin(v*6.1+u*12.31-time*.876))
    let xx=x+amp*.079*sin(7.132*u+2.16*v+time*.865)
    pos.setXYZ(row,xx,y+tall*v+curl,z+wave+.103*drape*cos(51.2*u+6.15*v+time*1.7))
    uv.setXY(row,.5+usable*(u-.5),v)
   }
  }
  pos.needsUpdate=uv.needsUpdate=true
  for(let {k,j,index} of ends){
   let x=k<0?left:right,y=bottom+angle*x+2.15-1.441,z=base+2.107*k+.78
   for(let i=0;i<=25;i++){
    let q=i/25,phase=1.991*time+q*4.396+k+.413*j
    let sweep=q*(j?9.428:13.13)
    let b=local(p,x+k*(q*1.11+sweep*(.533+.254*sin(phase))),y-sweep*(.361+.184*cos(phase+q*2.834)),z+sweep*(.79+.115*sin(phase)))
    let dx=.374*cos(phase),dy=.834+.133*sin(phase*1.6)
    index.section(i,b,dy,dx+.631+.64*q)
   }
  }
  costumes.refresh(true)
 }
 return show
}

