// 晒架塘与外圈坯房。梁柱按离地高度分榀，不把小木凳拉长成三十米细线。
import {beam} from '../world/toolkit.js'
import {skin} from '../craft.js'
import {beside} from './yards.js'
import {passages} from './passage.js'
import {body,pattern,blue,ebony,gold} from './ceramic.js'
const {max,min,abs,sin,cos}=Math
const pair=[-1,1],brick='#635352',rock='#75645f',wood='#7c4831',grain='#a87549',dark='#503131',fibre='#c29169',light='#d5a372',tile='#445369'
function frame(b,n){
 // 层高六米，架上层的垫木和下层的立柱落在同一轴线。
 const rack=n===0,dx=rack?5.917:n===1?1.91:4.326,dz=rack?1.209:1.782,w=2*dx+.946
 for(let k of pair){
  for(let f of pair){
   const x=dx*k,z=dz*f,r=rack?.229:.349
   b.pole(x,z,-6.148,6.31,r,wood,r*.892,8,skin.wood)
   b.pole(x,z,-.694,.183,r*1.137,ebony,r*1.129,8)
   b.pole(x,z,-.581,.113,r*1.152,light,r*1.131,8)
   beam(b,[x,-2.543,z],[x-1.581*k,-.337,z],.142,wood,.132,5,skin.wood)
   beam(b,[x,-2.446,z],[x,-.267,-z*.31],.131,dark,.13,6,skin.wood)
  }
  let z=dz*k
  b.clad(skin.wood,0,-.367,z,w,.379,.339,wood)
  b.clad(skin.wood,dx*k,-.536,0,.351,.328,dz*2+.88,wood)
  if(n!==1){
   beam(b,[-dx,-.412,z+.17],[dx,-5.896,z+.17],.113,wood,.126,5)
   beam(b,[dx,-.412,z-.17],[-dx,-5.896,z-.17],.113,dark,.127,5)
  }else{
   b.clad(skin.wood,0,-1.349,z,4.142,1.114,.196,dark)
   b.clad(skin.lintel,0,-1.101,z,3.84,.63,.266,'#473531')
   b.clad(skin.wood,dx*k,-1.003,0,.266,.764,3.721,dark)
  }
 }
}
function plinth(b){
 b.clad(skin.brick,0,-1,0,8.936,1.244,6.285,brick,.95,.854)
 b.clad(skin.rock,0,.168,0,8.127,.441,5.971,rock)
 b.clad(skin.brick,0,.574,0,7.793,.871,5.616,'#705355')
 b.prism(0,1.374,0,7.91,.171,5.832,'#a58364')
}
function bank(b){
 // 以塘面为零，后壁托住廊和岸台。远处能从主路看见院子外的石堤。
 b.clad(skin.wall,0,-34.429,0,91.542,34.436,86.616,'#5b5454')
 for(let k of pair){
  b.clad(skin.brick,42.31*k,-.318,0,14.463,1.565,85.613,brick)
  b.clad(skin.rock,42.31*k,1.204,0,14.618,.343,85.726,rock)
  b.clad(skin.brick,0,-.737,k*39.621,70.332,1.924,7.812,brick)
  b.clad(skin.rock,0,1.12,k*39.621,70.649,.365,8.083,rock)
  b.prism(35.618*k,1.617,0,.611,.231,85.881,'#958670')
  b.prism(0,1.473,k*35.821,70.896,.192,.633,'#988772')
  for(let i=-4;i<=4;i++){
   b.clad(skin.wall,35.873*k,1.45,i*8.781,1.091,2.012,1.121,brick)
   b.prism(35.873*k,3.457,i*8.781,1.31,.353,1.327,'#c1a988',1,.43)
   if(i===0)for(let y of [2.116,3.116])b.prism(35.913*k,y,0,.223,.131,78.732,wood)
  }
  for(let i=0;i<7;i++){
   const y=1.509-i*.192
   b.clad(skin.wall,17.994*k,y,35.679-1.253*i,12.634,.41,1.39,'#a89a82')
   b.clad(skin.wall,19.142*k,y,-35.679+1.253*i,11.513,.404,1.39,'#998273')
  }
 }
 b.quad([-35.62,.403,-36.41],[35.62,.403,-36.41],[35.62,.403,36.41],[-35.62,.403,36.41],'#406255',1,30)
 for(let side of pair){
  for(let j=0;j<4;j++){
   let x=(18.934+3.81*j)*side
   for(let k=0;k<5;k++)b.pole(x,-24+k*10,-.376,2.512,.251,wood,.231,8,skin.wood)
   beam(b,[x,1.951,-26],[x,1.951,21],.163,wood,.183,7)
  }
  b.clad(skin.wood,30.389*side,2.189,-4,3.107,.471,44.003,wood)
  for(let j=0;j<9;j++){
   let z=-24+j*5.413
   b.clad(skin.wood,24.691*side,2.07,z,15.858,.372,.324,wood)
   for(let i of pair)b.clad(skin.wood,(24.691+i*.849)*side,2.273,z,8.053,.231,2.667,grain)
  }
 }
}
function lintel(b){
 for(let k of pair){
  b.clad(skin.wood,k*4.624,-1.614,0,.732,.677,3.981,dark)
  beam(b,[k*4.519,-4.58,.934],[k*1.186,-1.549,.823],.341,wood,.307,8)
  b.clad(skin.rock,k*4.352,-4.812,0,.916,3.117,.817,rock)
  b.clad(skin.lintel,k*4.352,-4.328,.347,.841,2.427,.162,blue)
 }
 b.clad(skin.wood,0,-2.212,0,11.493,1.029,2.863,ebony)
 b.clad(pattern,0,-2.012,.829,11.58,.619,1.312,body)
 b.prism(0,-1.273,1.362,11.711,.174,.287,gold)
 b.prism(0,-2.227,1.341,11.792,.247,.469,wood)
}
export function pondModels(make){
 for(let i=0;i<3;i++)make('ci_bent'+i,b=>frame(b,i))
 make('ci_loadstone',plinth)
 make('ci_rackPond',bank)
 make('ci_joist',lintel)
}
export function clayPond(o){
 const f=passages(o,2),base=f.station(260),yaw=-base.heading,level=22.781
 const q={...base,y:level}
 o.at('ci_rackPond',q,yaw)
 // 留出塘中的架群和左右坯房。
 for(let i of [-1,0,1])for(let j of [-1,0,1])o.free(beside(q,yaw,27*i,0,27*j),17.2,true)
 for(let s of pair){
  for(let j=0;j<5;j++){
   const turn=yaw-s*Math.PI*.5,d=15.76*j-31.52
   const p=beside(q,yaw,42.784*s,1.533,d)
   o.at('ci_shop'+((j+2+(s>0?1:0))%4),p,turn,.955)
   if(j%2===0)o.lightAt(p,turn,4.02,3.28,4.564)
  }
 }
 const end=f.station(286)
 o.at('ci_joist',end,-end.heading,1,1,1,end.bank)
 support(o,end,2,level+1.76)
 for(let i of [-1,1])for(let j=0;j<4;j++){
  let v=beside(q,yaw,30.39*i,.1,-21.781+10*j)
  o.at('ci_dryRack0',{...v,y:level+2.918},yaw+i*Math.PI*.5,.548)
 }
 return p=>{
  let dx=p.x-q.x,dz=p.z-q.z
  return abs(dx*cos(yaw)-dz*sin(yaw))<46.57&&abs(dz*cos(yaw)+dx*sin(yaw))<44.16?level+.383:null
 }
}
export function support(o,p,n,bed){
 const a=n===2?-p.heading:p.theta,w=n===0?13.474:n===1?5.384:10.268
 let upper=p.y-(n===2?1.72:.394)
 const [base]=o.sampleLot(p,a,w,n?4.76:3.52)
 let foot=bed??base
 if(upper<=foot+.337)return
 const h=upper-foot
 const step=max(1,Math.round((h-(n===1?3.91:0))/6))
 let wall=n===1&&h>6?min(7,h*.27):-.416
 if(wall>0){const k=(wall+.916)/2.545;o.at('ci_loadstone',{...p,y:foot+wall-1.545*k},a,1,k,1)}
 const scale=(h-wall)/(step*6)
 for(let u=0;u<step;u++){
  const start={...p,y:upper-6*u*scale}
  o.at('ci_bent'+n,start,a,1,scale,1)
 }
}
