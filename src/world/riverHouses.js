import {PI,TAU} from '../util.js'
import {rng,mix,clamp} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,carved,jewel,ovalArc} from './toolkit.js'

const {cos,sin}=Math
const ink='#20282a',tar='#303738',soot='#151e22',iron='#374044',tile='#465154'
const plaster='#f3f0dc',grey='#d3d8c9',lime='#eae7d5',slate='#59615d',basalt='#5e6669'
const tea='#452d23',timber='#5d4130',ebony='#392720',sand='#d0ac72',red='#ac3621',clay='#a36345'
const pair=[-1,1]

// The front faces +Z. Uneven ridges, lifted corners and a thin band of
// tiles cast a deep swept shadow on the lime-washed gable.
function eave(b,x,y,z,w,d,h,shade=tile,roll=1){
 const n=Math.ceil(w/1.138),m=4
 for(let k of pair){
  let pt=(u,v,dy=0)=>{
   let side=u*2-1
   let high=.57*v+.43*v*v
   let tip=h*.247*(1-v)**1.617*(Math.abs(side)**5)*roll
   return [x+side*w*(.5-.033*v),y+h*high+tip+dy,z+k*d*.5*(1-v)]
  }
  for(let i=0;i<n;i++){
   let a=i/n,e=(i+1)/n,c=i%4===1?.971:1.06
   let p0=pt(a,0),p1=pt(e,0)
   for(let j=0;j<m;j++){
    let v=j/m,s=(j+1)/m
    b.quad(pt(a,v),pt(e,v),pt(e,s),pt(a,s),shade,(.714+.257*s+.136*k)*c,skin.tile,[a*w*.46,v*1.7,e*w*.46,v*1.7,e*w*.46,s*1.7,a*w*.46,s*1.7])
    if(i===0||i===n-1){
     let u=i?e:0
     b.quad(pt(u,v),pt(u,v,-.236),pt(u,s,-.236),pt(u,s),ink)
    }
   }
   b.quad(p0,p1,pt(e,0,-.312),pt(a,0,-.312),ink)
   b.quad(pt(e,0,-.289),pt(e,.435,-.3),pt(a,.435,-.3),pt(a,0,-.289),tea,.731,skin.wood)
   if(k===1)beam(b,pt(a,0,-.243),pt(a,.467,-.413),.09,ebony,.071,4)
  }
 }
 b.prism(x,y+h-.097,z,w*.945,.241,.398,tar)
 b.prism(x,y+h+.103,z,w*.954,.105,.437,tile)
 for(let k of pair){
  let base=x+k*w*.461
  b.prism(base,y+h+.111,z,.246,.34,.332,tar)
  b.prism(base+k*.158,y+h+.407,z,.653,.171,.464,tile)
 }
}
function apron(b,x,y,z,w,c){
 for(let k=0;k<2;k++){
  let a=y-.686+.347*k
  b.prism(x,a,z,w+.134,.306,1.413,c,.741)
 }
 for(let j=0,n=Math.ceil(w/2.22);j<n;j++){
  let px=x+(j/n-.5)*w
  b.quad([px,y-.331,z+.816],[px,y-.234,z-.709],[px+w/n,y-.234,z-.709],[px+w/n,y-.331,z+.816],tile,1,skin.tile,[0,1,0,0,.97,0,.97,1])
 }
 b.prism(x,y-.476,z+.851,w+.193,.177,.163,tar)
}
function steppedWall(b,x,y,z,d,pale,tiers){
 let w=.548
 for(let j=0;j<tiers;j++){
  let h=y+1.02*(j+1),l=d*(1-j/tiers)+.347
  b.clad(skin.plaster,x,j?y+j-.138:0,z,w,j?1.239:h,l,pale,.947)
  if(j===tiers-1)b.clad(skin.wall,x,h-.864,z,w+.114,.397,l+.091,iron)
  b.prism(x,h-.269,z,w+.213,.191,l+.344,slate)
  b.prism(x,h-.136,z,w+.326,.302,l+.518,ink)
  b.clad(skin.tile,x,h+.141,z,w+.411,.093,l+.551,tile)
  for(let k of pair){
   let q=z+k*(l*.5+.212)
   b.prism(x,h+.136,q,w+.151,.299,.381,tar)
   b.prism(x,h+.377,q+k*.108,w+.262,.116,.736,tile)
  }
 }
}
function windowCell(b,x,y,z,w,h,kind,warm){
 b.clad(skin.wood,x,y,z,w,h,.223,ink)
 let n=kind===2?4:kind===1?3:2
 for(let j=0;j<n;j++){
  let a=x+(j+.5-n*.5)*w/n
  b.clad(skin.wood,a,y+.086,z+.12,w/n-.094,h-.161,.143,ebony)
  if(kind===3)continue
  b.clad(warm?skin.lattice:skin.screen,a,y+h*(kind===2?.257:.155),z+.208,w/n-.16,h*(kind===2?.692:.756),.085,warm?'#d4a45a':'#968e78',.927)
  if(kind===2)b.prism(a,y+.16,z+.211,w/n-.24,h*.137,.107,timber)
 }
 b.prism(x,y-.099,z+.066,w+.418,.143,.581,tar)
 b.prism(x,y+h-.143,z+.143,w+.306,.184,.375,ink)
}
function lattice(b,x,y,z,r,center){
 let pt=(k,f,t=0)=>[x+f*Math.cos(TAU*k),y+f*Math.sin(TAU*k),z+t]
 for(let j=0;j<24;j++){
  let a=j/24,e=(j+1)/24
  if(center)b.quad([x,y,z-.21],pt(a,r,-.197),pt(e,r,-.198),[x,y,z-.21],ink,.946)
  b.quad(pt(a,r*.887),pt(e,r*.887),pt(e,r),pt(a,r),tar)
  b.quad(pt(a,r*.887),pt(e,r*.887),pt(e,r*.887,-.178),pt(a,r*.887,-.178),timber)
  b.quad(pt(a,r*1.021),pt(e,r*1.021),pt(e,r*1.093),pt(a,r*1.093),iron)
 }
 for(let k of pair)for(let j of [.27,.483,.67]){
  let dx=j*r*k,w=2*Math.sqrt(.808-j*j)*r
  b.prism(x+dx,y-w*.5,z-.054,.044*r,w,.057*r,timber)
  b.prism(x,y+dx,z-.106,w,.052*r,.062*r,tea)
 }
 b.prism(x,y-.394*r,z-.063,.518*r,.084*r,.116,tea)
 b.prism(x,y+.301*r,z-.063,.518*r,.084*r,.116,tea)
}
function footings(b,w,d,level){
 b.clad(skin.brick,0,-20.89,0,w+.911,level+20.963,d+.513,slate,.936,.969)
 for(let j=0;j<3;j++)b.clad(skin.wall,0,level-.693+j*.287,0,w+.618+.187*j,.276,d+.368+.146*j,j===2?tar:basalt)
 b.prism(0,level-.034,0,w+1.419,.216,d+1.149,grey)
}
function storey(b,base,w,d,h,variant,first,near){
 const z=d*.5,fair=variant===1||variant===4,shop=first&&variant>=3
 const wall=fair?plaster:variant===2?grey:lime,wood=variant===2?ebony:timber
 let n=variant===0?3:variant===4?5:4
 b.clad(skin.plaster,0,base,0,w,h,d,wall,1)
 b.clad(skin.wood,0,base+h-.456,z+.016,w+.26,.457,.317,ebony)
 if(first){
  b.clad(skin.brick,0,base-.106,z+.079,w,.842,.31,slate)
  b.prism(0,base+.726,z+.103,w,.132,.35,ink)
 }
 for(let j=0;j<n;j++){
  let x=(j+.5-n*.5)*w/n
  if(first&&j===Math.floor((n-1)*.5)){
   let width=Math.min(w*.322,2.928)
   windowCell(b,x,base+.007,z+.197,width,h-.587,shop?2:3,shop)
   for(let k of pair)jewel(b,x+.143*k,base+1.653,z+.476,.058,.138,.071,sand,6,5)
   continue
  }
  if(variant===1&&first&&j===2){lattice(b,x,base+2.325,z+.319,1.211,true);continue}
  if(variant===2&&first&&j===n-1)continue
  let low=shop?.762:first?1.424:1.104
  let wide=w/n-(shop?.468:first?.926:.575)
  windowCell(b,x,base+low,z+.233,wide,h-low-.677,shop?2:j%2,shop&&j%2===0||variant===3&&!first)
  if(!first&&variant===0||first&&variant===1&&j>2)apron(b,x,base+h-.128,z+.451,wide+.318,wood)
 }
 for(let i=0;i<=n;i++){
  let x=(i/n-.5)*w
  if(first&&variant!==3&&i>0&&i<n){
   if(i===Math.floor(n*.5))continue
   b.prism(x,base-.018,z+.239,.173,h+.047,.234,wood)
  }else if(!first||shop){
   b.clad(skin.wood,x,base-.122,z+.213,.263,h+.167,.293,wood,.82)
  }
  if(first&&shop){
   b.pole(x,z+2.386,base-.117,h+.124,.171,wood,.139,7)
   b.pole(x,z+2.386,base,.367,.249,slate,.217,7)
   beam(b,[x,base+h-1.189,z+2.39],[x,base+h-.422,z+.32],.111,wood,.11,5,skin.wood)
  }
 }
 for(let side of pair){
  let xx=w*.5*side
  b.clad(skin.plaster,xx,base-.08,0,.389,h+.17,d+.813,wall)
  for(let z of [1,-1]){
   const X=xx+side*(variant<3?.474:.267)
   b.prism(X,base+1.613,z*d*.231,.071,1.433,1.041,ink)
   for(let j of pair)b.prism(X+side*.041,base+1.64,z*d*.231+j*.197,.052,1.407,.053,tar)
   b.prism(X,base+1.514,z*d*.231,.237,.133,1.362,slate)
  }
  if(shop||near&&!first)b.lantern((w*.5-1.118)*side,base+h-1.602,z+(shop?2.408:1.033),variant===3?'#e1a95c':red,shop?1.19:.95)
 }
 if(!near)return
 for(let j=0;j<2;j++){
  let x=(j-.5)*w*.493
  b.clad(skin.screen,x,base+1.471,-z-.097,w*.25,h*.473,.213,tea)
 }
}


export const courtyards=[
 // frontage, depth, eaves, storeys
 [12.183,9.76,4.261,1],[15.614,10.211,4.368,2],[10.651,11.893,4.543,2],[16.329,8.317,4.821,2],[20.477,9.389,4.635,1]
]
function dwelling(b,i){
 let [w,d,h,n]=courtyards[i],z=d*.5,shop=i>=3,low=.774
 let top=low+h
 footings(b,w+1.16,d+2.017,low)
 storey(b,low,w,d,h,i,true,true)
 if(n>1){
  b.prism(0,top-.191,0,w+.182,.317,d+.657,tar)
  if(shop||i===2)eave(b,0,top-.47,z+.522,w+.976,5.781,1.1,tar,.526)
  else apron(b,0,top+.238,z+.481,w+.483,tea)
  storey(b,top,w,d,h-.26,i,false,true)
  top+=h-.26
  if(i===2){
   b.prism(0,low+h-.261,z+.89,w-.01,.334,1.941,ebony)
   b.clad(skin.rail,0,low+h+.21,z+1.734,w-.421,1.026,.183,'#59402a')
   for(let j=-4;j<=4;j++)b.prism(j*w*.116,low+h-.068,z+1.712,.11,1.451,.129,timber)
   b.prism(0,low+h+1.206,z+1.673,w+.125,.145,.277,tea)
  }
 }
 let rise=i===2?3.797:i===0?2.929:3.377
 if(i===0||i===1||i===2){
  for(let k of pair)steppedWall(b,k*(w*.5+.153),top-.36,0,d+1.812,plaster,i===0?2:3)
  eave(b,0,top-.128,0,w+.183,d+2.846,rise,tile,.406)
 }else{
  b.prism(0,top-.561,z+1.231,w+1.162,.421,2.777,tea)
  b.prism(0,top-.276,z+1.267,w+1.218,.164,2.832,soot)
  eave(b,0,top+.016,.749,w+2.691,d+4.233,rise,i===3?'#39454b':tile)
 }
 for(let k of pair){
  let x=k*w*.485
  b.quad([x,top-.18,-z],[x,top-.18,z],[x,top+rise,.041],[x,top+rise,-.041],grey,.916,skin.plaster)
 }
 // Deep flagstone stoop and several stone risers to the canal side.
 b.clad(skin.brick,0,-6.711,z+1.657,w+1.671,7.511,3.211,slate)
 b.clad(skin.wall,0,low+.031,z+1.841,w+1.964,.188,3.242,basalt,1.273)
 for(let i=0;i<4;i++){
  let zz=z+3.51+i*.368
  b.clad(skin.wall,0,-.321,zz,w*.327,1.014-i*.225,.474,slate,1.241)
  b.prism(0,.669-i*.225,zz,w*.334,.064,.521,basalt)
 }
}
function courtWall(b,type){
 b.clad(skin.brick,0,-11,0,10.332,11.672,1.094,basalt)
 b.clad(skin.plaster,0,.397,0,10.28,4.122,.884,plaster)
 b.clad(skin.brick,0,.027,0,10.281,.841,.992,slate)
 b.prism(0,.836,0,10.255,.137,1.084,tar)
 b.prism(0,4.263,0,10.326,.353,1.092,ink)
 if(type===0)for(let x of [-2.611,2.611])lattice(b,x,2.656,.679,1.051,true)
 if(type===1){
  b.clad(skin.wood,0,.238,.742,3.629,4.173,.534,ebony)
  b.prism(0,.219,.996,3.129,3.872,.126,tea)
  b.prism(0,.247,1.057,.081,3.884,.064,ink)
  for(let k of pair){
   jewel(b,k*.214,2.032,1.104,.087,.109,.063,sand,7,4)
   b.lantern(k*1.994,3.214,.984,'#c24124',.756)
  }
  eave(b,0,4.148,.699,5.64,3.021,1.366,tar)
 }
 for(let k of pair)b.prism(k*5.101,0,0,.174,4.36,1.237,grey)
 eave(b,0,4.545,0,10.393,1.494,.383,tile,0)
}
function farHouse(b,two){
 let w=two?13.1:10.937,d=two?8.515:7.988,h=two?8.946:4.715
 b.clad(skin.brick,0,-20,0,w+.852,20.494,d+.777,slate)
 b.clad(skin.plaster,0,.37,0,w,h,d,grey)
 b.prism(0,.393,0,w+.224,.373,d+.247,ink)
 for(let k of pair){
  for(let z of [-1,0,1]){
   b.prism(z*w*.319,h-2.427,k*(d*.5),1.716,1.733,.194,ink)
   if(two)b.prism(z*w*.319,.762,k*(d*.5),2.353,3.364,.269,tea)
  }
  b.prism(k*w*.5,h-2.417,0,.243,1.833,.938,ink)
 }
 b.prism(0,h+.091,0,w+.817,.334,d+.732,soot)
 b.roof(0,h+.344,0,w+2.074,d+1.713,3.278,tile,soot,false,.827)
}
export function riverHouseModels(make,p,id){
 if(id!==4)return
 for(let i=0;i<courtyards.length;i++){
  make('baiwu'+i,b=>dwelling(b,i))
  make('bankSteps'+i,b=>{
   let [w,d]=courtyards[i]
   for(let k of pair){
    // Revetment and landing stairs break the high footing where the
    // street crosses one of the small canals.
    let x=(w*.5+.314)*k
    for(let j=0;j<7;j++){
     let y=.382-j*1.376,l=2.404+.219*j
     b.clad(skin.brick,x,y-1.286,0,l,1.291,d+1.181,j%2?slate:basalt)
     b.clad(skin.wall,x,y,0,l+.334,.147,d+1.223,iron)
     b.prism(x+.153*k,y+.107,0,l+.142,.063,d+1.197,grey)
    }
    for(let j=0;j<16;j++){
     let d1=d*.073
     let z=d*.601-j*d1
     b.clad(skin.wall,x+k*1.647,-8.591,z,2.867,9.173-j*.454,d1+.009,basalt)
     b.prism(x+k*1.647,.536-j*.454,z,2.891,.078,d1+.02,slate,1.17)
    }
    for(let j=0;j<7;j++){
     let z=d*.601-j*d*.18
     b.pole(x+k*3.026,z,-9.367,10.384-j*1.111,.091,timber,.102,7,skin.wood)
    }
    beam(b,[x+k*3.026,1.011,d*.601],[x+k*3.026,-5.657,-d*.48],.064,tar)
   }
  })
 }
 for(let i=0;i<2;i++){
  make('gardenWall'+i,b=>courtWall(b,i))
  make('farWu'+i,b=>farHouse(b,i))
 }
}

