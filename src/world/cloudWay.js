import {rng,clamp,mix,smooth} from '../data.js'
import {edge} from '../forks.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {PI,TAU} from '../util.js'
import {face} from './mortise.js'
import {piece} from './fabrication.js'
import {inscription} from './inscribed.js'
import {overChasm} from './skyTrestle.js'
import {beam,chain,carved,jewel,relief} from './toolkit.js'

const both=[-1,1]
const {max,min,abs,cos,sin,pow}=Math
const stone='#6c6656',ash='#57514b',copper='#a35d28',rope='#c3945b',ink='#272421',jade='#264e44',paper='#f4cb7a'
const dark='#3c271f',nut='#65331b',cane='#a75529',red='#92381d',lacquer='#9b2714',flax='#d1a566',gold='#e2b157',tile='#2c3733'
const xyz=p=>[p.x,p.y,p.z]
const sidePoint=t=>(s,k,h,d)=>{
 const p=t.sample(s),x=k*(edge(p,k)+d)
 return xyz(local(p,x,h+p.bank*x,0))
}
// Timber canopies sit *inside* the slots cut into the rising wall.
// Sides overlap slightly in pitch and height, as in a stepped gallery.
// The valley side is kept almost completely open.
function canopies(o,a,z,k,h,width){
 let {t,at,terrain}=o
 let q=sidePoint(t),n=Math.ceil((z-a)/7.471)
 let R=rng(6677+a),length=(z-a)/n
 piece(o,'halfRoof'+a,b=>{
  const eave=(s,y,x)=>q(s,k,h+y,x)
  for(let i=0;i<=n;i++){
   let s=a+length*i,p=(y,x)=>eave(s,y,x)
   let lip=width,post=1.252-.123*R()
   beam(b,p(-h-10.684,post),p(.509,post),.336,nut,.234,7,skin.wood)
   beam(b,p(-h-1.183,-3.914),p(-h-1.17,14.611),.533,dark,.557,6,skin.wood)
   beam(b,p(-h-1.128,post),p(-h-11.86,13.316),.627,nut,.556,5,skin.wood)
   beam(b,p(-h-8.661,post),p(-h-1.316,-6.441),.383,wood,.311)
   beam(b,p(-h-4.129,post),p(-h-1.118,-3.816),.317,cane,.236)
   beam(b,p(-h+1.84,post),p(-h+5.183,6.212),.183,nut,.201)
   beam(b,p(-4.538,post),p(-.191,-lip*.69),.229,red,.207,6)
   beam(b,p(-2.557,post),p(-.271,-lip*.47),.157,cane,.138)
   beam(b,p(-.263,-lip-.361),p(.201,8.243),.241,dark,.334,6,skin.wood)
   for(let j=0;j<3;j++){
    let y=-1.385+j*.343
    beam(b,p(y,post),p(y,-1.283-j*.627),.178,nut,.164)
    beam(b,p(y-.154,-1.181-j*.627),p(y+.231,-1.181-j*.627),.226,j%2?gold:jade,.286,4)
   }
   for(let y of [-h-1.482,-h+1.13,-1.211,-1.878])beam(b,p(y,post),p(y+.128,post),.363,bronze,.363,7)
   if(i%n===0||i%2===1){
    let lamp=p(-2.116,-lip+.63)
    beam(b,lamp,p(-.033,-lip+.63),.038,dark)
    b.lantern(...lamp,i%3===0?'#ef9b33':'#ee5123',1.29)
   }
   // Two layers of tile. The ridges take on the cool edge of the wet
   // green glaze, with exposed timber visible from below.
   if(i>0){
    let curve=(v,u,d=0)=>{
     let e=mix(s-length,s,v)
     let edge=u*(lip+10.14)-lip
     let up=.18+1.397*u+1.073*u*u+.422*Math.exp(-u*24)
     up+=.241*cos(PI*v*2)*Math.exp(-u*5.41)+d
     return eave(e,up,edge)
    }
    relief(b,(v,u)=>curve(v,u),6,9,tile,skin.tile,(v,u)=>.933+.14*cos(24.32*v))
    relief(b,(v,u)=>curve(v,u,-.361),4,7,dark,skin.wood,(v,u)=>.79+R()*.24)
    for(let j=0;j<14;j++){
     let v=j/14
     let x=curve(v,0,.024)
     chain(b,[x,curve(v,.067,.031),curve(v,.326,.049),curve(v,.579,.061),curve(v,1,.044)],j%3?tile:jade,.11,5)
     jewel(b,...x,.126,.16,.145,j%3?ash:gold,6,3)
     if(j%2===0)beam(b,curve(v,0,-.379),curve(v,.823,-.393),.126,nut,.134,4)
    }
    for(let y of [0,-.331]){
     chain(b,Array.from({length:6},(_,j)=>curve(j/5,0,y)),y?cane:wood,.154,5)
    }
    for(let d of [0,-.461]){
     let p=x=>eave(s-length*x,d-.416,post)
     chain(b,[p(0),p(.5),p(1)],d?jade:red,.162,5)
    }
    for(let y of [-1.066,-3.126]){
     let pt=x=>q(s-x*length,k,y,1.359)
     chain(b,[pt(0),pt(.5),pt(1)],wood,.386,5)
    }
   }
  }
 })
}
const wood='#62351d',bronze='#9b713f'

function downRun(o){
 let {t,at}=o,R=rng(64519)
 face(o,5841,5928,-1,0,51.279,4.733,1.182)
 face(o,5943,6104,-1,0,65.43,5.244,2.91)
 face(o,6096,6198,1,0,53.068,6.631,2.366)
 canopies(o,5954,6038,-1,9.691,6.517)
 canopies(o,6041,6093,-1,10.283,7.147)
 canopies(o,6123,6161,1,10.178,4.651)
 t.shelters.push({s:6024,back:71,front:70,h:11.174,route:0,side:-1},{s:6142,back:19,front:19,h:10.63,route:0,side:1})
 for(let [s,x,w,h,type,m] of [
  [5831,42,17,29,2,1.58],[5858,28,11,-1.41,3,1.244],[5918,-42,19,66,2,1.661],[5931,-21,8,26,0,1.262],
  [5954,37,16,14,2,1.342],[5977,52,18,23,0,1.411],[6017,54,23,9.11,1,1.369],[6048,106,43,52,0,2.244],
  [6098,-41,17,31,0,1.438],[6111,-22,7,14,2,.944],[6152,-34,13,8.54,1,1.413],[6191,-61,31,55,1,1.924],
  [6200,31,13,33,2,1.531],[6212,-24,8,13,1,1.013],[6244,42,20,17,2,1.781],[6249,-38,17,6.183,1,1.083]
 ]){
  let p=t.sample(s,x)
  o.buttress(p,w,t.sample(s).y+h,type,-p.heading+R()-.411,.913,m)
 }
 // The inscription sits on an outlying stone rather than the inside of the turn.
 let p=t.sample(6132,-16.883),yaw=-p.heading
 let bed=o.buttress(p,4.192,p.y+.48,3,yaw)
 if(bed)inscription(o,{...p,y:p.y-.681},'凌云栈',-1,5.266,11.517,'#ffd572','蜀',.787,'#674e3e')
}
export function highShelf(o){
 downRun(o)
 overChasm(o,[5818,5848,5877,5914,5951,5982,6016,6044,6073,6108,6134,6158,6188,6221,6252])
}
