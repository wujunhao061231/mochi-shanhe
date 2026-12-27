import * as T from 'three'
import {PI,TAU,basic,canvas,texture} from '../util.js'
import {rng,smooth,clamp,mix} from '../data.js'
import {skin} from '../craft.js'
import {beam,carved,relief,jewel,chain} from './toolkit.js'
import {piece} from './fabrication.js'
const {sin,cos}=Math
const green='#4b693a',bright='#95a74b',dark='#233732',sleeve='#4d6760',cuff='#77a697',oak='#765032',black='#332726',wood='#90643a',linen='#d6bc81',skinTone='#cb9261',weave='#b48853',ochre='#8a5e35',slate='#476563',ivory='#e3ddbf'
const pair=[-1,1]
function basket(b,x,y,z,r,h,full){
 b.pole(x,z,y,h,r*.753,weave,r,11,skin.sail)
 for(let i=0;i<6;i++){
  let d=i*.2,R=r*(.781+.241*d)
  b.pole(x,z,y+d*h,.023,R,i===0||i===5?wood:linen,R,11)
 }
 b.pole(x,z,y+h,.029,r*.973,full?green:black,r*.981,11)
 if(full){
  for(let i=0;i<32;i++){
   let u=i*2.399,s=r*Math.sqrt(i/45),X=x+cos(u)*s,Z=z+sin(u)*s
   let H=y+h+.399*(r-s)
   b.quad([X-.08,H,Z],[X,H+.07,Z+.05],[X+.145,H+.13,Z+.137],[X+.04,H+.04,Z],i%3?bright:green)
  }
 }
}
function gather(b,front){
 for(let k of pair){
  let x=k*.18
  b.prism(x,-.139,.11,.139,.221,.295,black)
  beam(b,[x,-.019,.026],[x,.678,0],.085,dark,.161,7)
 }
 b.pole(0,0,.347,.499,.317,slate,.224,8,skin.cloth)
 let tilt=front?.318:.118
 beam(b,[0,.684,0],[0,1.246,tilt],.228,front?cuff:sleeve,.251,8,skin.wood)
 beam(b,[0,.748,.047],[0,.829,.076],.247,oak,.238)
 basket(b,0,.546,-.343,.316,.64,true)
 for(let k of pair){
  let h=front?1.131:1.326+k*.29
  chain(b,[[k*.233,1.168,tilt],[k*.341,1.023,tilt+.271],[k*.187,h,tilt+.6]],front?sleeve:slate,.123,6)
  jewel(b,k*.182,h,tilt+.631,.079,.081,.112,skinTone,6,4)
  chain(b,[[k*.166,1.013,-.404],[k*.189,1.321,tilt-.09],[k*.171,1.231,tilt+.118],[k*.09,.91,.086]],weave,.022)
 }
 jewel(b,0,1.379,tilt+.085,.173,.179,.16,black,7,5)
 jewel(b,0,1.42,tilt+.136,.148,.169,.177,skinTone,8,5)
 b.pole(0,tilt+.127,1.521,.242,.463,linen,.071,14,skin.wood)
 b.pole(0,tilt+.127,1.496,.041,.471,ochre,.474,14)
 b.pole(0,tilt+.127,1.731,.056,.139,teal,.089,9)
}
const teal='#3d5a50'
export function teaHouses(make,p,id){
 if(id!==4)return
 make('teaDrier',b=>{
  for(let i of pair){
   for(let z of [-1.17,1.17])b.pole(i*2.378,z,-2.017,3.546,.076,oak,.083,7,skin.wood)
   beam(b,[-2.71,.26,i*1.17],[2.71,.26,i*1.17],.13,wood)
  }
  for(let j of [0,1,2]){
   let y=.377+j*.559
   b.prism(0,y,0,5.128,.094,2.56,wood)
   for(let i=-2;i<=2;i++){
    for(let k of pair)basket(b,i*.992,y+.063,k*.577,.484,.119,true)
   }
  }
 })
 make('teaFarmer',b=>gather(b,true))
 make('teaWorker',b=>gather(b,false))
 make('teaStand',b=>{
  b.clad(skin.brick,0,-14,0,8.64,14.148,6.182,'#6b6452')
  b.clad(skin.wood,0,.117,0,8.79,.187,6.328,oak)
  for(let k of pair){
   for(let j=-1;j<=1;j++){
    let x=j*3.918,z=k*2.745
    b.pole(x,z,.251,3.55,.119,wood,.106,7,skin.wood)
    b.pole(x,z,.218,.537,.186,black,.167,7)
    for(let h of [1.34,3.474])b.pole(x,z,h,.063,.133,linen,.131,7)
    if(j===0)continue
    beam(b,[x,2.696,z],[x-j*.861,3.634,z],.093,wood)
    b.lantern(x-j*.236,3.038,z+.252,'#99542d',.693)
   }
   b.clad(skin.lattice,3.944*k,1.162,0,.18,2.23,5.417,'#a5743c')
   b.prism(k*2.021,1.227,2.743,3.89,.17,.126,oak)
   for(let j=0;j<6;j++)b.pole(k*(.421+j*.613),2.742,.297,.96,.041,wood)
  }
  b.clad(skin.lattice,0,.31,-2.751,7.913,3.213,.154,wood)
  b.prism(0,3.481,0,8.199,.332,5.856,dark)
  b.roof(0,3.726,0,10.661,8.91,2.881,'#645239','#674630',false,.62)
  for(let j=-4;j<=4;j++)basket(b,j*.836,.298,.61,.401,.364,j%3!==0)
  b.prism(0,.753,-.637,5.341,.131,1.361,wood)
  for(let k of pair)b.prism(k*2.319,.241,-.621,.164,.53,.846,black)
 })
}

function matForLeaves(light){
 let g=canvas(384),R=rng(12774)
 g.fillStyle='#90998c';g.fillRect(0,0,384,384)
 for(let j=0;j<2640;j++){
  let x=R()*384,y=R()*384,a=R()*TAU,w=2+R()*6,l=6+R()*21
  let shade=Math.floor(108+R()*147)
  for(let k of x<27?[0,384]:x>357?[0,-384]:[0])for(let m of y<27?[0,384]:y>357?[0,-384]:[0]){
   g.save();g.translate(x+k,y+m);g.rotate(a);g.globalAlpha=.854
   g.fillStyle='rgb('+shade+','+shade+','+shade+')'
   g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(.37*l,-w,l,-.117*w);g.quadraticCurveTo(.573*l,w,0,0);g.fill()
   g.restore()
  }
 }
 let mat=basic('#ffffff',{map:texture(g.canvas,true,8),side:T.DoubleSide,vertexColors:true})
 return light.receive(mat)
}
export function teaGardens(o){
 const {at,t,terrain,mark,near,clear,light,model}=o,R=rng(69552)
 const leaves=matForLeaves(light)
 const loc=(s,x)=>{let p=t.sample(s,x);p.y=terrain.at(p.x,p.z);return p}
 // Raised bands are grown over the terrain itself. They taper out in
 // paths up the hillside and at the foot of the waterfall.
 function field(s0,s1,k,left,n,phase,who=false){
  let period=.0176+R()*.01
  let center=(u,j)=>{
   return k*(left+j*2.646+2.494*sin(5.41*u+phase)+1.746*cos(2.618*u+phase+j*.127)+.155*j*cos(7.4*u+phase))
  }
  const walk=(u,j)=>mix(s0,s1,u)+.341*j*(j<6?.59:1)+.8*sin(4.831*u+j*.617)
  let obj=piece(o,'teaField'+s0+'k'+k,b=>{
   for(let j=0;j<n;j++){
    let scale=.891+R()*.263
    let hue=['#54733f','#647f43','#728747','#556e33','#637737'][j%5]
    let prev=null
    let count=Math.ceil((s1-s0)/1.24)
    for(let i=0;i<=count;i++){
     let u=i/count,s=walk(u,j),x=center(u,j)
     let p=loc(s,x)
     if(p.y<-.845||!clear.rim(p,1.518)||near(p,.938)){
      prev=null;continue
     }
     let height=scale*(1.203+.292*R()+.133*cos(s*.416))*smooth(Math.min(i,count-i),-1,2.21)
     let l=.973+R()*.151+.078*cos(s*.88)
     const pt=(u,v)=>{
      let x=p.x+u*l*p.right,z=p.z+u*l*p.sin
      let y=mix(terrain.at(x,z),p.y,.326)+v*height-.083*R()
      return [x,y,z]
     }
     let A=[pt(-.732,-.337),pt(-1.03,.522),pt(-.687,.877),pt(-.214,1),pt(.446,.965),pt(.889,.801),pt(1.058,.505),pt(.702,-.418)]
     if(prev){
      let tone=.872+R()*.196
      for(let z=1;z<A.length;z++){
       let a=prev[z-1],e=prev[z],c=A[z],d=A[z-1]
       let shade=[0,.414,.806,1.13,1.182,1.117,.791,.428][z]
       b.quad(a,e,c,d,hue,shade*tone)
      }
      if(j<7)for(let m=0;m<4;m++){
       let a=A[m+2],dx=.347*R()-.124,dz=.318*R()-.117
       let lift=.139+R()*.084
       let q=(u,v)=>[a[0]+dx*u+.062*v,a[1]+u*lift-.014,a[2]+dz*u-.069*v]
       b.quad(q(0,0),q(.437,.654),q(1,0),q(.493,-1),'#a9b85a',1.031+R()*.388)
      }
     }
     prev=A
    }
   }
  },leaves)
  if(obj)obj.reach=192
  if(who){
   let m=R()>.516?1:2
   for(let i=0;i<5;i++){
    let u=.211+.119*i,j=(i%3===0?3.5:1.5)+m
    let p=loc(walk(u,j),center(u,j))
    if(!clear.rim(p,3.038))continue
    let a=-p.heading+k*PI*.5+(R()-.5)*1.127
    let sz=1.062+.219*R()
    p.y+=.071
    at(i%2?'teaWorker':'teaFarmer',p,a,sz)
   }
  }
 }
 for(let [s,x,z,turn] of [[2392,25,1.146,.237],[2492,-25,1.037,-.176],[2646,29,1.262,.283],[2699,-16,.911,-.317],[2834,19,1.218,.196],[6147,20,.951,-.154]]){
  let q=loc(s,x)
  if(!clear.rim(q,6.883*z)||near(q,3.611*z))continue
  let k=Math.sign(x),yaw=-q.heading-k*PI*.5+turn
  q.y+=.784*z
  at('teaStand',q,yaw,z)
  let p=loc(s-9*z,x)
  at('teaDrier',p,yaw,z)
  let r=loc(s-13.6*z,x-k*1.177)
  at('teaWorker',r,yaw-.84,z)
  mark(q,5.137*z);mark(p,3.13*z)
 }
 for(let [s0,s1,k,d,n,w] of [
  [2260,2362,1,23,6],[2351,2467,1,16.4,12,true],[2473,2560,1,15.2,15],[2568,2652,1,14.4,16,true],
  [2657,2735,1,14.8,14,true],[2744,2833,1,13.8,16],[2839,2872,1,14.3,8],
  [2431,2513,-1,16.3,8,true],[2502,2589,-1,25.16,12,true],[2609,2681,-1,15.1,10,true],
  [2686,2776,-1,14.71,16],[2782,2845,-1,15.36,12,true],[2849,2941,-1,19.3,6],
  [6032,6122,1,19.71,8],[6128,6209,1,16.96,8,true]
 ])field(s0,s1,k,d,n,R()*TAU,w)
 model.teaWorker.reach=model.teaFarmer.reach=126
}
