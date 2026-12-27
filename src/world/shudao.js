import {rng,smooth,mix,clamp} from '../data.js'
import {PI,TAU} from '../util.js'
import {cypressAvenue,roadside} from './cypress.js'
import {drumCourt} from './guardDrum.js'
import {shanZhan} from './innerPass.js'
import {jianBridge} from './jianBridge.js'
import {town} from './shuVillage.js'
import {canopyBridge} from './vineBridge.js'
import {cliffWork,lifting} from './mortise.js'
import {paperBirds} from './paperBirds.js'
import {fiveHewn} from './stoneFresco.js'
import {touringStage} from './shuOpera.js'
import {oxTunnel} from './oxTunnel.js'
import {oxMarks} from './stoneOx.js'
import {rainbowWay} from './rainbowWay.js'
import {bambooShops} from './lanternShop.js'
import {doubleCarp} from './twinFish.js'
import {egretFlight} from './egrets.js'
import {groveGarden} from './shuGrove.js'
import {hillside} from './shuCloister.js'
import {towerRidge} from './shuTower.js'
import {highLoom} from './skyLoom.js'
import {cloudBridge} from './loomBridge.js'
import {dyers} from './dyeLane.js'
import {rinseMill} from './shuMill.js'
import {westernSun} from './westernSun.js'
import {chimeBridge} from './chimeCloud.js'
import {highShelf} from './cloudWay.js'
import {birdPath} from './anemoscope.js'
import {ravine} from './cleft.js'
import {camp} from './ridgeCamp.js'
import {grainRoad} from './grain.js'
import {stacked} from './skyTrestle.js'
import {cascades} from './shuFalls.js'
import {ode} from './ode.js'
import {posts} from './packTrain.js'
import {jialing} from './jialing.js'
import {passCourt} from './jianGate.js'
import {edge} from '../forks.js'

// Each ensemble is a tilted slab, a lower step on the same dip, then
// the splinters on its flanks. Heights are measured from the roadway,
// including on a bridge hundreds of metres above the ravine.
function swordRidge({t,terrain,clear,at,plants}){
 const R=rng(641857)
 function stone(p,w,h,type,yaw,d=.79){
  let g=Math.max(-9,terrain.at(p.x,p.z)),z=w*d
  let base=Math.min(g-w*.722-4,h-1)
  let limit=Math.min(h,base+Math.max(12,w*10.47))
  if(limit<g+.23||!clear.rim(p,Math.max(w,z)*1.526+.244))return
  at('jianCliff'+type,{...p,y:base},yaw,w,limit-base,z)
  return {...p,y:limit}
 }
 function pine(p,yaw,size,k=1,view=false){
  if(!p||size<.24)return
  if(view)at(R()<.632?'tree_juniper':'tree_cloudPine',{...p,y:p.y-.29},yaw,k*size,size,size)
  else at(plants[R()<.61?0:5],{...p,y:p.y-.647},yaw,k*size*9.616,size*9.853,1)
 }
 function ridge(s,x,w,dy,type=0,f=0,num=3,tree=1.42,d=.734){
  const q=t.sample(s,x,0,{},f),k=Math.sign(x),road=t.sample(s,0,0,{},f)
  let yaw=-q.heading+(.51-R())*1.24+(k>0?PI:0)
  let peak=stone(q,w,road.y+dy,type,yaw,d)
  if(!peak)return
  if(tree)pine(peak,yaw+.419,tree,k,w<28||s%2===0)
  for(let i=0;i<num;i++){
   let side=i%2?1:-1
   let span=(i<2?.738:i<4?1.314:1.667)+.472*R()
   let z=s+side*w*span/(road.scale||1)
   let shift=x+k*w*(R()-.638)
   let u=t.sample(z,shift,0,{},f),size=w*(i<2?.417+R()*.383:.261+R()*.38)
   let h=peak.y-w*(.546+R()*.517+span*.438)
   let r=stone(u,size,h,i%3,yaw+(R()-.5)*.476,.716+R()*.243)
   if(r&&tree&&R()<.79)pine(r,yaw+.517+R()*.871,clamp(size*.128,.71,2.36)*(.477+.722*R()),side,size<13)
  }
  return peak
 }
 const incisions=[
  // Islands at the ferry. The inside of the first bend opens to reveal
  // the two alignments of the bridge and the sunlit western bank.
  [72,79,37,61,2,0,4,1.42],[170,65,35,68,1],[191,41,18,36,0],[233,111,56,91,1,0,5],
  [249,-142,79,41,3,0,7,2.37],[374,109,52,17,3,0,4],[408,-118,53,43,0],
  [497,-59,28,31,1],[576,-85,36,47,1],[615,-57,26,51,2,0,4,2.1],[763,-136,69,99,0],
  [702,-52,25,22,1],[864,-73,34,44,2],[977,-53,24,51,0],[1081,-73,35,56,0],
  [578,53,24,52,1,1],[630,79,38,46,2,1],[671,-34,14,27,1,1,2,1.44],[752,39,18,34,0,1],
  [803,-47,22,24,1,1],[844,104,56,69,0,1,5],[906,34,17,17,3,1,3,1.2],
  // The tree road and the path of the gibbons.
  [1124,-50,21,59,1],[1213,61,30,8,2],[1288,-78,35,64,1],[1384,-113,54,92,1],
  [1436,-47,19,48,0],[1507,-54,25,72,1],[1666,-69,33,64,2],[1828,-102,49,69,0],
  [1909,-42,19,42,2],[1954,-63,31,55,1],[2059,83,41,70,2],[2115,59,28,69,0],
  [2180,45,20,42,1],[2244,-111,54,-3,2],[2293,49,22,52,1],[2392,-64,34,18,2],
  [2427,90,43,94,0],[2464,56,23,57,3],[2546,-46,20,27,0],[2603,-133,68,52,2],
  [2651,-69,33,38,1],[2743,-87,46,32,1],[2772,-51,23,23,3],[2954,-61,28,26,0],
  [2598,73,32,26,2,3],[2711,80,39,23,1,3],[2844,65,32,41,2,3],[2921,54,27,54,1,3],
  // The pass. Inner buttresses and the actual gate are laid separately.
  [3107,78,41,92,1],[3144,44,20,67,0],[3174,-71,32,62,2],[3236,-74,37,99,1,0,5],
  [3272,73,34,108,1,0,5],[3344,64,32,84,0],[3358,-81,44,94,1],
  [3413,-123,63,101,2],[3465,64,31,41,1],[3532,107,57,69,1],[3586,-101,49,46,2],
  [3665,-67,31,24,2],[3753,-86,43,57,1],[3811,64,31,32,0],[3877,-66,32,49,1],
  // Across the spine of the mountain to the high road above the cleft.
  [4127,-97,47,69,0],[4196,-55,26,53,1],[4213,108,57,28,2],[4282,-56,27,66,0],
  [4336,-48,22,55,0],[4444,-79,37,74,1],[4520,69,36,1,1],[4586,99,49,38,2],
  [4673,-53,25,27,0],[4834,-61,31,45,3],[4881,-102,54,79,2],[4975,-62,29,47,1],
  [5028,-38,15,35,1],[5142,64,31,51,1],[5199,-87,46,54,0],[5347,-56,27,29,2],
  [5416,113,58,91,1],[5458,52,22,64,0],[5555,73,36,82,0],[5636,95,47,94,1],
  [5699,47,21,52,1],[5812,81,36,52,0],
  // Suspended timberwork. Alternate a view of the far mountains with
  // short combs of rock, which continue below the deck into the haze.
  [5877,87,42,39,2],[5949,-121,59,23,1],[6021,-62,27,49,1],[6133,-102,51,87,1],
  [6217,-54,24,41,0],[6241,124,61,61,1],[6371,122,64,32,1],[6401,-74,34,72,0],
  [6499,-110,57,111,1],[6588,-53,26,45,1],[6679,-76,34,51,2],[6791,83,42,29,2],
  // The downrun and the river tributary.
  [6899,-76,37,54,1],[6939,-45,18,31,3],[6997,-81,42,67,0],[7116,-68,34,61,0],
  [7210,-41,17,21,3],[7352,-98,51,63,2],[7439,-55,27,45,2],[7465,-94,47,71,0],
  [7144,72,32,64,0,5],[7277,74,38,42,1,5],[7311,43,21,26,0,5],[7404,59,23,23,2,5],
  [7534,-63,29,52,1],[7644,63,31,39,2],[7714,131,65,65,1],[7848,-90,48,46,0],
  [7966,53,26,1,1],[7981,-91,43,38,1],[8087,-64,31,53,2],[8173,-92,47,74,1],
  [8216,-121,33,-17,2],[8361,57,25,43,1],[8463,96,48,76,1],[8596,-87,44,26,1],
  [8712,74,28,43,0],[8817,88,44,79,1],[8907,-53,26,18,2],[8972,45,20,31,0],
  [9033,109,58,94,1],[9193,75,38,58,2],[9354,57,29,54,0],[9413,45,19,53,1],
  [9497,-67,33,18,1],[9583,87,32,46,2],[9647,118,62,72,1],[9751,78,38,34,0],
  [9802,-81,43,19,2],[9914,-94,46,41,1],[9977,-61,32,36,0],[10056,-72,36,53,1],
  [10118,-47,23,24,1],[10269,-57,27,59,1],[10421,-77,39,74,0],[10529,-41,18,41,0],
  [10601,-83,37,56,2],[10713,69,34,47,2],[10813,101,48,68,0]
 ]
 for(let x of incisions)ridge(...x)
 return {pine,stone,ridge}
}
export function shuRoad(o){
 if(o.t.id!==6)return
 o.reserved=[]
 o.raceClock={value:0}
 o.ridge=swordRidge(o)
 passCourt(o)
 town(o)
 jialing(o)
 jianBridge(o)
 shanZhan(o)
 posts(o)
 cliffWork(o)
 const poem=ode(o)
 o.stream=cascades(o)
 stacked(o)
 const carts=grainRoad(o)
 camp(o)
 paperBirds(o)
 ravine(o)
 const vane=birdPath(o)
 highShelf(o)
 const bronze=chimeBridge(o)
 const sun=westernSun(o)
 const mill=rinseMill(o)
 dyers(o)
 cloudBridge(o)
 const loom=highLoom(o)
 towerRidge(o)
 hillside(o)
 groveGarden(o)
 const birds=egretFlight(o)
 const lamp=doubleCarp(o)
 bambooShops(o)
 rainbowWay(o)
 oxMarks(o)
 oxTunnel(o)
 fiveHewn(o)
 const masks=touringStage(o)
 const swing=canopyBridge(o)
 const derrick=lifting(o)
 let beat=drumCourt(o)
 cypressAvenue(o)
 roadside(o)
 return {wind:r=>{o.raceClock.value=r?.t??0;beat(r);derrick(r);swing(r);poem(r);carts(r);vane(r);bronze(r);sun(r);mill(r);loom(r);birds(r);lamp(r);masks(r)}}
}
