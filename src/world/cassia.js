import {PI,TAU} from '../util.js'
import {mix,rng,smooth} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,carved} from './toolkit.js'
import {piece} from './fabrication.js'
import {local} from '../portals.js'
import {inscription} from './inscribed.js'
const {abs,sin,cos,min,max,floor,ceil}=Math
const bark='#352733',root='#483330',ochre='#8c5c39',bronze='#b78d4d',lime='#917055'
const rows=[
 [[0,-1.52,0,.857],[.01,.368,0,.774],[-.751,2.42,.24,.631],[-.517,3.313,.23,.521],[1.249,4.88,.147,.374],[1.285,6.522,-.311,.246],[.771,7.222,-.441,.192],[1.677,8.712,-.231,.106],[3.374,9.828,.022,.017]],
 [[0,-1.81,0,1.216],[.128,.413,0,.872],[1.262,1.362,.16,.721],[1.193,2.287,.21,.691],[2.781,3.649,.268,.58],[5.399,3.763,-.141,.532],[6.951,4.436,-.771,.363],[7.162,5.422,-1.111,.31],[9.549,6.871,-1.13,.217],[11.242,7.463,-1.906,.04]],
 [[0,-1.629,0,.553],[-.081,1.013,.366,.382],[.621,1.674,.012,.302],[.442,3.134,-.229,.236],[1.681,4.267,-.352,.164],[1.831,5.664,-.617,.095],[1.581,6.681,-.68,.046]]
]
const pigment=['#112835','#1b3434','#234339','#36513b','#596136','#847637','#c5842d','#eea92c','#ffc74e','#ffeb9e']
function flowerTree(b,j){
 const R=rng(286501+j*333),path=rows[j]
 const cluster=(p,r,tilt)=>{
  let [x,y,z]=p
  for(let n=0;n<21;n++){
   let a=tilt+2.3999632*n+.28*R(),c=cos(a),s=sin(a)
   let f=n/21,layer=n<6?21:n<9?22:24
   let reach=(1-f*.41)*(.237+.681*R()),h=f*r*.956
   let x0=x+r*reach*s,y0=y+h-r*.706+R()*.54*r,z0=z+r*reach*c
   let w=r*(1.444+.773*R())*(1-.441*f),t=r*(.583+.44*R())*(.879+.421*f)
   let k=(R()-.5)*.327*r,m=(.433*R()+.237)*r
   const q=(u,v)=>[x0+w*u*c+m*v*s,y0+t*v+k*u,z0-w*u*s+m*v*c]
   let shade=f<.444?floor(f*9.5):floor(.489+f*9.5)
   if(n>9&&n%5===1)shade=4
   b.quad(q(-.52,0),q(-.47,1),q(.49,1),q(.543,0),pigment[min(9,shade)],.774+.456*R(),layer)
  }
 }
 chain(b,path,bark,.31,8,skin.wood)
 for(let i=0;i<8;i++){
  let a=i*TAU/8+.127*R(),x=cos(a),z=sin(a)
  carved(b,[[0,1.138,.081,.266],[x*.447,.231,z*.48,.216],[x*.942,.012,z*1.118,.141],[x*1.612,-.369,z*1.947,.049]],root,.121,5,3)
 }
 for(let i=2;i<path.length;i++){
  const [x,y,z,w]=path[i]
  let angle=2.148*i+R()*.66
  let u=cos(angle),v=sin(angle),L=(1.972+.959*R())*(.813+w)
  let middle=[x+L*u*.436,y+.126*R(),z+L*v*.566]
  let tip=[x+L*u,y+L*.483+.47,z+L*v]
  let r=.961+.833*R()+(j===1?.535:.166)
  chain(b,[[x,y,z,w*.79],[...middle,.166],[tip[0]*.77+middle[0]*.23,tip[1]-.471,tip[2],.081],[...tip,.029]],root,.16,6,skin.wood)
  cluster(tip,r,angle)
  for(let k of [-1,1]){
   const d=.807+1.34*R()
   let t=[middle[0]+k*d*v,middle[1]+d*R(),middle[2]-k*d*u]
   chain(b,[[...middle,.088],[t[0],t[1]-.457,t[2],.041],[...t,.018]],bark,.069,5)
   if(k>0||i%2)cluster(t,.736*r,angle-1.643*k)
  }
 }
 cluster(path[path.length-1],1.633+R(),.31)
}
export function cassiaModels(make,id){
 if(id!==7)return
 for(let i=0;i<3;i++)make('tree_gui'+i,b=>flowerTree(b,i))
}

// The tree rows lean across the terrace. The gold crests stay clear of
// the line to the actual moon, due west, between 7630 and the take-off.
export function terraces(o){
 const {t,at,clear,terrain}=o,R=rng(612512)
 for(let j=0;j<3;j++)o.model['tree_gui'+j].reach=j===1?242:173
 function base(s,x,w,h,model,scale,lane=0,rot=0){
  let p=t.sample(s,x,0,{},lane)
  p.y=t.sample(s,0,0,{},lane).y+h
  let yaw=-p.heading+rot
  let cap=o.summit(p,w,p.y,3,yaw,.997)
  if(!cap)return
  if(model!==null)at(model,{...p,y:p.y-.061},yaw,scale)
  return p
 }
 o.cassiaRock=base
 const hill=[
  [7267,28,11,21,4],[7328,57,26,29,3],[7372,-44,18,32,5],[7434,-81,38,22,2],
  [7529,59,28,14,4],[7561,-64,28,47,2],[7593,39,17,29,0],[7618,-46,19,24,2],
  [7664,71,28,46,1],[7738,-64,29,17,3],[7751,57,26,13,4],[7797,64,27,8,4],
  [7939,65,28,36,1],[7971,35,14,21,2],[8021,-39,18,19,1],[8084,-34,14,4,3],
  [8161,-56,25,11,5,4],[8140,-79,32,14,2,4],[7947,-53,22,8,1,4],
  [8206,-53,23,29,0,4],[8252,-37,13,16,2,4],[8322,-51,21,24,5],[8376,73,32,39,0]
 ]
 for(let [s,x,w,h,j,f=0] of hill)o.group(s,x,w,h,j,f,2,1.486)
 for(let [s,x,w,h,j,m,f=0,a=0] of [
  [7258,-24,8,-1,2,.92],[7281,25,8,3,0,1.467],[7311,-32,12,4,-1,1.27],[7344,-22,7,1,0,1.181],
  [7382,-33,12,-4,1,1.071],[7439,21,6,1,-1,.73],[7470,33,11,0,0,1.6],[7518,24,8,2,0,1.041],
  [7541,-23,7,2,2,1.22],[7568,-24,8,-1,1,1.187],[7629,24,8,1,0,1.277],
  [7695,32,12,1,1,1.66],[7713,-36,13,1,1,1.228],[7738,-26,9,-6,2,1.001],[7775,25,8,-3,0,1.43],
  [7801,31,11,7,-1,1.18],[7832,34,13,1,0,1.133],[7874,23,8,5,0,1.367],
  [7948,-22,6,3,0,1.232],[7982,-26,9,1,1,1.021],[8023,-23,7,1,-1,1.382],[8054,-19,5,-2,2,1.211],
  [7891,-21,7,3,2,1.122,4],[7923,-17,5,1,0,1.15,4],[7959,-23,6,-2,-1,1.186,4],
  [7994,-37,12,2,2,1.487,4],[8084,-32,12,-5,0,1.221,4],[8154,-27,9,-1,1,1.031,4],
  [8182,-19,7,3,2,1.439,4],[8219,-28,12,4,0,1.553,4],[8255,-23,9,2,-1,1.174,4],
  [8281,-36,13,-2,0,1.372,4],[8344,-25,8,1,2,1.48]
 ]){
  const k=x<0?1:-1
  base(s,x,w,h,j<0?'tree_wu0':'tree_gui'+j,m,f,(k<0?PI:0)+a+(R()-.5)*.981)
 }
}
