import {scaleGate} from './bridgeLift.js'
import {leapingShad} from './riverShad.js'
import {paperFlight} from './zhiyan.js'
import {paperStudio} from './paperStudio.js'
import {returningScroll} from './cloudScroll.js'
import {fanMarket} from './fanShop.js'
import {spanStones} from './stoneBridge.js'
import {teaGardens} from './teaHill.js'
import {listeningGallery} from './listening.js'
import {bambooLane} from './youhuang.js'
import {rainMarket} from './rainMarket.js'
import {paperPatterns} from './paperPatterns.js'
import {inkIslets,riverGrove} from './riverGarden.js'
import {riverLife} from './fishing.js'
import {walkHeight} from './frontage.js'
import {watersideFootpath} from './pavingStones.js'
import {PI,TAU} from '../util.js'
import {rng,mix,clamp} from '../data.js'
import {skin} from '../craft.js'
import {edge} from '../forks.js'
import {local} from '../portals.js'
import {courtyards} from './riverHouses.js'

const both=[-1,1]
// Village walls follow the inside of a bend. The building line shifts by a
// few metres around old trees, stairways and narrower houses. A second row
// sits higher up the ridge and deliberately breaks through the roof line.
function settlement(o){
 const {t,terrain,clear,at,assign,mark,near,built}=o
 const P=t.sample,R=rng(25567)
 function house(s,k,set,scale,i,f,roll=0){
  let a=P(s,0,0,{},f),w=edge(a,k)
  let [wide,depth]=courtyards[i]
  let dx=w+(depth*.5+set)*scale
  if(f===5)dx-=1.35
  const p=P(s,k*dx,0,{},f)
  if(!clear.rim(p,(depth*.5+5.158)*scale)||near(p,wide*.469*scale))return
  let y=terrain.at(p.x,p.z)
  if(y<a.y-18.167||y>a.y+7.017)return
  let walk=walkHeight(a,k,Math.max(.591,set-3.437))
  p.y=f===3?Math.max(y+.073,a.y-.642):walk-.216*scale-R()*.214*scale
  const yaw=-a.heading-k*PI*.5+roll
  const name='baiwu'+i
  at(name,p,yaw,scale)
  mark(p,wide*.512*scale,'house')
  if(Math.min(y,terrain.at(p.x+wide*.5*Math.cos(yaw),p.z-wide*.5*Math.sin(yaw)),terrain.at(p.x-wide*.5*Math.cos(yaw),p.z+wide*.5*Math.sin(yaw)))<p.y-2.87){
   at('bankSteps'+i,p,yaw,scale)
  }
  // Separate visitor and seller silhouettes under the eaves, kept away
  // from the path of an approaching wing mirror.
  let front=depth*.5+2.271
  if(R()<.716){
   let x=(R()-.5)*(wide-4)
   let pose=(n)=>local({...p,right:Math.cos(-yaw),sin:Math.sin(-yaw)},(x+n)*scale,.996*scale,front*scale)
   let shop=i===4||i===3
   at(shop?'resident'+(R()<.6?4:0):'resident'+(R()<.48?2:5),pose(0),yaw+.248-.73*R(),.923*scale)
   if(R()<.414)at('resident'+(R()<.39?3:1),pose(x<0?1.52:-1.448),yaw-.496+.8*R(),.94*scale)
  }
  return true
 }
 function row(a,b,k,pattern,opts={}){
  let {f=0,scale=1,set=7.61,gap=1.91,turn=0}=opts
  const ds=f?t.forks[f-1].scale:1
  let prev=pattern[0],s=a
  for(let j=0;s<b;j++){
   let i=pattern[j%pattern.length],pitch=scale*(.947+R()*.13)
   let curve=clamp(P(s,0,0,{},f).curve*k*20,-.248,.397)
   if(j>0)s+=(.52*(courtyards[prev][0]+courtyards[i][0])*pitch+gap+R()*1.75)/(ds*(1-curve))
   if(s>b)break
   house(s,k,set+R()*.941,pitch,i,f,(R()-.5)*turn)
   prev=i
  }
 }
 // Narrow streets with an open break on one side towards the water.
 row(67,137,-1,[0,3,1],{scale:1.004,set:8.11,gap:3.373})
 row(91,202,1,[2,1,0,0],{scale:1.21,set:13.372,gap:3.114,turn:.221})
 row(1291,1443,-1,[1,0,2],{scale:.851,set:11.388,gap:9.744,turn:.144})
 row(1396,1488,1,[0,4,2],{scale:.918,set:9.881,gap:1.878,turn:.287})
 row(1571,1701,1,[2,1,0,2,2,1],{scale:.926,set:6.121,gap:2.133})
 row(1645,1728,-1,[1,3,2,4],{scale:1.061,set:8.331,gap:6.03})
 row(1774,1872,1,[0,4,3,3,2,1],{scale:.891,set:6.628,gap:2.116})
 row(1758,1942,-1,[4,1,3,0,2,3,1],{scale:1.081,set:8.833,gap:2.63})
 row(2013,2214,-1,[3,4,1,2,1,0],{scale:.97,set:8.835,gap:2.142})
 row(2121,2194,1,[2,1,0,4],{scale:.91,set:6.533,gap:2.144})
 row(2237,2303,1,[1,0,4],{scale:.946,set:9.739,gap:3.33})
 row(2340,2415,-1,[1,2,1],{scale:1.133,set:12.842,turn:.362})
 row(2868,2985,1,[2,1,0],{scale:.986,set:10.302,gap:11,turn:.25})
 row(3874,3966,-1,[1,0,1,2],{scale:.88,set:11.21,turn:.382})
 row(4036,4148,1,[0,2,1,1,2],{scale:.996,set:6.531,gap:1.923,turn:.123})
 row(4251,4391,-1,[2,1,2,4,1,0],{scale:1.146,set:8.73,gap:3.947})
 row(4166,4306,1,[1,0,1,0],{f:3,scale:.942,set:26.672,gap:3.275,turn:.219})
 row(4516,4606,1,[1,0,1],{scale:1.051,set:10.339,gap:7.547})
 row(5784,5905,1,[1,4,3],{scale:.996,set:9.112,gap:6.07})
 row(5924,6087,-1,[0,1,2,2,0],{scale:1.082,set:9.383,gap:5.84})
 row(6281,6419,1,[1,2,0],{scale:.957,set:9.411,gap:3.86,turn:.189})
 row(6658,6751,-1,[4,2,0,1],{f:5,scale:.86,set:8.054,gap:1.772})
 row(6656,6702,1,[1,0,2],{f:5,scale:.878,set:7.986,gap:2})
 row(6782,6927,-1,[2,1,2,1,0],{f:5,scale:.911,set:7.967,gap:1.519})
 row(6837,6963,1,[0,1,2,4],{f:5,scale:1.026,set:8.041,gap:2.116})
 row(6983,7051,-1,[4,2,3,1],{f:5,scale:.878,set:8.726,gap:1.932})
 row(6991,7066,1,[0,1,3,2],{f:5,scale:.907,set:8.124,gap:1.722})
 row(7192,7290,-1,[1,2,0,2],{scale:1.173,set:9.172,gap:6.131,turn:.324})
 row(7278,7355,1,[0,1,3],{scale:1.131,set:9.791,gap:4.932,turn:.146})
 for(let [s0,s1,k,l0,l1] of [[83,199,-1,42,86],[117,237,1,43,90],[1120,1523,-1,56,98],[1361,1633,1,38,72],
  [1646,2254,-1,38,76],[1711,2364,1,56,89],[2654,2781,1,57,98],[2774,3018,-1,56,89],
  [3704,4125,-1,49,91],[4084,4457,-1,42,78],[5788,6322,1,46,70],[5836,6095,-1,45,78],
  [7164,7392,-1,44,82],[7171,7383,1,34,61]]){
  for(let s=s0;s<s1;s+=11.23+R()*12.39){
   for(let i=0;i<2;i++){
    let p=P(s+R()*7.452,k*mix(l0,l1,.56*i+.44*R()))
    let sz=.786+R()*.571
    let h=terrain.at(p.x,p.z)
    if(h<-1.726||Math.abs(h-terrain.at(p.x+5,p.z-2))>3.821||!clear.rim(p,11.187*sz)||near(p,7.516*sz))continue
    p.y=h-.017
    at('farWu'+(R()>.651?1:0),p,-p.heading-k*PI*.5+(R()-.5)*.563,sz)
    mark(p,7.633*sz)
   }
  }
 }
}
export function waterTown(opts){
 if(opts.t.id!==4)return
 const built=[]
 function near(p,r){return built.some(u=>(u.x-p.x)**2+(u.z-p.z)**2<(r+u.r)**2)}
 function mark(p,r,kind=''){built.push({x:p.x,z:p.z,r,kind})}
 function assign(key,p,yaw,scale=1,r=0,sy=scale,sz=scale){
  if(r>0&&(near(p,r)||!opts.clear.rim(p,r+.74)))return false
  opts.at(key,p,yaw,scale,sy,sz)
  if(r>0)mark(p,r,key)
  return true
 }
 const o={...opts,built,near,mark,assign}
 watersideFootpath(o)
 settlement(o)
 spanStones(o)
 o.mill=paperStudio(o)
 o.swallows=paperFlight(o)
 o.shoal=leapingShad(o)
 o.dam=scaleGate(o)
 o.tide=riverLife(o)
 o.drawings=paperPatterns(o)
 o.dance=rainMarket(o)
 o.scroll=returningScroll(o)
 fanMarket(o)
 listeningGallery(o)
 bambooLane(o)
 inkIslets(o)
 teaGardens(o)
 riverGrove(o)
 return o
}
