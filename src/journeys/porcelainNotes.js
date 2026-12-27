import {skin} from '../craft.js'
import {beam,chain,jewel} from '../world/toolkit.js'
import {throwPot,blue,body,pattern,gold,ember,warm} from './ceramic.js'
import {roof} from './firedBrick.js'
import {TAU,PI} from '../util.js'
const {sin,cos}=Math
const white='#f2f1d2',shadow='#1d2d42',paper='#bed5dc',orange='#ffa66e',chestnut='#673726',blueTile='#244369',thread='#deaa62',brass='#f8c76b',dark='#231f27',chord='#774c33'
function handle(b,h){
 b.pole(0,0,-h,.497,.076,brass,.063,9)
 for(let j=0;j<13;j++){
  const p=i=>[.364*cos(i*PI/13),-h+.287+.329*sin(i*PI/13),0]
  beam(b,p(j),p(j+1),.071,blueTile,.071,6)
 }
 b.pole(0,0,-h+.579,h-.57,.041,chestnut,.05,6)
 for(let i=0;i<3;i++)b.pole(0,0,-h+.612+.121*i,.082,.081,thread,.093,8)
}
// 半合的瓷花钟，内外胎各自封边，钟舌随钟摆，不做始终面向相机的图片。
function bell(b,j){
 const height=2.308+j*.166,top=.981,rad=1.069+j*.046,foot=height+top
 const pigment=[chestnut,blueTile,'#183e55'][j],rim=j?blue:chord
 const shape=[[.154,1,paper],[.436,.966,rim],[.498,.913,thread],[.511,.872,paper,pattern],[.624,.737,sky(j)],[.636,.647,body,pattern],[.659,.321,body],[.814,.156,rim],[.973,.086,white],[1.006,.011,brass],[.989,-.014,shadow],[.897,-.013,rim],[.896,.061,shadow],[.773,.147,shadow],[.573,.33,shadow],[.372,.777,shadow],[0,.864]]
 throwPot(b,0,-foot,0,rad,height,shape,26,3)
 handle(b,top+.177)
 for(let i=0;i<8;i++){
  let a=TAU*i/8
  const p=(frac,r,h)=>[cos(a+frac)*r*rad,-foot+height*h,sin(a+frac)*r*rad]
  const left=[p(-.214,.816,.161),p(-.191,.716,.279),p(-.136,.668,.369),p(.05,.69,.621)]
  const right=[p(.214,.821,.161),p(.191,.713,.279),p(.136,.67,.369),p(-.05,.686,.621)]
  b.quad(left[0],right[0],right[2],left[2],pigment)
  chain(b,left,thread,.016,4)
  chain(b,right,thread,.017,4)
  jewel(b,...p(0,.778,.238),.083,.118,.083,paper,6,4)
  b.pole(.863*rad*cos(a),.863*rad*sin(a),-foot-.211,.371,.039,brass,.053,6)
 }
 b.pole(0,0,-foot-.696,1.231,.044,thread,.078,8)
 jewel(b,0,-foot-.316,0,.17,.226,.166,brass,9,6)
 b.pole(0,0,-foot-1.184,.688,.037,chestnut,.032,7)
 // The teardrop pendants are distinct from the struck porcelain.
 for(let k of [-1,1]){
  b.quad([0,-foot-.682,.013],[.234*k,-foot-.964,.048],[0,-foot-1.446,0],[-.171*k,-foot-.967,-.051],k>0?paper:rim,.985,skin.sail)
 }
 function sky(k){return k?white:'#f4bd8f'}
}
function bellFire(b,j){
 let h=2.308+j*.166,r=1.069+j*.046
 throwPot(b,0,-h-.985,0,r,h,[[1.054,.009,brass,warm],[1.035,.103,white,warm],[.823,.16],[.791,.227],[.69,.34,white,warm],[.697,.631],[.676,.676,brass],[.616,.721,white],[.563,.871,brass],[.516,.95]],24,1)
 for(let i=0;i<8;i++){
  const p=(q,v,l)=>[cos(q+PI*i/4)*v*r,-h-.985+h*l,sin(q+PI*i/4)*v*r]
  b.quad(p(0,.714,.568),p(-.127,.714,.464),p(0,.728,.363),p(.127,.714,.489),white,1.573,ember)
  b.quad(p(0,.933,-.151),p(-.057,.981,.014),p(.018,.968,.057),p(.064,.942,-.041),brass,1.419,ember)
 }
 b.pole(0,0,-h-2.406,.834,.041,orange,.121,7,warm)
}
// 榫头、挑梁和不对称递减的斗拱。拱上横楣与过桥发声点严格同桩。
function canopy(b,j){
 const c=[chestnut,blueTile,'#903729'][j],h=[11.137,11.613,12.71][j]
 for(let k of [-1,1]){
  let x=k*12.066
  b.clad(skin.rock,x,-5.623,0,2.114,7.164,2.487,shadow)
  b.clad(skin.brick,x,-.124,0,2.761,.922,3.241,paper)
  b.clad(pattern,x,.787,0,2.374,.741,2.911,white)
  for(let z of [-.759,.759]){
   b.pole(x,z,1.482,h+.909,.342,c,.277,12,skin.wood)
   b.pole(x,z,1.426,.513,.512,blueTile,.451,9,skin.rock)
   b.pole(x,z,h-2.354,.172,.379,brass,.359,9)
   b.pole(x,z,h-2.161,.113,.373,brass,.364,9)
   for(let n=0;n<3;n++){
    b.prism(x,h-1.181+n*.483,z,2.148+n*1.134,.453,.653,n===1?blueTile:c)
    for(let m of [-1,1])b.prism(x+m*(.712+n*.519),h-.968+n*.456,z,.424,.362,1.083,n===1?c:shadow)
   }
   beam(b,[x,h-4.146,z],[x-3.788*k,h-.011,z],.19,c,.151,8,skin.wood)
   beam(b,[x,h-2.982,z],[x-3.166*k,h-.073,z],.133,brass,.171,6)
  }
  b.clad(skin.wood,x,4.859,0,1.236,3.154,1.937,shadow)
  b.clad(skin.lattice,x,5.079,0,1.294,2.692,1.993,thread)
  if(j===2)roof(b,x,h+2.412,0,6.141,6.241,2.041,.72,true)
  if(j===1)throwPot(b,x,h+2.137,0,1.038,2.56,[[.46,0,blueTile],[.47,.061,body,pattern],[1,.34,body,pattern],[.911,.701,white],[.353,.907,blue],[.289,1],[0,1]],16,2)
 }
 for(let z of [-1,1]){
  b.clad(skin.wood,0,h+.031,z*.791,27.172,.471,.433,c)
  b.clad(pattern,0,h+.572,z*.758,26.48,1.016,.429,white)
  b.clad(skin.wood,0,h+1.511,z*.782,27.444,.513,.741,c)
  for(let n=-5;n<=5;n++)b.prism(n*2.315,h+.441,1.066*z,.179,1.181,.207,blueTile)
 }
 b.clad(skin.wood,0,h,0,27.137,.411,1.797,shadow)
 if(j===0){
  // The timber harp is open to the sky.
  for(let x=-12;x<=12;x+=2)for(let z of [-1,1])beam(b,[x,h+2.091,z*.813],[x+1.51,h+2.762,z*1.052],.133,c,.105,6,skin.wood)
  for(let z of [-1,1])b.pole(0,z,h+1.93,.214,1,thread,.774)
 }else roof(b,0,h+2.061,0,28.76,4.331,j===1?2.182:2.71,1.341,true)
}
export function bellModels(make){
 for(let j of [0,1,2]){
  make('ci_chime'+j,b=>bell(b,j))
  make('ci_chimeLit'+j,b=>bellFire(b,j))
  make('ci_ear'+j,b=>canopy(b,j))
 }
}
export const upperHeights=[11.137,11.613,12.71]
export const lowerHeights=[11.572,10.986,12.114]
