import {TAU,PI} from '../util.js'
import {rng,mix,clamp,smooth} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain} from './toolkit.js'
import {inscription} from './inscribed.js'
const {cos,sin,min,max,hypot,abs,floor}=Math

import {leaves,spear} from './saplings.js'
export function ridgeModels(make,id){
 if(id!==7)return
 const shades=[
  ['#291824','#3f232f','#62313b','#952a3d','#d52f4d','#f6887e'],
  ['#22242c','#512e32','#723846','#af3d52','#f96665','#ffd9b1'],
  ['#202627','#173030','#263833','#2c4e3d','#43674d','#829568']
 ]
 // A woody crown is retained at a distance. Five folded lobes share
 // one throat for each close blossom. No view-facing cards.
 for(let z=0;z<3;z++)make('tree_bank'+z,b=>{
  const R=rng(7782+34*z),pig=shades[z]
  const foliage=['#282626','#212e28','#2a4535','#4f6544','#738352']
  const petals=z===0?['#712339','#9e1e31','#cd3c47','#de5a5d','#f39c89']:['#7d2539','#af3447','#dd4c5b','#f88279','#ffd1a5']
  function bud(x,y,t,h,w,a,col){
   const at=(dx,dy,dz)=>[x+cos(a)*dx-sin(a)*dz,y+dy,t+sin(a)*dx+cos(a)*dz]
   const throat=at(0,0,0),heart=at(w*.217,.103*h,0)
   for(let m=0;m<5;m++){
    const v=TAU*m/5
    const side=(p,r,dy)=>at(w*(.414+r*cos(v+p)*.673),h*(dy-cos(v+p)*r*.467),w*r*sin(v+p))
    const lip=side(0,.938+.24*R(),.653+.326*R())
    b.quad(throat,side(-.652,.891,.49),lip,side(.543,.854,.593),petals[min(4,col+(m===2?1:0))],.717+.421*R(),42)
   }
   b.quad(heart,at(w*.62,h*.849,-w*.094),at(w*.573,h*1.131,0),at(w*.418,h*.68,w*.154),'#edb564',1,42)
  }
  b.river=true
  b.shadeFans=[]
  for(let j=0;j<5;j++){
   const x=1.257*j-2.487,dz=2.021*R()-.924
   const r=.824+.651*R(),y=.235+r*.519+.716*R()
   const base=[x-.316,-1.453,dz-.321],mid=[x,y-.527,dz]
   beam(b,base,mid,.143,pig[0],.071,5,44)
   for(let i=0;i<4;i++){
    const a=i*2.399+3.71*j,d=(i<3?.754:.196)*r,scale=r*(1.046-.072*i)
    const p=[x+cos(a)*d,y-.594+i*.294*r,dz+sin(a)*d]
    beam(b,mid,p,.061,pig[0],.029,4,44)
    const bloom=z!==2&&i>0&&R()>.247
    leaves(b,R,p,scale,.667*r,a,bloom?petals:foliage,i===3?1:0,0)
    b.detail=true
    for(let n=0;n<(bloom?5:4);n++){
     const ang=a+n*2.315
     const u=(.498+.327*R())*scale
     const X=p[0]+cos(ang)*u,Y=p[1]+r*(.143+R()*.228),Z=p[2]+sin(ang)*u
     spear(b,X,Y,Z,ang+.35,.39*r,.117+r*.221,.207,foliage[1+(n%4)],1.051)
     if(bloom){
      let size=(.112+.178*R())*r
      bud(X,Y+.038,Z,size,size*1.13,ang,1+floor(R()*3))
     }
    }
    b.detail=false
   }
  }
 })
}
export function ridgeGarden(o){
 const {t,terrain,clear,model,at}=o
 for(let i=0;i<3;i++)model['tree_bank'+i].reach=141
 const R=rng(7146838)
 let list=[]
 function bed(s,k,off,kind,sz,lane=0){
  const p=t.sample(s,0,0,{},lane)
  const safe=kind<3?5.965:kind===3?13.146:10.167
  off=max(off,sz*safe+.677)+(kind===3&&s>2675&&s<2810&&k<0?2.74:0)
  if(k<0&&s>2850&&s<2876&&off<12.31)return
  const x=k*((k<0?p.left:p.rightEdge)+off)
  let q=t.sample(s,x,0,{},lane)
  const y=terrain.at(q.x,q.z)
  if(y<p.y-10.77||y>p.y+37.6||!clear.rim(q,(kind<3?2.29:4.31)*sz+.984))return
  q.y=y-.11
  let a=R()
  if(kind<3){
   // 云下涧在外侧与这道山埂并行，前排杜鹃的下枝也需给岔路让出净空。
   if(s>=3784&&s<=3827&&k>0)sz*=.792
   let sx=sz*(1.063+.392*R())
   at('tree_bank'+kind,q,-q.heading+(R()-.5)*.95+(R()<.5?PI:0),sz,sz,sx)
  }else{
   let j=kind===3?floor(R()*4):R()<.489?4:5
   if(list.some(b=>hypot(b.x-q.x,b.z-q.z)<(sz+b.d)*2.489))return
   list.push({...q,d:sz})
   const h=sz*(1.021+R()*.283)
   if(s<3751||s>3870||clear.rim(q,(j===1?13.871:8.871)*sz+.83))at('tree_wu'+j,q,-p.heading+(k>0?PI:0)+.784*(a-.5),sz,h,sz)
  }
 }
 function wall(lo,hi,k,w=1,blossom=.721){
  for(let s=lo;s<hi;s+=3.7+R()*6.21){
   const height=.593+.714*R()
   let colors=R()<blossom?floor(R()*2):2
   for(let j=0;j<4;j++){
    let off=4.348+j*3.999+R()*2.112
    bed(s+R()*3.76,k,off,R()<.753?colors:2,height*w*(.779+j*.154))
   }
   if(R()<.69)bed(s+R()*5,k,10.12+R()*22.644,R()>.722*blossom?3:4,w*(.719+.821*R()))
   if(R()<.41)bed(s+R()*5,k,6.437+R()*4,R()>.76?3:4,w*(.517+.596*R()))
  }
 }
 wall(2578,2658,-1,.823,.37)
 wall(2616,2822,1,.97,.797)
 wall(2685,3053,-1,1.028,.854)
 wall(2825,2901,1,.935,.588)
 wall(2917,2992,1,1.017,.771)
 wall(3066,3247,-1,1.193,.919)
 wall(3149,3264,1,.96,.76)
 wall(3269,3451,-1,.927,.478)
 wall(3787,4117,1,1.061,.509)
 wall(4479,4611,1,1.137,.383)
 wall(4535,4580,-1,.993,.473)
 wall(4795,5023,-1,1.179,.176)
 wall(4918,5064,1,1.121,.112)
 wall(5011,5256,-1,1.333,.183)
 wall(5082,5147,1,1.132,.131)
 wall(5502,5587,1,1.034,.269)
 wall(5510,5673,-1,.881,.251)
 wall(5594,5720,1,1.182,.411)
 wall(5685,5812,-1,1.079,.231)
 wall(5737,5833,1,1.133,.368)
 wall(5829,5899,-1,1.278,.447)
 wall(5833,6095,1,1.242,.221)
 wall(5909,6041,-1,1.053,.115)
 wall(6064,6152,1,.987,.357)
 wall(6069,6124,-1,.965,.438)
 // A hollow at the bend opens out to the sun. Keep the inside apex low.
 for(let [s,x,w,dy,k] of [[2657,-22,6,7,2],[2721,36,11,21,5],[2762,54,22,35,2],[2802,-49,19,52,1],[2874,66,29,33,1],[2930,-38,15,38,1],[2951,79,32,25,2],[3045,32,11,9,3],[3139,-56,26,51,0],[3152,67,26,46,2],[3194,-68,33,48,1],[3379,-56,22,52,4],[3427,-43,16,39,1]]){
  o.group(s,x,w,dy,k,0,3,1.159+R())
 }
 const p=t.sample(2872,-17.647)
 p.y=terrain.at(p.x,p.z)-.376
 inscription(o,p,'映山红',-1,4.71,8.817,'#efc896','花',.547,'#754e42')
}

