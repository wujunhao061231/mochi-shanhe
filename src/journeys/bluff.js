// 古堰背坡。用短笔点石、长笔排蕨。每一簇都扎在近岸的真实高度上，
// 弯内保留视线，细小的卷叶只在靠近时绘制。
import {rng,mix} from '../data.js'
import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {chain,beam} from '../world/toolkit.js'
import {beside} from './yards.js'
import {courtyards} from './courtyards.js'
import {passages} from './passage.js'
import {pebble,pair,boulder,grain,tea,reed} from './cobble.js'
import {leaf} from './grove.js'
import {brush,petal} from './uprise.js'
const {cos,sin,abs,sqrt,min,max,floor,hypot}=Math
const tones=[
 ['#304a48','#435e55','#456046','#859260','#97a074'],
 ['#434d46','#666a56','#77755f','#7a864e','#acaf6e'],
 ['#434939','#565c46','#777755','#606931','#92974a'],
 ['#30433f','#3c5b52','#536353','#68743b','#878c46']
]
const gorse=['#264b3a','#364d2b','#506934','#6e7f41','#817e3c','#9aa34f','#b5b863']
function fern(b,R,p,n,r,hue){
 for(let j=0;j<n;j++){
  const a=j*2.4+R()*.416,v=.45+R()*.77
  const w=r*v,root=t=>[p[0]+t*w*cos(a),p[1]+w*(1.217*t-.94*t*t),p[2]+t*w*sin(a)]
  const old=b.detail
  for(let i=0;i<7;i++){
   const u=(i+.61)/7.601
   let c=gorse[min(6,1+floor(4*u+R()*1.981))]
   b.detail=i%3===1||j>=4
   for(let k of pair){
    let t=u+.041*k
    leaf(b,root(t),a+k*(1.371-.729*u),w*(.156+.249*sin(t*PI)),.182,.533+.63*R(),.217+.301*t,c,.735+.31*v,i===3)
   }
  }
  b.detail=old
  b.quad(p,root(.513),root(1),root(.492).map((v,j)=>j===1?v-.051:v),hue[1],.89,brush)
 }
}
function promontory(b,c){
 const R=rng(8182+c*5792),hue=tones[c]
 const slabs=[[-2.54,0,-.141,2.155,2.378,2.208],[2.341,0,-.313,2.331,2.456,2.569],[.245,.013,-.736,2.813,4.061,2.761]]
 for(let i=0;i<3;i++){
  const [x,y,z,w,h,d]=slabs[i],q=h*(.811+.534*R())
  const O=b.ix.length
  boulder(b,R,hue[i],.96,[x,y-1.677,z],[w,q+1.677,d],9,true)
  if(!b.farLedges)b.farLedges=[]
  b.farLedges.push(...b.ix.slice(O))
  boulder(b,R,hue[3],1.043,[x,q*.863,z],[w*.746,q*.228,d*.632],8)
  for(let j=0;j<3;j++){
   const a=R()*TAU,p0=[x+.43*w*cos(a),q*(.985-.123*R()),z+d*.41*sin(a)]
   let length=1.307+R()*.641
   for(let h=0;h<7;h++){
    const tone=gorse[1+floor(R()*5.218)]
    leaf(b,p0,a+1.4*h,length*(.573+.53*R()),.28,.4+.617*R(),.161+.461*R(),tone,.837+R()*.394)
   }
   if(j===2)fern(b,R,p0,6,1.15,hue)
  }
 }
 for(let j=0;j<7;j++){
  const x=-3.55+j*1.12,z=1.122+.621*R()
  const q=.781+R()*1.431
  boulder(b,R,hue[j%3],1.126,[x,-.932,z],[1.218,q+1.21,1.463],7)
  if(j===3||j===6)fern(b,R,[x,q+.121,z+.31],5,1.071,hue)
 }
}
function teaBush(b,id){
 const R=rng(917+id*6221)
 for(let i=-1;i<=1;i++){
  let x=i*2.336,z=.441*(R()-.5),h=1.373+R()*.361
  boulder(b,R,gorse[id+1],1.19,[x,-1.17,z],[1.787,h+1.064,1.669],8,false,brush)
  for(let j=0;j<24;j++){
   let a=2.418*j,r=sqrt((j+1)/24)
   const y=h-.524*r*r
   const p=[x+r*1.313*cos(a),y,z+r*sin(a)*1.23]
   const bud=id===1?j%9===2:j%5===1
   for(let k of pair){
    leaf(b,p,a+.869*k,.763+.481*R(),.301,.96*k,.11+.386*R(),gorse[2+floor(4*R())],.91+.29*R(),false)
   }
   if(!bud)continue
   b.detail=true
   let c=[p[0],y+.264,p[2]]
   beam(b,p,c,.025,gorse[4],.018,3)
   for(let k=0;k<5;k++){
    const a=k*TAU/5,sp=(l,t)=>[c[0]+l*cos(a)-t*sin(a),c[1]+.451*l+.093*t,c[2]+l*sin(a)+t*cos(a)]
    b.quad(c,sp(.158,.117),sp(.252,.014),sp(.161,-.119),id?'#eae3be':'#e69a79',1+.154*cos(a),petal)
   }
   b.detail=false
  }
 }
}
export function bluffKit(make){
 for(let j=0;j<4;j++)make('mj_bluff'+j,b=>promontory(b,j))
 for(let j=0;j<2;j++)make('mj_teaBush'+j,b=>teaBush(b,j))
}
export function livingBanks(o){
 const R=rng(721870),trees=courtyards(o,3382),F=passages(o,6)
 for(let j=0;j<4;j++){
  for(let name of ['mj_bluff'+j,'mj_bluff'+j+'_distant']){
   const p=o.model[name]
   p.reach=163
   p.lodRange=[44,61,89]
  }
  o.model['mj_bluff'+j+'_sprigs'].reach=41
 }
 for(let j=0;j<2;j++)o.model['mj_teaBush'+j].reach=106
 function rim(s,k,lane,high,dist,sc){
  const q=o.pos(s,k,dist,0,lane)
  const turn=q.theta+.319*(R()-.5)
  const h=o.depth(q),p=q.road
  if(o.near(s,k,5,lane)||h<2.5||h>p.y+6.3||p.y-h>sc*(high?6.211:2.912))return false
  const r=(high?5.9:4.75)*sc
  if(!o.clear.rim(q,r+.914)||!o.free(q,r*.563))return false
  const [bottom,top]=o.sampleLot(q,turn,r*1.191,r*.637)
  if(top-bottom>(high?6.944:3.783)*sc)return false
  q.y=min(h-.083*sc,bottom+(high?1.249:.83)*sc)
  if(high){
   const n=floor(4*R())
   const yScale=.919+R()*.538
   o.at('mj_bluff'+n,q,turn,sc,sc*yScale,sc)
   if(R()<.437){
    const x=beside(q,turn,sc*(R()-.5)*.92,3.214*sc*yScale,sc*1.966)
    o.at('mj_ivy'+n%3,x,turn,sc*(.591+.363*R()))
   }
  }else{
   o.at('mj_teaBush'+(R()<.26?0:1),q,turn,sc,sc*(1.014+.31*R()),sc)
  }
  o.free(q,r*.546,true)
  return true
 }
 // 伏龙栈下的山坳，崖壁与拱桥交叉处不立参天树。
 for(let [a,b,k,mode,lane=0] of [
  [5866,6129,-1,2],[5889,6054,1,1],[6116,6282,1,2],[6166,6232,-1,1],
  [6438,6564,1,1],[6634,6797,-1,2],[6687,6836,1,1],[6842,7051,-1,1],[7052,7121,1,0],
  [7184,7354,-1,1],[7334,7464,-1,0],[7498,7753,-1,2],[7602,7729,1,0],[7747,7972,-1,2],
  [7964,8226,1,2],[8249,8353,1,1,6],[8241,8395,-1,1,6]
 ]){
  for(let s=a;s<b;s+=5.417+R()*6.475){
   const p=o.t.sample(s,0,0,{},lane)
   const inward=k*p.curve>.0054
   const high=mode>0&&R()<(mode===2?.792:.45)&&(!inward||R()<.317)
   const scale=high?.731+R()*.781:.681+R()*.457
   const dist=scale*(high?6.121:4.826)+1.031+R()*1.867
   rim(s,k,lane,high,dist,scale)
   if(s>6001&&s<6098||s<5958&&s>5857||lane===6)continue
   if(!inward&&R()<.465){
    const m=R()
    trees.group(s,k,14+8.651*R(),m<.34?'juniper':m<.623?'plum':'cloudPine',m<.34?16.257:7.336+4.129*R(),lane)
   }
  }
 }
 for(let [s,k,w,sc] of [[5891,1,15.31,11.76],[5916,-1,14.67,12.43],[5946,1,11.18,12.45],[5971,-1,12.41,10.7],[5986,1,15.181,13.681],[6037,-1,11.59,9.94],[6086,-1,12.41,12.92]]){
  trees.group(s,k,w,s===5946?'plum':'cloudPine',sc)
 }
}

