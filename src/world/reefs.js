import {PI,TAU,V} from '../util.js'
import {mix,clamp,rng,smooth} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,relief,jewel,ovalArc} from './toolkit.js'
import {wellOfLight} from './sunbeams.js'
import {seaFan,seaBloom} from './coral.js'
import {shoreStone} from './shoreStone.js'
import {shoals} from './shoals.js'
const pale='#c8dac5',ink='#152f33',stone='#557574',teal='#219788',azure='#24aaba',deep='#223e48',gold='#e0ad4e',shell='#fff4be',vermilion='#d86a42'
const sin=Math.sin,cos=Math.cos,abs=Math.abs
function pearl(b,x,y,z,r){
 jewel(b,x,y,z,r,r,r,'#ecffd5',12,6)
 for(let k of [-1,1]){
  const t=y+k*r*.81
  b.pole(x,z,t,r*.113,r*.61,gold,r*.61,10)
  b.pole(x,z,t+.13*k*r,r*.44*k,r*.75,teal,r*.21,8)
 }
}
function waveScroll(b,x,y,z,s,w,h,col){
 let pts=[]
 for(let i=0;i<=28;i++){
  let t=i/28,u=TAU*(1.286*t-.24),size=1-.889*t
  pts.push([x+s*w*cos(u)*size,y+h*sin(u)*size,z,w*(.054+.043*sin(t*PI))*(1-.883*t)])
 }
 chain(b,pts,col,.057,4)
}
function guardian(b,left){
 let d=left?-1:1
 // Sea carp, with a tilted head and a forked bronze tail.
 const spine=(u,q=0)=>[d*(4.15+u*6.42),11.89-2.71*u+sin(u*PI*1.5)*.639+q,1.092]
 const form=(u,v)=>{
  const [x,y,z]=spine(u)
  let a=v*TAU,r=(sin(PI*u)**.561)*(1.189-u*.69)+.105
  return [x,y+r*cos(a),z+r*.612*sin(a)]
 }
 relief(b,form,21,10,(u,v)=>u<.21?teal:u>.79?'#199888':v>.41&&v<.61?gold:'#388888',0,(u,v)=>.861+.166*sin(v*TAU)+(u<.42?.107:0))
 for(let side of [-1,1]){
  const [x,y,z]=spine(.986)
  const tail=[[x,y,z],[x+d*.566,y+.398*side,z],[x-.04*d,y+side*1.03,z],[x+d*.86,y+side*1.973,z-.14]]
  chain(b,tail.map((p,i)=>[...p,[.24,.33,.224,.003][i]]),gold,.136,6)
  beam(b,[d*4.37,12.13,1.218],[d*3.46,12.84,1.44],.011,gold,.109)
  beam(b,[d*3.46,12.84,1.44],[d*3.47,13.207,1.245],.103,gold,.006)
 }
 jewel(b,d*5.184,12.069,1.476,.194,.186,.068,gold)
 jewel(b,d*5.186,12.068,1.54,.113,.108,.052,ink)
 for(let i=0;i<6;i++){
  let x=.251+i*.092,p=[]
  for(let j=0;j<8;j++)p.push(form(x-.021*sin(j*PI/7),.05+j*.064))
  chain(b,p,gold,.033,4)
 }
}
function tideRing(b,p,full){
 const rx=12.24,ry=10.22,base=1.471
 // A pointed drip line above the voussoirs and a second, recessed inner ring.
 for(let [depth,width,offset,rise,col] of [[1.33,1.074,0,0,stone],[1.39,.256,-.282,-.21,gold],[1.45,.331,.018,0,teal],[1.379,.22,1.13,.879,pale]]){
  let arch=(a,z,n)=>[(rx+n+offset)*cos(a),base+(ry+rise+n*.774)*sin(a),z]
  const count=full?33:25
  for(let i=0;i<count;i++){
   let a=i/count*PI+.0015,e=(i+1)/count*PI-.0015
   const tone=i%4===0?.782:i%3===1?1.033:.921
   for(let u of [-1,1]){
    b.quad(arch(a,u*depth,0),arch(e,u*depth,0),arch(e,u*depth,width),arch(a,u*depth,width),col,tone,width>=1?skin.rail:0)
   }
   for(let k of [0,width])b.quad(arch(a,-depth,k),arch(e,-depth,k),arch(e,depth,k),arch(a,depth,k),col,k===0?.67:1.06)
  }
 }
 for(let d of [-1,1]){
  const x=12.49*d
  b.clad(skin.brick,x,-4.22,0,2.37,6.64,2.851,stone)
  b.clad(skin.rail,x,.274,0,2.736,.694,3.31,ink)
  b.clad(skin.rail,x,1.49,0,2.638,.47,3.013,gold)
  b.prism(x,1.91,0,2.799,.372,3.449,deep)
  for(let j=0;j<(full?3:1);j++){
   let u=.134+j*.341
   let x=d*(rx-.561)*cos(u),y=base+(ry-.273)*sin(u)
   if(x*d<10.4)continue
   pearl(b,x,y-.44,1.174,.368)
  }
  if(full){
   b.pole(d*13.45,.46,1.78,7.53,.421,deep,.388,8,skin.brick)
   for(let j of [2,4.681,8.871])b.pole(d*13.45,.46,j,.27,.513,gold,.538,8)
   b.roof(d*13.45,9.193,.54,3.234,2.192,1.313,teal,gold,true,.478)
   guardian(b,d<0)
  }
 }
 if(full){
  pearl(b,0,12.157,1.559,.824)
  ovalArc(b,0,12.11,1.56,1.689,1.689,gold,.125,0,TAU,32)
  for(let d of [-1,1]){
   waveScroll(b,d*2.869,12.27,1.38,d,1.066,.744,gold)
   chain(b,[[d*1.26,11.36,1.338],[d*1.99,11.19,1.338],[d*3.016,11.528,1.38]],gold,.088)
  }
 }
}
// 沿峭壁布置三种海扇群。按两条实际道路分别取净距，透景窗给远处的船和鲲。
function gardens(opts){
 const {t,at,terrain,clear}=opts
 const R=rng(710811)
 const windows=[]
 function arc(start,end,k,tone,lane=0){
  const scale=lane?t.forks[lane-1].scale:1
  const tags=['fanred','fanwhite','fanblue']
  for(let s=start,n=0;s<end;s+=(11.525+14.2*R())/scale,n++){
   const p=t.sample(s,0,0,{},lane)
   const h=k>0?p.rightEdge:p.left
   const off=h+11+R()*6.21,w=6.61+R()*3.5
   const q=t.sample(s,k*off,0,{},lane)
   if(!clear.rim(q,w*1.027))continue
   const level=terrain.at(q.x,q.z)
   const cap=Math.min(-9.86,Math.max(level+.791,q.y+1.87+R()*4.68))
   if(cap<level+.331)continue
   const bottom=Math.min(level-4.81,cap-7.31)
   const size=Math.min((-cap-2.9)/3.31,2.583+R()*1.631)
   if(size<.85)continue
   const yaw=-p.heading+k*(R()-.5)*.972
   at('deepRidge',{x:q.x,y:bottom,z:q.z},yaw,w,cap-bottom,w*(.742+.221*R()))
   at(tags[tone],{x:q.x,y:cap-.146,z:q.z},yaw,size*(1+R()*.301),size,size*.88)
   for(let j=0;j<3;j++){
    const pos=t.sample(s+w*(j-1)*.221/scale,k*(off-w*.188),0,{},lane)
    pos.y=cap-.44
    if(j===1||n%3===1)at(tone===2?'seaCup':'peachCup',pos,yaw+j,1.08+R()*.952)
    else if(j===0||R()>.426)at('kelp',pos,yaw+j,size*.627)
    else at(tags[(tone+1)%3],pos,yaw+.527,1.367+R())
   }
   if(n%4===1&&p.y<-13)windows.push([p,k*(h-1.73),3,Math.min(-p.y-1,28),4.73,5.382,-k*3.07,3.8])
  }
 }
 for(let [s,e,k,i,r] of [[3372,3652,-1,0],[3422,3512,1,1],[3568,3719,1,0],[3727,3968,1,1],[3977,4109,-1,1],[4207,4486,1,2],[4426,4559,-1,2],[5040,5279,1,0],[5269,5494,-1,2],[5355,5553,1,1],[3989,4185,1,2,3],[5112,5359,-1,0,4]]){
  arc(s,e,k,i,r)
 }
 if(windows.length)wellOfLight(opts,windows,'#e0fff0',.089)
}
export function reefModels(make,p,id){
 if(id!==8)return
 // 礁台顶面拉齐海扇根部，朝深处一直落到海底。
 make('reefShelf',b=>shoreStone(b,-2))
 make('deepRidge',b=>shoreStone(b,-3))
 make('tideRing',b=>tideRing(b,p,true))
 make('tideSpan',b=>tideRing(b,p,false))
 make('pearlPost',b=>{
  b.clad(skin.rail,0,-.13,0,.536,.45,.585,stone)
  b.pole(0,0,.177,1.056,.173,teal,.131)
  b.pole(0,0,1.023,.186,.245,gold,.268)
  pearl(b,0,1.45,0,.244)
 })
 make('reefTorch',b=>{
  b.pole(0,0,-2.41,3.65,.557,stone,.288)
  for(let j of [.35,.927])b.pole(0,0,j,.097,.534,gold,.534)
  for(let j=0;j<5;j++){
   const t=TAU*j/5
   chain(b,[[0,1.21,0,.265],[.69*cos(t),1.76,.69*sin(t),.194],[.737*cos(t),2.266,.737*sin(t),.063],[.58*cos(t),2.427,.58*sin(t),.012]],teal,.11,6)
  }
  pearl(b,0,2.161,0,.518)
 })
 for(let [n,i] of ['red','white','blue'].entries())make('fan'+i,b=>seaFan(b,n))
 make('seaCup',b=>seaBloom(b,0))
 make('peachCup',b=>seaBloom(b,1))
 make('kelp',b=>{
  let R=rng(838952)
  for(let i=0;i<8;i++){
   let h=.714+2.57*R(),k=R()*1.084-.542,phase=R()*TAU
   relief(b,(u,v)=>{
    let d=(v-.5)*(.38*.993*sin(PI*u)+.014)
    return [k*(.47+.53*u)+.174*sin(8*u+phase)+d,u*h+.083*sin(v*PI),.08*cos(14*u)+.649*sin(phase)+d*sin(5*u)]
   },11,2,i%2?'#53a988':'#308f73',0,u=>.653+.46*u)
  }
 })
}
export function undersea(opts){
 const {t,scene,pack,lights,terrain,clear,at,clock}=opts
 if(t.id!==8)return
 const R=rng(17713)
 const put=(name,p,x=1,y=x,z=x)=>at(name,p,-p.heading,x,y,z,p.bank,p.pitch)
 const decorate=(s,route,span)=>{
  let p=t.sample(s,0,0,{},route)
  let width=Math.max(p.left,p.rightEdge)
  let z=(width+.884)/11.2
  put(span?'tideSpan':'tideRing',p,z,Math.max(.819,z*.987),span?.628:.99)
  t.shelters.push({s,back:2.3,front:2.3,route,h:10.2})
  for(let k of [-1,1]){
   const q=t.sample(s,k*width,2.62,{},route)
   lights.push(q)
  }
 }
 for(let s of [3194,3291,3376,3711,5564,5729]){
  let p=t.sample(s)
  if(t.forks.some(f=>Math.abs(s-f.s)<64||Math.abs(s-f.e)<71)||Math.abs(p.curve)>.014)continue
  decorate(s,0,false)
 }
 for(let [s,n,d] of [[3209,7,11.2],[3398,5,13.51],[5579,9,14.37],[5744,4,13.96]])for(let j=0;j<n;j++)decorate(s+d*j,0,true)
 for(let f of t.forks)if(f.kind==='reef'||f.kind==='wreck'){
  if(f.kind==='reef')for(let d of [55,84,f.len-65])decorate(f.s+d/f.scale,f.id,d===84)
 }
 let bed=(from,to,route,scale)=>{
  let start=t.sample(from,0,0,{},route)
  for(let k of [-1,1])for(let s=from,j=0;s<to;s+=(7.273+R()*6.81)/scale,j++){
   if(!route&&s>=4566&&s<=5006)continue
   let a=t.sample(s,0,0,{},route)
   const rim=k<0?a.left:a.rightEdge
   if(!route&&t.forks.some(f=>f.side===k&&(Math.abs(f.s-s)<43||Math.abs(f.e-s)<46)))continue
   let x=rim+4.78+R()*13.11,p=t.sample(s,k*x,0,{},route)
   const level=terrain.at(p.x,p.z)
   if(!clear(p,Math.min(x-.85,15.05)))continue
   let height=clamp(Math.min(-4.9-p.y,-2.041+R()*5.267),-5,6.1)
   let w=Math.min(4.61+R()*4.617,x-rim-1.347)
   const base=Math.max(level-.11,p.y+height)
   if(base>-3.76)continue
   const floor=Math.min(level-1.92,base-2.19)
   at('reefShelf',{...p,y:floor},R()*PI,w,base-floor,w*.923)
   const tag=(j%4===0&&s<4009||s>5318&&j%3===1)?'fanwhite':s>4131&&s<4665||s>4950&&s<5412&&j%5!==4?'fanblue':'fanred'
   let big=1.526+1.318*R(),yaw=-p.heading-k*(.185+.654*R())
   if(R()>.178)at(tag,{...p,y:base-.266},yaw,big,big*.914,big)
   for(let z=0;z<2;z++){
    let q=t.sample(s+(R()-.5)*w*.458/scale,k*(x+(R()-.5)*w*.448),0,{},route)
    let size=.886+R()*.813
    q.y=base-.672
    at('kelp',q,-p.heading+R()*2,size,size*(1+R()),size)
   }
   if(j%4===1){
    let q=t.sample(s,k*(rim+1.372),-.441,{},route)
    put('reefTorch',q,.859)
   }
  }
 }
 bed(3213,5731,0,1)
 for(let f of t.forks)if(f.kind==='reef'||f.kind==='wreck')bed(f.s+53/f.scale,f.e-64/f.scale,f.id,f.scale)
 gardens(opts)
 shoals(opts)
}
