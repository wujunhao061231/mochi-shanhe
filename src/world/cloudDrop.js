import * as T from 'three'
import {PI,TAU,texture,imgs} from '../util.js'
import {mix,rng} from '../data.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {piece} from './fabrication.js'
import {ribbon,haze,ricePaper} from './mapleFalls.js'
import {beam,carved,ovalArc,jewel,chain,relief} from './toolkit.js'
import {brass,light,shadow,coal,teal,jade,oak,verm,paper,slate,silver,windBell} from './starGate.js'
const {sin,cos,abs,min,max,hypot}=Math
const both=[-1,1]
const drip='#dbe6df',foam='#adcfc9',marble='#9b8875',green='#488a7b'
function reservoir(b,x,y,z,r,k){
 // An open basin cast in tiers, with fluted sides and a measuring rod.
 const bowl=(dy,h,a,c,w,slot=0)=>b.pole(x,z,y+dy,h,r*a,c,w*r,24,slot)
 if(k){
  
  b.clad(skin.brick,x,-18.04,z,r*2.063,18.01+y-1.076,r*2.126,slate,1,.886)
  b.clad(skin.rail,x,y-1.374,z,r*1.917,1.142,r*1.941,marble)
  b.clad(skin.wall,x,y-.316,z,r*2.027,.387,r*2.127,silver)
  for(let d of both){
   b.clad(skin.wood,x,y-3.166,z+d*3.451,3.096,1.347,.349,teal)
   b.clad(skin.lintel,x,y-3.036,z+d*3.602,2.875,1.036,.173,brass)
   for(let j of both)b.clad(skin.wall,x+j*2.844,y-5.331,z+d*3.323,.423,4.164,.671,marble)
  }
 }
 bowl(0,.429,.72,teal,.745,skin.lintel)
 bowl(.421,.283,.707,brass,.63)
 bowl(.712,1.887,.617,jade,1.005,skin.wood)
 bowl(2.386,.351,1.038,brass,.947)
 bowl(2.677,.517,.948,teal,.961,skin.rail)
 bowl(3.153,.141,1.021,light,.986)
 bowl(2.713,.521,.789,teal,.927)
 for(let i=0;i<24;i++){
  let a=i*TAU/24,t=(i+1)*TAU/24
  let pt=(d,m,H)=>[x+cos(d)*r*m,y+H,z+sin(d)*r*m]
  b.quad(pt(a,.927,3.287),pt(t,.927,3.287),pt(t,.994,3.287),pt(a,.994,3.287),brass)
  b.quad(pt(a,.924,3.168),pt(t,.924,3.168),pt(t,0,3.168),pt(a,0,3.168),i%2?green:jade,1.44)
  let ridge=u=>pt(u,.881,1.641)
  carved(b,[[...pt(a,.663,.723),.059],[...ridge(.61*a+.39*t),.113],[...pt(t,.974,2.427),.036]],i%3?teal:brass,.056,4,1)
 }
 b.prism(x,y+2.922,z,.319,5.7,.338,oak)
 for(let i=0;i<=16;i++)b.prism(x,y+3.362+.282*i,z,i%4?.357:.56,.078,.415,i%4?light:brass)
 jewel(b,x,y+8.616,z,.373,.489,.394,light)
 for(let d of both){
  let X=x+d*r*.739
  ovalArc(b,X,y+3.058,z,1.036,1.161,teal,.107,-.27,PI+.22,14)
 }
 if(k){
  b.clad(skin.wood,x-3.763,y+1.613,z,2.72,.736,1.07,teal)
  b.clad(skin.lintel,x-4.62,y+1.736,z,.89,.922,1.152,brass)
  for(let d of both)jewel(b,x-4.813,y+2.407,z+.48*d,.121,.144,.117,light)
  carved(b,[[x-4.799,y+1.594,z,.294],[x-5.407,y+1.33,z,.189],[x-5.752,y-.124,z,.121],[x-5.916,y-2.174,z,.064]],foam,.181,7)
  carved(b,[[x-4.799,y+1.635,z+.174,.11],[x-5.242,y+1.29,z+.175,.115],[x-5.73,y-1.122,z+.147,.086],[x-5.832,y-2.162,z+.081,.066]],drip,.092,5)
 }
}
function waterclock(b){
 b.clad(skin.brick,0,-22,0,26.7,21.633,15.643,slate)
 b.clad(skin.wall,0,-.43,0,27.33,.578,16.13,silver)
 for(let i=0;i<3;i++)reservoir(b,(i-1)*8.944,.113+i*5.176,0,3.587,i)
 for(let k of both){
  for(let i of [1,2]){
   const x=(i-1)*8.93
   b.pole(x,k*4.326,.138,1.72+i*5.16,.234,teal,.217,8)
   b.lantern(x,2+i*5.16,k*4.326,verm,.83)
  }
  b.clad(skin.rock,-8.944+2.152*k,-5.416,6.04,1.096,7.238,7.822,marble)
  b.clad(skin.rail,-8.944+2.152*k,1.628,6.04,1.229,.56,7.953,teal)
 }
 for(let j=0;j<8;j++)b.clad(skin.rock,0,-8,-8.017-.383*j,11.176,8.181-.44*j,.562,slate)
 for(let i=-4;i<=4;i++)for(let sign of both){
  b.pole(i*3.084,sign*7.67,.116,1.14,.138,teal,.121,8)
  jewel(b,i*3.084,1.322,sign*7.67,.179,.269,.183,brass,7,4)
  if(i<4&&(sign===1?i>=-2:i<-2||i>1))b.prism((i+.5)*3.084,1.014,sign*7.67,3.146,.168,.163,teal)
 }
 b.prism(-8.944,1.213,6.158,4.335,.218,7.261,foam)
}
export function dripModels(make,id){
 if(id!==7)return
 make('wuClock',waterclock)
}
function spray(o){
 const {t,at,pack,clock}=o
 t.falls=[]
 const grain=texture(imgs.rockwash,true,3),R=rng(621049)
 grain.wrapS=grain.wrapT=T.MirroredRepeatWrapping
 const stream=ricePaper(clock,false,grain),drops=ricePaper(clock,true,grain)
 return (name,p,yaw,levels,s,lane=0,gain=1,anchor=1,scale=1)=>{
  const a=pack.asset(ribbon(levels,R),stream),mist=pack.asset(haze(levels,R),drops)
  a.reach=328;mist.reach=276
  if(__DEV__)a.tag='wave'+name
  at(a,p,yaw,scale);at(mist,p,yaw,scale)
  let frame={...p,right:cos(yaw),sin:-sin(yaw)}
  let at0=(x,y,z)=>local(frame,x*scale,y*scale,z*scale)
  let banks=levels.map(([x,y,z,w])=>({...at0(x,y,z),r:w*scale}))
  t.falls.push({...banks[anchor],s,lane,gain,banks})
  return at0
 }
}
export function fallOfTime(o){
 const {t,at,pack,terrain,summit}=o
 const r=rng(52610)
 const s=198,q=t.sample(s,22.606),yaw=PI/2-q.heading
 q.y=t.sample(s).y+3.614
 at('wuClock',q,yaw)
 o.torrent=spray(o)
 const steps=[
  [-8.944,1.362,9.541,3.567],[-8.71,-3.719,14.796,3.794],
  [-7.11,-9.087,18.714,6.746],[-6.055,-38.26,25.137,8.416],
  [-7.464,-48.734,31.543,16.387],[-9.212,-114.169,52.668,22.572],
  [-13.192,-130.64,70.42,28.442],[-16.632,-136.74,80.71,25.69],[-14.37,-153.278,83.787,21.577],
  [-6.744,-168.385,85.61,17.707],[1.242,-265.45,88.461,13.457],
  [1.649,-317.763,89.564,15.179],[-1.054,-419.74,97.11,22.724]]
 const loc=o.torrent('Clepsydra',q,yaw,steps,1251,0,1.069,7)
 t.falls.push({...loc(-8.944,2,0),s:193,lane:0,gain:.421})
 function node(x,y,z){let p=loc(x,y,z);return [p.x,p.y,p.z]}
 // The ribs of the cliff are backed into the terrain at every terrace.
 piece(o,'wuEscarpment',b=>{
  let last
  for(let k=0;k<steps.length;k++){
   let [x,y,z,w]=steps[k]
   let ribs=[[-.693,-.799,1],[-1.567,-.637,1.06],[-4.321,-1.894,1.11]]
   if(!k)ribs=[[-.573,-1.158,.938]]
   for(let [dy,dz,taper] of ribs){
    const lip=[]
    for(let i=-9;i<=9;i++){
     let f=i/9,w0=(k?.779*w+3.703:w*.633)*taper
     lip.push(node(x+w0*f,y+dy-.271*r()+abs(f)**3*1.27,z+dz+1.7*f*f-r()*.943))
     if(i>-9){
      let j=i+9
      if(last)b.quad(last[j-1],last[j],lip[j],lip[j-1],dy===-1.567?'#63535e':'#a9988e',.936+.271*r())
     }
    }
    if(last)for(let i of [0,18]){
     let embed=k<3?12.1:25
     let to=p=>[p[0]-cos(q.heading)*embed,p[1]-1.353,p[2]-sin(q.heading)*embed]
     b.quad(last[i],lip[i],to(lip[i]),to(last[i]),'#93878d',.816)
    }
    last=lip
   }
  }
 },o.rock)
 // Narrow individual teeth recede up the face instead of closing the view
 // across the valley to the other half of the switchback.
 const crags=[
  [-32,-11,17,14,3],[-46,-36,27,9,0],[-57,-56,31,13,1],
  [-65,-84,43,18,3],[-57,-126,54,15,2],[-39,-118,58,12,3],
  [-28,-88,46,8,3],[-31,-148,63,9,2],[-47,-201,85,15,1],
  [-35,-223,101,18,0],[-24,-256,102,11,3],
  [12,-19,26,10,2],[18,-31,34,15,3],[9,-88,42,12,1],[26,-59,47,9,1],
  [31,-107,59,15,0],[15,-133,64,10,3],[12,-182,75,8,2],[47,-122,71,11,3],
  [39,-34,43,17,0],[61,-45,47,22,3],[50,-89,61,8,2],[74,-118,72,18,4],
  [68,-157,104,14,3],[84,-87,61,14,3],[118,-147,74,17,3],[116,-35,37,18,0],
  [-106,-51,23,11,1],[-96,-79,34,16,0],[-92,-131,53,19,2],[-121,-89,48,11,3],
  [-149,-139,57,18,0],[-126,-129,38,13,3],[-83,-118,49,7,1]]
 for(let [x,y,z,w,k] of crags){
  let p=loc(x,y,z)
  summit(p,w,p.y,k,yaw+(r()-.5),.831,k===1?0:1.187+.664*r(),Math.floor(r()*4))
 }
 return loc
}
