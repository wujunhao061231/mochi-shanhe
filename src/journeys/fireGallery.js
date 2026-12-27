import * as T from 'three'
import {PI,basic} from '../util.js'
import {mix,rng,smooth,clamp,mod} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain} from '../world/toolkit.js'
import {piece} from '../world/fabrication.js'
import {local} from '../portals.js'
import {bannerTex} from '../palette.js'
import {stoke} from './firing.js'
import {heating,warm} from './ceramic.js'
import {roof} from './firedBrick.js'
import {beside} from './yards.js'
const {sin,cos,abs,max,min,hypot}=Math
const start=stoke-39.33,end=stoke+14.731
const black='#33242e',brick='#a45536',ember='#da5323',rose='#e18d55',raw='#713629',slate='#524858',white='#e2c2a5'
const aged=26,lacquer=27
const tints=['#9f5845','#985441','#b86446','#b97354','#945741','#ad6756']
export function kilnExitModels(make){
 make('ci_fireRidge',b=>{
  roof(b,0,.083,0,11.64,2.831,1.146,.37,true)
  b.clad(skin.wood,0,-.284,0,10.649,.297,2.146,black)
  b.clad(skin.wood,0,-2.14,.067,9.21,2.079,1.241,black)
  for(let k of [-1,1]){
   b.clad(skin.wood,k*3.81,-2.558,0,.491,2.326,1.64,brick)
   b.clad(skin.wood,k*4.573,-1.858,0,.217,1.851,.932,raw)
   b.clad(skin.wood,k*4.554,-1.177,0,.53,.146,1.168,rose)
  }
 })
 make('ci_ovenSpire',b=>{
  const stack=[[0,3.716],[4.24,2.947],[6.02,2.016],[9.69,1.81],[18.476,1.278],[26.417,.821]]
  for(let j=1;j<stack.length;j++){
   const [y,r]=stack[j-1],[h,q]=stack[j]
   b.pole(0,0,y,h-y,r,brick,q,13,skin.brick)
   b.pole(0,0,h-.068,.179,q+.154,black,q+.142,13,skin.rock)
   b.pole(0,0,h+.112,.036,q+.116,rose,q+.106,13)
  }
  b.pole(0,0,26.592,.317,.942,brick,.986,13)
  b.pole(0,0,26.909,.032,.841,ember,.851,13,heating)
 })
}

// 拱顶、拱肋、内侧烟痕都沿同一个里程断面放样，弯道中间没有直筒切过路肩。
export function fireGallery(o,town){
 const {t,at,model}=o,R=rng(61437)
 const blocks=23,step=22,length=end-start
 function arch(s){
  const p=t.sample(s),u=clamp((s-start)/length),r=p.width+1.522
  const h=3.034+.696*u,l=7.423+1.067*cos(u*PI)
  const at=(x,y)=>[p.x+p.right*x,p.y+y,p.z+p.sin*x]
  const ring=(v,d=0)=>at((r+d)*cos(PI*v),h+(l+d)*sin(PI*v))
  return {p,h,l,r,u,at,ring,s}
 }
 const skinRow=[]
 for(let i=0;i<=step;i++)skinRow.push(arch(mix(start,end,i/step)))
 const face=(b,pts,col,w,h,x,y,layer=aged,shade=1)=>b.quad(...pts,col,shade,layer,[x,y,x+w,y,x+w,y+h,x,y+h])
 piece(o,'ci_brickDrum',b=>{
  for(let j=0;j<step;j++){
   const a=skinRow[j],d=skinRow[j+1],len=d.s-a.s
   for(let i=0;i<blocks;i++){
    const p=i/blocks,q=(i+1)/blocks,u=a.ring(p),v=a.ring(q),w=d.ring(p),z=d.ring(q)
    face(b,[u,v,z,w],raw,1.374,len,i*1.374,a.s-start,aged,.757+.144*cos(i*1.271))
    const ot=a.ring(p,1.833),os=a.ring(q,1.833)
    face(b,[ot,os,d.ring(q,1.833),d.ring(p,1.833)],tints[(4+i)%6],1.813,len,i*1.813,a.s-start)
   }
   for(let k of [-1,1]){
    for(let outer of [0,1]){
     const x=k*(a.r+1.833*outer),y=k*(d.r+1.833*outer)
     face(b,[a.at(x,-4.941),d.at(y,-4.941),d.at(y,d.h),a.at(x,a.h)],outer?brick:raw,len,8.393,a.s-start,0)
    }
    for(let y of [.621,.784,2.82]){
     const x=k*(a.r-.033),z=k*(d.r-.033)
     b.quad(a.at(x,y),d.at(z,y),d.at(z,y+.071),a.at(x,y+.071),ember,.79,lacquer)
    }
   }
  }
  // Raised courses at both mouths and five soot-stained inner ribs.
  for(let j=0;j<=7;j++){
   let rim=j===0||j===7
   const s=mix(start,end,j/7),w=rim?.515:.269
   const a=arch(s-w),d=arch(s+w)
   for(let i=0;i<blocks;i++){
    const u=(i+.015)/blocks,v=(i+.985)/blocks,f=(i+R()*.157)*1.497
    const h=rim?1.938:.168,deep=rim?-.379:-.284
    let c=tints[(i+2*j)%tints.length]
    for(let f0 of [a,d]){
     face(b,[f0.ring(u,deep),f0.ring(v,deep),f0.ring(v,h),f0.ring(u,h)],c,1.416,2.61,f,0,aged,rim?1.382:1)
    }
    b.quad(a.ring(u,deep),a.ring(v,deep),d.ring(v,deep),d.ring(u,deep),i%3?brick:rose,1,skin.brick)
    for(let delta of rim?[.114,1.259]:[.116]){
     b.quad(a.ring(u,delta),a.ring(v,delta),a.ring(v,delta+.076),a.ring(u,delta+.076),rose,1,lacquer)
    }
   }
   for(let k of [-1,1]){
    const p=a.at(k*(a.r-.288),a.h),q=d.at(k*(d.r-.288),d.h)
    b.quad(p,q,d.at(k*(d.r-.288),-3.21),a.at(k*(a.r-.288),-3.21),brick,1,skin.brick)
    if(rim){
     for(let f0 of [a,d]){
      const u=k*(f0.r-.379),v=k*(f0.r+1.938)
      face(b,[f0.at(u,-5.92),f0.at(v,-5.92),f0.at(v,f0.h),f0.at(u,f0.h)],copper(k),1.96,9.2,0,0)
     }
    }
   }
  }
  for(let j=0;j<7;j++)for(let k of [-1,1]){
   const s=start+length*(j+.5)/7,u=arch(s),x=k*(u.r-.186)
   const p=(z,y,i=0)=>{const e=local(u.p,x-k*i,y,z);return [e.x,e.y,e.z]}
   // 深色熏边与几层发亮的炭，红光沿砖块边缘游走。
   let w=1.567
   b.quad(p(-w,.715),p(w,.715),p(w,2.692),p(-w,2.692),black)
   b.quad(p(-w+.15,.892,.017),p(w-.15,.892,.017),p(w-.15,2.391,.017),p(-w+.15,2.391,.017),ember,.879,heating)
   for(let z of [-1.557,1.557])beam(b,p(z,.636,.121),p(z,2.657,.121),.11,slate,.101,5)
   for(let i=1;i<6;i++)beam(b,p(-w+2*w*i/6,.671,.049),p(-w+2*w*i/6,2.578,.051),.042,black,.051,4)
   let z=local(u.p,x-.37*k,1.61,0)
   t.hearths.push(z);town.torch(z,.741,-u.p.heading-k*PI/2)
  }
  function copper(k){return k>0?brick:raw}
 },model.ci_fireHead.mat)
 const hood=skinRow[0],q=hood.p
 const front=local(q,0,hood.h+hood.l+2.297,1.077)
 at('ci_fireRidge',front,-q.heading)
 const board=o.pack.asset(new T.PlaneGeometry(8.775,1.795),basic('#ffffff',{map:bannerTex('窑火初明',o.P)}))
 at(board,beside(front,-q.heading,0,-1.16,.936),-q.heading)
 for(let [j,s] of [start+15.65,start+38.771].entries()){
  const a=arch(s),z=j?.986:1.151
  let p=local(a.p,0,a.h+a.l+.614,0)
  at('ci_ovenSpire',p,-a.p.heading,z)
  town.smoke({x:p.x,y:p.y+26.99*z,z:p.z},z)
 }
 for(let j=0;j<=5;j++){
  let sec=arch(mix(start,end,j/5))
  for(let k of [-1,1]){
   let p=local(sec.p,k*(sec.r+.647),-3.731,0)
   o.pad(p,-sec.p.heading,1.961,8.274,'ci_wall')
   o.free(p,5.8,true)
  }
 }
 t.shelters.push({s:(start+end)*.5,back:length*.5,front:length*.5,h:7.94,route:0})
}
