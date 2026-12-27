import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {rng,clamp,mix} from '../data.js'
import {local} from '../portals.js'
import {beam,chain,jewel,carved,ovalArc} from './toolkit.js'
import {piece} from './fabrication.js'
import {inscription} from './inscribed.js'
import {brass,light,shadow,coal,teal,jade,oak,verm,paper,slate,silver,windBell} from './starGate.js'
const {min,max,abs,sin,cos,ceil,hypot}=Math
const both=[-1,1]
const wood='#59382d',paint='#87392b',wax='#c79760',iron='#39504f',ash='#a18d75',tile='#33313b',deep='#39262a'
const point=({x,y,z})=>[x,y,z]

// Rock plinths carry the trusses. The crossheads follow the camber of
// the slab, while the footings are level with the top of each outcrop.
function trestles({at,t,terrain,clear}){
 const R=rng(715202)
 for(let [i,s] of [1109,1166,1209,1250,1306,1350,1396,1454,1509,1543,1596,1631,1682,1736,1798,1850,1904,1947,2002,2054,2108,2151,2202,2263,2306,2367,2420,2481,2534,2586].entries()){
  let p=t.sample(s),bed=terrain.at(p.x,p.z)
  const yaw=-p.heading,top=p.y-5.565-abs(p.pitch)*6.273-abs(p.bank)*3.25
  if(terrain.below(p))continue
  let foot=top-8.7
  if(top-bed>2.29&&clear.rim(p,14.184,0)){
   const x=(R()-.5)*6.631,r=11.654+R()*6.415,d=7.458+R()*3.16
   let q=local(p,x,0,.743)
   if(top-bed>138){
    let mid=top-61-18*R()
    at('wuling'+(i%3===1?1:3),{...q,y:max(-13,bed-8)},yaw+.479,r*1.39,mid-max(-13,bed-8)+39,d*1.363)
    bed=mid
   }
   const start=max(-13,bed-8.021)
   at('wuling3',{...q,y:start},yaw+.164*R(),r,top-start,d)
   foot=top-(top-start)*.103-1.824
  }else if(top-bed>2){
   const pos={...p,y:max(-13,bed-6)}
   at('wuling3',pos,yaw,6.325,top-pos.y,5.864)
   foot=top-18
  }else if(p.y-bed<1.127)continue
  else foot=min(top-2.188,bed-2)
  let dim=(min(p.left,p.rightEdge)-.21)/9.33
  at('skySleeve',{...p,y:foot},yaw,dim,top-foot,1)
  const tilt=abs(p.bank)*10.69*dim+abs(p.pitch)*4.193
  at('skyYoke',{...p,y:top},yaw,dim,(p.y-top-.693-tilt)/6.5,1)
  at('skyJoin',p,yaw,dim,1+.875*tilt,1,p.bank,p.pitch)
 }
}
export function walkModels(make,id){
 if(id!==7)return
 make('skySleeve',b=>{
  b.clad(skin.brick,0,0,0,10.266,1.02,6.967,'#6c6061',1,.819)
  b.clad(skin.brick,0,.887,0,9.297,.18,6.751,ash)
  b.clad(skin.lintel,0,.969,0,10.085,.055,7.113,iron)
 })
 make('skyYoke',b=>{
  const H=6.5,at=([x,y,z])=>[x,y*H,z]
  const brace=(p,q,...opts)=>beam(b,at(p),at(q),...opts)
  for(let side of both)for(let k of both){
   let x=3.443*side,z=k*2.146
   b.pole(x,z,0,H*.906,.536,wood,.467,8,skin.wood)
   for(let y of [.083,.658])b.pole(x,z,H*y,H*.046,.61,brass,.589)
   for(let i=0;i<3;i++)b.clad(skin.wood,(3.476+i*.988)*side,H*(.539+i*.11),z,1.913+i*2.141,H*.139,1.214,i===1?paint:wood)
   brace([x,.13,z],[side*8.91,.898,z],.309,paint,.221,6,skin.wood)
   brace([x,.078,z],[side*8.026,.728,z],.175,brass,.118)
   brace([x,.214,z],[-x,.792,z],.284,wood,.323,5,skin.wood)
   if(side<0)b.clad(skin.lintel,0,H*.876,z,20.102,H*.098,1.511,wax)
  }
 })
 make('skyJoin',b=>{
  for(let k of both){
   b.clad(skin.wood,0,-1.674,k*2.146,19.881,1.577,1.743,wood)
   b.clad(skin.lintel,0,-1.581,k*2.146,20.664,.405,1.911,paint)
   for(let d of both)b.prism(d*9.594,-1.723,k*2.146,.252,.881,1.96,brass)
  }
 })
 make('cloudSide',b=>{
  for(let x of [1.088,6.411]){
   b.pole(x,0,-.084,6.804,.261,paint,.207,8,skin.wood)
   for(let y of [.008,.467,4.673,5.51])b.pole(x,0,y,.172,.334,y===.467?brass:iron,.342,8,skin.rail)
   for(let i=0;i<4;i++){
    b.clad(skin.wood,x,5.158+i*.293,0,i%2?1.394+i*.48:.801,.348,i%2?.671:1.441+i*.564,i%2?oak:jade)
    b.clad(skin.lintel,x,5.237+i*.293,0,i%2?1.422+i*.48:.853,.079,i%2?.693:1.453+i*.564,brass)
   }
  }
  beam(b,[1.099,6.198,0],[6.483,6.198,0],.267,wood,.267,6,skin.wood)
  beam(b,[.146,6.427,0],[7.357,6.427,0],.207,brass,.207,5)
  for(let d of both){
   const x=d===-1?1.088:6.411
   carved(b,[[x,4.776,0],[x-d*.188,5.047,0],[x-d*1.133,5.359,0],[x-d*1.756,6.167,0]],teal,.15,5,3)
   chain(b,[[x,4.618,.04],[x-d*.618,4.984,.04],[x-d*1.251,5.112,.04],[x-d*1.867,5.994,.04]],brass,.064)
   beam(b,[x,6.57,0],[3.766,7.852,0],.201,wood,.162,6,skin.wood)
  }
  b.clad(skin.wood,3.751,5.417,0,1.61,.63,.361,teal)
  b.clad(skin.lintel,3.751,5.291,0,1.532,.132,.395,brass)
  windBell(b,.165,4.502,0,1.924)
 })
 make('azaleaLamp',b=>{
  b.pole(0,0,0,1.716,.058,brass,.05,5)
  b.lantern(0,-.253,0,'#e24f33',1.463)
  b.pole(0,0,-1.839,1.104,.123,paint,.058,6)
  b.pole(0,0,-1.044,.116,.139,light)
 })
}


// A covered walkway attached to the outside of the uphill right turn.
// Sections share their end vertices. Silhouettes follow the same grades
// as the deck instead of stair-stepping through the surface below them.
function gallery(o,name,lo,hi,n,d,roof=true){
 const {t,at,summit,terrain}=o
 const m=(hi-lo)/n
 const p=(i,x,h)=>{
  let s=lo+m*i,f=t.sample(s)
  let a=t.sample(s,(f.width+x)*d)
  a.y+=h
  return a
 }
 const loc=(...args)=>point(p(...args))
 for(let i=0;i<=n;i++){
  let a=p(i,.375,-.156),yaw=-a.heading+(d<0?PI:0)
  if(roof){
   at('cloudSide',a,yaw)
   if(i&&i<n&&i%2)at('azaleaLamp',p(i+.5,1.621,4.492),yaw,1.236)
  }
  if(i%2===0||i===n){
   let q=p(i,11.213,0)
   summit(q,6.14,p(i,4.7,-2.915).y,3,yaw,.924)
  }
 }
 piece(o,name,b=>{
  const lift=(i,u)=>((i<.778?1-i/.778:i>n-.778?1-(n-i)/.778:0)**2)*(.36+1.541*abs(2*u-1)**3)
  const top=(i,v,h=0)=>loc(i,-.762+9.84*v,6.264+.216*v+h+1.933*(1-abs(2*v-1))**1.767+lift(i,v))
  for(let i=0;i<n;i++){
   for(let [x,l,r,c] of [[.118,-.811,-.132,wood],[7.72,-.811,-.132,wood],[7.563,1.051,1.278,paint],[7.563,.195,.332,teal]]){
    b.quad(loc(i,x,l),loc(i,x,r),loc(i+1,x,r),loc(i+1,x,l),c,.931,skin.lintel)
   }
   for(let [x,k] of [[1.18,.137],[7.821,.122]]){
    beam(b,loc(i,x,-1.24),loc(i+1,x,-1.24),.293,wood,.284,6,skin.wood)
    beam(b,loc(i,x,-.273),loc(i+1,x,-.273),k,brass,k,5)
   }
   b.quad(loc(i,.107,-.14),loc(i,7.749,-.14),loc(i+1,7.749,-.14),loc(i+1,.107,-.14),wax,.814,skin.wood,[0,0,1,0,1,1,0,1])
   b.quad(loc(i,.107,-.794),loc(i,7.749,-.794),loc(i+1,7.749,-.794),loc(i+1,.107,-.794),wood,.622,skin.wood)
   for(let j=0;j<7;j++){
    let w=i+j/7
    beam(b,loc(w,7.553,-.14),loc(w,7.553,1.29),.067,teal,.076,5)
    if(!roof)beam(b,loc(w,1.741,-.14),loc(w,1.741,1.384),.069,paint,.08,5)
   }
   if(!roof){
    for(let y of [.251,1.17])beam(b,loc(i,1.741,y),loc(i+1,1.741,y),.081,wood,.092,6)
    continue
   }
   for(let j=0;j<6;j++){
    let a=i+j/6,z=a+1/6
    for(let u of [0,1]){
     beam(b,top(a,u),top(z,u),.139,iron,.128,6)
     beam(b,top(a,u,.104),top(z,u,.104),.068,brass,.068,5)
     beam(b,top(a,u,-.173),top(z,u,-.173),.121,paint,.121,5)
    }
    beam(b,top(a,.5,.043),top(z,.5,.043),.186,tile,.186,7)
    for(let k=0;k<8;k++){
     let u=k/8,v=u+.125
     b.quad(top(a,u),top(z,u),top(z,v),top(a,v),k<4?iron:tile,.802+.066*(j%2)+.073*k,skin.tile,[0,0,1,0,1,.6,0,.6])
     if(j%2===0)beam(b,top(a,u,-.151),top(a,v,-.151),.085,wood,.081,5)
     if((i===0&&j===0)||(i===n-1&&j===5)){
      let g=i===0?a:z
      beam(b,top(g,u,-.12),top(g,v,-.12),.214,paint,.211,6)
      beam(b,top(g,u,.07),top(g,v,.07),.157,jade,.148,6)
      beam(b,top(g,u,.209),top(g,v,.209),.079,light,.071,5)
     }
    }
   }
  }
  for(let i=0;i<=n;i++){
   beam(b,loc(i,-1.427,-1.084),loc(i,8.115,-1.084),.437,paint,.393,6,skin.wood)
   beam(b,loc(i,-1.424,-1.491),loc(i,7.91,-1.491),.311,wood,.261,6)
   if(i%2!==0&&i!==n)continue
   for(let j of [-.217,.214]){
    let a=loc(i+j,8.887,-6.181)
    beam(b,a,loc(i+j,6.517,-.933),.471,wood,.332,8,skin.wood)
    beam(b,a,loc(i+j,-2.571,-1.066),.388,wood,.337,8,skin.wood)
   }
  }
 })
}
function borders(o){
 const {t,at,clear,terrain,summit}=o
 // Fleeting runs of near pine and flower, with three open sightlines
 // for the tea hoists, the upper road and the exit of the hairpin.
 const R=rng(195621)
 function clump(s,k,count,spacing,reach,size=1,flowers=0){
  for(let i=0;i<count;i++){
   let d=s+i*spacing+R()*spacing*.57,u=t.sample(d)
   const r=(3.03+R()*5.343)*size
   const x=k*(u.width+r*1.63+reach+R()*7)
   let q=t.sample(d,x),ground=terrain.at(q.x,q.z)
   const height=(sin(PI*i/count)**2*10.68+.73+R()*12.584)*size
   let h=u.y+height-4.681
   let m=(.421+R()*.785)*size
   let kind=R()<flowers?4+(i%2):Math.floor(R()*4)
   let yaw=-q.heading+(k>0?PI:0)+.734*R()
   if(ground>h-1.17){
    if(clear.rim(q,8.481)&&ground>u.y-6.17&&ground<u.y+19.39)
     at('tree_wu'+kind,{...q,y:ground-.124},yaw,m)
   }else summit(q,r,h,Math.floor(R()*6),yaw,.876,m,kind)
  }
 }
 clump(1628,1,9,11.632,.785,1.18,.13)
 clump(1683,-1,5,13.17,1.956,.858,.292)
 clump(1741,1,5,10.16,2.123,.928,.52)
 clump(1849,-1,5,12.171,.121,1.34,.721)
 clump(1920,-1,5,11.864,.105,.866,.868)
 clump(2001,-1,8,13.285,1.739,.942,.57)
 clump(2144,-1,5,14.743,10.167,1.39,.45)
 clump(2269,-1,6,13.224,7.162,1.403,.62)
 clump(2354,-1,5,9.472,1.631,.799,.83)
 clump(2407,1,8,8.177,.168,.79,.71)
 clump(2476,-1,8,8.736,.239,.865,.911)
 clump(2595,1,6,11.447,1.211,1.064,.327)
 let p=t.sample(1996,-16.573)
 p.y=t.sample(1996).y-2.261
 let q=t.sample(1998,-20.569)
 let a=summit(q,6.36,p.y+.311,3,-p.heading,.932)
 if(a)inscription(o,p,'九曲穿云',-1,6.614,14.629,'#f8d596','天',.565,'#585060')
}
export function cloudWalk(o){
 trestles(o)
 gallery(o,'wuSkyPath',2118,2212,11,-1,true)
 gallery(o,'wuLookout',2276,2338,7,-1,false)
 borders(o)
}
