// 高处另砌几道有挡墙的田坎。石脚一直沉入地形，避免在落谷支路上看到房底。
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {buildPart} from './movingPart.js'
import {relief} from './toolkit.js'
import {rng,mix,clamp} from '../data.js'
const {sin,cos,max,pow,abs}=Math
function contour(t,kind){
 return 1+.083*cos(3*t+kind)-.073*sin(2*t+1.75*kind)+.044*cos(6*t-.815)+.027*sin(11*t+kind)
}
function crag(b,kind){
 const R=rng(79977+kind),a=kind?12.873:10.7,d=kind?8.306:7.754
 const point=(t,m,h)=>[cos(t)*a*contour(t,kind)*m,h,sin(t)*d*contour(t,kind)*m]
 const levels=[[0,0],[.896,0],[.913,-.244],[.963,-2.814],[1.186,-2.814],[1.204,-3.01],[1.24,-6.267],[1.418,-6.267],[1.43,-6.57],[1.48,-10.1],[1.641,-10.1],[1.651,-10.51],[1.674,-15.3],[1.841,-15.3],[1.838,-15.72],[1.778,-23.12],[1.699,-27.41],[1.823,-30.38],[1.85,-38],[1.976,-38],[1.944,-38.64],[1.857,-44.9],[1.886,-52],[1.706,-62],[1.87,-88]]
 for(let j=1;j<levels.length;j++){
  const [m,h]=levels[j],[n,l]=levels[j-1]
  const top=h===l,rim=h<l&&h>l-.56
  const clay=['#928b5a','#787041','#84733f','#b08747'],fir=['#54614d','#657356','#758560','#917d46'],stone=['#6f6245','#69644e','#7e754d','#685236']
  const wood=['#655c49','#705f44','#696747','#4d553d','#53604e'][j%5]
  relief(b,(u,v)=>{
   const t=v*TAU
   return point(t,mix(n,m,u)+.03*clamp(-h/17)*sin(13*t+j+u),mix(l,h,u)+(top&&j===1?0:.493*sin(t*3)*Math.min(1,-mix(l,h,u)*.135)))
  },1,44,top?(kind?fir:clay)[(j-1)%4]:rim?'#a6884a':h<-13?wood:stone[(j+kind)%4],top?skin.rock:skin.brick,(v,u)=>.771+.257*R()+.094*sin(u*TAU*5))
  if(!rim)continue
  for(let i=0;i<52;i++){
   const t=(i+.5)*TAU/52,z=h+.493*sin(t*3)*Math.min(1,-h*.135)
   let [x,y,q]=point(t,m-.06,z+.181)
   for(let k=0;k<5;k++){
    let tilt=R()*TAU,f=(.83+R()*.9)
    b.quad([x-.14,y-.21,q],[x+.179,y-.21,q],[x+.41*cos(tilt),y+.71*f,q+.23*sin(tilt)],[x+.61*cos(tilt),y+f,q+.45*sin(tilt)],k%2?'#a69b38':'#688035',.813+R()*.39)
   }
  }
 }
}
export function highFarm(o){
 const {t,at}=o
 const m=[0,1].map(k=>buildPart(o,'ridgeFarm'+k,b=>crag(b,k),o.wood,267))
 // 错开两处下层道路的净空，留出弯后的视野。
 for(let [s,x,h,k,size,turn] of [
  [6813,-32,-12,2,1.045,.06],[6837,-37,-10.284,0,1.14,.09],[6854,-30,-6.27,1,1.116,-.033],
  [6874,-33,-4.13,2,.925,.1],[6891,-39,-7.17,0,1.061,-.143],[6905,-31,-2.14,1,1.021,.14],
  [6918,-29,-1.89,2,1.126,-.07],
  [6840,31,-15.4,2,1.061,.19],[6866,37,-12.1,1,1.078,-.019],[6882,28,-8.444,0,.918,-.2],
  [6993,29,-6.91,-1,.744,.16],[7025,31,-12.11,2,.91,.11],[7054,30,-8.316,0,1.021,-.12]
 ]){
  const p=t.sample(s,x,0),q=t.sample(s)
  const yaw=-p.heading-Math.sign(x)*PI*.5+turn
  p.y=q.y+h
  if(!o.clear.rim(p,10.516*size))continue
  const n=+(s%3===0||k===1)
  at(m[n],p,yaw,size,size,size)
  if(k>=0){
   p.y-=.019
   at('timberHouse'+k,p,yaw,size,size,size)
  }
 }
}
