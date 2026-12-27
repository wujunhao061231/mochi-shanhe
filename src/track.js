import {layReturns,dressReturns,turnRewards} from './journeys/returnRoad.js'
import {surveyScroll,shapeScroll,runoff,setRewards} from './journeys/scrollRoad.js'
import {addition} from './journeys/atlas.js'
import {fairCurve} from './journeys/basin.js'
import {writeTurns} from './paths/sweeps.js'
import {skyGrade} from './paths/wingRoad.js'
import {cantilever} from './paths/aprons.js'
import {turns} from './paths/routes.js'
import {lengthen,placeArcs} from './newArcs.js'
import {bends} from './returnBends.js'
import {bendLine,fuchunBends} from './linework.js'
import {openSnowPass,lowerBasin,passHeight,passBank,passWidth,icePlane,firstSnow,deepSnow,frozenRun} from './winterCrest.js'
import {silkTouch} from './celestialLoom.js'
import {sideGust,slideBed} from './sandScore.js'
import {duneHeight,duneBank,duneWidth} from './sandRoad.js'
import {shoals} from "./lanternSwim.js"
import {cityHeight,cityWidth} from './canalRoute.js'
import {hazeAt} from './fallShade.js'
import {raisedSpan} from './riverWind.js'
import {runnel} from './springs.js'
import {mainRamps,skyRamp} from './leaps.js'
import {surfaceSurvey,flowerBed,wetStone,underEaves,litter,bridgeWind,skyDraft,cascadeWet} from './surfaces.js'
import {vaultAtCrest} from './crest.js'
import {alignMain} from './flightline.js'
import {specialRoads,routeItems,clearJump} from './crossings.js'
import {gradients} from './grade.js'
import {setupForks} from './forks.js'
import * as T from 'three'
import {COURSES,clamp,mix,mod,smooth} from './data.js'

import {designs,routes,elevation,brow} from './itineraries.js'
const cache=[]
const scrollSlopes=[[.08,.25,10],[.436,.57,7],[.716,.93,14]]
export const angleDelta=(to,from)=>mod(to-from+Math.PI,Math.PI*2)-Math.PI
import {shortScroll} from './journeys/feibai.js'
export function trackFor(id,variant){
 if(variant==='feibai')return shortScroll()
 if(cache[id])return cache[id]
 const course=COURSES[id],L=course.km*1000,survey=surveyScroll(id,L),N=survey?L:Math.round(L/1.35),step=L/N
 let path,scale
 if(!survey){
 const points=designs[id].map(([x,z])=>new T.Vector3(x,0,z))
 path=new T.CatmullRomCurve3(points,true,'centripetal')
 path.arcLengthDivisions=4000
 if(id>=10)path=fairCurve(path,L)
 scale=L/path.getLength()
 }
 const rows=survey?.rows||[],wrap=i=>rows[mod(i,N)]
 let level=[3.8,3.36,6.6,17.1,3.3,30][id]
 for(let i=0;i<N;i++){
  let u=i/N,ph=2*Math.PI*u
  const station=u*L
  if(id===0)ph=2*Math.PI*(station<7300?station:station+6260-L)/6260
  let y=level+Math.sin(ph*2)*[1.6,1.3,3.8,7,1.7,12][id]+Math.sin(ph*5-.22)*[.94,.91,2.6,4.13,.84,6.32][id]
  const bump=(start,end,height)=>{if(u>start&&u<end)y+=height*Math.sin((u-start)/(end-start)*Math.PI)**2}
  if(id===0){
   let q=station/6260
   y+=raisedSpan(station)
   for(let [lo,hi,h] of scrollSlopes)if(q>lo&&q<hi)y+=h*Math.sin((q-lo)*Math.PI/(hi-lo))**2
   const f=smooth(station,5095,5240)*(1-smooth(station,8281,8441))
   if(f)y=mix(y,elevation(0,u),f)
  }
  if(id===1)y=cityHeight(station)
  if(id===2)y=duneHeight(station)
  if(id===3)y=passHeight(station)
  if(id===4){bump(.084,.25,5);bump(.286,.413,13);bump(.61,.715,10);bump(.79,.882,5)}
  if(id===5){bump(.024,.231,44);bump(.219,.385,28);bump(.37,.57,76);bump(.59,.75,48);bump(.81,.935,26)}
  if(id>=6)y=elevation(id,u)
  if(id>=5)y+=brow(id,u*L)
  if(id===6){
   // Cross the timing line on the low towpath, on a continuous
   // grade through s=0. The two bridge alignments still share a crest.
   let aft=(u-1)*L
   y-=13.782*(1-smooth(u*L,77,378)+smooth(aft,-468,-101))
  }
  if(survey)rows[i].y=y
  else{
   const p=path.getPointAt(u).multiplyScalar(scale)
   rows.push({x:p.x,y,z:p.z})
  }
 }
 if(bends[id]&&!bendLine(rows,step,bends[id]))throw Error('山路未合拢 '+id)
 if(id===3)openSnowPass(rows,step)
 if(id===4&&!bendLine(rows,step,fuchunBends))throw Error('富春江岸折线尚未合拢')
 if(!survey)alignMain(rows,step,clearJump(id,0))
 if(id===6)vaultAtCrest(rows,step)
 if(!survey){placeArcs(rows,step,id);writeTurns(rows,step,turns[id])}
 for(let i=0;i<N;i++){
  let a=wrap(i-1),b=wrap(i+1),p=rows[i]
  if(!survey)p.heading=Math.atan2(b.x-a.x,a.z-b.z)
  p.pitch=Math.atan2(b.y-a.y,2*step*(p.scale||1))
 }
 let bounds={x0:Infinity,x1:-Infinity,z0:Infinity,z1:-Infinity}
 for(let i=0;i<N;i++){
  let p=rows[i]
  p.curve=angleDelta(wrap(i+5).heading,wrap(i-5).heading)/(10*step*(p.scale||1))
  if(survey)p.curve=angleDelta(wrap(i+1).heading,wrap(i-1).heading)*.5
  p.bank=-clamp(angleDelta(wrap(i+16).heading,wrap(i-16).heading)*.195,-.114,.114)
  if(id===2)p.bank=duneBank(i*step,p.bank)
  if(id===3)p.bank=passBank(i*step,p.bank)
  p.width=id===3?passWidth(i*step):id===1?cityWidth(i*step):id===2?duneWidth(i*step):course.width+.55*Math.cos(6*Math.PI*i/N)
  if(id>=10&&addition(id)?.margins){
   // Broad flares at the outside of a drift let the driver straighten
   // progressively. The survey stations and finish length stay put.
   for(let [a,b,start,end,extra] of addition(id).margins)
    p.width+=extra*smooth(i*step,a,b)*(1-smooth(i*step,start,end))
  }
  bounds.x0=Math.min(p.x,bounds.x0);bounds.z0=Math.min(p.z,bounds.z0)
  bounds.x1=Math.max(p.x,bounds.x1);bounds.z1=Math.max(p.z,bounds.z1)
 }
 const map={id,course,L,N,rows,step,bounds,...survey}
 if(survey)shapeScroll(map)
 else layReturns(map)
 gradients(rows,step)
 if(id===2){map.crossWind=sideGust;map.windRoute=0}
 if(id===5){map.crossWind=bridgeWind;map.windRoute=4}
 if(id===7){map.crossWind=skyDraft;map.windRoute=1}
 const sample=(s,off=0,elevation=0,out={},route=0)=>{
  let t=mod(s/step+1e-9,N),i=Math.floor(t),f=t-i,a=rows[i],b=rows[(i+1)%N]
  if(route){
   let z=map.forks[route-1]
   if(z&&i>=z.ia&&i<z.ib){a=z.rows[i-z.ia];b=z.rows[i-z.ia+1]}
   else if(z)off+=i<z.ia?z.side*z.inset:z.exitSide*z.outset
  }
  let h=a.heading+angleDelta(b.heading,a.heading)*f,r=mix(a.bank,b.bank,f)
  let ca=Math.cos(h),sa=Math.sin(h)
  out.x=mix(a.x,b.x,f)+ca*off;out.y=mix(a.y,b.y,f)+r*off+elevation;out.z=mix(a.z,b.z,f)+sa*off
  out.heading=h;out.pitch=mix(a.pitch,b.pitch,f);out.bank=r;out.right=ca;out.sin=sa
  out.vertical=mix(a.vertical,b.vertical,f);out.twist=mix(a.twist,b.twist,f)
  out.curve=mix(a.curve,b.curve,f);out.width=mix(a.width,b.width,f)
  let next=b.incoming||b
  out.left=mix(a.left??a.width,next.left??b.width,f);out.rightEdge=mix(a.rightEdge??a.width,next.rightEdge??b.width,f)
  out.span=a.span||null;out.gap=!!a.gap;out.wash=mix(a.wash||0,b.wash||0,f)
  out.grip=a.grip||course.grip;out.scale=mix(a.scale||1,b.scale||1,f);out.material=a.material||"slate"
  if(id===0){
   out.pool=route===3?hazeAt(t*step,off):route?0:runnel(t*step,off)
   out.grip*=1-(route===3?.141:.104)*out.pool
  }
  if(id===2){
   const here=t*step
   silkTouch(out,route?0:here,off)
   out.pool=!route&&here>2100&&here<2580?smooth(-out.y+elevation,.959,1.076):0
   out.grip*=1-.09*out.pool
   if(!route&&here>=8314&&here<8988)out.grip*=1-.184*slideBed(here,off)
  }
  if(id===3){
   const here=t*step
   out.ice=route?0:icePlane(here)+frozenRun(here)*.64
   out.snow=route?0:firstSnow(here)*.26+deepSnow(here)*.74
   const edge=smooth(Math.abs(off)/out.width,.611,.887)
   out.grip*=1-(.129-.064*edge)*out.ice-(.033+.064*edge)*out.snow
  }
  if(id===5){
   const here=mod(s,L)
   out.litter=litter(here,off,out.width,route)
   out.pool=cascadeWet(id,route,here,off,out.width)
   out.grip*=1-.054*out.litter-.068*out.pool
  }
  if(id===6||id===7){
   out.pool=cascadeWet(id,route,mod(s,L),off,out.width)
   out.grip*=1-.084*out.pool
   if(id===7){
    skyGrade(out,route?0:t*step,off)
    out.litter=litter(mod(s,L),off,out.width,route,flowerBed)
    out.grip*=1-.023*out.litter
   }
  }
  if(id===4){
   let cover=route===3&&map.forks?underEaves((s-map.forks[2].s)*out.scale):0
   out.pool=wetStone(out.x,out.z,cover)
   // A light standing film reduces lateral hold. The ford's existing
   // current and spray take over progressively as the car descends.
   out.grip*=1+(.042-.108*out.pool)*(1-out.wash)
  }
  return out
 }
 setupForks(map,routes[id],sample)
 if(survey)runoff(map)
 cantilever(map)
 dressReturns(map)
 lengthen(map)
 surfaceSurvey(map)
 specialRoads(map)
 if(id===3)lowerBasin(map)
 gradients(rows,step)
 for(let f of map.forks)gradients(f.rows,f.spacing,false)
 const xy=(s,size=100,lane=0)=>{
  let p=sample(s,0,0,{},lane),bw=bounds.x1-bounds.x0,bh=bounds.z1-bounds.z0,r=size/Math.max(bw,bh)
  return [(p.x-bounds.x0-bw/2)*r+size/2,(p.z-bounds.z0-bh/2)*r+size/2]
 }
 const segments=map.hairpins?Math.ceil(L/8):210
 let route='M'+Array.from({length:segments},(_,i)=>xy(i*L/segments).map(x=>x.toFixed(2)).join(' ')).join('L')+'Z'
 for(let f of map.forks){
  f.svg='M'+Array.from({length:27},(_,i)=>xy(f.s+f.ds*i/26,100,f.id).map(v=>v.toFixed(2)).join(' ')).join('L')
 }
 let jumps=mainRamps(id)
 let items=[]
 let qty=Math.floor(L/175)
 for(let i=0;i<qty;i++){
  let s=(i+.684)*L/qty
  if(id===6&&s>3944&&s<4485||id===9&&(s>1450&&s<1876||s>5130&&s<5659||s>6822&&s<7028)||id===7&&s>11081&&s<11621)continue
  if(id===5&&s>1134&&s<1702)continue
  if(id===8&&s>4564&&s<5043)continue
  if(id===3&&(s>4680&&s<5513||s>9790&&s<10058))continue
  if(id===2&&s>8201&&s<9056)continue
  if(id===2&&s>5536&&s<5855)continue
  if(id===0&&s>7450&&s<7950)continue
  if(id===1&&(s>3280&&s<3695||s>5302&&s<5623||s>8723&&s<9534))continue
  if(map.forks.some(f=>Math.abs(s-f.s)<113||Math.abs(s-f.e)<89))continue
  let ramp=jumps.find(t=>Math.abs(t.s-s)<70)
  if(ramp&&ramp.s-38<s)continue
  let x=ramp?ramp.x:(i===0?0:[-4,0,4,0,4,-4,0][(i+id)%7])
  // An optional push on the open right, away from the left-hand
  // choice. The former centre boost forced a surge into the divider.
  // 内弯留给燕迹，外弯保留可以直取的加速纹。
  if(id===0&&s>470&&s<481)x=-4.116
  if(id===1&&s>291&&s<304){s=258;x=2.144}
  // 墨珠在金线前引车走外侧，弯尾沿左侧收笔，避开右肩纸马的投影。
  if(id===1&&s>1880&&s<1900){s=1871;x=5.175}
  if(id===1&&s>2050&&s<2076){s=2056;x=-10.14}
  if(id===5&&s>6655&&s<6663){s=6889;x=-3.76}
  if(id===9&&s>2385&&s<2420)s=2348
  if(id===6&&s>8711&&s<8736)x=-3.178
  if(id===3&&s>7530&&s<7600){s=7674;x=3.679}
  if(id===3&&s>9326&&s<9342)continue
  if(id===3&&s>648&&s<667){x=3.849;s=607.31}
  if(id===3&&s>10338&&s<10435)x=-4.84
  if(id===2&&s>2062&&s<2084)x=-2.81
  if(id===4&&s>473&&s<475){x=-.851;s=458.28}
  if(id===4&&s>649&&s<652){x=-2.211;s=626.1}
  // 三兔接力时留出右侧的朱笔，左侧另放一串墨珠，可走平线取气。
  if(id===2&&s>9153&&s<9203){s=9164;x=-6.72}
  if(id===2&&s>2232&&s<2270)x=5.43
  if(id>=10){
   // 让开整幅题画和岔口；落点随里程桩定义，车辆判定与可见位置共用。
   const slot=addition(id)?.drops?.find(row=>Math.abs(row[0]-s)<1.45)
   if(slot){s=slot[1];x=slot[2]}
  }
  let kind=i%5===2?'pad':'drop'
  if(kind==='pad')items.push({kind,s,x})
  else for(let j=0;j<3;j++)items.push({kind,s:s+j*11,x})
 }
 if(id===7||id===9){
  const sweep=id===7?11178:1542
  for(let j=0;j<6;j++)items.push({kind:'drop',s:sweep+29*j,x:-2.914+5.41*Math.sin(j*.408)})
  items.push({kind:'pad',s:id===7?11539:1817,x:1.214})
 }
 if(id===1)for(let [pond,q] of shoals.entries())for(let j=0;j<3;j++)items.push({kind:'drop',s:q.s+j*11,x:q.x,pond})
 if(id===1)for(let s of [5488,5501,5514])items.push({kind:'drop',s,x:0})
 for(let f of map.forks){
  const high=f.kind==='sky'&&!f.feature?skyRamp(f):null
  if(high)jumps.push(high)
  let ridge=f.kind==='sky'||f.kind==='wood'
  if(f.parent){
   if(id===7&&f.id===6){
    items.push({kind:'pad',s:f.s+.218*f.ds,x:1.974,route:6,kite:0})
    items.push({kind:'pad',s:f.s+.477*f.ds,x:-1.659,route:6,kite:1})
   }else{
    items.push({kind:'pad',s:f.s+.218*f.ds,x:0,route:f.id})
    items.push({kind:'pad',s:f.s+.647*f.ds,x:0,route:f.id})
   }
  }
  else if(id===10&&f.id===5){
   // 下渠靠甩釉换气，上层保留可直接拾取的三枚墨珠。
   for(let j of [-1,0,1])items.push({kind:'drop',s:7468+j*11,x:.648-j*.736})
   continue
  }
  else if(ridge)items.push({kind:'pad',s:high?high.s-47/f.scale:f.s+.342*f.ds,x:0,route:f.id})
  else for(let j=-1;j<=1;j++)items.push({kind:'drop',s:f.s+.39*f.ds+j*11/f.scale,x:0,route:f.id})
  if(id===4&&f.id===1)continue // spring valves replace the second arrow
  // The longer main line has its own refill to keep the fork tactical.
  if(f.name==='悬壁栈'||f.name==='引泉埂'){
   const shu=f.name==='悬壁栈'
   for(let j=0;j<5;j++)items.push({kind:'drop',s:(shu?4154:5324)+j*23,x:(shu?1:-1)*(4.6-1.636*Math.sin(j*.57))})
   items.push({kind:'pad',s:shu?4337:5481,x:shu?2.07:2.17})
   continue
  }
  if(f.name==='石笋门'){
   for(let j=0;j<6;j++)items.push({kind:'drop',s:1273+j*22,x:-3.319+1.75*Math.sin(j*.72)})
   items.push({kind:'pad',s:1458,x:-1.163})
   continue
  }
  let mid=f.s+f.ds*.48
  if(!jumps.some(j=>!j.route&&Math.abs(j.s-mid)<95)&&!items.some(j=>!j.route&&Math.abs(j.s-mid)<48))
    items.push({kind:'pad',s:mid,x:id===3&&f.id===1?-3.946:0})
 }
 ;(id===0?[.0924,.2526,.4466,.851]:id===1?[931/L,3449/L,5803/L,7856/L]:id===2?[961/L,2690/L,4814/L,10307/L]:id===3?[1065/L,3205/L,7098/L,10902/L]:addition(id)?.seals.map(s=>s/L)||[.126,.345,.61,.843]).forEach((t,i)=>items.push({kind:'seal',s:t*L,x:[-4.5,4.5,-4,4.2][i],which:i}))
 routeItems(map,jumps,items)
 if(survey)setRewards(map,items)
 else turnRewards(map,items,jumps)
 if(id===6)for(let [k,s,x,h] of [[0,5558,-1.195,5.084],[1,5586,-2.891,5.864],[2,5612,-4.214,4.665]])items.push({kind:'plume',k,s,x,h})
 return cache[id]=Object.assign(map,{sample,xy,route,jumps,items})
}
export function circuit(id,extra=''){
 const t=trackFor(id),[x,y]=t.xy(0)
 return '<svg class="circuit '+extra+'" viewBox="-8 -8 116 116" fill="none"><path d="'+t.route+'" stroke="currentColor" stroke-width="4.5" stroke-linejoin="round"/>'+t.forks.map(f=>'<path d="'+f.svg+'" stroke="currentColor" opacity=".87" stroke-width="2.4"/>').join('')+'<circle cx="'+x+'" cy="'+y+'" r="7" fill="#c83622" stroke="#fff2de" stroke-width="2"/></svg>'
}
