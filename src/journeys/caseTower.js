// 落匣台 · 在俯冲途中穿过一对从窑底抬起的大匣。实体的垛、成摞的碗和着火的孔眼。
// 近侧露出烧结的坯壳；远处只留倾斜塔身和分层钵沿。
import {PI,TAU} from '../util.js'
import {mix,smooth,rng,mod} from '../data.js'
import {skin} from '../craft.js'
import {throwPot,bowl,body,ink,pattern,blue,gold,lamp,lampion,ebony} from './ceramic.js'
import {passages} from './passage.js'
import {articulate} from '../world/movingPart.js'
import {piece} from '../world/fabrication.js'
import {beside} from './yards.js'
import {courtyards} from './courtyards.js'
import {beam,jewel,chain} from '../world/toolkit.js'
import {roof} from './firedBrick.js'
import {mantle} from './saggar.js'
const {cos,sin,min,max,floor,round,abs,hypot}=Math,pair=[-1,1]
const dark='#3d2e30',red='#985535',warm='#fcbb67',edge='#c38a55',lilac='#927168',ash='#755044',ember=27
const clay=['#845444','#743e33','#ae6842','#805143','#b27c5a','#875247','#75412c']
function drum(b,v){
 const R=rng(9941+v*674),n=v===0?6:v===1?4:8,h=v===0?2.696:v===1?1.904:1.283,r=v===0?3.266:v===1?2.79:1.941
 const wide=v===0
 for(let j=0;j<n;j++){
  const hot=j===1||j===5||v===1&&j===2,last=j===n-1
  let c=clay[floor(R()*clay.length)]
  const a=[[.861,-.014,dark],[.917,.041,ash],[.936,.096,hot?warm:ash,hot?ember:0],[.935,.159,dark],[.97,.21,c,28],[.989,.901,red],[1,.964,edge],[.976,1,ash]]
  if(last)a.push([.869,1,red],[.872,.911,dark],[.864,.332,dark],[0,.318,dark])
  throwPot(b,0,j*h,0,r*(.99+.017*R()),h,a,wide?26:19)
  if(wide&&j%2===0){
   for(let k=0;k<12;k++){
    let a=TAU*(k+.187+j*.319)/12
    const P=(u,w,z)=>[sin(u)*r*z,(j+w)*h,cos(u)*r*z]
    b.quad(P(a-.091,.449,.993),P(a+.079,.446,.992),P(a+.071,.583,.999),P(a-.091,.576,1.003),dark,.709)
    b.quad(P(a-.062,.471,.999),P(a+.042,.467,.999),P(a+.037,.546,1.004),P(a-.061,.53,1.006),lamp,.902,ember)
    if(k%3===0){
     let [x,y,z]=P(a,.67,.993)
     jewel(b,x,y,z,.108,.111,.104,edge,6,3)
    }
   }
  }
 }
 let top=n*h
 throwPot(b,0,top-.683*h,0,r*.791,h*1.116,[[.426,0,blue],[.454,.09,body],[.441,.157,blue],[.465,.24,body,pattern],[.871,.726,body],[.932,.826,blue],[.951,.858,body],[.975,.909,blue],[.99,.941,gold],[.956,.977,body],[.895,.901,blue],[.857,.799,body],[.441,.309,body,pattern],[.201,.242,blue],[0,.241]],wide?30:21,wide?5:3)
 b.pole(0,0,-.443,.451,r*.994,ash,r*.932,18,28)
 b.pole(0,0,-.698,.296,r*1.018,dark,r*1.018,18)
}
function gantry(b){
 for(let k of pair){
  for(let a of pair){
   b.clad(skin.wood,k*2.44,0,a*1.527,.637,32.865,.731,ebony)
   b.clad(skin.wall,k*2.44,-.56,a*1.527,.94,2.281,1.047,ink)
   for(let h of [5.181,11.13,16.773,23.163,28.981,31.607])b.prism(k*2.44,h,a*1.527,.753,.268,.858,red)
   for(let h of [1.427,7.72,14.056,20.312,26.691]){
    beam(b,[k*2.44,h,a*1.527],[-k*2.44,h+5.781,a*1.527],.162,ash,.175,6,skin.wood)
    beam(b,[k*2.44,h,a*1.527],[k*2.44,h+5.781,-a*1.527],.117,red,.127,6,skin.wood)
   }
  }
  b.clad(skin.wood,k*2.44,31.561,0,1.01,.891,5.621,red)
  b.clad(skin.wood,0,31.016,k*1.75,6.829,.728,.79,red)
  for(let t=0;t<3;t++){
   let x=k*(1.779-.572*t),y=30.663-t*2.003
   b.pole(x,2.351,y-6.471,8.784,.0474,edge,.053,6)
   lampion(b,x,y-6.594,2.351,1.094+.51*t)
  }
 }
 for(let h of [5.58,11.77,17.975,24.32,29.93]){
  b.clad(skin.wood,0,h,0,6.072,.404,4.13,ash)
  b.prism(0,h+.381,0,5.841,.111,4.134,red)
  for(let j of [0,1,-1]){
   let x=j*1.515
   for(let i=0;i<3;i++)bowl(b,x,h+.536+i*.35,1.131,.698,.72,(j+2)%3,12)
  }
 }
 b.clad(skin.wood,0,32.611,0,6.806,.685,4.711,dark)
 roof(b,0,33.163,0,9.867,6.663,2.651,.814,true)
}
function vessel(b,style){
 // 火道下的托座和大匣钵开口，圆口与木栈有落差，低处从缝隙透出焰光。
 let rows=style?[[.98,-1,dark],[1,0,ash],[0,0,ash]]:[[.736,-.081,dark],[.858,0,red],[.871,.072,dark],[.828,.103,ash,28],[.972,.784,ash],[.991,.871,red],[1,.948,edge],[.99,1,gold],[.947,1,red],[.941,.938,lilac,28],[.909,.872,red],[.901,.786,dark],[.862,.5,red,31],[.762,.319,red,ember],[0,.307,red]]
 throwPot(b,0,0,0,1,1,rows,36,5)
 if(!style){
  // 负形的莲瓣。叠放口沿时，一瓣也不伸过栅栏。
  for(let i=0;i<19;i++){
   const a=TAU*i/19
   const P=(u,h,r)=>[sin(a+u)*r,h,cos(a+u)*r]
   b.quad(P(0,.651,.847),P(.087,.537,.82),P(0,.403,.794),P(-.087,.537,.82),gold,1.21,ember)
  }
 }
}
export function saggarModels(make){
 for(let i of [0,1,2])make('ci_cylinders'+i,b=>drum(b,i))
 make('ci_liftTower',gantry)
 make('ci_liftPond',b=>vessel(b,0))
 make('ci_plinth',b=>vessel(b,1))
}
function foundry(o,F,town){
 const {R,plant,hedge}=courtyards(o,7744)
 function column(p,r,top){
  const a=beside(p,0,0,0,0)
  const y=o.depth(p)
  a.y=top
  const h=max(1.641,top-y+3.27)
  o.at('ci_plinth',a,p.theta||0,r,h,r)
 }
 const slot=F.f.feature,d1=(slot.s-F.f.s)*F.f.scale,d2=d1+slot.space,through=(d1+d2)*.5
 const center=F.station(through)
 let h=slot.y2-22.46
 column(center,12.457,h)
 let m={x:center.x,y:h,z:center.z}
 o.at('ci_liftPond',m,0,14.996,15.693,14.996)
 o.lightAt(m,0,0,9.35,0,2);town.smoke(beside(m,0,0,6.221,0),1.184)
 const towers=[],base=slot.y1-15.715
 for(let dir of pair){
  let p=F.verge(through,dir,6.191,6.726,4.518)
  if(!p)continue
  p.y=base;F.reserve(p,7.083,4.991)
  column(p,4.494,base)
  o.at('ci_liftTower',p,p.theta,1)
  o.lightAt(p,p.theta,0,21.662,2.582)
  towers.push(p)
 }
 piece(o,'ci_kilnRope',b=>{
  if(towers.length===2){
   const [l,r]=towers,a=-center.heading
   for(let side of pair){
    const curve=(t,d)=>[mix(l.x,r.x,t)+side*cos(a+PI*.5)*1.717,base+30.313-sin(t*PI)*d,mix(l.z,r.z,t)-side*sin(a+PI*.5)*1.717]
    for(let d of [1.259,3.134]){
     const line=Array.from({length:31},(_,j)=>curve(j/30,d))
     chain(b,line,ebony,.088,6,skin.wood)
     for(let j=2;j<30;j+=2){
      const P=curve(j/30,d)
      if(d>2){
       if(side>0&&abs(j-15)<9)lampion(b,P[0],P[1]-.579,P[2],1.16+.34*cos(TAU*j/10))
       else if(side<0&&j%4===0){
        let S=curve(j/30,1.259)
        beam(b,P,S,.068,red,.071,5,skin.wood)
        jewel(b,P[0],P[1]-.25,P[2],.183,.35,.163,gold,6,4)
       }
      }
     }
    }
   }
  }
  for(let k of pair)for(let [start,finish] of [[26,d1-1.146],[d2+1.95,F.len-20.141]]){
   const n=round((finish-start)/4.53)
   const edge=(i,d,h)=>{let s=mix(start,finish,i/n),q=F.station(s),v=F.station(s,k*(q.width+d),h);return [v.x,v.y,v.z]}
   for(let i=0;i<n;i++){
    const c=start===26?ash:dark
    let w=k<0?.834:1.387
    b.quad(edge(i,.433,-.417),edge(i+1,.433,-.417),edge(i+1,w,-.417),edge(i,w,-.417),c,1.064,skin.wood)
    b.quad(edge(i,w,-.403),edge(i+1,w,-.403),edge(i+1,w,-1.695),edge(i,w,-1.695),dark,.856,26)
    b.quad(edge(i,w+.036,-.883),edge(i+1,w+.036,-.883),edge(i+1,w+.056,-.978),edge(i,w+.056,-.978),gold,.884)
   }
  }
 },o.model.ci_cylinders0.mat)
 for(let dir of pair){
  // 在内弯处缩小单个塔的直径，沿落台高度逐层下降。
  for(let [d,layer,v,off,y] of [
   [15,2,.677,3.15,-.52],[20.418,1,.872,4.381,-.931],[27.413,0,.822,4.663,-1.317],
   [35.75,2,.881,3.716,-.277],[41.832,2,.952,4.031,-.612],[52.617,0,1.04,5.263,-2.511],
   [61.362,1,1.12,5.716,-.494],[71.532,0,1.8,8.467,-7.128],[80.17,2,1.17,4.787,-1.61],[87.87,1,1.386,5.737,-2.644],
   [126.13,0,1.416,6.279,-4.731],[136.775,0,1.753,7.538,-2.443],[146.13,0,1.326,6.516,-2.91],
   [156.616,0,1.246,5.694,-3.672],[164.893,2,1.317,5.015,-1.012],[171.186,1,.946,4.496,-1.321],
   [180.163,1,1.112,4.85,-1.416],[188.412,2,1.234,4.92,-.763],[196.126,1,.92,4.787,-.414],
   [209.62,0,.847,4.791,-3.246],[220.313,2,1.105,4.814,-2.107],[231.884,0,1.043,4.797,-3.192],
   [247.624,1,.861,4.376,-2.121],[258.18,2,.866,3.778,-1.672]
  ]){
   let scale=v*(dir<0?1:.937),r=[3.266,2.79,1.941][layer]*scale
   let p=F.verge(d+dir*.56,dir,off,r*2.01,r*2.09,y)
   if(!p||!o.free(p,r+.19,true))continue
   column(p,r*1.042,p.y-.581*scale)
   o.at('ci_cylinders'+layer,p,p.theta,scale,scale*(dir<0?1.062:.892),scale)
   if(layer===0&&dir>0||layer===1&&dir<0)o.lightAt(p,p.theta,0,2.937*scale,r,layer?1:2)
  }
 }
 // 主路也能从外侧看见垛间落下的车。缺口对岸用毛竹与沿台匣钵围出轮廓。
 for(let k of pair){
  for(let s=4631;s<5847;s+=6.311+R()*7.936){
   const n=s<4791||s>5678?1:3
   for(let i=0;i<n;i++){
    let q=i===0?7.314+R()*6.064:i===1?16.118+R()*16.332:35.117+R()*38.643
    let p=o.pos(s,k,q);p.y=o.depth(p)
    let type=i===0?(R()<.573?'juniper':R()<.5?'cloudPine':'plum'):i===1?0:4
    plant(p,type,i===0?9.721+8.183*R():17.126+14.381*R())
   }
  }
  hedge(4745,5073,k);hedge(5476,5783,k)
 }
 for(let d=31;d<244;d+=7.817){
  for(let off of [17,33,72]){
   let p=o.pos(F.s(d),-1,off+R()*11.481,0,4);p.y=o.depth(p)
   plant(p,off===17?'cloudPine':R()>.5?4:0,16.791+17.041*R())
  }
 }
 for(let s of [4816,4887,4971,5075,5157,5210,5247,5322,5377,5419,5485,5553,5619]){
  const side=s<5090?-1:1
  for(let j=0;j<3;j++){
   const p=o.pos(s+j*10.486,side,6.711+R()*4.381)
   let k=(s<5100?.88:1.034)+.453*R(),radius=[3.266,2.79,1.941][j]*k
   if(!o.clear.rim(p,radius+1.177)||!o.free(p,radius+.301,true))continue
   p.y=max(p.y-3.332,o.depth(p)+.123)
   column(p,radius*1.031,p.y-.587*k)
   o.at('ci_cylinders'+j,p,p.theta,k)
   if(!j)o.lightAt(p,p.theta,0,3.431,k*3.257,2)
  }
 }
}
export function fallingKiln(o,town){
 const F=passages(o,4)
 foundry(o,F,town)
}

