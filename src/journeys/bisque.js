// 石矿到瓷坯的间场。木框滤池、捣碎的瓷石、半干的白坯砖分置在不同侧。
// 近车处的每一块泥饼都有棱和转角，离桥太远时整排滤槽会随院子一起剔除。
import {PI,TAU} from '../util.js'
import {rng,mix} from '../data.js'
import {skin} from '../craft.js'
import {beam,jewel,chain} from '../world/toolkit.js'
import {scarps} from './kaolin.js'
import {courtyards} from './courtyards.js'
import {lampion,throwPot,pattern,blue,ink,body,gold} from './ceramic.js'
import {roof} from './firedBrick.js'
import {beside} from './yards.js'
const {sin,cos,max,min,floor,sqrt,hypot}=Math
const pair=[-1,1],lead='#2f3b53',grey='#74655e',granite='#5c5a5d',wheat='#c59858',red='#9c4927',tea='#797052',nut='#70432d',ebony='#3c2631',husk='#633825'
const clay=['#d9d9ce','#d1ccbf','#c8cfd2','#dcdbd3','#cbb8a1']
function settling(b,mode){
 const R=rng(36122+mode*19)
 b.clad(26,0,-2.778,0,19.63,2.516,8.451,granite)
 b.clad(skin.wall,0,-.392,0,19.793,.458,8.665,grey)
 for(let k of pair){
  b.clad(skin.wood,k*9.771,-.941,0,.428,.618,8.611,nut)
  for(let i=0;i<2;i++){
   const z=k*(4.043-i*.754)
   b.clad(skin.wood,0,.048,z,19.735,.138,.734,i?nut:grey)
  }
  b.prism(0,-.141,k*4.352,19.81,.13,.122,wheat)
  b.clad(skin.wood,0,-1.889,k*4.187,19.387,.192,.359,husk)
 }
 for(let j=-3;j<=3;j++){
  const x=3.071*j
  for(let k of pair){
   b.clad(skin.wood,x,-2.824,k*4.211,.339,3.842,.337,husk)
   b.prism(x,.971,k*4.207,.471,.142,.453,wheat)
   b.prism(x,.814,k*4.197,.412,.091,.386,ebony)
  }
 }
 const glaze=mode===0
 if(glaze){
  for(let j=-1;j<=1;j++){
   let x=j*6.136
   b.clad(skin.brick,x,.016,-.683,5.83,.937,4.702,'#6f625b')
   b.prism(x,.77,-.683,5.479,.344,4.446,j<0?'#5d87a8':j?'#ced1c1':'#9eb1a9',1,1,30)
   for(let k of pair){
    b.clad(skin.wood,x+2.766*k,.917,-.683,.29,.517,4.667,nut)
    b.clad(skin.wood,x,.917,-.683+2.232*k,5.672,.517,.271,nut)
    b.prism(x,1.421,-.683+2.232*k,5.714,.068,.291,wheat)
    b.clad(skin.wood,x+2.817*k,.172,-2.891,.286,3.827,.29,ebony)
   }
   // 竹筛的底盘向水面倾斜，一侧留出竹柄。
   for(let k of pair){
    let z=.36+1.49*k
    beam(b,[x-.96,1.172,z],[x-1.451,3.737,z-.731],.093,wheat,.067,6)
    beam(b,[x+1.06,1.411,z],[x+.541,3.737,z-.731],.093,wheat,.071,6)
   }
   for(let n=-4;n<=4;n++){
    let z=.36+n*.376
    beam(b,[x-.96,1.172,z],[x+1.06,1.411,z],.069,n===4||n===-4?nut:wheat,.066,6,skin.wood)
   }
   for(let k of pair)beam(b,[x+k,1.286+k*.12,-1.17],[x+k,1.286+k*.12,1.921],.086,nut,.089,6,skin.wood)
   b.clad(skin.wood,x,3.637,-.413,5.998,.248,.219,nut)
   for(let k of pair)beam(b,[x+k*2.822,3.724,-2.916],[x+k*2.777,3.66,1.879],.128,nut,.13,6,skin.wood)
  }
 }else{
  // 石料堆到背后，切下的泥方交错平垛，保留竹铲和小车的位置。
  for(let i=0;i<106;i++){
   const x=.261+R()*7.487,z=R()*5.61-2.427
   const r=.329+.664*R()**1.3,d=max(0,1-hypot(x-3.855,z-.47)/3.067),height=.134+(mode===2?.593+1.061*d:.391)*R()
   jewel(b,x,height*.741,z,r*1.234,.471+r*.543+height*.392,r,clay[floor(5*R())],6,3,skin.rock)
  }
  for(let n=0;n<3;n++){
   let xx=-7.4+2.821*n,m=3+floor(R()*4)
   b.clad(skin.wood,xx,.214,0,2.746,.352,4.734,nut)
   for(let y=0;y<m;y++)for(let z=0;z<3;z++)for(let j of pair){
    if(y===m-1&&R()>.717)continue
    b.clad(skin.plaster,xx+j*.625+.057*R(),.566+.366*y,1.427*(z-1),1.188,.359,1.345,clay[floor(5*R())],1,.971)
   }
  }
 }
 for(let k of pair){
  const x=k*9.213
  b.pole(x,2.617,-.378,6.318,.197,husk,.169,8,skin.wood)
  b.pole(x,2.617,4.767,.149,.227,wheat,.215,8)
  b.pole(x,-3.126,-.191,6.461,.237,nut,.201,8,skin.wood)
  b.clad(skin.wood,x,5.374,.142,.477,.363,8.613,red)
  b.pole(x,3.955,3.89,1.617,.064,nut,.057,6)
  lampion(b,x,3.731,3.955,1.436)
 }
 if(mode<2){
  for(let x of [-3.066,3.066])b.pole(x,2.617,.084,5.62,.177,nut,.151,7,skin.wood)
  b.clad(skin.wood,0,5.511,2.631,20.719,.336,.486,nut)
  b.clad(skin.wood,0,5.133,2.631,19.338,.389,.214,ebony)
  roof(b,0,5.917,-.237,21.691,9.973,2.04,.66,false)
 }else{
  let rope=Array.from({length:16},(_,i)=>[9.21*(2*i/15-1),5.433-sin(PI*i/15)*1.281,2.683])
  chain(b,rope,ebony,.073,5)
  for(let i=2;i<15;i+=3){
   let [x,y,z]=rope[i]
   lampion(b,x,y-.49,z,1.221)
  }
 }
}
export function greyModels(make){
 for(let i=0;i<3;i++)make('ci_biscuit'+i,b=>settling(b,i))
}
export function shelves(o,F){
 const {R,plant,group}=courtyards(o,798)
 const plaza=(s,k,off,lane,style,scale=1,rise=-.254)=>{
  const h=style>2,story=h?style-3:style
  const w=scale*(h?20:21.396),d=scale*(h?12.7:9.89)
  let p=o.pos(s,k,off,rise,lane)
  if(lane){
   p=F.verge((s-F.f.s)*F.f.scale,k,off,w,d,rise)
   if(!p)return
  }
  const a=p.theta
  if(o.occupied(p,a,w,d,.882)||!o.free(p,w*.417))return
  let [base,top]=o.sampleLot(p,a,w,d)
  if(top>p.y+1.863||top-base>19.58)return
  p.y=max(top-.162,p.y)
  F.reserve(p,w,d)
  o.pad(p,a,w*.895,d*.86,'ci_wall',scale*(h?.128:2.566))
  o.at(h?'ci_house'+story:'ci_biscuit'+story,p,a,scale)
  if(!h)for(let k of pair)o.lightAt(p,a,k*9.213*scale,3.731*scale,3.955*scale)
 }
 for(let [s,style,off,y,v] of [
  [7279,4,19.3,-2.98,1],[7309,2,8.89,-.61,1.11],
  [7351,0,9.14,-1.27,.944],[7398,3,17.9,-1.74,1.37],
  [7445,1,8.944,-.35,1.042],[7474,2,9.766,-.581,1.243],
  [7528,3,16.553,-4.53,1.551],[7561,0,10.278,-2.27,1.194],
  [7598,2,11.88,-3.36,.941],
  [7682,2,8.725,-1.61,.966],[7739,0,10.41,-1.621,1.18],
  [7811,3,8.36,-.942,.926],[7847,4,18.393,-1.611,1.136],
  [7907,1,7.561,-1.251,1],[7937,2,8.74,-1.313,1.12]
 ])plaza(s,-1,off,0,style,v,y)
 for(let [s,style,off,y,v] of [
  [7518,2,9.977,-1.213,.91],[7561,0,12.85,-2.17,1.231],
  [7601,4,20.324,-7.613,1.314],
  [7682,2,12.279,-2.641,1.18],[7716,1,9.48,-.443,.997],[7756,0,9.286,-1.677,.936]
 ])plaza(s,1,off,0,style,v,y)
 for(let [s,k,off,style,scale,y] of [
  [7426,1,10.527,2,.828,-1.071],[7529,-1,8.373,0,.904,-.813],
  [7564,1,8.847,1,1.167,-.672],[7602,1,11.291,4,1.173,-2.713],
  [7658,1,9.731,2,1.061,-1.815],[7706,-1,7.819,0,.982,-.861],
  [7751,-1,9.251,2,1.177,-1.767],[7800,1,7.362,0,.917,-.854]
 ])plaza(s,k,off,5,style,scale,y)
 // 高低差两边分开种树，前后错开的林梢在转弯时能读出车速。
 scarps(o)
 const plants=[0,6,4,3,0,6,5]
 for(let [a,b,k,lane,off] of [[7153,7990,-1,0,13],[7348,7837,1,5,18],[7287,7358,1,0,12],[7479,7769,-1,5,14],[7890,8040,1,0,16]]){
  for(let j=0;j<3;j++)for(let s=a;s<=b;s+=9.631+R()*21.43){
   const x=off+23*j+R()*(j?39.781:15.619),p=o.pos(s,k,x,0,lane)
   const h=8.617+R()*14.117+j*1.611
   const kind=j||R()>.521?plants[floor(R()*plants.length)]:R()<.213?'plum':R()<.55?'juniper':'cloudPine'
   if(!group(s,k,x,kind,h,lane))continue
   for(let n=0;n<1;n++)group(s+R()*17.78-8.27,k,x+R()*11.17,plants[floor(R()*plants.length)],h*(.37+.44*R()),lane)
  }
 }
}
