import {PI,TAU} from '../util.js'
import {clamp,rng,mix,smooth} from '../data.js'
import {nearCut} from '../crossings.js'
import {edge} from '../forks.js'
import {beam,chain} from './toolkit.js'
import {spanBridge} from './skyBridge.js'
import {alcoves} from './mountainTemple.js'
import {rollingMist} from './seaOfClouds.js'
import {leaffall} from './leafBed.js'
import {inkStudios} from './scrollLoft.js'
import {comingSpring} from './mapleFalls.js'
import {highRoad} from './celestial.js'
import {lotusCrest} from './stonebeam.js'
import {dawnPass} from './suncrest.js'
import {skyWindows} from './skylights.js'
import {stoneNeedles} from './stoneNeedles.js'
import {massif} from './granite.js'

// The foliage runs in bands. Red maple and sweetgum dominate the foot,
// gold climbs the sunny slopes. Beyond the last houses the old pines take over.
export const woods=[
 // start/end, side (0 means both), honey/russet fraction, pine fraction, stride, height
 [0,241,0,.27,.14,10.34,1.538],[247,729,0,.24,.047,5.67,1.34],
 [714,1158,-1,.61,.37,7.98,1.438],[799,1094,1,.45,.39,13.48,1.11],
 [1731,2040,0,.536,.51,7.161,1.339],[2039,2321,1,.613,.18,8.43,1.17],
 [2263,2463,-1,.511,.21,12.581,1.14],[2411,3083,0,.57,.5,9.13,1.27],
 [3102,3467,0,.21,.23,7.868,1.49],[4183,4393,-1,.43,.64,8.42,.934],
 [4412,4875,0,.31,.79,9.834,1.151],[4876,5137,0,.132,.888,11.516,1.372],
 [5151,5622,-1,.63,.52,6.99,1.432],[5638,6089,0,.31,.85,7.21,1.578],
 [6903,7467,-1,.461,.571,7.364,1.347],[7446,7821,-1,.335,.229,6.461,1.483],
 [7795,8299,0,.818,.22,7.22,1.478],[9068,9335,-1,.261,.639,6.248,1.254],
 [9278,9678,1,.132,.28,6.521,1.587],[9409,9719,-1,.257,.17,6.492,1.266],
 [266,620,0,.19,.019,5.163,1.474,1],[2922,3279,0,.173,.417,9.381,1.17,3],[7146,7471,0,.183,.239,5.352,1.328,5]
]
export function autumnForest(o){
 const {at,t,terrain,clear,plants,reserved}=o
 let R=rng(421682)
 function room(p,margin){
  return !reserved.some(a=>Math.hypot(a.x-p.x,a.z-p.z)<(a.radius+margin)&&Math.abs(a.y-p.y)<13)
 }
 function ground(p){
  let y=terrain.at(p.x,p.z),h=Math.hypot(terrain.at(p.x+1.241,p.z)-y,terrain.at(p.x,p.z+.883)-y)
  p.y=y-.139-Math.min(.764,.272*h)
 }
 function fir(s,x,k,scale,yaw,route=0){
  let size=[13.26,10.48,8.94][k]*scale
  let p=t.sample(s,x,0,{},route),ref=p.y
  let delta=size+edge(p,Math.sign(x))+1.62-Math.abs(x)
  if(delta>0)p=t.sample(s,x+Math.sign(x)*delta,0,{},route)
  ground(p)
  if(Math.abs(p.y-ref)>24||!clear.rim(p,size+.36))return
  at('tree_venerable'+k,p,-p.heading+yaw,scale,scale*(k===1?.922:1.155),scale)
  reserved.push({...p,radius:scale*(k===0?7.11:5.434)})
 }
 for(let a of [[717,-22,2,1.515,.34],[928,19,1,1.477,2.31],[1148,-20,0,1.61,.76],[1739,26,0,1.724,-2.47],
 [1842,21,1,1.25,1.93],[2033,23,2,1.758,-2.16],[2471,19,0,1.683,-2.153],[2598,-20,1,1.382,1.056],
 [2918,-22,0,1.693,.386],[3116,-19,2,1.487,.871],[3333,20,1,1.293,-2.027],[4337,-23,2,1.435,1.085],
 [4518,19,0,1.824,-2.009],[4724,-19,1,1.581,1.14],[4833,23,2,1.754,-2.614],[4892,19,0,1.384,-2.201],
 [5351,-22,1,1.36,1.177],[5516,-23,2,1.748,.848],[5742,-23,1,1.581,.726],[5799,-26,0,2.142,.632],
 [5917,-22,2,1.874,.353],[6017,-22,1,1.463,1.111],[7173,-15,1,1.342,1.18,5],[7226,-19,2,1.421,.964,5],
 [7264,-18,0,1.432,.834],[7559,-22,2,1.636,1.161],[7741,-19,0,1.473,1.121],[8063,23,1,1.718,-2.186],
 [9118,-22,2,1.744,.735],[9384,22,0,1.346,-2.516],[9572,21,1,1.553,-2.164]])fir(...a)
 for(let [start,end,side,gold,pine,step,height,lane=0] of woods)for(let k of side?[side]:[-1,1]){
  const f=t.forks[lane-1],scale=f?.scale||1
  for(let s=start;s<end;s+=(R()*.71+.635)*step/scale){
   const a=t.sample(s,0,0,{},lane),w=edge(a,k),trail=s<657||s>9097||!!lane
   let cluster=.417*Math.sin(s*.064)+.16*Math.cos(s*.153+k)+.113*Math.sin(s*.231)
   // Run a lower bank of hawthorn and rubble between the taller trees.
   for(let j=0;j<5;j++){
    const far=j===4,tree=j===0||j===3,shrub=j===1
    if(!shrub&&!tree&&R()>.64||j===3&&R()>.73)continue
    let atm=R(),size=height*(.756+.59*R()),type=atm<clamp(pine+cluster*.29)?0:R()<gold+cluster*.641?6:1
    let d=(j===0?(trail?5.97:6.399)*size+R()*4.446:j===3?14+R()*14:shrub?.866+R()*4.87:far?24+38*R():3.457+R()*7.59)
    if(j===0&&w>a.width+.26)continue
    let h=s+(.5-R())*step*1.722/scale
    let p=t.sample(h,k*(w+d),0,{},lane)
    let gap=far?9:tree?(type===0?7.34:6.454)*size+.224:shrub?1.711:3.644
    if(!clear.rim(p,gap)&&tree&&j===0)p=t.sample(h,k*(w+d+2.577),0,{},lane)
    if(!clear.rim(p,gap)||terrain.below(p))continue
    ground(p)
    let dh=p.y-a.y
    if(dh<-(far?41:tree?19:7)||dh>(far?49:tree?24:8)||!room(p,tree?3*size:.767))continue
    let yaw=-a.heading-k*(R()-.2)
    if(far){
     let z=11.39+R()*12.6
     at(plants[type],p,yaw,k*z,z*(.821+R()*.43),1)
    }else if(tree){
     at('tree_'+(type===6?'honeyMaple':type===1?'redMaple':'cloudPine'),p,yaw+R()*TAU,size*(R()>.5?1:-1),size*(.89+.23*R()),size)
    }else if(shrub){
     let z=2.636+R()*4.759
     at(plants[type===0?8:11],{...p,y:p.y-.163*z},yaw,z*k,z*(.54+R()*.288),1)
    }else{
     let z=1.25+R()*1.312
     if(R()>.11){
      at('huangshi5',p,yaw,z*1.13,z*.787,z*1.58)
      continue
     }
     at('huangshi'+(s%3>1?0:2),{...p,y:p.y-2.6*z},yaw+R()*2,z,2.6*z+.82+R()*2.086,z*.863)
    }
   }
  }
 }
}

import {pineSea} from './monkeyStone.js'
export function yellowMountain(o){
 if(o.t.id!==5)return
 o.reserved=[]
 o.ridge=massif(o)
 stoneNeedles(o)
 pineSea(o)
 skyWindows(o)
 lotusCrest(o)
 alcoves(o)
 spanBridge(o)
 dawnPass(o)
 highRoad(o)
 comingSpring(o)
 inkStudios(o)
 autumnForest(o)
 rollingMist(o)
 return {wake:leaffall(o)}
}

