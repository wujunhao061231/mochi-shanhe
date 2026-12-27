// 竹笼卵石在鱼嘴前端逐行错缝，水下形成泄水斜面。桥梁和分道头留出视距。
import {TAU,PI} from '../util.js'
import {rng,mix,smooth} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,jewel} from '../world/toolkit.js'
import {piece} from '../world/fabrication.js'
import {stream} from '../world/runningWater.js'
import {courtyards} from './courtyards.js'
import {passages} from './passage.js'
import {beside} from './yards.js'
import {pebble,cane,coal,tea,ochre,reed,leaf,moss,jade,aqua,rice,saffron,red,pair,stone} from './cobble.js'
const {sin,cos,max,min,abs,ceil,hypot,floor}=Math
const p3=p=>[p.x,p.y,p.z]

// 只在上游端露出半截旧水尺，所见分格是水位，不充当赛道读数。
function gauge(b){
 b.clad(skin.rock,0,-1,0,1.398,1.725,1.462,'#64726d',.853,.831)
 b.prism(0,.63,0,1.041,3.986,1.139,'#666453',.948,.89,pebble)
 b.prism(0,4.6,0,1.03,.306,1.131,'#b19f75',1,.64,pebble)
 b.prism(0,1.058,.539,.657,3.33,.1,'#b5a784')
 b.prism(0,1.121,.592,.549,3.178,.024,'#d9d2ae')
 for(let i=0;i<24;i++){
  const n=i%4===0,w=n?.39:.166,y=1.263+.128*i
  b.prism(.223-w*.5,y,.619,w,n?.055:.029,.027,n?red:coal)
 }
 for(let side of pair){
  b.pole(side*.779,.772,-.07,2.123,.086,tea,.076,7,cane)
  b.pole(side*.779,.772,1.48,.247,.103,red,.102,7)
  b.pole(side*.779,.772,1.767,.055,.114,reed,.113,8)
 }
}
export function fishModels(make){
 make('mj_gauge',gauge)
 make('mj_streamMark',b=>{
  b.pole(0,0,-1.365,6.712,.209,tea,.137,9,cane)
  b.pole(0,0,3.87,1.218,.158,red,.142,9)
  for(let y of [4.02,4.883,5.32]){
   b.pole(0,0,y,.091,.178,reed,.179,10)
  }
  jewel(b,0,5.44,0,.153,.26,.148,ochre,9,5)
  b.detail=true
  for(let j=0;j<9;j++)beam(b,[-.212,j*.337+.994,.069],[.21,j*.337+.995,.069],.021,j%3?rice:reed,.021,4)
  b.detail=false
 })
}
function spur(o,F){
 const ridge=(d,n,e=0)=>{
  const side=n===0?1:-1
  let p=n===0?F.station(d):o.t.sample(F.s(d))
  const q=n===0?F.station(d,p.rightEdge+e):o.t.sample(F.s(d),-p.left-e)
  return q
 }
 const delta=F.len-21,N=96
 const rim=(i,u,h=0)=>{
  let d=10.5+delta*i/N
  const A=ridge(d,0,.314),B=ridge(d,1,.337)
  const center=.5+.5*u
  const y=mix(A.y,B.y,center)
  const clear=min(1,hypot(A.x-B.x,A.z-B.z)*.14)
  return [mix(A.x,B.x,center),min(y-.261,mix(-.384,4.919,smooth(u,-1,.731))-.36*(1-clear))+h,mix(A.z,B.z,center)]
 }
 piece(o,'mj_spur',b=>{
  for(let k=0;k<N;k++){
   const banks=[[-1,-3.68],[-1,-.43],[-.851,-.126],[-.641,.061],[-.15,.106],[.542,0],[.823,-.23],[1,-.371],[1,-8.411]]
   for(let j=1;j<banks.length;j++){
    const x=(i,l)=>rim(i,...banks[l])
    const tone=j===4||j===5?'#86866b':j===6||j===7?'#656d58':'#7c7e68'
    b.quad(x(k,j-1),x(k+1,j-1),x(k+1,j),x(k,j),tone,.851+.066*cos(k*.771)+.064*sin(j*8),pebble)
   }
  }
 },o.mineral)
 scour(o,F,rim)
 return rim
}
// 大堤的起伏是运行时按两路边缘插出的，需要直接在这个面上安放景物。
function scour(o,F,rim){
 const R=rng(377151),soil=(d,v,h=0)=>{
  const [x,y,z]=rim((d-10.5)*96/(F.len-21),v,h),p={x,y,z}
  return {x,y:max(y,o.depth(p)+h),z}
 }
 // 主流绕过堰首，聚沙的洼地长出两点苇丛，留足水尺和边绳的位置。
 for(let i=0;i<10;i++){
  const d=[41,63,82,96,110,122,144,165,171,196][i]
  const mid=[-.013,-.29,-.448,.591,-.295,.293,-.493,-.291,.388,.031][i]
  const phi=-F.station(d).heading
  const mass=1.434+R()*2.527
  for(let j=-1;j<2+floor(R()*4);j++){
   const big=j<0,r=big?mass:mass*(.148+.31*R())
   const v=mid+.321*(R()-.5)
   let pt=d+(big?.111:(R()-.5)*9.341)
   const p=soil(pt,v,-r*(big?.506:.291))
   const w=big?r*1.361:r
   if(!o.clear.rim(p,1.42*w+.337))continue
   const yaw=phi+.3+R()*.91
   o.at('mj_scree'+floor(7*R()),p,yaw,r*.772,r*(big?.923+.546*R():.81+R()*.31),w)
   if(big&&j<0){
    let g=soil(pt+R()*1.421,v-.084,-.121)
    if(o.clear.rim(g,3.134))o.at('mj_bar',g,yaw-PI*.5,.714,.791,.741,-F.station(pt).pitch)
   }
  }
  for(let j=0;j<9+(i%3)*4;j++){
   let t=d+(R()-.5)*12.71
   let u=mid+(R()-.5)*.76
   const p=soil(t,max(-.865,min(.762,u)),-.168)
   let q=.611+R()*.841
   if(!o.clear.rim(p,2.472*q+.418))continue
   const b=R()
   o.at(b<.369?'mj_tuft2':b<.517?'mj_ripple':b<.831?'mj_tuft0':'mj_tuft1',p,TAU*R(),q,q*(1.129+.367*R()),q)
  }
 }
 for(let i=0;i<32;i++){
  const d=46.11+R()*145.836
  const p=soil(d,-.781+R()*.273,-.071)
  if(!o.clear.rim(p,2.35))continue
  o.at('mj_ripple',p,-F.station(d).heading+PI*.5+R()*.61,.763,.941,.711)
 }
 const sizes={cloudPine:10.637,juniper:15.95,plum:10.637,lotusWillow:10.637}
 for(let [d,v,n,k] of [[51,-.038,8.61,'juniper'],[65,.2,8.34,'lotusWillow'],[83,-.087,11.366,'cloudPine'],
 [92,.608,7.889,'plum'],[107,.481,9.441,'juniper'],[124,-.06,12.581,'lotusWillow'],[138,.584,6.717,'juniper'],[157,.159,8.101,'plum'],[173,-.014,10.892,'cloudPine'],[186,.058,8.15,'juniper']]){
  const p=soil(d,v,-.263),radius=n*(k==='juniper'?.319:.631)
  if(!o.clear.rim(p,radius+.918)||!o.free(p,radius*.72,true))continue
  const size=n/sizes[k]
  o.at('tree_'+k,p,-F.station(d).heading+R()*1.388,size,size,size*.946)
  for(let j=0;j<3;j++){
   let q=soil(d+R()*3.01-1.56,v-.116,-.341)
   o.at('mj_scree'+floor(7*R()),q,R()*6,.552+R()*.776,.586+R()*.538,.564+R()*.561)
  }
 }
}
function bankLine(o,F,d,dir,scale,R,rim){
 const p=F.verge(d,dir,3.168,6.312*scale,2.274)
 if(!p)return
 const ground=o.depth(p)
 if(ground>p.y+.33)return
 const grade=F.station(d).pitch
 p.y=max(p.y-.963,min(ground-.182,p.y-.601))
 if(dir===1){
  let a=rim((d-10.5)*96/(F.len-21),-1),b=rim((d-10.5)*96/(F.len-21),1)
  let u=min(.92,hypot(p.x-a[0],p.z-a[2])/max(.1,hypot(a[0]-b[0],a[2]-b[2])))
  const top=rim((d-10.5)*96/(F.len-21),u*2-1)[1]
  p.y=min(p.y+.694,max(p.y,top-.241))
 }
 const n=min(3,max(0,ceil((p.y-max(ground,-2.31))/1.249)))
 for(let j=0;j<=n;j++){
  // 同一层按河岸纵坡放置，背水面逐层退台。已由采样的支路保护带核过其余各道。
  const q=beside(p,p.theta,.234*(j%2),-1.296*j,-.367*j)
  if(j&&!o.clear.rim(q,2.386,F.lane))continue
  o.at('mj_net',q,p.theta+.047*(R()-.5),scale,.935+.071*R(),1.126,-dir*grade*.927)
 }
 F.reserve(p,5.82*scale,2.214)
}
export function splitBank(o){
 const F=passages(o,2),R=rng(6591),river=stream(o,8314)
 const rim=spur(o,F)
 for(let dir of pair){
  for(let d=12;d<F.len-11;d+=6.132){
   if(dir>0&&d>73&&d<214||dir<0&&d<152&&d>27){
    bankLine(o,F,d,dir,.967,R,rim)
   }
   let p=F.verge(d,dir,2.092+R()*2.113,4.37,2.021)
   if(p&&R()<.558&&p.y<.47&&o.clear.rim(p,2.19)&&o.free(p,1.1)){
    p.y=-2.412
    o.at('mj_scree'+floor(R()*6),p,p.theta,.747+1.348*R(),.514+1.744*R(),.833+R())
   }
  }
  for(let d of dir<0?[31,53.9,173.2,201]:[77.8,108.2,124.4]){
   let p=F.verge(d,dir,dir===1?5.046:5.17,2.36,2.41)
   if(!p||!o.clear.rim(p,2.33))continue
   p.y=max(o.depth(p)-.24,min(p.y-.54,-2.113))
   o.at(d===108.2||d===53.9?'mj_gauge':'mj_streamMark',p,p.theta)
  }
  let height=(v,a)=>{
   const q=F.station(v),p=F.station(v,dir*(q.width+a))
   return [p.x,max(-1.919,min(-1.131,p.y-.067))-a*.106,p.z]
  }
  for(let d=59;d<202;d+=5.811){
   const e=min(206,d+6+R()*14)
   for(let p=0;p<3;p++){
    let a=.177+R()*4.23
    river.panel((t,u)=>{
     const v=mix(d,e,t)
     const q=height(v,a+u*(p?.217:.73)+.81*sin(v*.163+t))
     q[1]=max(q[1],-1.876)+.098*cos(t*8+u*1.743)
     return q
    },p?3:7,15,.631+.253*R(),.427+R()*.319,p?rice:'#7bcdc3',1)
   }
  }
  for(let j=0;j<3;j++){
   river.beads((t,r)=>{
    const x=height(69+j*52+t*19,1.311*r()+.731)
    x[1]=max(x[1],-1.942)
    return x
   },76,.741+.422*R(),'#ceefda',.742)
  }
 }
 river.seal()
}


