// Porcelain merchants' quay, white gables, grey tile canopies and timber
// drying galleries. All heights are measured from the adjacent platform.
import {skin} from '../craft.js'
import {rng,mix} from '../data.js'
import {PI,TAU} from '../util.js'
import {beam,chain,jewel,carved} from '../world/toolkit.js'
import {vase,bowl,lampion,throwPot,body,blue,ink,ebony,lacquer,gold,silt,ash,lamp,pattern,warm,roofClay,heating,ember} from './ceramic.js'
const {sin,cos,pow,abs}=Math
const tile='#2c415a',slate='#39516a',pale='#b6c4c3',white='#daece8',dark='#251f2a',wood='#724432',red='#8b432f',amber='#ffd685'
const clay='#935a42',matte='#b59372',bark='#614538'
const fine=(b,fn)=>{const state=b.detail;b.detail=true;fn();b.detail=state}
function trim(b,x,y,z,w,h,c=body,direction=1,count=1){
 b.quad([x-w*.5,y,z],[x+w*.5,y,z],[x+w*.5,y+h,z],[x-w*.5,y+h,z],c,1,pattern,[0,.008,direction*count,.008,direction*count,.992,0,.992])
}
// Nonlinear curved rafters and a raised lip along the two ends of each
// tiled span. The joint lines are rolled onto the surface in local UV.
export function roof(b,x,y,z,w,d,h,rise=.47,rich=false){
 for(let dir of [-1,1]){
  const p=(u,v,n=0)=>[x+(u-.5)*(w-1.38*v),y+h*(.6*v+.4*v*v)+rise*pow(abs(2*u-1),4)*pow(Math.max(0,1.21-v),1.361)+n,z+dir*d*.5*(1-v)]
  const nx=rich?12:8
  for(let i=0;i<nx;i++){
   const u=i/nx,a=(i+1)/nx
   let repeat=Math.max(1,Math.round(w/3.751))
   for(let j=0;j<3;j++){
    let v=j/3,f=(j+1)/3
    let A=p(u,v),B=p(a,v),C=p(a,f),D=p(u,f)
    b.quad(A,B,C,D,tile,dir<0?.836:1.056,roofClay,[u*repeat,v,a*repeat,v,a*repeat,f,u*repeat,f])
    b.quad(p(u,v,-.247),p(a,v,-.247),p(a,f,-.247),p(u,f,-.247),dark,.91,skin.wood)
   }
   b.quad(p(u,0),p(a,0),p(a,0,-.254),p(u,0,-.254),rich?blue:slate,1.09)
   beam(b,p(u,0,-.021),p(a,0,-.021),.074,rich?gold:pale,.074,4)
   if(rich)beam(b,p(u,0,-.237),p(a,0,-.237),.082,body,.082,4)
  }
  for(let u of [0,1]){
   const rail=Array.from({length:6},(_,j)=>p(u,j/5,.079))
   chain(b,rail,tile,.159,5)
   for(let j=0;j<3;j++){
    let a=j/3,c=(j+1)/3
    b.quad(p(u,a),p(u,a,-.254),p(u,c,-.254),p(u,c),slate)
   }
  }
  fine(b,()=>{
   const n=Math.ceil(w/.344)
   for(let i=0;i<n;i++){
    let u=(i+.5)/n
    beam(b,p(u,0,.011),p(u,.32,.008),.079,slate,.066,5,skin.tile)
    if(rich){
     const [X,Y,Z]=p(u,0,-.052)
     jewel(b,X,Y,Z,.077,.083,.079,i%4===0?gold:slate,5,3)
    }
   }
  })
 }
 b.prism(x,y+h-.108,z,w-.671,.36,.529,slate)
 b.prism(x,y+h+.2,z,w-.933,.104,.609,rich?gold:ash)
 for(let q of [-1,1]){
  const e=x+q*(w*.5-.436)
  b.prism(e,y+h+.248,z,.345,.331,.542,slate,1,.75)
  if(!rich)continue
  chain(b,[[e-q*1.211,y+h+.233,z,.125],[e-q*.594,y+h+.351,z,.185],[e,y+h+.745,z,.227],[e+.251*q,y+h+1.273,z,.161],[e+.61*q,y+h+1.451,z,.036]],blue,.118,7)
  jewel(b,e,y+h+.799,z,.172,.162,.256,body,7,4)
 }
}
function bracket(b,x,y,z,k=1){
 const a=.47*k
 b.prism(x,y,z,.548*k,.313*k,.584*k,lacquer)
 b.prism(x,y+.266*k,z,1.631*k,.233*k,.351*k,blue)
 for(let side of [-1,1]){
  b.prism(x+side*a,y+.471*k,z,.357*k,.225*k,1.729*k,ebony)
  b.prism(x+side*a,y+.667*k,z+.549*k,.987*k,.168*k,.617*k,red)
  b.prism(x+side*a,y+.819*k,z+.492*k,.792*k,.081*k,.733*k,gold)
 }
}
function stairGable(b,x,y,z,run,high,k,c=pale){
 // The parapet follows the pitch of the tile roof in three short steps.
 let width=.213*k,depth=run/6
 for(let i=-3;i<3;i++){
  let u=z+(i+.5)*depth,top=high-.84*k*Math.floor(Math.abs(i+.5))
  b.clad(skin.plaster,x,y,u,width,top,depth+.028,c)
  b.prism(x,y+top,u,width*1.883,.176*k,depth+.137*k,tile)
  b.prism(x,y+top+.131*k,u,width*1.276,.141*k,depth+.241*k,slate)
  if(i===-3||i===2)b.prism(x,y+top-.26*k,u,width*1.41,.116*k,depth+.063*k,blue)
 }
}
export function kilnGate(b){
 // The width of the lintel follows the road. The inner faces of both
 // pier shoes stay clear of the edge and its banked crown.
 for(let k of [-1,1]){
  const x=k*11.693
  b.clad(skin.brick,x,-3.514,0,3.376,5.303,4.493,'#5b5961',.974,.912)
  b.clad(skin.wall,x,1.761,0,3.282,.376,4.382,'#a8b0b6')
  b.clad(skin.brick,x,2.117,0,2.957,5.915,3.901,clay,1,.952)
  for(let d of [-1,1]){
   b.prism(x+1.211*d,2.11,2.046,.271,4.99,.237,body)
   for(let z of [-1,1])bracket(b,x+1.225*d,6.733,1.753*z,.936)
   b.clad(skin.lintel,x,6.164,1.976*d,2.223,.653,.196,blue)
  }
  b.prism(x,7.473,0,4.254,.492,5.149,ebony)
  roof(b,x,8.023,0,5.771,6.341,1.611,.743,true)
  for(let z of [-1,1]){
   const xx=x-k*2.753
   b.prism(xx,5.693,z*1.423,.041,1.902,.041,ink)
   lampion(b,xx,5.411,z*1.423,1.615)
   beam(b,[x-k*1.372,5.646,z*1.337],[xx-k*1.994,7.533,z*1.337],.211,red,.147,7)
   trim(b,x,5.514,2.013*z,2.467,.612,white,1,1)
  }
 }
 b.prism(0,7.414,0,21.338,.327,3.682,blue)
 b.prism(0,7.686,0,21.353,1.901,3.433,ebony)
 for(let side of [-1,1]){
  for(let h of [7.387,9.144])b.prism(0,h,side*1.77,21.139,.169,.183,gold)
  for(let x of [-1,1]){
   trim(b,x*7.539,7.752,side*1.798,5.379,1.188,white,x,1)
   b.prism(x*4.572,7.514,side*1.777,.193,1.766,1.09,blue)
  }
  b.prism(0,7.336,side*1.985,9.187,2.31,1.047,ink)
  for(let h of [7.311,9.591])b.prism(0,h,side*2.507,9.492,.144,.078,gold)
  for(let j=-5;j<=5;j++)bracket(b,j*1.782,9.356,side*1.844,.829)
 }
 b.prism(0,10.097,0,22.773,.375,5.297,ebony)
 roof(b,0,10.647,0,23.537,7.944,2.329,.836,true)
 for(let k of [-1,1])vase(b,k*11.675,9.92,0,.543,1.567,1,16)
}

// Several families of town houses share the same pitched tile ridge.
// A storefront is open on its ground floor. The light is recessed behind
// carved wood, so its perspective changes at a bend.
function paperWindow(b,x,y,z,w,h,style,lit=true){
 const c=lit?(style%2?amber:'#ffc369'):'#3f4751'
 b.quad([x-w*.5,y,z],[x+w*.5,y,z],[x+w*.5,y+h,z],[x-w*.5,y+h,z],c,lit?.83:.937,lit?warm:skin.cloth)
 for(let side of [-1,1]){
  b.prism(x+side*w*.5,y-.1,z+.016,.127,h+.227,.14,ebony)
  b.prism(x,y+(side>0?h-.031:-.078),z+.034,w,.096,.147,slate)
 }
 const count=w>2.39?4:3
 for(let i=1;i<count;i++)b.prism(x+(i/count-.5)*w,y,z+.042,.076,h,.087,ebony)
 b.prism(x,y+.71*h,z+.041,w,.085,.074,ebony)
 if(style!==0)b.prism(x,y+.227*h,z+.042,w,.067,.071,ebony)
 fine(b,()=>{
  if(style===2){
   for(let i=0;i<count;i++){
    let a=[x+(i/count-.5)*w,y+.718*h,z+.062],v=[a[0]+w/count*.5,y+.902*h,z+.062]
    beam(b,a,v,.044,ebony,.044,4)
    beam(b,v,[a[0]+w/count,a[1],a[2]],.044,ebony,.044,4)
   }
  }else for(let i=0;i<count;i++)b.prism(x+((i+.5)/count-.5)*w,y+.727*h,z+.041,.052,h*.262,.06,ebony)
  b.prism(x,y-.13,z+.056,w+.21,.119,.265,silt)
 })
}
function stall(b,stream){
 const c=stream%2===0?wood:ebony
 for(let k of [-1,1]){
  b.clad(skin.wood,k*3.017,0,.018,.113,3.736,1.136,c)
  b.clad(skin.wood,0,-.023,k*.413,6.362,.337,.146,ebony)
 }
 b.clad(skin.wood,0,1.133,0,6.414,.211,1.421,c)
 for(let j=0;j<5;j++)b.clad(skin.wood,0,j*.677+.248,-.348,6.185,.097,.689,wood,1.272)
 b.clad(skin.lintel,0,.866,.619,6.101,.276,.172,blue)
 for(let k of [-1,1])b.prism(3.024*k,.306,.547,.118,.674,.192,body)
 b.prism(0,.265,.375,5.941,.619,.168,blue)
 trim(b,0,.279,.477,5.941,.564,white,1,2)
 for(let j=0;j<4;j++){
  let x=-2.338+j*1.529
  if((j+stream)%2)vase(b,x,1.336,.3,.457,1.323+(j%2)*.158,j%3,9)
  else bowl(b,x,1.352,.227,.654,.497,j%3,9)
 }
 fine(b,()=>{
  for(let i=0;i<8;i++){
   let x=-2.516+i*.717
   let n=1+(i+stream)%3
   for(let j=0;j<n;j++)bowl(b,x,2.391+.12*j,-.382,.297,.244,stream%3,7)
   if(i%2)vase(b,x,3.052,-.366,.201,.628,i%3,7)
  }
 })
}
function shop(b,index){
 const two=index!==3,porch=index!==2
 const H=two?9.287:5.436,W=14.236
 const wall=[white,'#adbdce','#ccbb9c','#bca788'][index]
 const pc=porch?wood:blue
 const R=rng(5111+index*21)
 b.clad(skin.brick,0,-1.587,0,14.913,1.568,9.246,'#5c5c65')
 b.clad(skin.wall,0,-.234,.132,15.174,.25,9.211,ash)
 b.clad(skin.plaster,0,0,-.9,14.324,H,7.15,wall)
 for(let side of [-1,1]){
  const x=side*W*.493
  stairGable(b,x,0,0,9.321,H+3.577,1,wall)
  b.clad(skin.brick,x,0,.085,.474,1.061,9.561,'#655d5c')
  // Shadow courses, string tiles and the small opening in the gable.
  const X=x+side*.215
  for(let h of [1.042,H-.556,H-.037,H+.29]){
   b.clad(skin.brick,X,h,0,.231,.176,9.538,h>2?slate:ash)
   b.prism(X,h+.176,0,.311,.04,9.587,h>2?blue:slate)
  }
  b.prism(X,H+.724,0,.137,1.087,1.053,white)
  b.prism(X+side*.077,H+.813,0,.16,.923,.884,ink)
  b.prism(X+side*.15,H+.87,0,.137,.83,.744,lamp)
  for(let n=-1;n<=1;n++)b.prism(X+side*.237,H+.84,.198*n,.083,.859,.039,ebony)
  b.prism(X+side*.161,H+1.226,0,.247,.075,.874,slate)
  for(let k of [-1,1]){
   b.clad(skin.brick,X,.776,k*4.213,.174,H-.683,.239,slate)
   b.clad(skin.wood,X+side*.064,1.074,k*4.236,.19,H*.831,.143,wood)
  }
  if(two){
   b.clad(skin.brick,X,4.746,0,.134,.296,9.573,slate)
   for(let j=-5;j<=5;j++){
    b.clad(skin.brick,X+side*.151,4.913,.742*j,.253,.19,.236,ash)
    b.prism(X+side*.151,5.178,.742*j,.294,.106,.283,body)
   }
  }
  b.clad(skin.wood,x*.979,.921,4.294,.29,H-.89,.46,wood)
  // Glazed fanlight and a rim of charcoal around a side window.
  for(let j=0;j<(two?2:1);j++){
   let y=2.856+j*4.28
   for(let z of [-2.87,.453,2.74]){
    b.prism(x+side*.162,y-.761,z,.123,1.476,1.383,ink)
    if(R()<.758)b.clad(warm,x+side*.243,y-.636,z,.061,1.153,1.077,amber)
    for(let h=-1;h<=1;h++)b.prism(x+side*.287,y-.686,z+h*.236,.074,1.294,.052,ebony)
    b.prism(x+side*.25,y-.821,z,.367,.133,1.668,slate)
    for(let g of [-1,1])b.prism(x+side*.287,y-.44,z+g*.588,.106,1.04,.104,wood)
    b.prism(x+side*.238,y+.705,z,.489,.142,1.581,slate)
    b.prism(x+side*.176,y+.833,z,.41,.072,1.421,ash)
    b.prism(x+side*.267,y+.337,z,.159,.065,1.311,ebony)
    fine(b,()=>{
     for(let v of [-1,1])beam(b,[x+side*.171,y-.992,z+.49*v],[x+side*.422,y-.734,z+.49*v],.062,slate,.068,4)
    })
   }
  }
 }
 for(let j=-2;j<=2;j++){
  const x=j*3.328
  b.pole(x,4.123,-.035,4.787,.167,pc,.141,7,skin.wood)
  b.pole(x,4.123,.04,.533,.226,ink,.208,7,skin.brick)
  if(j%2===0)bracket(b,x,3.923,4.116,.897)
  if(j===2)continue
  const middle=x+1.664
  if(porch){
   b.clad(skin.wood,middle,.151,2.703,3.212,3.824,.191,dark)
   paperWindow(b,middle,1.541,2.827,3.037,1.98,index%3,j!==index-2)
  }else {
   b.clad(skin.wood,middle,.121,3.181,3.206,3.823,1.031,ebony)
   paperWindow(b,middle,.846,3.739,2.77,2.429,2,j%2===0)
  }
 }
 b.clad(skin.wood,0,4.334,4.328,14.978,.314,.583,ebony)
 b.clad(skin.wood,0,4.675,4.266,15.111,.132,1.827,wood)
 b.clad(skin.wood,0,4.799,4.14,14.174,.27,.428,ebony)
 trim(b,0,4.346,4.636,14.617,.277,body,1,3)
 if(two){
  b.clad(skin.wood,0,4.829,3.156,13.931,H-4.8,1.273,ebony)
  for(let j=-2;j<=2;j++){
   const x=j*2.691
   if(index!==2||j!==0){
    paperWindow(b,x,5.791,3.822,2.384,2.36,(j+3+index)%3,R()>.236)
    b.clad(skin.wood,x,5.127,3.959,2.643,.541,.181,index%2?brickDark:wood)
   }else b.clad(skin.plaster,x,5.29,3.821,2.747,3.359,.144,wall)
   b.prism(x+1.33,4.994,4.138,.226,4.367,.288,wood)
  }
  if(index!==1){
   b.clad(skin.rail,0,5.217,4.849,13.479,.727,.162,wood)
   for(let j=-5;j<=5;j++)b.prism(j*1.361,5,4.885,.124,1.226,.131,pc)
   b.prism(0,6.101,4.877,13.772,.138,.17,red)
  }
  b.prism(0,H-.472,4,14,.525,.697,dark)
  if(index===1)trim(b,0,H-.418,4.377,14,.356,body,1,2)
  // A short gallery roof, anchored into the floor above.
  b.quad([-7.61,4.933,6.117],[7.61,4.933,6.117],[7.14,5.413,4.015],[-7.14,5.413,4.015],slate,1,roofClay,[0,0,4,0,4,.59,0,.59])
  b.prism(0,4.815,6.078,15.231,.198,.179,tile)
  b.prism(0,4.803,6.203,15.264,.041,.073,amber)
 }
 b.prism(0,H-.168,.112,14.827,.193,9.841,dark)
 roof(b,0,H+.199,0,15.677,11.429,2.312,.484,index===0)
 for(let side of [-1,1]){
  let x=side*5.677
  const y=index===3?3.467:3.524
  lampion(b,x,y,5.299,1.219)
  b.prism(x,y+.539,5.292,.054,.92,.058,ink)
  if(index===1||index===3)b.clad(skin.brick,side*6.187,0,-3.161,1.341,H+4.117,1.611,clay)
 }
 if(index===2||index===0)for(let j=0;j<4;j++)b.clad(skin.wood,-2.686+1.793*j,3.21,4.996,1.731,.951,.023,j%2?blue:'#24435d')
}
const brickDark='#4c3333'
function distantTown(b,i){
 const r=rng(91217+i)
 for(let j=0;j<4;j++){
  const x=(j-1.5)*11.41,y=-3.15+3.21*r(),z=(r()-.62)*9.223,d=7.4+r()*3.28,h=5.94+7.41*r()
  let w=9.44+r()*2.09
  b.clad(skin.brick,x,y-17.36,z,w+.119,17.711,d+.136,'#4a5565',.836,1.055)
  b.clad(skin.plaster,x,y+.316,z,w,h-.316,d,pale,.68+r()*.26)
  b.prism(x,y+.316,z,w+.267,.289,d+.31,slate)
  b.prism(x,y+h-.294,z,w+.188,.232,d+.217,wood)
  for(let s of [-1,1]){
   const a=x-s*w*.574,v=x+s*w*.574
   b.quad([a,y+h,z+s*d*.589],[v,y+h,z+s*d*.589],[v,y+h+2.14,z],[a,y+h+2.14,z],slate,.846,roofClay,[0,.01,3,.01,3,1,0,1])
   for(let t of [-1,1]){
    let p=[x+w*.5*s,y+h,z+d*.483*t],q=[x+w*.5*s,y+h+2.321,z]
    b.quad(p,q,q,[x+w*.5*s,y+h,z-d*.483*t],pale,.786)
   }
   for(let k=-1;k<=1;k++){
    if(h>9.06){
     const xx=x+k*w*.314,zz=z+s*(.5*d+.031)
     b.prism(xx,y+1.43,zz,1.616,2.037,.141,dark)
     b.prism(xx,y+1.53,zz+s*.024,1.295,1.731,.145,k===1?lamp:tile)
     b.prism(xx,y+3.631,zz,2.493,.217,.996,slate)
    }
    if(r()<.276)continue
    b.prism(x+k*w*.297,y+h-2.23,z+s*(.5*d+.018),1.535,1.239,.083,r()>.173?lamp:ink)
   }
  }
  if(r()>.62)b.clad(skin.brick,x-2.7,y+h-1,z,1.914,3.84+3.16*r(),1.73,silt,1,.793)
 }
}

function dock(b,i){
 const w=16,d=i===0?12.7:8.4
 b.clad(skin.wood,0,-.42,0,w,.374,d,bark)
 for(let k of [-1,1]){
  b.clad(skin.wood,0,-.74,k*(d*.5-.43),w+.18,.353,.492,ebony)
  b.clad(skin.wood,k*w*.467,-.818,0,.517,.427,d+.16,ebony)
 }
 for(let j=-4;j<4;j++){
  b.clad(skin.wood,j*2+1,-.113,0,1.973,.128,d,j%2?bark:silt,.89)
 }
 fine(b,()=>{
  for(let i=-8;i<=8;i++)for(let side of [-1,1]){
   b.prism(i,-.532,side*d*.497,.051,.509,.046,gold)
  }
 })
}
export function quayModels(make){
 for(let k=0;k<4;k++){
  make('ci_shop'+k,b=>shop(b,k))
  make('ci_cluster'+k,b=>distantTown(b,k))
 }
 for(let i=0;i<2;i++){
  make('ci_stall'+i,b=>stall(b,i))
  make('ci_quay'+i,b=>dock(b,i))
 }
 make('ci_wall',b=>{
  b.clad(skin.brick,0,-1.008,0,1.013,1.037,1.047,'#4b4750')
 })
 make('ci_leg',b=>{
  for(let i of [-1,1])for(let j of [-1,1]){
   b.pole(i*.431,j*.403,-1,1,.024,ebony,.021,6)
   beam(b,[i*.431,-.369,j*.403],[i*.238,-.031,j*.403],.016,wood,.017,4)
   beam(b,[i*.431,-.432,j*.403],[i*.431,-.012,j*.19],.014,silt,.015,4)
  }
 })
 make('ci_plinth',b=>{
  for(let i of [-1,1])for(let j of [-1,1])b.clad(skin.brick,i*.356,-1,j*.353,.19,1,.208,'#59545a')
 })
 make('ci_poles',b=>{
  b.pole(0,0,-1,1,.237,wood,.207,9,skin.wood)
  for(let y of [-.096,-.13])b.pole(0,0,y,.016,.242,gold,.242,8)
 })
 make('ci_smallLight',b=>{
  b.pole(0,0,-.322,.741,.273,slate,.226,8,skin.brick)
  b.pole(0,0,.421,3.453,.122,wood,.094,9,skin.wood)
  b.prism(0,3.94,.36,.186,.158,1.166,silt)
  beam(b,[0,3.341,0],[0,3.906,.511],.067,ebony,.064,5)
  lampion(b,0,3.132,.761,1.141)
  b.prism(0,3.665,.75,.029,.291,.039,ebony)
  for(let h of [.409,.517,2.953,3.846,4.096])b.pole(0,0,h,.056,.166,body,.163,7)
  b.pole(0,0,4.13,.216,.181,blue,.016,8)
 })
}
