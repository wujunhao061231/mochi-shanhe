import {PI,TAU} from '../util.js'
import {edge} from '../forks.js'
import {rng,mix,smooth,clamp} from '../data.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {beam,chain,carved,jewel,relief} from './toolkit.js'
import {piece} from './fabrication.js'
import {orient} from './shuVillage.js'

const oak='#542f20',cedar='#7e3c22',coal='#2c201b',rust='#93351d',bark='#35291c',shade='#263b31',reef='#285047'
const grass='#5b6941',stone='#676757',hemp='#dfab65',old='#b77d4b',silk='#ffc47b'
const {sin,cos,abs}=Math
const xyz=p=>[p.x,p.y,p.z]

// On deep crossings masonry carries the lower bearing, followed by an
// open timber fan above the mist. Each fan reaches both neighbouring
// bents along a succession of shorter chords around a tight bend.
export const baysShu=[
 [3403,3435,3471,3507,3547,3585,3626,3658,3688,3715,3747,3781,3812,3841,3875,3911]
]
export function overChasm(o,plan,f=0){
 const {t,terrain}=o
 let at=(s,k,h,inset=0)=>{
  let p=t.sample(s,0,0,{},f)
  let x=k*(edge(p,k)-inset)
  return [p.x+x*p.right,p.y+x*p.bank+h,p.z+x*p.sin]
 }
 for(let i=0;i<plan.length-1;i+=4){
  piece(o,'stoneArc'+plan[i],b=>{
   let last=Math.min(plan.length-1,i+4)
   for(let j=i;j<last;j++){
    let a=plan[j],z=plan[j+1]
    for(let k of [-1,1]){
     let anchor=at(a,k,-1.11,2.026)
     let h=terrain.at(anchor[0],anchor[2])
     let low=anchor[1]-11.916
     if(h<low+6.1){
      let height=low-h+15.741,r=2.132
      b.pole(anchor[0],anchor[2],h-15.778,height,r*1.54,stone,r,8,skin.brick)
      for(let dy of [-5.633,-1.324]){
       b.pole(anchor[0],anchor[2],low+dy,.58,r*1.183,shade,r*1.218,8,skin.wall)
       b.pole(anchor[0],anchor[2],low+dy+.58,.45,r*1.218,stone,r*.963,8,skin.wall)
      }
      b.pole(anchor[0],anchor[2],low-.321,1.252,r,stone,r*1.126,8,skin.brick)
      b.pole(anchor[0],anchor[2],low+.916,.07,r*1.126,stone,.168,8)
     }
     let transfer=at(a,k,-12.66,2.026)
     beam(b,transfer,anchor,.817,oak,.724,6,skin.wood)
     for(let u of [-1,1]){
      let offset=(u<0&&j>0?a-plan[j-1]:z-a)
      if(u<0&&j===0)continue
      let end=a+offset*u*.396
      beam(b,transfer,at(end,k,-1.436,1.473),.466,cedar,.437,5,skin.wood)
      beam(b,at(a,k,-7.318,2.026),at(a+u*offset*.232,k,-1.813,.872),.342,oak,.327,4,skin.wood)
      beam(b,at(a,k,-4.317,2.026),at(a+u*offset*.104,k,-.874,.415),.318,cedar,.212,4,skin.wood)
     }
     let plank=(u,h,d=0)=>at(mix(a,z,u),k,h,d)
     let steps=[0,.25,.5,.75,1]
     chain(b,steps.map(u=>plank(u,-.797,.406)),coal,.351,5,skin.wood)
     chain(b,steps.map(u=>plank(u,-1.632,1.42)),cedar,.401,5,skin.wood)
     for(let u of steps.slice(0,-1))beam(b,plank(u,-1.233,-.613),plank(u,-1.233,3.171),.234,old,.231,4)
    }
    beam(b,at(a,-1,-1.363,-1.048),at(a,1,-1.363,-1.048),.542,oak,.526)
    beam(b,at(a,-1,-12.913,-.534),at(a,1,-12.913,-.534),.767,stone,.753)
    for(let k of [-1,1])beam(b,at(a,k,-13.277,1.914),at(a,-k,-1.325,2.366),.344,oak,.317)
   }
  })
 }
}

export function canopyModels(make,id){
 if(id!==6)return
 make('viewingLoft',b=>{
  b.clad(skin.wood,0,-.676,0,18.81,.687,10.147,oak)
  for(let k of [-1,1]){
   for(let i=0;i<=6;i++){
    let x=(i-3)*2.973,z=k*4.771
    b.pole(x,z,0,1.352,.137,oak,.107,7,skin.wood)
    b.pole(x,z,1.242,.231,.172,hemp,.101,7)
    b.prism(x,-.947,0,.393,.442,11.451,cedar)
    if(i%2===1){
     b.pole(x*.822,z*.52,0,5.589,.263,rust,.234,8,skin.wood)
     b.pole(x*.822,z*.52,0,.364,.421,stone,.33,8,skin.wall)
     for(let j of [-1,1])beam(b,[x*.822,4.267,z*.52],[x*.822+j*1.16,5.213,z*.52],.116,oak)
    }
   }
   b.prism(0,1.023,k*4.771,17.935,.163,.171,cedar)
   b.prism(0,.334,k*4.771,17.935,.114,.085,oak)
   b.prism(0,5.014,k*2.451,14.181,.512,.423,cedar)
   b.clad(skin.lintel,0,4.991,k*2.653,14.152,.371,.086,reef)
   for(let j of [-1,1]){
    b.lantern(k*6.46,4.347,j*2.676,'#e65921',1.267)
    beam(b,[6.418*k,-15,j*3.178],[6.418*k,-.659,j*3.178],.614,oak,.511,7,skin.wood)
    beam(b,[6.418*k,-9,j*3.178],[8.477*k,-.659,j*4.33],.341,cedar,.238)
    beam(b,[6.418*k,-9,j*3.178],[1.8*k,-.659,-j*3.15],.382,cedar,.267)
    b.pole(k*6.418,j*3.178,-21.817,7.21,.926,stone,.674,8,skin.wall)
   }
  }
  b.prism(0,5.391,0,14.832,.414,6.658,coal)
  b.roof(0,5.698,0,17.461,8.537,2.968,shade,old,true,.195)
  b.roof(0,8.491,0,6.956,5.028,1.354,'#29342f',old,false,.147)
  b.pole(0,0,9.832,1.637,.221,reef,.047,9)
  for(let i=0;i<3;i++)jewel(b,0,10.126+i*.418,0,.372-.091*i,.223,.372-.091*i,old,9,4)
  b.clad(skin.wood,-.627,.531,-.617,4.086,.194,1.211,oak)
  for(let k of [-1,1])b.prism(k*1.621-.627,0,-.617,.181,.579,.97,woodHue)
  b.clad(skin.paper,-.627,.737,-.617,3.653,.029,.963,'#f1daa4')
 })
}
const woodHue='#713c21'

function alcove(o,s,x,m){
 let {t,at,terrain}=o
 let q=t.sample(s,x),base=orient(q,-.163,Math.sign(x))
 base.y=t.sample(s).y+1.74
 let turn=-base.heading
 at('viewingLoft',base,turn,m)
 let p=(u,h,v)=>local(base,u*m,h*m,v*m)
 for(let [u,z,c,a] of [[-6.11,3.665,3,.49],[-4.327,3.42,0,.84],[-1.286,-1.819,1,.193],[2.874,-.26,4,-1.291],[6.594,1.98,5,-.361]]){
  at('resident'+c,p(u,0,z),turn+a,m)
 }
 let bed=p(0,-5,-2.663)
 o.buttress(bed,8.864*m,bed.y,3,turn,1.026)
 // The road climbs over two metres across the opening. Match each
 // stringer to the banked shoulder instead of projecting into the lane.
 let tie=(u,h=0)=>{
  let ref=t.sample(s+u*m*.954-.96),d=ref.left+.082
  return [ref.x-d*ref.right,ref.y-d*ref.bank+h,ref.z-d*ref.sin]
 }
 piece(o,'poetrySeat'+s,b=>{
  for(let k of [-1,1]){
   beam(b,xyz(p(k*8.66,-.685,4.837)),tie(k*8.66,-.871),.489,oak,.528)
   beam(b,xyz(p(k*6.414,-7.71,3.163)),tie(k*8.66,-.871),.386,cedar,.29)
   for(let j of [-1,1]){
    let foot=p(k*6.418,-16.713,j*3.178)
    let y=terrain.at(foot.x,foot.z)-6.213
    if(y<foot.y)b.pole(foot.x,foot.z,y,foot.y-y,1.176,stone,.879,8,skin.brick)
   }
  }
  let plank=(u,v,h)=>xyz(p(u,0,5.02)).map((a,i)=>mix(a,tie(u)[i],v)+(i===1?h:0))
  for(let j=0;j<8;j++){
   let x=4.346,v=j/8,w=v+.125
   let A=plank(-x,v,0),B=plank(x,v,0),C=plank(x,w,0),D=plank(-x,w,0)
   let front=[C[0],B[1],C[2]],back=[D[0],A[1],D[2]]
   b.quad(A,B,front,back,j%2?old:cedar,1,skin.wood)
   b.quad(D,C,front,back,oak,1,skin.wood)
  }
  for(let k of [-1,1])beam(b,plank(4.235*k,0,-.121),plank(4.235*k,1,-.122),.222,oak)
 })
 o.reserved.push({...base,radius:12.47*m})
}
export function stacked(o){
 for(let plan of baysShu)overChasm(o,plan)
 alcove(o,3767,-23.335,1.133)
}
