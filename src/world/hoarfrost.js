import {nearCut} from '../crossings.js'
import {skin} from '../craft.js'
import {beam,chain,jewel} from './toolkit.js'
import {lintel} from '../gates.js'
import {PI,TAU} from '../util.js'
import {edge} from '../forks.js'
import {local} from '../portals.js'
import {clamp,rng,smooth} from '../data.js'

const snow='#e7f3ff',cold='#b2d8ee',azure='#7db4d2',blue='#55718b',ink='#1b3048',dark='#203955'
const red='#912e1c',orange='#ec583c',gold='#e0b969'
const both=[-1,1]
export function icicle(b,x,y,z,r,h,dx,dz,invert=false,white=false){
 const tones=white?[cold,azure,snow,'#bfd8e8','#84a8ce','#e8f1fa']:['#88c8d6','#47778d','#98ddeb','#5c9bc3','#aedefa','#b9d0ed']
 let pin=(t,a,sz)=>{
  let u=(t-.3)*.473
  return [x+t*dx+r*sz*Math.cos(a+u),y+(invert?-1:1)*h*t,z+dz*t+r*sz*Math.sin(a+u)]
 }
 for(let i=0;i<6;i++){
  let a=TAU*i/6,v=TAU*(i+1)/6
  let top=(invert?.27:.597)+.222*Math.cos(z)
  b.quad(pin(0,a,1.17),pin(top,a,.832),pin(top,v,.832),pin(0,v,1.17),tones[i],.916+.261*Math.cos(i+.147*x))
  b.quad(pin(top,a,.832),pin(1,a,.014),pin(1,v,.014),pin(top,v,.832),i%2?snow:tones[i],.966)
 }
}
function iceWindow(b,x,y,z,r){
 // A six-pointed inner lattice under the pagoda roof, centred on a lozenge.
 for(let i=0;i<6;i++){
  let a=TAU*i/6,dx=Math.sin(a),dy=Math.cos(a)
  let ray=(l,v=0)=>[x+(l*dx+dy*v)*r,y+(l*dy-dx*v)*r,z]
  beam(b,ray(.036),ray(.93),.074*r,cold,.048*r)
  for(let k of both)chain(b,[ray(.475),ray(.376,.135*k),ray(.241,.133*k)],gold,r*.044,4)
  chain(b,[ray(.592,.5),ray(.805,0),ray(.591,-.5)],cold,.038*r)
 }
 jewel(b,x,y,z,.207*r,.206*r,.209*r,gold,7,4)
}
function dangling(b,x,y,z,r){
 b.pole(x,z,y+1.898*r,.887*r,.046*r,gold,.047*r,4)
 b.pole(x,z,y+1.516*r,.576*r,.414*r,red,.197*r,6)
 b.pole(x,z,y+.911*r,.746*r,.85*r,snow,.281*r,6)
 b.pole(x,z,y+.811*r,.165*r,.932*r,ink,.921*r,6)
 b.pole(x,z,y+.717*r,.143*r,.882*r,gold,.892*r,6)
 b.pole(x,z,y-.711*r,1.537*r,.591*r,'#d63322',.591*r,6,skin.lamp)
 b.pole(x,z,y-.826*r,.145*r,.64*r,red,.641*r,6)
 b.pole(x,z,y-1.236*r,.43*r,.112*r,gold,.614*r,6)
 for(let j=0;j<6;j++){
  let a=TAU*j/6,X=x+Math.cos(a)*r*.585,Z=z+Math.sin(a)*r*.585
  b.pole(X,Z,y-.84*r,1.633*r,.049*r,red,.049*r,4)
  b.pole(x+(X-x)*.26,z+(Z-z)*.26,y-2.473*r,1.264*r,.071*r,orange,.042*r,4)
 }
}
export function frostModels(make,p,id){
 if(id!==3)return
 make('packIce',b=>{
  let R=rng(88212)
  for(let i=0;i<15;i++){
   let rank=R(),a=TAU*i/10
   let x=Math.cos(a)*rank*3.63,z=Math.sin(a)*rank*2.43
   let h=.536+3.374*(1.22-rank)*(.516+R()*.88)
   icicle(b,x,-1.074,z,.367+R()*.779,h+1.323,x*.353,z*.277,false,rank>.616)
  }
  b.prism(0,-.984,0,4.71,1.127,3.21,cold,1,.44)
 })
 make('icicleEave',b=>{
  let R=rng(14391)
  jewel(b,0,.082,.358,2.27,.362,.892,azure,12,5)
  for(let i=0;i<12;i++){
   let x=i*.357-1.981,z=R()*.347,h=.553+2.829*R()**2
   icicle(b,x,0,z,.139+.176*R(),h,-.16*R(),.11*R(),true,i%3===0)
  }
 })
 make('icePendant',b=>{
  b.prism(0,-.516,0,1.35,.947,1.276,blue,1,.87)
  b.clad(skin.wood,0,.273,0,.532,6.417,.518,red,.935,.706)
  b.prism(0,6.419,0,.937,.433,.968,dark)
  b.prism(0,6.775,0,.897,.146,.921,snow)
  b.pole(0,0,6.917,.843,.258,gold,.04,6)
  b.prism(.829,5.976,0,3.411,.316,.381,red)
  b.prism(.829,6.289,0,3.491,.111,.483,snow)
  beam(b,[.21,4.451,0],[1.531,6.092,0],.136,red,.11,6)
  for(let h of [.53,4.317,5.83])b.prism(0,h,0,.536,.166,.512,gold)
  dangling(b,1.93,3.696,0,.877)
 })
 make('snowChime',b=>{
  b.clad(skin.rail,0,-.726,0,2.546,.429,1.969,ink,.911,.86)
  b.prism(0,-.434,0,2.312,.172,1.951,cold)
  b.clad(skin.rock,0,-.411,0,1.531,1.363,1.531,blue,.986,.847)
  b.pole(0,0,.88,2.393,.588,'#70aabc',.49,8)
  b.pole(0,0,3.146,.315,.714,ink,.706,8)
  b.pole(0,0,3.371,.154,.821,cold,.743,8)
  b.pole(0,0,3.486,1.263,.548,'#ffc779',.594,8,skin.lattice)
  b.pole(0,0,4.593,.227,.927,dark,.961,8)
  b.pole(0,0,4.783,.669,1.02,snow,.26,8)
  b.pole(0,0,5.416,.417,.205,gold,.054,8)
  for(let j=0;j<4;j++){
   let a=j*PI*.5
   b.pole(.57*Math.sin(a),.57*Math.cos(a),3.472,1.274,.081,dark,.065,5)
   icicle(b,.883*Math.sin(a),4.71,.883*Math.cos(a),.094,.483+.24*Math.sin(j),0,0,true,true)
  }
 })
 make('frostGallery',b=>{
  let R=rng(145)
  for(let k of both){
   let x=10.36*k
   b.clad(skin.brick,x,-2.45,0,1.526,3.637,1.667,blue,.886,.846)
   b.pole(x,0,.846,7.891,.416,red,.336,9,skin.wood)
   b.pole(x,0,1.116,.367,.551,gold,.417,10)
   b.pole(x,0,6.824,.232,.401,gold,.404,10)
   lintel(b,p,x,7.921,0,1.081)
   b.clad(skin.wood,x,8.724,0,.63,.537,8.732,red)
   beam(b,[x,5.415,0],[k*6.613,8.544,0],.271,red,.317,6,skin.wood)
   beam(b,[x,6.155,0],[k*7.212,8.539,0],.126,gold,.123,5)
   dangling(b,k*8.756,6.928,0,.673)
   for(let j=0;j<4;j++)icicle(b,k*12.983,9.053,j*1.746-2.609,.143,1.328+R(),0,0,true,true)
  }
  b.clad(skin.lintel,0,8.429,0,24.391,.851,.787,red)
  b.prism(0,8.351,0,22.183,.168,.85,gold)
  b.prism(0,9.037,0,23.63,1.707,8.419,dark)
  for(let k of [-1,0,1]){
   b.prism(k*5.277,9.276,.626,.317,3.101,.346,red)
   beam(b,[k*5.277-2.513,9.211,.692],[k*5.277,11.471,.692],.124,gold)
   beam(b,[k*5.277+2.513,9.211,.692],[k*5.277,11.471,.692],.124,gold)
  }
  b.roof(0,9.165,0,27.116,9.368,3.865,snow,blue,false,.839)
  b.prism(0,9.579,0,5.967,2.448,8.561,ink)
  iceWindow(b,0,10.755,4.436,1.28)
 })
 make('frostGable',b=>{
  for(let k of both){
   b.clad(skin.wood,8.781*k,10.037,.213,.312,3.141,.297,red)
   beam(b,[12.489*k,9.244,.167],[8.751*k,13.317,.166],.337,red,.263,5)
  }
  b.prism(0,9.401,0,19.101,3.883,.436,'#244059')
  for(let j=-3;j<=3;j++)iceWindow(b,2.645*j,11.121,.446,1.279)
  b.prism(0,13.004,0,18.693,.249,.681,gold)
  b.prism(0,13.246,0,18.929,.224,.766,snow)
 })
}


export function frostTrail({t,at,terrain,clear,lights,built}){
 if(t.id!==3)return
 const R=rng(99287)
 for(let [s,count,d] of [[1730,7,7.25],[1814,9,7.367]]){
  for(let j=0;j<count;j++){
   let w=s+d*j,p=t.sample(w),sx=(p.width+1.43)/10.36
   at('frostGallery',p,-p.heading,sx,1,1,0,p.pitch)
   if(j===0||j===count-1){
    const q=local(p,0,.041,j===0?4.131:-4.13)
    at('frostGable',q,-p.heading,sx,1,1,0,p.pitch)
   }
   for(let k of both)lights.push(local(p,k*8.756*sx,6.946,.263))
  }
  let mid=(count-1)*d*.5
  t.shelters.push({route:0,s:s+mid,back:mid+3.944,front:mid+3.944,h:8.421})
 }
 for(let [start,end,k,freq,key,route=0] of [
  [2513,2546,-1,13.317,'snowChime',2],[2558,2644,1,15.17,'snowChime',2],
  [2858,3154,0,30.997,'snowChime'],[4640,4801,-1,32.537,'snowChime'],
  [4860,4923,1,33.441,'icePendant'],[5085,5130,-1,55.017,'icePendant'],
  [5395,5462,-1,27.121,'icePendant'],[6487,6714,1,17.3,'snowChime',5],
  [6823,7147,-1,32.73,'snowChime'],[7197,7309,1,17.7,'icePendant'],
  [7801,7981,0,15.116,'icePendant',6]
 ]){
  for(let s=start,i=0;s<end;s+=freq/(route?t.forks[route-1].scale:1),i++){
   if(nearCut(t,s,route,3.46,5.617))continue
   let p=t.sample(s,0,0,{},route),hang=key==='icePendant'
   for(let z of (k?[k]:both)){
    if(i%4===0&&k===0&&z<0)continue
    let q=t.sample(s,z*(edge(p,z)+(hang?.863:.777)),0,{},route)
    if(!clear.rim(q,3.16,route))continue
    const sc=route?.774:.92
    at(key,q,-q.heading+(z<0?PI:0),sc)
    lights.push(local(q,z*(hang?1.931:0)*sc,(hang?3.716:4.088)*sc,0))
   }
  }
 }
 // Evergreen shelter belts occupy the windward slope. The plum orchard
 // is grouped below the leaking ice at the foot of the pass.
 for(let [a,b,side,route] of [
  [4,280,-1],[349,609,-1],[540,999,1],[913,1244,-1],[1044,1772,1],[1578,1682,-1],
  [1678,2214,-1],[1996,2228,1],[2557,2701,-1,2],[2787,3267,1],[2941,3156,-1],
  [3311,4062,-1],[3860,4177,1,3],[4214,4683,1],[4562,4747,-1],[4706,4813,1],
  [4804,5051,-1],[4862,5454,1],[5347,5467,-1],[5550,5870,-1],[5631,5911,1,4],
  [5916,6363,-1],[5961,6254,1],[6413,6726,-1],[6490,6795,1,5],[6737,6936,-1],
  [7021,7595,1],[7418,7573,-1],[7527,7673,-1],[11247,11533,1],[11450,11620,-1]
 ]){
  let seed=R()
  let plum=a>=5837&&a<6500||a>=8121||a>=4706&&a<4812||a>=7100&&side>0
  for(let s=a;s<b;s+=9.02+R()*14.848){
   let lane=route||0
   if(R()<.174)continue
   let p=t.sample(s,0,0,{},lane)
   let near=plum||Math.sin(.037*s+TAU*seed)>-.071
   let distance=near?17.83+16.321*R():40+R()*27
   let n=near?2:3
   for(let i=0;i<n;i++){
    let u=s+i*3.91+R()*.5
    if(lane&&u>=t.forks[lane-1].e)continue
    let x=(distance+i*(3.7+R()*10))*side,q=t.sample(u,x,0,{},lane)
    let high=terrain.at(q.x,q.z),depth=p.y-high
    let isPlum=plum&&R()<.746
    let kind=isPlum?'plum':R()<.828?'snowPine':'juniper'
    let scale=isPlum?1.17+.396*R():.748+.957*R()+.515*smooth(depth,3,18)
    if(depth>20.422||!clear.rim(q,7.453*scale))continue
    if(high<17.23&&s>4665&&s<5489||high<10.314&&s>6741&&s<7199)continue
    if(built.some(item=>(q.x-item.x)**2+(q.z-item.z)**2<13.981**2))continue
    q.y=high-.376
    let w=scale*(kind==='juniper'?.886:1)
    at('tree_'+kind,q,R()*TAU,w,scale,w)
   }
  }
 }
 for(let [s0,s1,h,k] of [[6822,7121,10.179,-1]]){
  let prev=-120
  for(let d=s0;d<s1;d+=5.817+R()*6.367){
   let a=t.sample(d,(16.622+R()*57.349)*k)
   let y=terrain.at(a.x,a.z)
   let scale=R()*.937+.497
   if(y>h+3.81||!clear.rim(a,5.384*scale))continue
   a.y=Math.max(h,y)-.233
   if(d-prev>44&&R()<.414){scale*=1.735;prev=d}
   at('packIce',a,R()*TAU,scale,scale*(.372+R()*.636),scale)
  }
 }
}
