import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {lintel,story,balcony} from '../gates.js'
import {beam,chain,relief,carved,jewel,ovalArc} from './toolkit.js'
import {clamp,mix,rng} from '../data.js'
const {sin,cos,abs,max,min,pow}=Math
export const songPaint={
 rim:'#d8a35a',gold:'#f9cd75',sun:'#ffe1a2',wood:'#6b2d1d',red:'#ba3920',teal:'#1c6263',
 mint:'#68a599',roof:'#213b40',blue:'#295060',ink:'#312327',rock:'#826e60',stone:'#b09371',
 stoneLip:'#cfb087',paper:'#dab878',lantern:'#ff7821',ebony:'#462623'
}
const {rim,gold,sun,wood,red,teal,mint,roof,blue,ink,rock,stone,stoneLip,paper,lantern,ebony}=songPaint
const both=[-1,1]

// A thin inner roof has its own coffers and underside. The broad outer
// roof is assembled around a ridge and a curled eave on each flank.
export function tileLayer(b,x,y,z,w,d,h,c=roof,ratio=.526,detailed=true){
 b.roof(x,y,z,w,d,h,c,rim,true,ratio)
 const span=w*ratio,phi=w*.5
 for(let k of both){
  for(let i of both){
   const point=(u,a)=>{
    let t=u**1.7,j=h*(u*.49+.51*u*u)+.32*h*(1-u)**1.7
    return [x+k*mix(phi,span*.5,u),y+j+a,z+i*d*.5*(1-u)]
   }
   const ridge=(a,r,col)=>chain(b,Array.from({length:13},(_,j)=>point(j/12,a)),col,r,6)
   ridge(.049,.186,teal);ridge(.207,.068,rim)
   if(detailed){
    for(let r=0;r<4;r++){
     const u=.054+r*.052
     let [u0,v,w0]=point(u,.114)
     jewel(b,u0,v+.158,w0,.21,.196,.241,c,7,4)
     carved(b,[[u0,v+.147,w0,.157],[u0+k*.116,v+.453,w0+i*.12,.144],[u0+k*.196,v+.525,w0+i*.234,.069]],r%2?rim:mint,.134,5,2)
    }
    let [u,v,t]=point(0,-.151)
    beam(b,[u,v,t],[u,v-.728,t],.023,rim,.023,5)
    b.pole(u,t,v-1.19,.536,.186,rim,.118,7)
    jewel(b,u,v-1.238,t,.116,.126,.111,wood,6,4)
   }
  }
  // Ridge-end ornaments have a rounded belly, a recurved tail and a
  // scroll passing on both sides of the ridge rather than a flat crest.
  let a=x+k*span*.5,q=y+h
  carved(b,[[a-.521*k,q-.146,z,.263],[a,q+.222,z,.358],[a+.732*k,q+.836,z,.295],[a+.792*k,q+1.371,z,.156],[a+.446*k,q+1.596,z,.027]],teal,.237,8,3)
  for(let i of both){
   carved(b,[[a-.487*k,q+.081,z+i*.232,.127],[a+.031*k,q+.426,z+i*.381,.102],[a+.677*k,q+1.123,z+i*.206,.082],[a+.511*k,q+1.563,z+i*.072,.017]],gold)
   jewel(b,a+k*.072,q+.424,z+i*.389,.098,.111,.051,ink,6,4)
  }
 }
 b.clad(skin.wood,x,y+h-.113,z,span+.596,.398,.438,teal)
 b.prism(x,y+h+.227,z,span+.627,.104,.482,rim)
 for(let a=0;a<4;a++){
  const odd=a%2,m=odd?d:w,k=a<2?1:-1
  const pt=(u,r,s)=>{
   let j=u*2-1,g=y+.32*h*abs(j)**3
   return odd?[x+k*(w*.5-s),g+r,z+j*d*.5]:[x+j*phi,g+r,z+k*(d*.5-s)]
  }
  for(let [v,th,col] of [[-.212,.127,c],[-.344,.059,rim],[-.494,.081,wood]]){
   const row=Array.from({length:25},(_,j)=>pt(j/24,v,0))
   chain(b,row,col,th,5)
  }
  let count=Math.floor(m/(detailed?.613:1.29))
  for(let j=0;j<count;j++){
   let u=(j+.43)/count
   let outer=pt(u,-.421,.191),inner=pt(.5+(u-.5)*.852,-.236,2.961)
   beam(b,outer,inner,.112,j%4?ebony:red,.146,4)
   if(detailed&&j%2===0){
    let q=pt(u,-.164,-.018)
    let e=pt(u,-.162,-.189)
    beam(b,q,e,.113,mint,.133,7)
    beam(b,e,pt(u,-.162,-.207),.087,gold,.051,7)
   }
  }
 }
}
export function post(b,x,z,base,top,r,c=red,dim=0){
 let h=top-base
 b.pole(x,z,base-.141,.486,r*1.731,rock,r*1.614,8,skin.wall)
 b.pole(x,z,base+.341,.274,r*1.683,stoneLip,r*1.429,10)
 b.pole(x,z,base+.561,h-.43,r*1.083,c,r*.903,11,skin.wood)
 for(let y of [base+.679,base+.937,top-2.103,top-1.316,top-.39]){
  b.pole(x,z,y,.167,1.173*r,y===top-1.316?teal:ebony,1.158*r,10)
  b.pole(x,z,y+.15,.065,1.187*r,rim,1.187*r,10)
 }
 if(dim===1)return
 for(let j=0;j<4;j++){
  let y=top-1.173+j*.289,m=r*(3.06+1.669*j)
  let c=[wood,teal,red,teal][j]
  b.clad(skin.wood,x,y,z,m,.227,.429,c)
  b.prism(x,y+.163,z,.383,.189,m*.916,j%2?red:ebony)
  for(let k of both){
   b.prism(x+k*(m*.386),y+.162,z,r*.74,.193,r*1.271,rim,1,1.152)
   b.prism(x,y+.224,z+k*(m*.343),r,.186,r*.639,mint)
  }
 }
 for(let k of both){
  beam(b,[x+k*r,top-1.957,z],[x+3.828*k*r,top-.187,z],.147,wood,.197,5)
  beam(b,[x,top-1.821,z+k*r],[x,top-.211,z+3.487*k*r],.183,red,.193,6)
 }
}
// A pinwheel of laid timber and gilded lotus petals over the road.
export function caisson(b,y,r,c,n=12){
 const orbit=(a,h,s)=>[s*cos(a),y+h,s*sin(a)]
 for(let [h,s,k,t] of [[.387,1,wood,.28],[.11,.974,rim,.059],[-.051,.859,teal,.254],[-.196,.799,mint,.086],[-.417,.597,red,.158],[-.316,.384,rim,.067],[-.672,.313,blue,.14]]){
  let p=Array.from({length:2*n+1},(_,i)=>orbit(TAU*i/(n*2),h,r*s))
  chain(b,p,k,t,6)
 }
 for(let i=0;i<n;i++){
  let a=TAU*i/n
  beam(b,orbit(a,-.286,r*.324),orbit(a,.332,r*1.12),.104,wood,.334,6,skin.wood)
  const petal=(v,u)=>orbit(a+(u-.5)*(TAU/n)*sin(v*PI)**.641,-.621+.699*v-.547*sin(v*PI)*sin(u*PI),r*(.173+v*.593))
  relief(b,petal,10,6,(v,u)=>u<.176||u>.845?rim:i%2?red:c,skin.cloth,(v,u)=>.773+.551*sin(PI*u))
  chain(b,Array.from({length:12},(_,j)=>petal(j/11,.5)),gold,.045,4)
  if(i%2===0){
   let [x,h,z]=orbit(a,.041,r*.862)
   beam(b,[x,h+.163,z],[x,h-2.15,z],.036,ebony,.032)
   b.lantern(x,h-2.246,z,lantern,1.357)
  }
 }
 jewel(b,0,y-.594,0,r*.153,.521,r*.153,gold,12,6)
}
export function overhead(b,h,half,depth,n,c){
 const W=half*2,D=depth*2
 for(let i=0;i<=n;i++){
  let z=(i/n-.5)*D
  b.clad(skin.wood,0,h-1.22,z,W+.864,.592,.761,wood)
  b.clad(skin.lintel,0,h-.667,z,W+.832,.55,.69,i%2?teal:c,1.247)
  b.prism(0,h-1.207,z,W+.87,.078,.828,rim)
  for(let k of both){
   let x=k*half
   beam(b,[x,h-5.273,z],[x-k*4.321,h-1.305,z],.337,red,.226,7,skin.wood)
   for(let j of [-1,1]){
    const a=z+j*.266
    carved(b,[[x-k*.163,h-4.84,a,.164],[x-k*1.111,h-2.138,a,.253],[x-k*2.084,h-1.714,a,.383],[x-k*3.861,h-1.36,a,.056]],teal)
    carved(b,[[x-k*.134,h-4.614,a+.076,.082],[x-k*.769,h-2.529,a+.126,.046],[x-k*2.224,h-1.683,a+.419,.115],[x-k*3.169,h-1.496,a+.122,.019]],rim)
   }
  }
 }
 for(let k of both){
  b.clad(skin.wood,half*k,h-.09,0,.796,.527,D+2.761,red)
  b.clad(skin.lintel,(half+1)*k,h+.041,0,.742,.951,D+2.271,c)
  b.prism((half+1.056)*k,h+.253,0,.77,.089,D+2.364,rim)
 }
 const m=7
 for(let i=0;i<m;i++){
  let x=-half+W*(i+.5)/m
  b.clad(skin.wood,x,h-.066,0,.251,.613,D+.632,teal)
  for(let j=0;j<n;j++){
   let z=-depth+D*(j+.5)/n
   b.clad(skin.lattice,x,h+.756,z,W/m+.146,.214,D/n+.233,blue,.62)
  }
 }
}
