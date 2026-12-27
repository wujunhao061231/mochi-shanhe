import {mix,rng} from '../data.js'
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {piece} from './fabrication.js'
import {inscription} from './inscribed.js'
import {local} from '../portals.js'
import {beam,chain,relief,jewel,carved} from './toolkit.js'
const dark='#302726',oak='#613821',umber='#884324',wax='#a96132',warm='#c6a16a',rail='#602819'
const black='#27312f',roof='#253033',lichen='#385852',tile='#434940',stone='#84745e',lime='#e1cda6'
const peach='#d37647',gold='#f0c47d',cloth='#c33724',indigo='#293f52'
const {sin,cos,abs}=Math

function deck(b,w,d,h,piers=4,base=-8){
 b.clad(skin.wood,0,h-.457,0,w,.471,d,umber)
 for(let i=0;i<piers;i++){
  let x=(i/(piers-1)-.5)*(w-1.43)
  b.clad(skin.wood,x,h-.66,0,.391,.384,d+.38,oak)
  for(let k of [-1,1]){
   let z=k*(d*.5-.767)
   b.pole(x,z,base,h-base-.331,.29,oak,.237,7,skin.wood)
   beam(b,[x,h-2.653,z],[x,h-.462,z-k*2.581],.171,dark,.15,5,skin.wood)
   b.pole(x,z,h-1.056,.347,.342,wax,.332,7)
  }
 }
}
function panels(b,w,n,up,h,z,color){
 b.clad(skin.wood,0,up,z-.09,w,h,.16,oak,.46)
 for(let i=0;i<n;i++){
  const x=(i+.5-n*.5)*w/n
  b.clad(skin.screen,x,up+.841,z,w/n-.171,h-1.262,.112,color,.681)
  b.clad(skin.wood,x,up+.107,z,w/n-.124,.761,.131,umber)
  b.prism(x-w/n*.5,up,z+.105,.137,h,.15,dark)
 }
 b.prism(0,up+h-.441,z+.089,w,.274,.175,oak)
}
// Through-tie timber frame. Woven bamboo panels and short white infills
// sit inside the posts. The lower facade recedes to form a market street.
function house(b,n){
 const bays=n===1?4:3,w=bays*3.649,d=7.67,levels=n===2?1:n===3?3:2
 let h=3.627,y=h*levels
 deck(b,w+1.3,12.147,0,bays+1,-13.91)
 b.clad(skin.plaster,0,.174,-.856,w-.26,y-.236,d+.442,n===2?'#d3aa70':lime,.97)
 for(let j=0;j<=levels;j++){
  let a=j*h,m=j===0?4.816:5.35
  b.clad(skin.wood,0,a-.217,-.87,w+.337,.291,d+.96,oak)
  if(j===levels)continue
  for(let k of [-1,1]){
   b.clad(skin.wood,.5*w*k,a,-.86,.173,h,d+.34,oak)
   for(let z of [-3.32,-.51,1.831]){
    b.clad((j+z+n)%3<.84?skin.plaster:skin.screen,(.5*w+.076)*k,a+.372,z,.132,h-.94,2.15,j===0?wax:j===1?lime:warm)
    b.prism((.5*w+.188)*k,a,z+1.14,.217,h,.188,oak)
   }
  }
  for(let i=0;i<=bays;i++){
   let x=(i-bays*.5)*w/bays
   b.pole(x,m,a,h,.157,oak,.139,7,skin.wood)
   b.pole(x,m,a,.344,.26,stone,.199,7,skin.wall)
   for(let k of [-1,1]){
    if(!i&&k<0||i===bays&&k>0)continue
    beam(b,[x,a+h-1.087,m],[x+k*.931,a+h-.137,m],.123,umber,.066,5,skin.wood)
   }
   if(i===bays)continue
   let X=x+w/bays*.5
   if(j===0){
    if(n!==1&&i===1||n===1&&i%2===0)b.clad(skin.wood,X,a,3.277,w/bays-.233,h,.137,dark)
    else{
     b.clad(skin.lattice,X,a+.45,3.277,w/bays-.147,h-.946,.135,warm,.851)
     for(let u of [-1,0,1])b.prism(X+u*1.053,a+.381,3.369,.087,h-.846,.081,oak)
    }
    b.clad(skin.wood,X,a+.007,3.547,w/bays-.357,.588,.569,umber)
   }else{
    b.clad(skin.rail,X,a+.187,m,w/bays-.124,.757,.118,rail)
    b.prism(X,a+.892,m,w/bays,.103,.188,wax)
   }
  }
  if(j>0)panels(b,w,bays*3,a,h,3.24,n===1?gold:lime)
  b.prism(0,a+h-.428,m,w+.541,.367,.267,oak)
  if(j<levels-1){
   b.clad(skin.wood,0,a+h-.28,4.363,w+.779,.29,3.546,umber)
   for(let i=0;i<=bays;i++)b.prism((i-bays*.5)*w/bays,a+h-.391,4.23,.288,.317,4.33,oak)
  }
 }
 for(let k of [-1,1]){
  b.prism(k*w*.5,0,-4.908,.224,y+.26,.259,dark)
  b.lantern(k*(w*.5-.56),2.712,5.549,n===2?'#eb8032':'#e4451e',.966)
 }
 b.prism(0,y-.228,0,w+.433,.337,11.659,dark)
 b.roof(0,y+.088,0,w+2.81,13.77,2.371,n===0?tile:roof,black,false,.87)
 for(let k of [-1,1])beam(b,[k*(w*.5-.148),y+2.52,0],[k*(w*.5+1.19),y+3.084,0],.166,black,.051)
 if(n!==2){
  for(let i=0;i<=10;i++){
   let x=w*(i/10-.5)
   beam(b,[x,h-.226,4.533],[x,h-.923,6.91],.068,oak,.062)
   if(i===10)break
   let p=(u,v)=>[x+w*u/10,h-.173-.673*v-.061*sin(PI*u),4.617+2.318*v]
   let color=n===1?indigo:n===3?lichen:'#873622'
   b.quad(p(0,0),p(1,0),p(1,1),p(0,1),color,1,skin.cloth)
   b.quad(p(0,1),p(1,1),[x+w/10,h-1.27,6.946],[x,h-1.27,6.946],color,1,skin.cloth)
   b.prism(x+w/20,h-1.173,6.96,w/10,.047,.047,gold)
  }
 }

}

function hoist(b){
 let a=[0,7.41,0],tip=[4.821,8.293,.216],z=[-3.922,4.671,-.38]
 for(let k of [-1,1]){
  beam(b,[-1.117,0,k*1.873],a,.252,oak,.149,7,skin.wood)
  beam(b,[1.229,0,k*1.873],a,.211,umber,.138,7,skin.wood)
  beam(b,[1.207,.76,k*1.873],[-1.207,2.013,k*1.873],.13,dark)
  beam(b,[0,1.847,0],[.156,9.712,k*.12],.139,wax,.093)
  beam(b,[.155,9.691,k*.12],tip,.041,dark)
  beam(b,[.155,9.691,k*.12],z,.037,dark)
  beam(b,[.155,9.691,k*.12],[-1.117,.11,k*1.873],.052,dark)
 }
 beam(b,z,a,.21,oak,.178,7,skin.wood)
 beam(b,a,tip,.161,wax,.113,7,skin.wood)
 beam(b,z,[-3.919,3.417,-.381],.044,dark)
 jewel(b,-3.92,2.876,-.379,.662,.793,.571,stone)
 beam(b,tip,[4.821,3.326,.216],.047,dark)
 for(let i=0;i<4;i++){
  let ang=TAU*i/4+.786
  beam(b,[4.821,3.326,.216],[4.821+1.4*sin(ang),.993,.216+1.4*cos(ang)],.036,oak)
 }
 b.clad(skin.wood,4.821,.71,.216,2.13,.391,2.129,wax)
 for(let i=0;i<4;i++)b.pole(4.821+(i%2-.5)*.966,.216+((i>>1)-.5)*.966,1.074,.996,.509,warm,.414,10,skin.rail)
 b.lantern(0,6.262,.741,'#ef4527',1.13)
}
export function villageShu(make,id){
 if(id!==6)return
 for(let i=0;i<4;i++)make('shuInn'+i,b=>house(b,i))
 make('shuStairs',b=>{
  for(let i=0;i<5;i++)b.clad(skin.brick,0,-6.04-i*.067,7.934-i*.481,5.97,5.029+i*.321,.743,i%2===0?stone:'#776856')
 })
 make('ferryQuay',b=>{
  deck(b,14.83,10.02,0,5,-8.71)
  for(let j=0;j<17;j++)b.prism((j-8)*.87,-.067,0,.851,.103,10.016,j%3===0?'#995637':'#905031',.984+.091*sin(j*1.612))
  for(let k of [-1,1]){
   b.pole(k*6.37,4.436,-7.55,8.91,.213,oak,.219,8,skin.wood)
   for(let i=0;i<5;i++)b.pole(k*6.37,4.436,.68+i*.081,.254,.282,i%2?warm:wax,.282,8)
  }
 })
 make('slingShu',hoist)
 make('warpShu',b=>{
  for(let k of [-1,1]){
   b.pole(k*1.93,0,-4.324,10.834,.132,oak,.067,7)
   b.pole(k*1.93,0,-4.267,4.471,.291,stone,.212,7,skin.brick)
   beam(b,[k*1.932,2.374,0],[k*2.437,0,.726],.064,oak)
   b.lantern(k*1.91,4.43,.391,'#e44821',.914)
  }
  beam(b,[-2.479,5.401,0],[2.479,5.401,0],.092,umber,.084,7)
  for(let j=0;j<3;j++){
   let x=(j-1)*1.074,r=[1.675,.794,1.047][j],color=[indigo,cloth,lichen][j]
   const clothAt=(u,v)=>[x+(u-.5)*1.028-.189*v,5.36-(5.36-r)*v-.067*sin(PI*u),.075*sin(16*u+.531*v)+.217*v*v]
   relief(b,clothAt,10,7,color,skin.rail,(u,v)=>.954+.241*cos(u*16+.397*v))
   for(let edge of [.031,.858,.907,.988])b.quad(...[[0,edge],[1,edge],[1,edge+.016],[0,edge+.016]].map(([u,v])=>{let p=clothAt(u,v);p[2]+=.12;return p}),gold)
  }
 })
 make('balesShu',b=>{
  for(let j=0;j<3;j++){
   let x=j===2?.071:j-0.5,y=j===2?1.41:.553
   beam(b,[x,y,-.896],[x,y,.896],.564,[warm,'#ceb37e','#bc7f41'][j],.564,10,skin.rail)
   for(let k of [-1,1]){
    let z=k*.91
    beam(b,[x,y,z],[x,y,z*1.001],.553,ropeTint,.003,10,skin.sail)
    beam(b,[x,y,z*.522],[x,y,z*.623],.578,oak,.578,9)
   }
  }
 })
}
const ropeTint='#b08759'
export function orient(q,angle=0,k=1){
 let heading=q.heading+k*PI*.5-angle
 return {...q,heading,right:cos(heading),sin:sin(heading)}
}

export function residence(o,v,x,i,m=1,dy=1.15,angle=0,f=0,crowd=false,stairs=true){
 const {t,at,terrain,clear,reserved}=o,p=t.sample(v,0,0,{},f)
 let q=t.sample(v,x,0,{},f),k=Math.sign(x)
 if(!clear.rim(q,m*8.587)||terrain.at(q.x,q.z)<p.y+dy-12.336*m)return
 q.y=p.y+dy
 let base=orient(q,angle,k),yaw=-base.heading
 reserved.push({...q,radius:m*9.531})
 at('shuInn'+i,q,yaw,m)
 if(crowd){
  if(stairs)at('shuStairs',q,yaw,m*(i===1?1.28:1),m,m)
  at('resident'+(i===1?5:3),local(base,-3.493*m,.028,5.421*m),yaw-.661,m)
  at('balesShu',local(base,2.657*m,0,5.031*m),yaw+.217,m)
  if(i!==2)at('resident'+(i%3),local(base,2.283*m,3.649*m,4.561*m),yaw,m)
 }
 return base
}
export function town(o){
 const {t,at,terrain,pack,reserved}=o
 // The long axis on the quay runs along the current, positive Z outboard.
 function quay(s,x,h=0,r=1,yaw=0){
  let pos=t.sample(s,x),k=Math.sign(x)
  pos.y=t.sample(s).y+h
  let q=orient(pos,yaw,-k)
  at('ferryQuay',q,-q.heading,r,1,r)
  reserved.push({...pos,radius:8.39*r})
  return q
 }
 promenade(o)
 let tablet=t.sample(10744,-14.873)
 tablet.y=t.sample(10744).y-.3
 inscription(o,tablet,'嘉陵渡',-1,3.17,5.676,'#8e2917','江',.684,'#ac9570')
 let R=rng(61513)
 for(let [s,x,m,j,k] of [
  [10568,24,1.17,3,3.471],[10595,19.44,.898,2,1.01],[10609,21.26,.936,1,1.752],
  [10631,21.23,1.074,0,1.552],[10655,22.2,1.162,0,2.628],[10674,22.763,1.131,3,2.36],
  [10701,20.89,.957,1,1.27],[10718,21.262,.977,0,1.521],[10734,21.061,1.013,2,.925],
  [10781,21.2,.944,0,1.16],[10796,20.751,.971,1,1.086],[10816,22.145,1.081,3,1.681],
  [10863,21.653,1.127,1,1.457],[.4,21.777,1.024,0,1.523],[17,22.492,1.041,2,1.574],
  [64,20.537,.884,2,1.012],[83,21.183,1.048,3,1.371],[98,21.712,1.063,0,1.318],
  [115,23.318,1.211,1,.58]
 ]){
  let base=residence(o,s,x,j,m,k,(R()-.5)*.093,0,true)
  if(!base)continue
  if([10609,10701,10781,10816,17,98].includes(s)){
   let p=local(base,(j===3?-8.1:7.771)*m,-k+.421,6.444*m)
   at('warpShu',p,-base.heading+.534,.942)
  }
 }
 for(let s=10578;s<=10994;s+=19.731+R()*6.813){
  let x=34.3+R()*8.33,q=t.sample(s,x),dy=terrain.at(q.x,q.z)-t.sample(s).y
  residence(o,s,x,Math.floor(R()*4),1.132+R()*.469,dy+.148+.61*R(),(R()-.5)*.425)
 }
 for(let s=10612;s<10934;s+=34.24){
  let x=48+R()*7.71,q=t.sample(s,x),dy=terrain.at(q.x,q.z)-t.sample(s).y
  residence(o,s,x,1,1.373,dy+.35,(R()-.5)*.276)
 }
 for(let [s,x,h,r,n] of [
  [10714,-17.23,-.88,.97,0],[10727,-16.72,-1.44,.811,1],[10776,-18.337,-.15,1.311,2],[10796,-16.413,-.013,1.139,1],
  [10841,-17.871,-.074,1.22,1],[10860,-17.982,-.146,1.124,0],[.5,-16.577,-.248,.893,1],
  [42,-16.893,-.328,1.118,3],[57,-17.671,-.51,.879,1],[110,-16.943,-.35,.967,0]
 ]){
  let q=quay(s,x,h,r)
  ramp(o,q,r,s)
  if(n===3)continue
  if(n===0){
   at('slingShu',local(q,0,.048,1),-q.heading-PI*.431,r*.962)
   at('resident0',local(q,3.628,.036,-2.146),-q.heading+PI,.952)
  }else{
   for(let i=0;i<3;i++)at('balesShu',local(q,(-4+2.35*i)*r,.033,2.657*r),-q.heading+R()*.236,.851+.221*R())
   at('resident'+(n===2?5:1),local(q,2.05,.036,-2.617),-q.heading+PI-.514,.96)
   at('resident'+(n===2?4:2),local(q,-3.798,.036,-.596),-q.heading+PI+.862,1.021)
  }
 }
}

const xyz=p=>[p.x,p.y,p.z]
function ramp(o,q,r,s){
 const p=o.t.sample(s,-11.047)
 const u=(x,d,y=0)=>xyz(local(q,x,mix(.042,p.y-q.y+.112,d)+y,-mix(4.834*r,across+.142,d)))
 // One short gangway off the towpath; both ends are let into the deck.
 let across=abs((q.x-p.x)*p.right+(q.z-p.z)*p.sin)
 piece(o,'mooring'+s,b=>{
  if(across<4.948*r)return
  for(let j=0;j<8;j++){
   let x=(j-4)*.629,y=x+.621
   b.quad(u(x,0),u(x,1),u(y,1),u(y,0),j%2?wax:umber,1,skin.wood)
  }
  for(let k of [-1,1]){
   beam(b,u(2.331*k,0,-.112),u(2.331*k,1,-.112),.176,oak,.176,5,skin.wood)
   beam(b,u(2.394*k,0,-.38),u(2.394*k,0,.884),.069,oak)
   beam(b,u(2.394*k,1,-.28),u(2.394*k,1,.884),.069,oak)
   beam(b,u(2.394*k,0,.773),u(2.394*k,1,.773),.054,warm)
  }
 })
}

function promenade(o){
 const {t}=o,R=rng(76261)
 for(let [a,b] of [[10414,10468],[10468,10556],[10556,10645],[10645,10735],[10735,10831],[10831,10927],[10927,10996]]){
  piece(o,'towpath'+a,B=>{
   let steps=Math.ceil((b-a)/1.714),d=(b-a)/steps
   for(let j=0;j<steps;j++){
    let s=a+j*d
    let at=(v,x,h)=>{
     let u=s+v*d,e=t.sample(u),q=t.sample(u,x+e.rightEdge)
     q.y=e.y+e.rightEdge*e.bank+.135+.061*x+h
     return xyz(q)
    }
    B.quad(at(0,.528,-4.57),at(0,.528,0),at(1,.528,0),at(1,.528,-4.57),stone,.783,skin.brick)
    for(let m=0;m<3;m++){
     let x=.522+m*2.541,y=x+2.54,h=R()*.019
     B.quad(at(0,x,h),at(1,x,h),at(1,y,h),at(0,y,h),m===0?'#a89b7e':stone,.883+R()*.167,skin.wall)
    }
    if(!j||j===steps-1){
     let v=+!!j
     B.quad(at(v,.528,-5),at(v,.528,0),at(v,8.144,0),at(v,8.144,-5),stone,.63,skin.brick)
    }
   }
  })
 }
}
