import * as T from 'three'
import {skin} from '../craft.js'
import {rng} from '../data.js'
import {basic,PI,TAU} from '../util.js'
import {local} from '../portals.js'
import {beam,jewel,carved,chain} from './toolkit.js'
import {tablet} from './jianGate.js'
import {residence,orient} from './shuVillage.js'
import {piece} from './fabrication.js'
import {bolts} from './brocade.js'

const both=[-1,1],gold='#c5934c',tile='#223338',fir='#613621',teak='#854124',red='#94351b',dusk='#33271e'
const jade='#376050',linen='#d0a166',lime='#decca8',dark='#202728',lamp='#d95329',grey='#6a695b'
const {sin,cos}=Math

function bracket(b,x,y,z,n,k=1){
 for(let l=0;l<3;l++){
  let step=y+l*.361
  b.clad(skin.wood,x,step,z,1.128+l*.59,.27,.502,l===1?red:fir)
  for(let m of both){
   b.prism(x+m*(.421+l*.274),step+.22,z,.372,.20,.564,l===1?gold:teak,1,1.45)
  }
  b.clad(skin.wood,x,step+.082,z+n*l*.241,.413,.236,.88+.642*l,teak)
  b.prism(x,step+.1,z+n*(.421+.556*l),.271,.213,.111,l===1?jade:gold)
 }
 if(k){
  let X=x+k*.972,H=y-.189
  carved(b,[[x,y-1.48,z,.151],[x+.243*k,y-.8,z,.236],[X,H,z,.221],[X+.57*k,H+.246,z,.123],[x+1.91*k,y+.319,z,.062]],teak,.1,6,2)
 }
}
function railing(b,x,y,z,w){
 let n=Math.round(w/1.82)
 b.prism(x,y+.251,z,w,.122,.122,fir)
 b.prism(x,y+.958,z,w,.179,.158,teak)
 b.clad(skin.rail,x,y+.276,z,w,.684,.106,red,.916)
 for(let i=0;i<=n;i++){
  let d=x+w*(i/n-.5)
  b.prism(d,y,z,.156,1.256,.161,fir)
  jewel(b,d,y+1.236,z,.124,.15,.124,gold,5,3)
 }
}
// The bridge room is level. Long posts continue down past the sloping
// approach onto the banks, with a daylight slot on the waterfall side.
function bridgeRoom(b){
 for(let k of both){
  const x=k*6.843
  for(let l of [-1,0,1]){
   let z=l*7.84
   b.pole(x,z,-36,30,.875,grey,.73,8,skin.brick)
   b.pole(x,z,-6.37,18.376,.501,red,.352,9,skin.wood)
   b.pole(x,z,-3.447,4.267+l*1.32,.637,dusk,.571,8,skin.wall)
   for(let h of [.756+l*1.32,6.83,9.336])b.pole(x,z,h,.212,.514,h<3?grey:gold,.5,10)
   bracket(b,x,9.852,z,l,-k)
   b.clad(skin.wood,0,11.121,z,16.117,.692,.88,fir)
   if(l)beam(b,[x,6.838,z],[x-k*2.283,10.768,z],.203,teak,.177,6,skin.wood)
  }
  for(let z of [-7.293,7.293]){
   const u=k>0?12.912:-10.944
   b.pole(u,z,-45.74,44.36,.967,grey,.712,8,skin.brick)
   b.pole(u,z,-2.381,14.773,.476,teak,.42,9,skin.wood)
   beam(b,[u,4.642,z],[x,11.553,z],.314,fir,.292,6,skin.wood)
   beam(b,[u,7.131,z],[x,2.753,z],.276,teak,.257,6,skin.wood)
   b.pole(u,z,8.323,.258,.514,gold,.51,9)
  }
  b.clad(skin.wood,x,10.909,0,.716,.667,17.94,fir)
  b.clad(skin.lintel,x,10.51,0,.804,.4,17.923,jade)
  b.clad(skin.wood,.817,10.799,k*7.917,24.332,.573,.816,fir)
  b.clad(skin.lintel,.817,11.372,k*8,24.98,.601,.964,jade)
  for(let d of both){
   let X=4.77*d,Z=8.311*k
   b.pole(X,Z,8.641,2.326,.044,fir,.047,5)
   b.lantern(X,8.771,Z,lamp,1.526)
  }
 }
 b.clad(skin.wood,.861,11.846,0,26.487,.673,17.451,teak)
 b.clad(skin.lintel,.861,12.309,0,26.718,.218,17.513,red)
 for(let i=0;i<19;i++)b.prism(-11.427+i*1.364,11.618,0,.323,.41,17.961,dusk)
 for(let k of both){
  railing(b,.861,12.496,k*8.414,25.839)
  b.clad(skin.wood,0,12.49,5.13*k,16.35,4.427,.362,dusk,.747)
  for(let j=-2;j<=2;j++){
   let x=3.162*j,z=5.379*k
   b.clad(skin.screen,x,13.318,z,2.923,2.764,.176,linen,j%2?.893:.782)
   b.clad(skin.wood,x,12.689,z,2.961,.72,.154,teak)
   b.prism(x,13.388,z,.149,2.642,.251,red)
   for(let p of both)b.pole(x+p*1.58,z,12.494,4.626,.162,fir,.14,7,skin.wood)
  }
  for(let j=0;j<7;j++){
   let x=(j-3)*3.764,z=k*7.125
   b.pole(x,z,12.466,4.461,.206,teak,.159,7,skin.wood)
   if(j===0||j===6||j===2||j===4)bracket(b,x,15.928,z,k,0)
  }
  b.clad(skin.lintel,0,16.214,k*7.343,24.126,.746,.487,jade)
  b.clad(skin.plaster,k*8.122,12.493,0,.45,4.66,10.764,lime)
  for(let u of [-1,0,1])b.clad(skin.lattice,8.37*k,13.378,3.386*u,.259,2.191,2.9,teak)
  b.prism(k*11.71,15.918,0,.324,.487,15.628,fir)
 }
 b.clad(skin.wood,0,16.904,0,24.699,.387,15.066,fir)
 b.roof(0,17.105,0,28.956,19.831,4.227,tile,teak,true,.527)
 b.clad(skin.plaster,0,18.768,0,14.948,3.967,6.44,lime)
 for(let d of both){
  for(let j=-2;j<=2;j++){
   let x=j*2.97
   b.clad(skin.lattice,x,20.542,d*3.242,2.297,2.12,.187,red)
   b.prism(x-1.469,19.662,d*3.242,.21,3.143,.292,fir)
  }
  b.clad(skin.lintel,0,22.614,3.373*d,16.191,.387,.712,jade)
 }
 b.roof(0,22.912,0,19.381,10.679,3.278,tile,gold,true,.643)
 for(let k of both){
  let x=k*6.17
  carved(b,[[x-k*1.117,26.29,0,.131],[x-k*.193,26.443,0,.32],[x+.36*k,26.869,0,.239],[x+.45*k,27.651,0,.126],[x-.229*k,27.547,0,.058]],tile,.194,6,2)
  jewel(b,x,26.649,0,.188,.274,.245,gold,7,4)
 }
 // The bamboo drying poles project beyond the edge of the upper room.
 for(let [x,w] of [[-9.175,4.976],[10.149,6.962]]){
  for(let v of both)beam(b,[x+v*w*.45,11.583,7.414],[x+v*w*.45,11.575,9.572],.101,dusk)
  beam(b,[x-w*.5,11.57,9.359],[x+w*.5,11.57,9.359],.098,linen)
 }
}
export function dyerModels(make,id){
 if(id!==6)return
 make('silkLoft',bridgeRoom)
 make('warpLane',arcade)
 make('shuLoom',warping)
}
export function dyers(o){
 const {at,t,pack}=o
 let p=t.sample(7132,.51,0,{},5)
 at('silkLoft',p,-p.heading)
 let board=pack.asset(new T.PlaneGeometry(8.47,2.39),basic('#fff',{map:tablet('悬泉阁')}))
 if(__DEV__)board.tag='dyePlaque'
 at(board,local(p,0,12.085,8.996),-p.heading)
 t.shelters.push({s:7132,back:14.7,front:14.7,h:11.61,route:5})
 o.reserved.push({...p,radius:18.119})
 const cloth=bolts(o)
 ;[[-10.27,1,.87,1.023],[-8.134,0,.762,.828],[7.992,2,.73,1.073],[10.117,0,.843,.956],[12.27,1,.804,1.211]].forEach(([x,shade,w,h])=>{
  cloth(shade,local(p,x,11.579,9.347),-p.heading,w,h)
 })
 at('resident1',local(p,4.41,12.505,7.673),-p.heading+.375)
 district(o,cloth)
 at('resident0',local(p,-9.012,12.505,7.342),-p.heading-.913)
}

// The workshop has a narrow gallery above the ditch. The high drying
// stand carries thin lengths of finished cloth. The other module is a
// loom with two warp rollers and its shed opened towards the street.
function arcade(b){
 b.clad(skin.wood,0,-.413,0,13.67,.427,6.973,teak)
 for(let j=-2;j<=2;j++){
  let x=j*3.02
  b.clad(skin.wood,x,-.673,0,.323,.358,7.427,fir)
  for(let k of both){
   b.pole(x,k*2.917,-16.47,15.981,.328,fir,.29,7,skin.wood)
   if(j!==0)beam(b,[x,-3.713,k*2.917],[x-Math.sign(j)*2.71,-.681,2.917*k],.148,red)
  }
 }
 for(let x of [-6,6]){
  b.pole(x,-2.917,0,8.853,.173,teak,.127,7,skin.wood)
  b.pole(x,-2.91,7.418,.381,.194,linen,.194,7)
  beam(b,[x,-.143,2.72],[x,6.667,-2.923],.149,fir,.118,7,skin.wood)
  beam(b,[x,6.867,-2.923],[x*.743,8.147,-2.923],.108,dusk)
 }
 for(let y of [1.323,8.124])beam(b,[-6.753,y,-2.93],[6.753,y,-2.93],.115,teak,.123,7)
}
function warping(b){
 b.clad(skin.wood,0,-.42,0,10.471,.447,6.591,teak)
 for(let k of both){
  for(let x of [-4.76,4.76]){
   let z=k*2.687
   b.pole(x,z,-19.962,25.726,.272,fir,.173,8,skin.wood)
   b.pole(x,z,4.777,.212,.331,gold,.319,7)
   beam(b,[x,3.876,z],[x*.617,5.332,z],.091,teak)
  }
  b.clad(skin.wood,0,5.173,k*2.687,11.88,.282,.417,fir)
  b.clad(skin.wood,0,-.637,k*2.687,10.88,.281,.423,dusk)
  b.clad(skin.wood,k*4.76,5.224,0,.39,.31,7.383,teak)
  b.prism(k*4.76,-.836,0,.411,.528,7.1,fir)
 }
 b.roof(0,5.471,0,12.913,9.184,2.431,tile,teak,false,.714)
 b.lantern(-4.873,4.063,3.056,lamp,1.041)
 b.pole(-4.873,3.056,4.522,.682,.04,fir,.04,4)
 for(let k of both){
  const x=k*1.687
  for(let v of [-2.114,2.271,.763]){
   b.clad(skin.wood,x,0,v,.154,v===.763?4.762:v>0?1.614:1.88,.219,fir)
  }
  for(let y of [.429,1.276])b.clad(skin.wood,x,y,.087,.235,.143,5.047,teak)
  beam(b,[x,2.671,.763],[x,1.361,2.269],.085,fir,.082,5)
  beam(b,[x,3.816,.763],[x,.525,-2.114],.117,fir,.087,5)
 }
 for(let [y,z,r,c] of [[4.631,.763,.113,teak],[3.923,.763,.069,linen],[2.291,.534,.092,gold],[1.789,.913,.073,fir],[1.453,2.192,.437,red],[1.657,-2.114,.312,linen]]){
  beam(b,[-2.224,y,z],[2.224,y,z],r,c,r,10,skin.cloth)
  for(let k of both)beam(b,[1.569*k,y,z],[1.719*k,y,z],r+.071,dusk,r+.07,8)
 }
 for(let i=0;i<44;i++){
  let x=(i-21.5)*.0641,y=i%2?2.273:1.781
  let c=[lime,red,linen,gold,dusk][(i*7)%5]
  const pt=(d,y,z)=>[x+d,y,z]
  let v=[[1.931,-2.11],[y,i%2?.541:.913],[1.873,2.193]]
  for(let j=1;j<=2;j++)b.quad(pt(0,...v[j-1]),pt(.038,...v[j-1]),pt(.038,...v[j]),pt(0,...v[j]),c)
 }
 for(let j=0;j<2;j++)for(let k=0;k<16;k++){
  let x=-1.345+k*.179
  beam(b,[x,4.627,.763],[x,j?2.277:1.811,j?.541:.931],.0085,linen,.008,3)
 }
 for(let j=0;j<3;j++){
  let x=2.68+j*.574
  b.pole(x,1.411,.021,1.039,.081,teak,.088,7)
  b.pole(x,1.411,.151,.691,.279,[red,linen,jade][j],.224,10,skin.cloth)
 }
}

function district(o,cloth){
 const {t,at,terrain,reserved}=o,R=rng(63752),entries=[]
 function hut(s,x,i,m=1,dy=1.37,a=0,f=0,crowd=true){
  let q=residence(o,s,x,i,m,dy,a,f,crowd,false)
  if(!q)return
  entries.push([q,m,6.016,Math.sign(x),f])
  if((i===3||i===1)&&m>.978){
   let k=i===1?-4.23:3.27
   cloth((s+1)%3,local(q,k*m,(i===1?6.741:10.513)*m,5.343*m),-q.heading,.922*m,(i===1?.531:.97)*m)
  }
 }
 function frame(s,x,n,scale=1,h=1.193,turn=0,f=0){
  let q=t.sample(s,x,0,{},f),b=t.sample(s,0,0,{},f)
  if(!o.clear.rim(q,n?7.274*scale:6.27*scale))return
  let y=terrain.at(q.x,q.z)
  q.y=Math.max(b.y+h,y+.183)
  if(q.y-y>scale*15)return
  let p=orient(q,turn,Math.sign(x)),a=-p.heading
  let u=(x,y,z)=>local(p,x*scale,y*scale,z*scale)
  reserved.push({...p,radius:scale*8.847})
  entries.push([p,scale,n?3.417:3.227,Math.sign(x),f])
  at(n?'warpLane':'shuLoom',p,a,scale)
  if(n){
   for(let j=0;j<n;j++){
    let shade=(j+n+Math.floor(s/40))%3
    cloth(shade,u((j-(n-1)*.5)*2.712,8.129,-2.936),a,(.954+R()*.139)*scale,(.621+R()*.375)*scale)
   }
   at('balesShu',u(-3.841,.014,1.392),a+.464,scale*.858)
   at('resident'+(s%2?4:1),u(-.413,.019,-.176),a+1.48,scale)
   if(n>2)at('resident'+(s%3),u(1.238,.016,.392),a-1.68,scale*.976)
  }else{
   at('resident3',u(-2.844,0,1.242),a+1.842,scale)
   at('resident0',u(.18,.01,-2.855),a+.1,scale)
  }
 }
 // Follow the slope with short, individually level frames. Gaps let
 // the upper houses and the jagged mountain face appear between them.
 hut(6962,-24,0,1.083,3.77,-.22)
 frame(6982,-18.719,3,1.02,1.974,.751)
 hut(7027,-31,1,1.17,5.861,-.087)
 frame(7039,-20.087,0,1.181,1.234,.056)
 hut(7064,-22,3,1.14,2.217,.05)
 hut(7080,-22,0,.94,1.848,.17)
 frame(7097,-18.323,4,.869,1.31,.15)
 hut(7124,-32,0,1.12,6.104,.114)
 frame(7146,-19.858,0,1.11,1.284,.023)
 frame(7161,-18.872,2,.892,1.362,.4)
 hut(7179,-25,2,1.244,2.801,.094)
 hut(7229,-22,1,1.013,1.926,-.112)
 frame(7258,-19.212,4,1.146,1.261,.514)
 frame(7281,-18.637,0,.967,1.13,.018)
 hut(7299,-22,0,1.089,1.094,.053)
 hut(7318,-21,1,.893,1.284,-.14)
 frame(7369,-20.31,3,1.14,1.24,.273)
 hut(7396,-22.132,2,1.172,1.074,-.151)
 hut(7423,-23.73,0,1.17,1.37,.061)
 frame(7442,-17.607,0,.884,.882,.118)
 hut(7489,-28.43,0,1.098,3.331,-.076)
 // Both roads run along the same reservoir. Keep the view through
 // to the moving wheel clear and put the working yard downstream.
 frame(7376,20.8,3,.94,.829,-.21)
 hut(7402,23.97,3,1.056,1.399,-.02)
 hut(7428,22.45,2,.944,1.101,-.347)
 frame(7366,-15.863,0,1.072,.914,.344,5)
 frame(7393,-16.842,4,1.172,1.124,.349,5)
 frame(7420,-13.711,2,.968,.917,.317,5)
 hut(7447,-15.321,0,.843,1.162,.178,5)
 for(let i=0;i<entries.length;i+=6)piece(o,'dyerWay'+i,b=>{
  for(let e of entries.slice(i,i+6))stairs(o,b,...e)
 })
}

// The workshop floor sits above a steep bank. Set each return flight
// across the contour, ending where a pair of treads clear the soil.
function stairs(o,kb,q,m,z,k,lane){
 let {clear,terrain}=o
 let w=1.531*m,front=z*m
 let at=(x,y,d)=>local(q,x*k*m,y,front+(d+.5)*w)
 let p=at(0,0,.5),a=at(-2.616,0,.5),r=at(4.456,0,.5)
 if(!clear.rim(r,.94)||!clear.rim(a,.94)||!clear.rim(p,1.43))return
 let g=(x,d=0)=>{let p=at(x,0,d);return terrain.at(p.x,p.z)-p.y}
 let n=2
 for(;n<20;n++)if(-.23*n<g(-1.365+n*.298)&&-.23*n<g(-1.365+n*.298,-.48))break
 let b=(x,y,d)=>{let p=at(x,y,d);return [p.x,p.y,p.z]}
 let height=Math.max(n*.17,Math.min(.241*n,.451-g(n*.298-1.365)))
 let foot=(i,d,h=0)=>b(.298*i-1.365,h-height*i/n,d)
 {
  for(let d of both){
   let x=d*.437
   beam(kb,foot(0,x,-.218),foot(n,x,-.211),.108,fir,.116,5,skin.wood)
   beam(kb,b(-2.71,-.169,x),b(-1.273,-.169,x),.111,fir,.112,5)
   let start=foot(-2.61,x,-.718)
   kb.pole(start[0],start[2],start[1]-10,10.73,.168,fir,.133,6,skin.wood)
   if(d>0){
    beam(kb,foot(0,x,.766),foot(n,x,.766),.061,teak,.063,6,skin.wood)
    beam(kb,b(-2.661,.765,x),foot(0,x,.765),.061,teak,.06,6)
    for(let i of [-4,0,Math.ceil(n*.5),n]){
     let a=i<0?b(-2.631,0,x):foot(i,x)
     kb.pole(a[0],a[2],a[1]-.183,1.101,.075,fir,.072,6,skin.wood)
     kb.pole(a[0],a[2],a[1]+.856,.147,.076,gold,.051,6)
    }
   }
  }
  for(let i=-4;i<=n;i++){
   let step=(t,x,h=0)=>b((i+t)*.298-1.365,(i>0?-height*i/n:0)+h,x)
   kb.quad(step(-.861,-.515),step(.276,-.515),step(.276,.515),step(-.861,.515),i%3===0?linen:'#b38151',.84,skin.wood)
   kb.quad(step(.269,-.515),step(.269,-.515,-.154),step(.269,.515,-.154),step(.269,.515),fir,.842,skin.wood)
  }
 }
}
