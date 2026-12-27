import {TAU,PI} from '../util.js'
import {skin} from '../craft.js'
import {rng,mix} from '../data.js'
import {chain,beam,ovalArc,carved,jewel,relief} from './toolkit.js'

const {sin,cos,abs}=Math
const wall='#efd9a1',verm='#ac3e23',warm='#ee9032',wash='#c68843',red='#96251a',lip='#edbb70',jade='#216269',night='#252135',plum='#a93539',ebony='#47231f',cypress='#63391c',stone='#ba9d82',teal='#22565a',mint='#619980'
const both=[-1,1]
function blooms(b,R,i){
 let x=i*.943-3.425
 b.pole(x,3.799,1.371,.496,.197,i%2?jade:verm,.387,9)
 b.pole(x,3.799,1.796,.131,.396,lip,.41,9)
 b.pole(x,3.799,1.927,.035,.338,ebony,.342,9)
 const c=[wall,plum,warm,'#e56b71',wall,lip][i]
 for(let j=0;j<8;j++){
  let a=j*2.401,x1=x+cos(a)*.467*R(),z=3.799+sin(a)*.41*R(),h=2.07+.718*R()
  beam(b,[x,1.864,3.799],[x1,h,z],.023,'#4d562a',.021,4)
  for(let l=0;l<4;l++){
   let t=l*PI/2+j
   jewel(b,x1+.097*cos(t),h+.059*sin(t),z+.087*sin(t),.126,.121,.112,c,5,3)
  }
  jewel(b,x1,h+.104,z,.107,.087,.091,lip,6,3)
 }
}
function shopChest(b,k){
 const R=rng(653+k)
 if(k===7){
  for(let i=0;i<6;i++)blooms(b,R,i)
 }
 if(k===0)for(let j=0;j<6;j++){
  let x=.947*j-3.434
  for(let z of [3.554,3.736])b.pole(x,z,1.36,1.497+.33*(j%3),.144,z>3.71?teal:lip,.142,10)
  for(let i=0;i<4;i++)b.prism(x,1.604+i*.16,3.888,.147,.046,.034,lip)
  b.pole(x,3.736,2.968+.33*(j%3),.037,.121,stone,.121,9)
 }
 if(k===5||k===1)for(let j=-2;j<=2;j++){
  let x=j*.987-.549
  if(k===5){
   for(let i=0;i<1+(j+2)%3;i++){
    let y=2.11+.21*i
    b.pole(x,4.115,y,.214,.419,wash,.412,11,skin.wood)
    b.pole(x,4.115,y+.131,.059,.426,lip,.421,11)
    if(i===(j+2)%3){
     b.pole(x,4.115,y+.211,.017,.396,ebony,.392,10)
     for(let r=0;r<6;r++){
      let a=TAU*r/6
      jewel(b,x+.231*cos(a),y+.249,4.115+.219*sin(a),.118,.083,.115,wall,6,4)
     }
    }
   }
  }else{
   let c=j%2===0?'#8ac4a3':'#f1d89c'
   b.pole(x,4.081,2.129,.211,.217,c,.091,9)
   b.pole(x,4.081,2.33,.111,.041,lip,.088,8)
   beam(b,[x,1.727,4.154],[x+.42,1.994,4.176],.116,c,.087,8)
   ovalArc(b,x-.285,1.839,4.153,.177,.221,c,.046,PI*.5,PI*1.5,14)
   b.pole(x+.341,4.532,1.365,.167,.094,c,.176,9)
  }
 }
 if(k===2)for(let j=0;j<11;j++){
  let x=.439*j-2.874
  let end=2.577+.471*R()
  b.pole(x,3.357,1.344,end-1.329,.143,j%2?wall:wash,.142,8,skin.paper)
  b.pole(x,3.357,2.379,.086,.151,verm,.151,7)
  b.pole(x,3.357,end,.099,.074,ebony,.071,7)
 }
 if(k===4)for(let i=-1;i<=1;i++){
  let h=2.617+.197*i,x=i*1.726
  for(let j=0;j<12;j++){
   let a=j*TAU/12
   beam(b,[x,h+.167,3.153],[x+.947*cos(a),h-.272,3.153+.947*sin(a)],.02,lip,.018,4)
  }
  b.pole(x,3.153,h+.133,.234,.033,verm,.044,7)
 }
 if(k===6)for(let j=-2;j<=2;j++){
  let x=j*.987-.549
  b.pole(x,4.115,2.141,.348,.143,j%2?lip:mint,.121,9)
  b.pole(x,4.115,2.477,.086,.137,lip,.159,10)
  for(let h of [1.693,1.861])b.pole(x,4.115,h,.063,h<1.7?.364:.307,ebony,h<1.7?.37:.278,9)
 }
}
export function shopCarving(b,kind,upper,h,crest){
 let facing=kind%3===0?teal:kind===2?red:ebony
 // The gables are visible between shops, especially during a slide.
 // Dry white lime sits over brick, with lattice on both floors.
 for(let k of both){
  b.clad(skin.brick,k*5.649,.086,-1.498,.226,.961,6.847,stone)
  b.clad(skin.wood,k*5.658,3.937,-1.467,.284,.379,7.031,ebony)
  for(let i=0;i<4;i++){
   let z=-4.727+i*2.137
   b.prism(k*5.677,.836,z,.194,3.487,.188,cypress)
   if(i===3)continue
   let square=kind===0||kind===3||i===1
   if(square)b.clad(skin.lattice,5.681*k,1.574,z+1.06,.141,1.978,1.568,kind%2?wash:lip)
  }
  for(let i=0;i<upper;i++){
   const y=4.477+3.852*i,w=(10.836-.997*i)*.5
   b.prism(k*w,y-.113,-.449,.379,.391,8.274,ebony)
   b.prism(k*w,y+3.31,-.439,.362,.424,8.108,facing)
   for(let j=0;j<5;j++){
    let z=-4.121+j*1.844
    b.prism(k*w,y+.184,z,.252,3.219,.171,ebony)
    if(j===4)continue
    b.clad(skin.lattice,k*(w+.149),y+1.074,z+.922,.132,1.881,1.309,(j+kind)%3?wash:mint)
   }
  }
  b.clad(skin.wall,k*5.683,.968,-1.544,.38,.267,6.948,lip)
  b.clad(skin.wood,k*4.731,3.611,4.933,.322,.317,2.371,red)
  if(kind===7||kind===1||kind===3)b.lantern(k*5.806,3.109,-3.627,kind===7?'#fc9f46':red,.856)
 }
 // Either ridge end turns back like a fish tail.
 b.clad(skin.wood,0,h+crest+.017,0,9.658,.229,.371,facing)
 b.prism(0,h+crest+.213,0,9.846,.108,.271,lip)
 for(let k of both){
  let x=k*4.709,y=h+crest
  carved(b,[[x-k*.627,y+.14,0,.092],[x,y+.143,0,.244],[x+k*.559,y+.491,0,.179],[x+k*.601,y+.941,0,.076],[x+k*.383,y+1.183,0,.013]],facing,.111,6,2)
  for(let j of both){
   const P=(v,dy=0)=>[k*(6.996-2.302*v),h+crest*(v*.49+v*v*.51+.32*(1-v)**1.7)+dy,j*5.897*(1-v)]
   chain(b,Array.from({length:8},(_,n)=>P(n/7,.017)),facing,.108,5)
   chain(b,Array.from({length:8},(_,n)=>P(n/7,.091)),lip,.046,4)
  }
 }
 b.detail=true
 for(let k of both){
  for(let i=0;i<upper;i++){
   let y=4.497+3.86*i,w=10.836-.997*i
   for(let j=-3;j<=3;j++){
    let z=-.513+.901*j
    b.prism(k*(.5*w+.139),y+.976,z,.199,2.083,.087,ebony)
   }
   for(let l of [1.242,2.533])b.prism(k*(.5*w+.193),y+l,-.511,.167,.058,6.671,facing)
   b.prism(k*w*.441,y+.118,4.966,.176,1.193,.198,darkTimber)
   b.prism(k*w*.441,y+1.242,4.966,.236,.214,.231,lip,1,.59)
   for(let j=0;j<4;j++){
    let x=k*(.72+j*1.26)
    b.prism(x,y-.386,4.217,.189,.366,2.011,ebony)
    beam(b,[x,y-1.173,3.623],[x,y-.386,4.997],.139,wood,.136,4)
   }
  }
  let a=5.577*k
  b.prism(a,1.221,-1.521,.343,.201,6.718,ebony)
  for(let i=0;i<23;i++){
   let x=6.877*(i/11-1),y=h+.32*crest*abs(x/6.996)**3
   beam(b,[x*.813,y-.221,k*4.918],[x,y-.301,k*5.941],.061,cypress,.079,4)
   beam(b,[x,y-.052,k*5.841],[x,y-.079,k*5.991],.091,teal,.102,6)
  }
 }
 shopChest(b,kind)
 b.detail=false
}
const wood='#8c4733',darkTimber='#3d2119'

