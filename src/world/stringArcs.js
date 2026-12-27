import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {mix} from '../data.js'
import {beam} from './toolkit.js'
import {buildPart} from './movingPart.js'
import {jewel,sculpt,corolla} from './azurite.js'
import {local} from '../portals.js'
import {chord} from '../sandScore.js'
const {sin,cos,pow}=Math
const pair=[-1,1]
const blue='#15515a',night='#302129',rose='#b4331b',bone='#ffe9a3',rust='#934027',cinnabar='#a74c2a',slate='#283a3e',teal='#168477',gold='#db8c36',lemon='#ffcc6e',sky='#6cbca3',ink='#461c19'
const drift=(q,n,coord,side=1)=>Array.from({length:n+1},(_,i)=>coord(i/n,side))
function neck(q){
 // Two ribs join the shore and carry four sound boards.
 const point=(u,k,dh=0)=>[k*(14.036+.649*Math.cos(PI*8*u)), -1.92-1.181*sin(PI*u)+dh, -103*u]
 for(let k of pair){
  const line=(dh,c,w)=>q.line(drift(q,65,u=>point(u,k,dh)),c,w,{m:7,n:113})
  line(-.01,ink,.781)
  line(-1.072,teal,.558)
  line(.47,gold,.447)
  line(-1.421,lemon,.291)
  for(let j=0;j<16;j++){
   let u=j/16,v=u+.0625
   let p=t=>point(u+(v-u)*t,k,-.9-(j%2?2.145:1.756)*sin(t*PI))
   q.line(drift(q,11,p),j%2?rose:blue,.326,{n:13,m:6,shade:j%2?rust:night})
   q.line(drift(q,9,t=>{let a=p(t);a[1]-=.29;return a}),gold,.092)
   if(j%4===3)continue
   let a=p(.5)
   jewel(q,[a[0],a[1]-.725,a[2]],1.15,.586,rose,lemon)
   jewel(q,[a[0],a[1]-1.612,a[2]],1.061,.371,blue,sky)
  }
  // Stringers run deeper below the gap, leaving a clear open view.
  const side=(u,dh=0)=>[k*(14.061+1.479*sin(PI*u)),-3.043-9.628*sin(u*PI)+dh,-103*u]
  q.line(drift(q,24,u=>side(u)),blue,.694,{n:51,m:8,shade:night})
  q.line(drift(q,24,u=>side(u,-.65)),gold,.24,{n:51,m:5,shade:lemon})
  for(let j=1;j<8;j++){
   let u=j/8
   q.line([side(u),point(u,k)],j%2?rose:ink,.228)
   for(let v of [0,.181,.713]){
    let [x,y,z]=side(u)
    q.oval([x,y+v,z],[.471,.144,.382],lemon,{n:6,m:5,shade:gold})
   }
  }
 }
}
function socket(q){
 for(let k of pair){
  let arm=u=>[k*14.061*u,-8.686+6.18*(u*u+.147*sin(u*PI*2)),0]
  q.line(drift(q,28,arm),ink,.628,{m:8,n:33,shade:rust})
  let offset=(d,z)=>drift(q,23,u=>{let p=arm(u);p[1]+=d;p[2]=z;return p})
  q.line(offset(-.561,.159),teal,.286,{n:29,m:7})
  q.line(offset(.336,.417),lemon,.168,{n:28,m:6,shade:gold})
  for(let j=0;j<4;j++){
   let m=(j+.5)/4,[x,y]=arm(m)
   q.line([[x-k*.74,y+.043,0],[x,y+.972,0],[x+k*.944,y+.526,0]],red(j),.224)
   jewel(q,[x,y-.867,.141],1.61,.523,lemon,slate)
  }
  q.oval([k*14.027,-2.628,0],[1.41,.22,1.326],blue,{m:11,n:17,shade:ink})
  q.oval([k*14.027,-2.839,0],[1.014,.193,1.08],lemon,{m:9,n:13,shade:gold})
  jewel(q,[k*14.027,-4.123,0],2.731,.956,rose,lemon)
 }
 for(let [h,r,c,s] of [[-8.971,1.423,lemon,ink],[-9.896,1.091,teal,sky],[-10.64,.677,rose,lemon]]){
  q.oval([0,h,0],[r,.541,r],c,{m:9,n:18,shade:s})
 }
 corolla(q,0,-8.93,1.47,1.026,blue,lemon,bone)
 jewel(q,[0,-11.67,0],2.03,.593,rose,gold)
}
const red=i=>i%2?rose:lemon
function base(q){
 for(let [h,w,v,k] of [[-3.63,2.02,.343,ink],[-3.263,2.25,.174,lemon],[-3.017,2.529,.26,blue],[-2.782,2.469,.19,teal],[-2.593,2.694,.176,gold]]){
  q.oval([0,h,0],[w,v,w],k,{m:6,n:21,shade:k===teal?sky:k===gold?bone:k})
 }
 for(let j=0;j<14;j++){
  let a=TAU*j/14
  let p=(r,y,s=0)=>[cos(a)*r+sin(a)*s,y,sin(a)*r-cos(a)*s]
  q.leaf([p(.61,-2.307),p(1.441,-2.43,1.13),p(2.465,-2.233,.523),p(3.14,-1.791)],
         [p(.61,-2.307),p(1.441,-2.43,-1.13),p(2.465,-2.233,-.523),p(3.14,-1.791)],
         j%2?rose:rust,{n:9,m:5,bow:.118,shade:j%2?lemon:gold})
  q.line([p(1.34,-2.18),p(2.286,-2.073),p(3.17,-1.812)],lemon,.074)
  let b=p(2.366,-2.871)
  jewel(q,b,1.019,.392,teal,sky)
 }
 jewel(q,[0,-1.86,0],1.533,.952,blue,teal)
}
export function resonator(o){
 const t=o.t
 const cradle=sculpt(o,'bowArms',neck,293)
 const slings=sculpt(o,'lyreChordArch',socket,295)
 let p=t.sample(t.spans[0].s)
 let rise=t.spans[0].y2-t.spans[0].y1
 o.at(cradle,p,-p.heading,1,1,Math.hypot(rise,t.spans[0].space)/103,0,Math.atan2(rise,t.spans[0].space))
 for(let s of chord){
  let y=t.sample(s)
  o.at(slings,y,-y.heading)
 }
}
export function mountainStand(o){
 const layers=sculpt(o,'pipaLotusThrone',base,346)
 const pillar=buildPart(o,'pipaPillar',b=>{
  b.pole(0,0,-1.01,1.017,1.267,cinnabar,.72,10,skin.wood)
  for(let j=0;j<6;j++){
   let a=j*TAU/6
   beam(b,[cos(a)*1.223,-1.008,sin(a)*1.223],[cos(a)*.703,-.013,sin(a)*.703],.092,rose,.089,5,skin.wood)
  }
 },o.wood,311)
 const belt=buildPart(o,'pipaTrefoil',b=>{
  for(let [v,r,c] of [[-.32,1.541,rose],[-.09,1.612,gold],[.114,1.578,ink],[.29,1.542,teal],[.561,1.432,lemon]])b.pole(0,0,v,.226,r,c,r*1.016,12)
  for(let j=0;j<10;j++){
   let a=j*TAU/10
   b.pole(sin(a)*1.35,cos(a)*1.35,-1.043,.814,.064,lemon,.133,6)
  }
 },o.wood,323)
 return (foot,yaw,size)=>{
  o.at(layers,foot,yaw,size,size,size)
  const top={...foot,y:foot.y-3.31*size}
  let reach=top.y-o.terrain.at(foot.x,foot.z)+3.161
  o.at(pillar,top,yaw,1.142*size,reach,1.142*size)
  for(let v of [.023,.184,.667,.723])o.at(belt,local({...top,right:1,sin:0},0,-v*reach,0),yaw,size*(.713+.452*v))
 }
}
