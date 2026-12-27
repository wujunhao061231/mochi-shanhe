import * as T from 'three'
import {winterBridges} from './wallVault.js'
import {snowPorts} from './winterPort.js'
import {rng,mix,smooth,clamp} from '../data.js'
import {frostTrail} from './hoarfrost.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {bannerTex} from '../palette.js'
import {Builder} from '../architecture.js'
import {PI,TAU,basic,V} from '../util.js'
import {edge} from '../forks.js'

const snow='#d1e3f4',slate='#586b82',rock='#354862'
const both=[-1,1]
function ridgeWall({t,at,terrain,clear,P,wood,pack,light,model},place,points,high,course){
 const controls=points.map(([s,x,route=0])=>{
  let p=t.sample(s,x,0,{},route)
  return V(p.x,0,p.z)
 })
 let line=new T.CatmullRomCurve3(controls,false,'centripetal')
 let length=line.getLength(),n=Math.ceil(length/3.218),step=length/n,series=[]
 for(let i=0;i<=n;i++){
  let u=i/n,p=line.getPointAt(u),tan=line.getTangentAt(u)
  p.heading=Math.atan2(tan.x,-tan.z)
  p.right=-tan.z;p.sin=tan.x
  p.d=terrain.at(p.x,p.z)
  let [x,z]=[p.right*4.396,p.sin*4.396]
  let left=terrain.at(p.x-x,p.z-z),right=terrain.at(p.x+x,p.z+z)
  p.y=Math.max(p.d+.627*(Math.max(left,right,p.d)-p.d),Math.min(left,right))+high
  p.bottom=Math.min(p.d,left,right)-10.921
  p.open=clear.rim(p,6.815)
  series.push(p)
 }
 // Smooth the footpath in both directions while allowing steep stepped climbs.
 for(let r=0;r<7;r++){
  let heights=series.map(p=>p.y)
  for(let i=1;i<n;i++){
   let tip=(heights[i-1]+heights[i]*2+heights[i+1])*.25
   series[i].y=tip
  }
 }
 for(let sign of [1,-1])for(let j=1;j<=n;j++){
  let i=sign<0?n-j:j
  series[i].y=Math.max(series[i].y,series[i-sign].y-1.832)
 }
 let s0=points[0][0],ds=points.at(-1)[0]-s0
 let roof=[],prev=-100
 for(let i=1;i<=n;i++){
  if(!series[i].open)continue
  let d=i*step
  let nearEnd=i===n||!series[i+1]?.open||!series[i-1].open
  let interval=course==='watch'?88:75
  if(!nearEnd&&d-prev<interval+9.63*Math.sin(i*.231))continue
  if(d-prev<27.57)continue
  let p=series[i],sz=course==='watch'?1.044:.879
  if(!clear.rim(p,sz*12.1))continue
  let index=roof.length
  let kind=course==='watch'&&index%3!==1?'bale':course==='town'&&index%2===1?'barbican':index%3===1?'picket':'turret'
  if(place(kind,p,-p.heading,sz,s0+ds*i/n)){roof.push(i);prev=d}
 }
 let b=new Builder(P)
 const atPos=(i,x,h)=>[series[i].x+series[i].right*x,h,series[i].z+series[i].sin*x]
 for(let i=0;i<n;i++){
  let a=series[i],e=series[i+1],u=i*step*.226,v=u+step*.226
  if(!a.open||!e.open)continue
  let p=(s,x,y)=>atPos(i+s,x,series[i+s].y+y)
  // The top follows the ridge. Every face terminates below its lower bank.
  b.quad(p(0,-4.071,0),p(0,4.071,0),p(1,4.071,0),p(1,-4.071,0),snow,.98)
  b.quad(p(0,-3.374,.016),p(0,3.374,.016),p(1,3.374,.016),p(1,-3.374,.016),'#b5ccde',.893,skin.wall,[u,0,u,1.75,v,1.75,v,0])
  for(let k of both){
   let upper=p(0,k*4.071,0),upper2=p(1,k*4.071,0)
   let bottom=atPos(i,k*4.942,a.bottom),bottom2=atPos(i+1,k*4.942,e.bottom)
   let tone=.873-.22*k*a.right+.158*a.sin
   b.quad(upper,upper2,bottom2,bottom,slate,tone,skin.brick,[u,a.y*.234,v,e.y*.234,v,e.bottom*.234,u,a.bottom*.234])
   b.quad(p(0,k*4.159,-.371),p(0,k*4.159,-.874),p(1,k*4.159,-.874),p(1,k*4.159,-.371),rock,tone)
   for(let [x,y,X,Y,c] of [[4.123,-.371,4.123,.74,slate],[4.166,.71,4.166,.94,snow],[4.166,.94,3.271,.94,snow],[3.271,.94,3.271,0,rock]]){
    b.quad(p(0,x*k,y),p(0,X*k,Y),p(1,X*k,Y),p(1,x*k,y),c,tone)
   }
   let edge=(s,x,h)=>{
    let q=mix(.153,.76,s),A=p(0,x*k,h),E=p(1,x*k,h)
    return [mix(A[0],E[0],q),Math.max(A[1],E[1]),mix(A[2],E[2],q)]
   }
   for(let [x,y,X,Y,c] of [[4.187,-1.091,4.187,1.939,slate],[4.208,1.927,4.208,2.201,snow],[4.208,2.201,3.228,2.201,snow],[3.228,2.201,3.228,-1.071,rock]]){
    b.quad(edge(0,x,y),edge(0,X,Y),edge(1,X,Y),edge(1,x,y),c,tone)
   }
   for(let r of [0,1])b.quad(edge(r,4.187,-1.08),edge(r,4.187,2.141),edge(r,3.222,2.141),edge(r,3.222,-1.08),slate,.88)
   let j=k<0?i:i+1
   if(!series[k<0?i-1:i+2]?.open){
    b.quad(atPos(j,4.071,series[j].y),atPos(j,-4.071,series[j].y),atPos(j,-4.942,series[j].bottom),atPos(j,4.942,series[j].bottom),rock,.968,skin.brick,[0,0,1.4,0,1.4,4.5,0,4.5])
   }
  }
 }
 if(!b.v.length)return
 const geo=b.build(),tex=[]
 for(let j=0;j<b.v.length;j+=3)tex.push(.167*b.v[j]+.186*b.v[j+2],.354*b.v[j+1])
 geo.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
 // Use the common batching and shadow culling rules on the distant spurs too.
 let name='ridge_'+Math.floor(s0)+'_'+points[0][1]
 let set=model[name]=pack.asset(geo,wood)
 if(__DEV__)set.tag=name
 at(set,{x:0,y:0,z:0})
}
const spurs=[
 [8,'town',[[46,-19],[56,-37],[97,-58],[181,-65],[242,-91]]],
 [12,'town',[[47,19],[31,49],[146,86],[173,71],[255,76],[313,82]]],
 [13,'north',[[329,-114],[398,-52],[511,-49],[573,-67],[657,-105]]],
 [9,'town',[[605,113,1],[649,94,1],[694,112,1],[728,95,1],[793,107,1],[843,87,1]]],
 [18,'watch',[[1036,109],[1076,86],[1196,64],[1259,47],[1318,67],[1425,94],[1575,54],[1686,77]]],
 [11,'town',[[1742,-85],[1851,-91],[1897,-61],[1982,-48],[2131,-77],[2187,-105]]],
 [16,'north',[[2452,102],[2525,85],[2614,93],[2709,54],[2801,78],[2956,64],[3061,85]]],
 [16,'watch',[[3077,-91],[3204,-75],[3374,-88],[3499,-51],[3597,-57],[3721,-92]]],
 [19,'watch',[[3325,111],[3537,74],[3639,59],[3805,84]]],
 [10,'watch',[[3806,78,3],[3866,52,3],[3973,59,3],[4084,78,3],[4223,52,3]]],
 [17,'watch',[[4013,-128],[4154,-102],[4314,-87],[4441,-64],[4517,-118]]],
 [10,'north',[[4537,96],[4618,56],[4736,48],[4778,71],[4798,119]]],
 [16,'north',[[5448,116],[5582,87,4],[5677,60,4],[5785,62,4],[5881,77,4],[6006,126]]],
 [12,'town',[[5955,-111],[6024,-65],[6111,-57],[6219,-35],[6284,-71],[6361,-94]]],
 [11,'north',[[6496,101,5],[6537,57,5],[6628,69,5],[6785,84,5]]],
 [9,'watch',[[7108,96],[7167,73],[7221,99],[7287,154],[7408,143],[7487,76],[7548,73]]],
 [11,'town',[[11203,-93],[11271,-54],[11330,-64],[11384,-46],[11440,-62],[11518,-81]]],
 [16,'town',[[11472,46],[11504,76],[11564,74],[11631,63]]]
]
export function rampart(opts){
 const {t,pack,lights,at,terrain,P,model,clear}=opts
 if(t.id!==3)return
 const R=rng(45891),built=[],fires=[],drums=[]
 function place(key,p,yaw,scale,s){
  if(built.some(q=>(p.x-q.x)**2+(p.z-q.z)**2<15.18**2))return false
  if(!clear.rim(p,(key==='drumHouse'?6.23:key==='bale'?9.241:10.67)*scale))return false
  let floor=terrain.at(p.x,p.z)
  for(let x of [-.866,0,.866])for(let z of [-.823,.823]){
   let w=scale*(key==='drumHouse'?5.487:9.166)
   let h=terrain.at(p.x+x*w,p.z+z*w)
   floor=Math.min(floor,h)
  }
  let depth=key==='drumHouse'?28:key==='barbican'?22:18
  let gap=p.y-depth*scale-floor
  if(gap>-1.13)at('talusBase',{...p,y:p.y-depth*scale},yaw,scale,gap+7.5,scale)
  at(key,p,yaw,scale)
  if(key==='bale'){
   let h=12.435*scale
   fires.push({x:p.x,y:p.y+h,z:p.z,s,scale})
  }
  if(key==='drumHouse')drums.push({x:p.x,y:p.y+3.39*scale,z:p.z,s})
  built.push({x:p.x,z:p.z})
  return true
 }
 for(let [s,kind,label,route=0] of [[751,'pass','北门关',1],[1702,'twinSong','银岭回廊'],[11485,'citadel','月照雄关']]){
  const p=t.sample(s,0,0,{},route),pass=kind==='pass',tall=kind==='citadel'
  const depth=pass?15.66:tall?21.413:10.29
  at('yanguan_'+kind,p,-p.heading)
  let h=pass?9.557:tall?12.174:10.905
  let sign=pack.asset(new T.PlaneGeometry(8.921,1.969),basic('#fff',{map:bannerTex(label,P)}))
  at(sign,local(p,0,h,.5*depth+.854),-p.heading)
  for(let k of both)for(let j of [-1,1])lights.push(local(p,k*(pass?7.04:11.177),4.071,j*(depth*.5-3.24)))
  t.shelters.push({s,route,h:pass?7.973:10.278,back:depth*.5,front:depth*.5})
  built.push(p)
 }
 for(let [s,x,key,size,h=0,route=0,rot=.17] of [
   [114,-23,'picket',1.291],[166,24,'turret',1.063],[226,-26,'drumHouse',.971,.037],
   [442,-27,'picket',1.143],[556,-28,'turret',1.532,2.266],[684,-28,'barbican',1.415],[898,-29,'drumHouse',1.17],
   [1076,27,'picket',1.183,2.517],[1281,31,'bale',1.431,-1.41],[1514,23,'turret',1.31],
   [2089,-27,'barbican',1.08,1.47],[2421,33,'picket',1.093,4.24],[2892,29,'turret',1.517,.371],
   [3219,24,'bale',1.294,-1.293],[3387,-26,'bale',1.165,-2.51],[3542,24,'bale',1.118,-4.11],[3697,-29.36,'bale',1.327,-.817],
   [3881,-23,'drumHouse',1.123],[3917,23,'bale',1.14,-2.633,3],[3996,25,'bale',1.385,-3.121,3],[4091,34,'bale',1.317,3.571,3],
   [4154,-26,'bale',1.123,-2.828],[4312,-29,'bale',1.413,-2.41],[4474,27,'drumHouse',1.186],
   [4685,24,'barbican',1.241,-.236],[4745,-29,'bale',1.037,-7.541],[5561,-23,'turret',.94],
   [6006,-27,'picket',1.13],[6267,-27,'turret',1.211],[6577,-26,'drumHouse',1.342],
   [6645,23,'picket',1.224,1.081,5],[7100,24,'bale',1.243,-4.141],
   [7581,-26,'drumHouse',1.146],[7936,34,'picket',1.131],[11557,-26,'turret',1.35],[11595,22,'drumHouse',1.047]
 ]){
  let p=t.sample(s,x,0,{},route),q=t.sample(s,0,0,{},route)
  p.y=Math.max(q.y+h,terrain.at(p.x,p.z)-2.21)
  place(key,p,-p.heading-PI*.5*Math.sign(x)+rot*Math.sign(x),size,s)
 }
 for(let [high,course,pts] of spurs)ridgeWall(opts,place,pts,high,course)
 for(let [a,e,k,route=0] of [[66,218,-1],[76,212,1],[383,641,1,1],[1716,1920,-1],[8027,8294,-1],[8193,8337,1]]){
  for(let s=a;s<e;s+=22.327+R()*8.861){
   let w=33+14*R(),p=t.sample(s,k*w,0,{},route),f=t.sample(s,0,0,{},route)
   let g=terrain.at(p.x,p.z)
   if(g<f.y-12||!clear.rim(p,15.626)||built.some(l=>(l.x-p.x)**2+(l.z-p.z)**2<21.763**2))continue
   p.y=Math.max(g-.689,f.y-2.422)
   let yaw=-p.heading-k*1.573
   at('garrison',p,yaw,.937,1.188,.936)
   if(p.y-g>4.763)at('townLedge',{...p,y:p.y-8.871},yaw,.922,1,.981)
   built.push(p)
  }
 }
 winterBridges(opts)
 snowPorts(opts)
 frostTrail({...opts,built})
 t.hearths=fires;t.drums=drums
 return fires
}
