// 竹编堤棚。整根弯竹由两岸起拱，先排曲梁，然后按奇偶编压短篾。
// 只在金刚堤的两个节点合拢，其余堤段留下望向江面的空隙。
import {PI,TAU} from '../util.js'
import {rng,mix} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,relief,jewel} from '../world/toolkit.js'
import {passages} from './passage.js'
import {beside} from './yards.js'
import {pair,cane,weave,tea,red,jade,rice,reed,ochre,coal,fly} from './cobble.js'
const {sin,cos,min,max,floor,pow,abs,hypot,sqrt}=Math
const honey='#be8d47',lacquer='#953b26',wash='#dfb763',deep='#533322',russet='#843b21'
function rib(b){
 const v=(u,t,j=0,d=0)=>{
  let a=(u-.5)*PI
  const r=9.436-1.994*cos(a)**2+d
  const y=1.331+(9.537+1.047*t+d)*cos(a)
  return [r*sin(a),y,.918*t+.277*j+cos(a)*(.452+1.117*t)]
 }
 for(let k of pair){
  const x=k*9.435
  b.clad(skin.rock,x,-3.755,0,1.72,5.63,2.717,'#695f46',.934,.928)
  b.clad(skin.wood,x,1.306,0,1.871,.436,2.754,deep)
  b.clad(skin.wood,x,1.723,0,1.833,.266,2.693,honey)
  for(let l of pair){
   beam(b,[x,1.5,l*.585],[x*.829,6.774,l*.916],.219,russet,.161,8,cane)
   beam(b,[x,1.523,l*.585],[x*.967,4.301,l*.916],.197,deep,.134,8,cane)
  }
 }
 const stroke=(x,j=0,d=0)=>Array.from({length:29},(_,i)=>v(i/28,x,j,d))
 for(let t of [-1,-.5,0,.5,1]){
  chain(b,stroke(t),t===1?reed:t===.5?russet:ochre,.122,7,cane)
  chain(b,stroke(t,0,-.236),t<0?deep:honey,.126,6,cane)
 }
 for(let i=0;i<=36;i++){
  let u=i/36
  let n=v(u,-1.17,0,-.18),m=v(u,1.176,0,-.18)
  beam(b,n,m,i%6?.059:.139,i%6?honey:deep,i%6?.059:.14,6,cane)
  if(i%3===0){
   const p=v(u,0,0,0)
   const l=(w,d)=>v(u+w,d,0,d>0?-.051:-.237)
   for(let k of pair)chain(b,[l(k*.012,1.1),l(-k*.008,.34),l(-k*.016,-.312),l(.008*k,-1.184)],lacquer,.068,5,cane)
  }
 }
 for(let k of pair){
  const a=k*6.398
  const r=k>0?.814:.186
  let [x,y,z]=v(r,.098,0,-.121)
  beam(b,[x,y,z],[x,y-1.156,z],.055,red,.055,5,cane)
  b.lantern(x,y-1.534,z,red,.849)
  b.pole(x,z,y-3.097,.88,.059,red,.025,6)
 }
}
function weft(b){
 const r=(u,t,d=0)=>{
  let y=4.566+1.194*cos(PI*u)+1.736*u*u+.384*sin(t*PI)
  return [(u-.5)*10.878,y+d,4.216*(t-.5)-.741*sin(u*PI)]
 }
 for(let l of pair){
  for(let k of pair){
   let x=l*4.682,z=k*1.693
   b.pole(x,z,-2.634,7.276,.174,deep,.142,8,cane)
   beam(b,[x,2.337,z],[x*.647,4.689,z],.128,honey,.119,6,cane)
   beam(b,[x,.97,z],[x*.876,4.881,-z*.668],.121,tea,.116,6,cane)
   for(let y of [1.252,2.28,3.816])b.pole(x,z,y,.23,.208,red,.211,8,cane)
  }
 }
 relief(b,r,18,8,'#bf8a45',weave,(u,v)=>.732+.211*sin(u*PI)+.136*cos(v*11.617),2)
 for(let i=0;i<=10;i++){
  chain(b,Array.from({length:15},(_,j)=>r(j/14,i/10,.048)),i%5?tea:honey,i%5?.057:.111,6,cane)
 }
 for(let i=0;i<=15;i++){
  let u=i/15
  chain(b,Array.from({length:7},(_,j)=>r(u,j/6,.09)),i%3?reed:deep,i%3?.049:.104,5,cane)
 }
 for(let x of [-4.82,4.727])b.lantern(x,3.448,1.736,red,.819)
}
// 两根偏在分道一侧的竹梢先勾出反弧，弯心之后才在路上方合拢。
function marker(b){
 const bronze='#66412a'
 b.clad(skin.wall,0,-1,0,1.764,2.416,2.11,'#74715a',.847,.79)
 b.clad(skin.rock,0,1.204,0,1.76,.49,2.134,'#8b7859',.967,.832)
 const p=(v,j=0,f=0)=>[.141+.64*v+(j-.331)*(.524-.245*v)+3.739*v**3-2.443*f*v*v,1.09+10.781*v-1.376*v**5-.57*f, .095+.937*f-.271*j-.884*v*v]
 for(let n=0;n<=6;n++){
  let d=n/6
  const bar=Array.from({length:13},(_,i)=>p(i/12,d,d))
  chain(b,bar,n%3===0?bronze:n%2?reed:honey,.109,7,cane)
 }
 for(let k=1;k<=16;k++){
  let v=k*.061
  let x=p(v,0,0),y=p(v,1,1)
  beam(b,x,y,.052,k%4===0?red:ochre,.05,5,cane)
 }
 const [x,y,z]=p(.961,0,0)
 beam(b,[x,y,z],[x,y-1.126,z],.054,tea,.054,5,cane)
 b.lantern(x,y-1.62,z,red,1.18)
 for(let i=0;i<3;i++){
  for(let j=0;j<12;j++){
   const u=j/12,v=u+1/12
   let f=(t,d)=>[x+.148*i+.467*sin(t*3.936+i*.284)+d*.119,y-2.351-t*(2.281-i*.463),z-.411*t+.082*i]
   b.quad(f(u,0),f(u,1),f(v,1),f(v,0),i===2?reed:red,1,fly,[0,u,1,u,1,v,0,v])
  }
 }
 for(let k of [2,5,9]){
  const a=k/12,x=p(a,0,0),y=p(a,1,1)
  beam(b,x,y,.121,lacquer,.116,7,cane)
 }
}
export function frameKit(make){
 make('mj_signal',marker)
 make('mj_rib',rib)
 make('mj_weft',weft)
}
export function reedWork(o){
 const F=passages(o,3)
 for(let s of [4057,4081,4103]){
  const p=o.pos(s,1,2.812,-.31)
  if(!o.clear.rim(p,1.933))continue
  const size=s===4057?.777:s===4081?.928:1
  const yaw=-p.road.heading+PI
  o.at('mj_signal',p,yaw,size)
  o.pad(p,p.theta,2.73,2.37,'mj_pad',.36)
  o.free(p,2.253,true)
 }
 for(let d of [32,47.7,63.4]){
  const p=F.verge(d,1,2.583,2.311,2.1,-.243)
  if(!p)continue
  o.at('mj_signal',p,-p.road.heading+PI,.939)
  o.pad(p,p.theta,2.397,2.408,'mj_pad',.489)
  o.free(p,2.113,true)
 }
 for(let [d,n] of [[124,4],[372,7]]){
  for(let j=0;j<n;j++){
   const at=d+j*8.877,p=F.station(at)
   const sc=(p.width+2.816)/9.427
   const sy=j===0||j===n-1?1.126:.991+.065*cos(j*PI*.5)
   o.at('mj_rib',p,-p.heading,sc,sy,1,Math.atan(p.bank),p.pitch)
   for(let k of pair){
    let a=beside(p,-p.heading,k*9.427*sc,p.bank*k*9.427*sc,0)
    o.free(a,1.751,true)
   }
  }
 }
 for(let [a,end,k] of [[183,229,1],[247,300,-1],[317,336,1]]){
  for(let d=a;d<end;d+=11.854){
   let p=F.verge(d,k,5.328,11.021,5.47,-.34)
   if(!p)continue
   o.at('mj_weft',p,p.theta,1,.96+.047*sin(d),1,-k*F.station(d).pitch)
   F.reserve(p,10.865,5.764)
  }
 }
}
