// 绕南村水碓。前后臂是一件木料，三枚拨头和板轮同轴，外端水叶兜水，
// 近端的捣杵从窗口落入臼中。单位为米，局部 x 贯穿轴承，z 沿着来路。
import {TAU,PI} from '../util.js'
import {skin} from '../craft.js'
import {rng,mix} from '../data.js'
import {jewel,beam,chain,relief} from '../world/toolkit.js'
import {lampion,throwPot,body,blue,pattern,ink,ebony,ash,gold,heating,bowl} from './ceramic.js'
import {trip} from './tripWheel.js'
import {roof} from './firedBrick.js'
import {valance} from './dryingDeck.js'
const {sin,cos,abs,pow,min,max}=Math,dirs=[-1,1]
const red='#904826',nut='#75402b',ochre='#c37649',chest='#5d3526',dark='#2d2331',rim='#e5b875',golden='#c58f43',metal='#383538',reed='#bb864b',pearl='#d6e4e3'
const deep='#1e5560',pine='#427876',grey='#696e72',sienna='#7b4736',straw='#dcc18c',seal='#8b3223'
const {pivot,head,above,cam,rise,beam:post,rod}=trip
export const timber={side:7.438,axle:above+rise+post+rod,rad:8.27,house:14.732}
const {side,axle,rad}=timber
function panel(b,x0,x1,u,v,c,layer=skin.wood,col=1){
 const vec=(x,t)=>[x,t[0],t[1]]
 b.quad(vec(x0,u),vec(x0,v),vec(x1,v),vec(x1,u),c,col,layer,[0,0,1,0,1,.75,0,.75])
}
function rotor(b){
 const n=24
 const P=(x,r,a,add=0)=>[x,r*cos(a)-add*sin(a),r*sin(a)+add*cos(a)]
 const dims=[[1.446,6.673,.386,nut],[1.686,6.904,.123,golden],[1.624,6.394,.156,deep],
  [1.437,7.662,.424,nut],[1.653,7.825,.128,rim],[1.687,7.46,.158,deep],[1.35,3.486,.213,red]]
 for(let k of dirs){
  for(let [w,r,h,c] of dims){
   for(let i=0;i<n;i++){
    const u=i*TAU/n+.002,q=(i+1)*TAU/n-.002
    const stride=P(k*w,r,u),finish=P(k*w,r,q)
    beam(b,stride,finish,h*.793,c,h*.793,h>.37?5:4,c===nut?skin.wood:0)
   }
  }
  for(let i=0;i<n;i++){
   let a=TAU*i/n
   beam(b,P(k*1.102,.641,a),P(k*1.446,7.781,a),.203,i%2?chest:red,.177,5,skin.wood)
   if(i%2===0){
    for(let y of [-1,1]){
     beam(b,P(k*1.112,1.43,a),P(k*1.409,6.68,a+y*.251),.142,ochre,.104,5,skin.wood)
     beam(b,P(k*1.376,5.499,a),P(k*1.376,6.76,a+y*.247),.096,deep,.116,5,skin.wood)
    }
    // 木枋分段，连接梁的端部用竹篾紧箍。轮缘保持镂空。
    for(let z of [1.29,2.721,5.835,7.109])for(let m=0;m<3;m++){
     let r=z+.077*m,w=k*(1.127+.0432*r)
     beam(b,P(w,r,a),P(w,r+.063,a),.216,reed,.219,7)
    }
   }
   if(i%2){
    let [x,y,z]=P(k*1.688,7.659,a)
    jewel(b,x,y,z,.152,.19,.19,golden,7,3)
   }
  }
 }
 // 斜置的叶板不是实心轮辋，板底有盛水唇。穿过水池时仍能看见夹板背面的扎绳。
 for(let i=0;i<n;i++){
  let a=i*TAU/n
  const F=(r,d)=>P(0,r,a,d).slice(1),c=[nut,chest,sienna,ochre][i%4]
  const lip=rad+.117
  for(let [r,h,d,w,col] of [[6.517,rad,-.143,.219,c],[rad,lip,.219,-.229,ochre],[lip,rad-.104,-.229,-.261,golden],[rad-.104,6.496,-.261,-.278,nut]]){
   panel(b,-1.586,1.586,F(r,d),F(h,w),col)
  }
  beam(b,P(-1.611,6.648,a),P(1.611,6.648,a),.137,red,.134,6,skin.wood)
  for(let k of dirs)beam(b,P(k*1.395,rad+.021,a,-.194),P(k*1.397,7.343,a,-1.121),.109,red,.109,5,skin.wood)
  if(i%3===0)beam(b,P(-1.309,3.519,a),P(1.309,3.519,a),.149,chest,.184,6,skin.wood)
 }
 beam(b,[-1.734,0,0],[1.734,0,0],1.169,chest,1.169,20,skin.wood)
 for(let k of dirs){
  for(let [x,w,r,c] of [[.63,.2,1.243,red],[1.41,.291,1.303,deep],[1.609,.121,1.331,gold],[1.726,.184,1.177,red],[1.897,.134,.971,reed],[1.957,.146,.789,metal]]){
   beam(b,[k*x,0,0],[k*(x+w),0,0],r,c,.999*r,20)
  }
  for(let i=0;i<16;i++)beam(b,P(k*1.694,1.021,i*TAU/16),P(k*2.131,.473,i*TAU/16),.17,reed,.094,5)
 }
}
function shaft(b,k){
 // 凸轮的端部是硬木套筒，穿过碓尾后脱开。拨头数量决定了每转的三次捣击。
 beam(b,[-2.561*k,0,0],[k*(side+4.816),0,0],.482,nut,.413,15,skin.wood)
 for(let x of [-2.278,-.789,.772,3.978,10.891,11.732]){
  beam(b,[k*x,0,0],[k*(x+.236),0,0],.532,metal,.541,14)
  beam(b,[k*x,0,0],[k*(x+.073),0,0],.551,reed,.55,14)
 }
 for(let i=0;i<3;i++){
  let a=TAU*i/3,x=-sin(a),y=-cos(a)
  const vec=(l,r)=>[l,y*r,x*r]
  beam(b,vec(0,.291),vec(0,cam),.339,chest,.171,7,skin.wood)
  beam(b,vec(-.558,cam),vec(.558,cam),rod,reed,rod,11)
  for(let side of dirs){
   jewel(b,...vec(side*.556,cam),.074,.179,.169,nut,8,3)
   beam(b,vec(side*.667,.324),vec(0,1.326),.146,red,.147,5)
  }
 }
 jewel(b,-k*2.533,0,0,.087,.488,.488,edge,11,5)
}
const edge='#a36335'
function lever(b){
 // 正 z 指向来水方向。碓尾只伸到拨头的释放点，不贯穿下一个轮叶。
 const stop=Math.atan2(cam-rise,pivot)
 const tail=pivot/Math.cos(stop)-post*Math.tan(stop)-.064
 const length=tail+head+.784,z=tail-length*.5
 b.clad(skin.wood,0,-post,z,.741,2*post,length,nut)
 b.clad(skin.wood,0,.079,z,.798,.11,length-.068,ochre)
 beam(b,[-1.214,0,0],[1.214,0,0],.323,dark,.327,14,skin.wood)
 for(let k of dirs){
  beam(b,[k*1.162,0,0],[k*1.366,0,0],.419,reed,.436,12)
  jewel(b,k*1.373,0,0,.133,.235,.233,metal,9,5)
 }
 for(let u of [-head+.827,-2.4,-1.516,1.419,4.406]){
  for(let j=0;j<4;j++)b.prism(0,-.344,u+.0716*j,.806,.697,.058,reed)
 }
 b.clad(skin.wood,0,-.44,-head,.99,.945,1.176,red)
 b.pole(0,-head,-3.553,4.414,.459,chest,.391,13,skin.wood)
 b.pole(0,-head,-3.677,1.043,.693,grey,.541,12,skin.wall)
 b.pole(0,-head,-3.732,.164,.588,metal,.704,12)
 b.pole(0,-head,-2.922,.137,.624,dark,.619,14)
 b.pole(0,-head,-2.702,.286,.583,reed,.55,14)
 b.pole(0,-head,.737,.168,.483,golden,.477,12)
 b.pole(0,-head,.908,.055,.374,dark,.006,12)
 for(let j=0;j<4;j++)b.pole(0,-head,-1.013+.0857*j,.067,.468,reed,.473,14)
}
function mortar(b){
 const R=rng(473)
 // 臼底埋在平台里。先盖石座，再在中心留出能容杵头前摆的内壁。
 throwPot(b,0,-.256,-head,2.087,1.832,[[.71,0,dark],[.819,.071,grey,skin.rock],[.774,.238,ash,skin.rock],[.969,.778,'#625e65',skin.wall],[1,.881,grey],[.993,.936,'#968473',skin.rock],[.929,.992,'#c6b4a4',skin.wall],[.793,1,grey],[.749,.944,'#4b4a52',skin.rock],[.696,.391,'#a5abab',skin.rock],[0,.43]],26)
 for(let i=0;i<51;i++){
  let a=i*.71,r=1.054+.416*R(),w=R()*.177+.046
  jewel(b,r*cos(a),.521+.284*R(),-head+r*sin(a),w*1.421,.751*w,w,i%3?body:pearl,5,3,skin.rock)
 }
}
function pressHouse(b,k){
 mortar(b)
 for(let dir of dirs){
  b.clad(skin.wall,dir*.867,-.43,0,.917,1.735,1.617,grey)
  b.clad(skin.wood,dir*.863,1.094,0,.491,above-.734,.771,dark)
  b.clad(skin.wood,dir*.863,above-.592,0,.568,1.19,1.532,nut)
  for(let m of dirs)beam(b,[dir*.826,1.11,m*1.41],[dir*.826,above-.731,m*.241],.164,nut,.14,7,skin.wood)
 }
 for(let x of [-1.686,2.86,side+3.699]){
  const z=pivot
  b.clad(skin.wall,k*x,-4.776,z,1.26,6.636,2.141,grey)
  b.clad(skin.wood,k*x,1.673,z,.756,axle-1.384,.787,red)
  b.clad(skin.wood,k*x,axle-.64,z,.921,1.354,1.735,dark)
  b.clad(skin.wood,k*x,axle+.698,z,.916,.355,1.733,chest)
  beam(b,[(x-.431)*k,axle,z],[(x+.439)*k,axle,z],.661,metal,.663,14)
  for(let m of dirs){
   beam(b,[x*k,1.371,z+m*2.251],[x*k,axle-.75,z+m*.621],.247,nut,.218,6,skin.wood)
   b.prism(x*k,axle+.261,z+m*.691,.971,.424,.251,golden)
   b.prism(x*k,1.56,z+m*1.998,.732,.344,1.614,nut)
  }
  for(let r=0;r<5;r++)b.prism(k*x,axle-1.394+r*.092,z,.861,.072,.861,reed)
 }
 // 露明梁架，隔着立柱可以看见杵头完整的上下行程。
 const y=8.951
 for(let x of [-2.891,2.812]){
  for(let z of [-9.614,-3.72,2.842,10.797]){
   b.pole(x*k,z,-2.764,y+2.614,.279,chest,.239,8,skin.wood)
   b.pole(x*k,z,-2.404,2.986,.488,grey,.432,8,skin.wall)
   b.pole(x*k,z,y-1.431,.179,.31,golden,.31,8)
   for(let j of dirs){
    beam(b,[x*k,z>4?y-1.68:y-1.93,z],[x*k,y-.533,z+j*2.013],.138,nut,.132,6,skin.wood)
   }
  }
  b.clad(skin.wood,x*k,y-.681,.68,.677,.612,23.338,chest)
 }
 for(let z of [-9.61,-3.72,2.842,10.797]){
  b.clad(skin.wood,0,y-.921,z,7.42,.431,.548,red)
  for(let x of dirs){
   b.clad(skin.wood,x*2.862,y-1.21,z,.82,.383,1.044,sienna)
   b.prism(x*2.862,y-.713,z,1.352,.218,1.223,golden)
  }
 }
 roof(b,0,y,.63,9.031,24.138,2.431,.691,true)
 for(let z of [-9.63,-3.719,2.827,10.78]){
  const x=-k*3.891
  b.pole(x,z,y-2.545,2.314,.06,ebony,.057,5)
  lampion(b,x,y-2.53,z,1.256)
 }
 for(let z of [11.87,-10.713]){
  b.clad(skin.wood,0,y-.831,z,7.32,.558,.523,nut)
  for(let j of [-1,0,1])valance(b,2.016*j,y-.68,z+.076,1.826,1.423,j?ink:body)
 }
}
function millFloor(b){
 b.clad(skin.brick,0,-1.962,0,8.784,1.721,24.166,'#61504c')
 b.clad(skin.wall,0,-.379,0,8.993,.361,24.387,grey)
 for(let k of [-1,1]){
  for(let j=0;j<9;j++){
   b.clad(skin.wall,3.411*k,-.092,(j-4)*2.647,1.921,.144,2.538,ash)
  }
  b.clad(skin.wood,4.367*k,-.337,0,.313,.756,24.291,chest)
  for(let z of [-11.291,-8.451,-5.633,-2.822,0,2.825,5.638,8.427,11.292]){
   b.pole(k*4.37,z,-1.248,2.053,.139,nut,.134,8,skin.wood)
   b.pole(k*4.37,z,.756,.167,.154,reed,.154,8)
  }
 }
}
export function wheelModels(make){
 make('ci_panWheel',rotor)
 make('ci_hammer',lever)
 make('ci_millBase',millFloor)
 for(let d of dirs){
  make('ci_mill'+d,b=>pressHouse(b,d))
  make('ci_cam'+d,b=>shaft(b,d))
 }
}

