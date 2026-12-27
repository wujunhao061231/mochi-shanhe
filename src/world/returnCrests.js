// 墙上各地的构件。最高处低于路侧箭头，驾驶舱向外弯看过去能读到下一块牌。
// Builder 的 y 是底面，z 顺着来路。迎车面永远在两侧的深色墙身上。
import {beam,jewel} from './toolkit.js'
import {skin} from '../craft.js'
const {sin,cos,PI}=Math
const bronze='#bd8845',gold='#efc579',ink='#1e3437',red='#a33120'
export const regional=[
 ['#203642','#435468','#e4eced','#899fa2'], // 雪覆砖垛
 ['#213b3b','#c3c5ad','#f3edcf','#337168'], // 粉墙青瓦
 ['#3d2a25','#795239','#edd199','#b54823'], // 松木榫枋
 ['#323620','#737056','#d6b475','#294d42'], // 剑阁石阙
 ['#292541','#61536b','#f7ddaf','#94bacc'], // 星环云钟
 ['#512c27','#ad5434','#f2bf73','#328689'], // 闽南燕尾
 ['#3a311d','#937344','#ffdd79','#52764b'], // 木寨竹编
 ['#1c2e45','#3563a0','#f1f0df','#518ba5'], // 青花盖罐
 ['#303e34','#727654','#e2d8a3','#326d68']  // 杩槎束竹
]
const ring=(b,z,y,R,r,col,skip=0)=>{
 let a=[0,y+R,z]
 for(let i=1;i<=16;i++){
  const q=i*PI/8,p=[0,y+R*cos(q),z+R*sin(q)]
  if(i>skip&&i<=16-skip)beam(b,a,p,r,col)
  a=p
 }
}
export function crest(b,id,key,i,z){
 const [base,mid,pale,jade]=regional[id-3],top=1.254
 const block=(y,w,h,d,c,t=1,slot=0)=>b.clad(slot,0,top+y,z,w,h,d,c,1,t)
 const post=(y,r,h,c,r2=r,n=10)=>b.pole(0,z,top+y,h,r,c,r2,n)
 switch(id){
 case 3:{
  const guard=key==='que',h=guard?.524:key==='xue'?.29:.33
  block(0,.89,h,1.142,base,.87,skin.brick)
  block(h-.05,.904,.105,1.204,mid)
  block(h+.053,.936,.082,1.267,pale,.91)
  if(guard&&i%2===0){
   for(let k of [-1,1])b.prism(k*.403,1.38,z,.049,.221,.293,'#ffaf52')
  }
  if(key==='xue')for(let j=0;j<3;j++)b.pole(.44,z-.22+j*.193,1.348+j*.031,.274-j*.031,.018,pale,.058,5)
  break
 }
 case 4:{
  // 马头墙起翘，瓷灰筒瓦，上下两道滴水。
  for(let j=0;j<3;j++){
   const w=.957-j*.23,d=1.17-j*.292
   block(j*.131,w,.093,d,pale);block(j*.131+.084,w+.063,.058,d+.134,base)
  }
  const y=1.683
  for(let k of [-1,1])beam(b,[0,y,z],[0,y+.102,z+.583*k],.053,ink)
  if(key==='lu')post(.425,.1,.196,bronze,.04)
  break
 }
 case 5:{
  // 榫孔穿绳，松谷随两道不同的弯改变枫叶色。
  const paint=key==='song'?gold:key==='song1'?red:jade
  block(0,.627,.26,.69,mid,.79,skin.wood);block(.213,.55,.077,.563,bronze)
  for(let k of [-1,1])for(let h of [-1,1])
   beam(b,[0,1.35,z],[k*.335,1.688,z+h*.313],.061,base)
  if(key==='suo'){ring(b,z,1.67,.206,.039,gold);post(.24,.102,.218,red,.073)}
  else for(let n=0;n<5;n++){
   let a=(n-2)*.72
   const y=1.516+.235*cos(a),u=z+.301*sin(a)
   b.quad([0,1.476,z],[0,y-.126,u-.063],[0,y+.135,u],[0,y-.126,u+.063],paint,1.184)
  }
  break
 }
 case 6:
  block(.01,.85,.42,.772,mid,.59,skin.rock)
  block(.338,.68,.093,.715,bronze)
  block(.424,.955,.1,.931,base,.79)
  block(.506,.8,.137,.851,pale,.34)
  if(i%3===0)post(.613,.093,.205,red,.046,6)
  break
 case 7:
  post(.01,.29,.111,base,.17)
  ring(b,z,1.668,.307,.04,pale)
  if(key==='deng'||i%3===0){
   post(.264,.092,.183,bronze,.047)
   post(.224,.118,.065,gold,.096)
   jewel(b,0,1.449,z,.049,.075,.049,red)
  }else jewel(b,0,1.663,z,.152,.152,.152,jade)
  break
 case 8:
  block(0,.827,.151,.602,mid,.74,skin.brick)
  for(let k of [-1,1]){
   let a=[0,1.441,z]
   for(let j=1;j<=5;j++){
    const v=j/5,p=[0,1.441+v*v*.413,z+k*v*.694]
    beam(b,a,p,.068,base)
    beam(b,[0,a[1]+.066,a[2]],[0,p[1]+.066,p[2]],.021,gold)
    a=p
   }
   for(let j=0;j<3;j++)b.pole(k*.142,z+(j-1)*.141,1.303,.163,.062,jade,.057,6)
  }
  break
 case 9:
  post(0,.351,.164,base,.231,8)
  post(.167,.127,.238,mid,.354,8)
  post(.387,.367,.117,bronze,.372,8)
  post(.496,.4,.189,gold,.072,8)
  for(let j=0;j<8;j++){
   const q=j*PI*.25
   beam(b,[.091*cos(q),1.924,z+.091*sin(q)],[.385*cos(q),1.733,z+.385*sin(q)],.021,mid)
  }
  break
 case 10:
  post(0,.171,.061,base,.183);post(.06,.168,.26,pale,.286,12)
  post(.203,.23,.034,jade,.255,12)
  post(.311,.292,.083,pale,.284,12)
  post(.39,.284,.121,pale,.157,12)
  post(.481,.2,.039,base,.164,12)
  post(.52,.179,.047,pale,.125)
  jewel(b,0,1.868,z,.083,.079,.083,bronze,10)
  break
 case 11:
  for(let k of [-1,1]){
   beam(b,[0,1.234,z+k*.374],[0,1.892,z-k*.272],.089,mid)
   beam(b,[k*.273,1.227,z],[0,1.541,z],.075,base)
   for(let n=0;n<3;n++)beam(b,[.135*k,1.498+n*.046,z-.148],[.135*k,1.498+n*.046,z+.148],.027,gold)
  }
  break
 }
}
