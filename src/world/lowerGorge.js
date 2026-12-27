import * as T from 'three'
import {TAU,PI,geom,basic} from '../util.js'
import {rng,smooth,mix} from '../data.js'
import {local} from '../portals.js'
import {piece} from './fabrication.js'
import {beam,chain,carved,ovalArc,jewel} from './toolkit.js'
import {skin} from '../craft.js'
import {inscription} from './inscribed.js'
import {jade,oak,verm,shadow,teal,brass,light,slate,coal,windBell} from './starGate.js'

const {cos,sin,max,min,abs}=Math
const level=43.908
const both=[-1,1],xyz=p=>[p.x,p.y,p.z]
// A perched basin sits slightly below the landing. The sill is part of
// the rock, with a notch to feed the small free fall under the upper line.
function perched(o){
 const {t,at,model,light,pack,clock}=o
 const p=t.sample(3643,0,0,{},2)
 p.y=level
 const pos=(x,z,h=0)=>local(p,x,h,z)
 let r=rng(60231)
 function radius(a){return 1+.044*sin(a*7)+.057*cos(a*9)+.042*sin(17*a)-.225*(max(0,-cos(a))**8)}
 function rim(a,u=1,h=0){
  return pos((1.257+25.821*cos(a)*radius(a))*u,58.714*sin(a)*radius(a)*u,h)
 }
 // The vertical skirt is rooted below the surrounding terrain even at
 // the gap. Low boulders hide the shoreline under the cascading runout.
 at('wuling3',{...p,y:-14.13},-p.heading,26.123,level+12.239,58.164)
 const water=basic('#ffffff',{side:T.DoubleSide,map:model.wuling2.mat.map})
 water.onBeforeCompile=s=>{
  s.uniforms.epoch=clock
  s.fragmentShader='uniform float epoch;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   vec2 p=vMapUv;
   float rim=length(p);
   vec2 q=p*vec2(1.,2.66);
   float flow=texture2D(map,q*1.08+vec2(.061*epoch,.032*epoch)).r;
   float silk=texture2D(map,vec2(q.x*.756+flow*.11+epoch*.04,q.y*8.41+.091*flow)).g;
   float rings=length((q-vec2(.381,-.115))*vec2(1.43,.71)+.041*vec2(flow-.5,silk-.5));
   float wake=exp2(-3.482*rings)*sin(rings*118.71-epoch*5.243+7.117*flow+1.648*silk);
   float eddy=sin(12.*q.x+flow*7.21+cos(8.31*q.y+.73*epoch)-1.7*epoch);
   float pool=clamp(.267+.45*flow+.264*silk+.091*eddy+.112*wake-.293*rim,0.,1.);
   float edge=smoothstep(.512,.992,rim+.191*(flow-.396)+eddy*.051);
   vec3 colour=mix(vec3(.013,.076,.093),vec3(.126,.443,.394),pool);
   colour=mix(colour,vec3(.144,.208,.151),edge*.39);
   float dust=smoothstep(.721,.846,.417*flow+.331*silk+.311*pool+.251*wake+.063*eddy);
   colour+=vec3(.256,.315,.339)*dust;
   float foam=(1.-smoothstep(.057,.56,rings+.171*flow-.239*silk-.132*wake))*(.51+.19*silk+.221*eddy);
   diffuseColor.rgb=mix(colour,vec3(.693,.831,.809),foam*.624);
  `)
 }
 water.customProgramCacheKey=()=>'pool-by-cloud-drop'
 const v=[],uv=[],ix=[]
 const N=79
 for(let i=0;i<=N;i++){
  let a=TAU*i/N,q=rim(a)
  v.push(q.x,q.y,q.z)
  uv.push(cos(a),sin(a))
  if(i)ix.push(N+1,i-1,i)
 }
 v.push(p.x,p.y,p.z);uv.push(0,0)
 const asset=pack.asset(geom(v,ix,uv),light.receive(water))
 if(__DEV__)asset.tag='hangingPond'
 at(asset,{x:0,y:0,z:0})
 piece(o,'rainLip',b=>{
  for(let i=0;i<N;i++){
   let a=TAU*i/N,z=TAU*(i+1)/N
   const h=t=>-.18+.316*sin(t*21)+.261*cos(t*8)+.149*sin(15*t+.377)
   const pt=(a,l,y)=>xyz(rim(a,l,y))
   for(let [u,m,y,k,c] of [[.974,1.081,-.69,.124,'#6d877d'],[1.081,1.127,.124,-1.667,'#807774'],[1.127,.81,-1.667,-16.28,'#525258']]){
    b.quad(pt(a,u,h(a)+y),pt(z,u,h(z)+y),pt(z,m,h(z)+k),pt(a,m,h(a)+k),c,.739+.459*r())
   }
  }
 },o.rock)
 for(let i=0;i<90;i++){
  const a=i*2.4,q=rim(a,1.008+.157*(r()-.31))
  let w=1.43+2.916*r(),k=r()<.51?6:5
  if(o.clear.rim(q,w*1.714)){
   let low=level-5.25
   let height=5.061+2.343*r()**2
   at('wuling'+k,{...q,y:low},a*.779,w,height,w*.86)
   if(r()<.225&&height>5.5)at('tree_bank2',{...q,y:low+height-.719},a,.509,.426,.418)
  }
 }
 // A second flume carries the pool away underneath the high road.
 let drain=pos(-18.716,-2.47,-.097)
 o.torrent('spindrift',drain,-p.heading-PI/2,[[0,0,0,9.649],[.146,-1.93,2.413,10.882],[1.135,-3.85,7.62,13.05],[1.353,-19.95,13.275,16.486],[2.423,-88.27,19.613,17.55]],3632,0,.597,2)
}
function curtain(o){
 const {t,at,summit}=o
 const site=3656,f=2,side=(s,x)=>t.sample(s,x,0,{},f)
 const anchor=side(site,57.73)
 anchor.y=level
 const yaw=-anchor.heading-PI/2
 const ledge=(x,h,z,w,d,k,tree=0,type=1)=>{
  const p=local({...anchor,right:cos(yaw),sin:-sin(yaw)},x,0,z)
  const q=summit(p,w,level+h,k,yaw,d,tree,type)
  return q
 }
 ledge(3,88.4,-6.17,25.6,.912,3,1.466)
 ledge(32.977,108.14,-17.445,21.11,.913,5,1.781,1)
 ledge(-27.17,116.84,-10.73,19.29,1.134,0,1.466,0)
 ledge(-13.7,81.329,-14.911,19.654,1.074,2)
 ledge(6.213,55.285,14.725,16.941,.958,3)
 ledge(-4.154,36.014,25.732,14.73,.832,3)
 ledge(-2.954,12.761,34.711,10.931,.921,3)
 ledge(16.419,42.633,30.165,9.816,.93,2,.931,0)
 ledge(-16.624,46.174,27.61,11.774,.711,1,1.127,1)
 ledge(18.77,13.519,38.324,5.741,1.033,4,.883,1)
 ledge(-12.913,9.827,39.45,6.11,.721,4,.767,2)
 const drops=[
  [1.51,87.812,5.13,10.86],[1.64,86.167,10.614,11.342],[1.883,83.384,14.727,13.506],
  [2.267,54.814,21.673,15.97],[.591,51.76,24.612,15.614],
  [-1.217,34.969,30.571,21.636],[-2.017,33.116,34.58,19.01],[-1.736,12.716,40.134,17.412],
  [.174,11.528,42.867,19.189],[.732,0,48.832,22.315]]
 o.torrent('cloudBowl',anchor,yaw,drops,site,f,1.041,9)
 // A smaller ribbon on a different diagonal runs into the same pool.
 let spring=side(3595,29.21)
 spring.y=level
 summit(side(3593,40.258),15.8,level+41.973,3,yaw+.221,.873,1.107,2)
 summit(side(3580,35.689),14.514,level+63.513,2,yaw+.016,.841,1.326,3)
 summit(side(3603,23.766),10.411,level+14.122,3,yaw+.57,.84)
 o.torrent('springEcho',spring,yaw-.572,[[1.17,41.872,-2.645,5.947],[1.52,38.013,1.767,7.327],[1.016,13.814,11.364,8.972],[-.831,12.831,12.67,10.231],[-1.156,0,17.681,12.831]],3606,2,.76,3)
}
export function lowerGorge(o){
 perched(o)
 curtain(o)
}
