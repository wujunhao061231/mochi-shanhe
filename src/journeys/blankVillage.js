// 木廊两翼的坯房。远看灰白马头墙，近处看到半开的木窗和晒架。
// 这里的地面低于天廊二十余米，屋檐必须从真实地面起算。
import {rng} from '../data.js'
import {skin} from '../craft.js'
import {beside} from './yards.js'
import {courtyards} from './courtyards.js'
import {roof} from './firedBrick.js'
import {beam} from '../world/toolkit.js'
import {body,blue,ash,ebony,throwPot,pattern,roofClay} from './ceramic.js'
const {abs,min,max,sin,cos,floor,hypot}=Math
const wall='#b6b3a9',old='#9d9186',husk='#503c3a',hue='#534c52',ridge='#2e445b',grey='#51677b',brick='#855440',slip='#cdc4a8',wood='#80513a',pair=[-1,1]
function building(b,tall){
 const h=tall?9.37:6.781
 b.clad(skin.wall,0,-.946,0,19.118,2.194,10.718,hue,1,.976)
 b.clad(skin.plaster,0,.969,0,18.569,h-.923,10.333,wall)
 for(let k of pair){
  const x=k*9.173
  b.clad(skin.plaster,x,.839,0,.543,h,10.764,tall?slip:wall)
  for(let j=-2;j<=2;j++){
   const height=h+3.045-abs(j)*1.083,z=j*2.176
   b.clad(skin.plaster,x,h-.8,z,.51,height-h+1.071,2.211,tall?slip:wall)
   b.prism(x,height+.154,z,.853,.266,2.498,ridge)
   b.prism(x,height+.441,z,.396,.139,2.439,grey)
  }
  for(let z of [-2.819,2.819]){
   b.clad(skin.wood,x+k*.341,h-2.824,z,.142,1.752,1.313,ebony)
   b.clad(skin.lattice,x+k*.421,h-2.674,z,.057,1.455,1.121,'#fdc172')
   b.prism(x+k*.493,h-1.039,z,.823,.193,1.783,ridge)
  }
  for(let j=-2;j<=2;j++){
   let x=j*3.39,z=k*5.223
   for(let y of tall?[1.437,h-3.956]:[h-4.172]){
    const width=tall?2.819:2.404
    b.clad(skin.wood,x,y,z,width,2.564,.28,ebony)
    b.clad(skin.screen,x,y+.267,z+k*.122,width-.346,2.148,.174,'#e3b268')
    b.prism(x,y-.137,z+k*.19,width+.31,.244,.647,wood)
    b.prism(x,y+.172,z+k*.273,.104,2.341,.07,ebony)
   }
  }
  b.clad(skin.wood,0,h-.473,5.211*k,18.253,.393,.384,ebony)
  if(tall)b.clad(skin.wood,0,4.423,5.279*k,18.532,.227,.537,wood)
 }
 roof(b,0,h-.43,0,19.437,12.481,3.299,.359,false)
 if(tall){
  b.clad(26,-6.85,9.479,-3.124,2.41,8.674,2.104,brick,1,.742)
  for(let y of [14.38,17.609,18.104])b.prism(-6.85,y,-3.124,2.288,.284,2.131,hue)
 }
}
function court(b){
 // 每个小院各有一方浅塘，青石岸和木晒架。岸旁一座通透的连廊。
 b.clad(skin.wall,0,-2.268,0,31.316,2.277,23.822,hue)
 b.clad(skin.wall,0,-.137,0,30.842,.278,23.427,old)
 b.quad([-12.6,.202,-9.11],[12.6,.202,-9.11],[12.6,.202,9.11],[-12.6,.202,9.11],'#627d7d',1,30)
 for(let k of pair){
  b.clad(skin.rock,0,.114,k*10.357,30.782,.413,2.787,'#ae987e')
  b.clad(skin.wall,k*13.827,.114,0,2.871,.413,18.367,'#a29584')
  b.clad(skin.wall,0,.48,k*9.328,25.271,.229,.626,grey)
  for(let i=-5;i<=5;i++)b.pole(i*2.357,k*7.124,.163,1.482,.146,wood,.138,8,skin.wood)
  beam(b,[-12.316,1.443,k*7.123],[12.316,1.443,k*7.123],.163,wood,.163,6)
 }
 for(let j=0;j<6;j++){
  let x=4.741*(j-2.5)
  b.clad(skin.wood,x,1.579,0,2.386,.273,15.182,'#9d6c4f')
  for(let i=-4;i<=4;i++){
   const z=i*1.611
   b.pole(x,z,1.859,.29,.376,body,.641,9)
   b.pole(x,z,2.134,.078,.638,'#ebeadc',.398,9)
   b.pole(x,z,2.17,.062,.414,ash,.001,9)
  }
 }
}
export function blankModels(make){
 make('ci_sunyard',court)
 for(let i of [0,1])make('ci_house'+i,b=>building(b,i))
}
export function village(o){
 const R=rng(156164),{plant,hedge}=courtyards(o,2247)
 const flank=(s,k,off,road=2)=>o.pos(s,k,off,0,road)
 function place(p,dim,kind,angle=0,scale=1){
  const [w,d]=dim.map(x=>scale*x),a=p.theta+angle
  p.y=o.depth(p)
  if(o.occupied(p,a,w,d)||p.y<.4||!o.free(p,hypot(w,d)*.526))return
  const [lo,hi]=o.sampleLot(p,a,w,d)
  if(hi-lo>6.821)return
  p.y=hi+.19
  o.free(p,hypot(w,d)*.524,true)
  o.pad(p,a,w,d,'ci_wall',.113)
  o.at(kind,p,a,scale)
  return p
 }
 for(let k of pair){
  for(let m of [1318,1394,1622,1704,1787]){
   const a=(R()-.65)*.267
   let p=flank(m,k,23.286)
   place(p,[31.381,23.812],'ci_sunyard',a,.903)
   for(let j of pair){
    let v=beside(p,p.theta+a,j*10.331,0,-20.531)
    v.theta=p.theta
    place(v,[19.48,11.972],'ci_house'+Number(R()>.62),a,.953)
   }
  }
 }
 // 视线向着城南的几户人家，背后留出山谷的缺口。
 for(let [lane,start,end,k,w,gap] of [[2,1491,1770,1,67,29],[2,1340,1489,1,41,38],[2,1531,1811,-1,49,23],[0,1348,1766,1,19,31],[0,627,1074,1,47,68]]){
  for(let d=start;d<end;d+=gap*(.85+R()*.413)){
   const p=flank(d,k,w+R()*9.411,lane)
   place(p,[19.48,11.972],'ci_house'+Number(R()>.68),(R()-.53)*.503,R()*.461+.872)
  }
 }
 const colors=[0,2,6,4,0,6,0,4,8]
 for(let [lane,k,lo,hi,off,far] of [[0,1,353,851,4,61],[1,1,447,657,14,34],[0,1,926,1889,4,57],[0,-1,1272,1669,9,58],[2,1,1266,1855,9,73],[2,-1,1239,1850,8,59]]){
  for(let s=lo;s<hi;s+=4.33+5.879*R()){
   for(let j=0;j<3;j++){
    const near=j===0,w=near?off+R()*5.671:far*.43+far*R(),p=flank(s+7*R()-4,k,w,lane)
    p.y=o.depth(p)
    const k0=near?R()>.59?'juniper':R()>.43?'lotusWillow':'plum':colors[floor(R()*colors.length)]
    const scale=near?7.84+6.281*R():10.672+R()*14.364
    plant(p,k0,scale)
   }
  }
  if(lane===0)hedge(lo,hi,k)
 }
}
